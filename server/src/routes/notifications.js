import mongoose from 'mongoose';
import { Router } from 'express';
import Notification from '../models/Notification.js';
import { requireAuth } from '../middleware/auth.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { ApiError } from '../utils/ApiError.js';
import { success } from '../utils/respond.js';
import { attachNotificationStream,publishNotificationEvent } from '../services/notificationService.js';
import { normalizeNotificationSection,notificationSection,notificationSectionCounts } from '../utils/notificationSection.js';

const router=Router();
router.use(requireAuth);
const validId=id=>{if(!mongoose.isValidObjectId(id))throw new ApiError(404,'Notification not found.');};
const unreadState=async recipient=>{
  const items=await Notification.find({recipient,readAt:null}).select('type link').lean();
  return{unread:items.length,counts:notificationSectionCounts(items)};
};

router.get('/',asyncHandler(async(req,res)=>{
  const limit=Math.min(100,Math.max(1,Number(req.query.limit)||30));
  const filter={recipient:req.user._id};if(req.query.unread==='true')filter.readAt=null;
  const [items,state]=await Promise.all([
    Notification.find(filter).sort({createdAt:-1}).limit(limit).populate('actor','name jobTitle avatarColor').lean(),
    unreadState(req.user._id)
  ]);
  success(res,{items:items.map(item=>({...item,section:notificationSection(item)})),...state});
}));

router.get('/stream',async(req,res,next)=>{
  try{
    res.status(200);res.set({'Content-Type':'text/event-stream','Cache-Control':'no-cache, no-transform','Connection':'keep-alive','X-Accel-Buffering':'no','Content-Encoding':'identity'});res.flushHeaders();
    res.write('retry: 5000\n\n');
    const cleanup=attachNotificationStream(req.user._id,res);
    const state=await unreadState(req.user._id);
    res.write(`event: count\ndata: ${JSON.stringify(state)}\n\n`);
    const heartbeat=setInterval(()=>res.write(': heartbeat\n\n'),25000);
    req.on('close',()=>{clearInterval(heartbeat);cleanup();});
  }catch(error){next(error);}
});

router.patch('/read-all',asyncHandler(async(req,res)=>{
  await Notification.updateMany({recipient:req.user._id,readAt:null},{$set:{readAt:new Date()}});
  publishNotificationEvent(req.user._id,'read-all',{unread:0,counts:{}});success(res,{unread:0,counts:{}},'All notifications marked as read.');
}));

router.patch('/read-section',asyncHandler(async(req,res)=>{
  if(typeof req.body?.section!=='string')throw new ApiError(422,'A notification section is required.');
  const section=normalizeNotificationSection(req.body?.section);
  const candidates=await Notification.find({recipient:req.user._id,readAt:null}).select('_id type link').lean();
  const ids=candidates.filter(item=>notificationSection(item)===section).map(item=>item._id);
  const readAt=new Date();
  if(ids.length)await Notification.updateMany({_id:{$in:ids},recipient:req.user._id,readAt:null},{$set:{readAt}});
  const state=await unreadState(req.user._id);
  publishNotificationEvent(req.user._id,'read-section',{section,ids,readAt,...state});
  success(res,{section,ids,readAt,...state},ids.length?'Section notifications marked as read.':'Section is already up to date.');
}));

router.patch('/:id/read',asyncHandler(async(req,res)=>{
  validId(req.params.id);const item=await Notification.findOneAndUpdate({_id:req.params.id,recipient:req.user._id,readAt:null},{$set:{readAt:new Date()}},{new:true}).lean();
  if(!item){const existing=await Notification.findOne({_id:req.params.id,recipient:req.user._id}).lean();if(!existing)throw new ApiError(404,'Notification not found.');const state=await unreadState(req.user._id);return success(res,{item:{...existing,section:notificationSection(existing)},...state},'Notification already read.');}
  const state=await unreadState(req.user._id);publishNotificationEvent(req.user._id,'read',{id:item._id,readAt:item.readAt,...state});success(res,{item:{...item,section:notificationSection(item)},...state},'Notification marked as read.');
}));

router.delete('/:id',asyncHandler(async(req,res)=>{
  validId(req.params.id);const item=await Notification.findOneAndDelete({_id:req.params.id,recipient:req.user._id});if(!item)throw new ApiError(404,'Notification not found.');
  const state=await unreadState(req.user._id);publishNotificationEvent(req.user._id,'deleted',{id:item._id,...state});success(res,state,'Notification deleted.');
}));

export default router;

import mongoose from 'mongoose';
import { Router } from 'express';
import Notification from '../models/Notification.js';
import { requireAuth } from '../middleware/auth.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { ApiError } from '../utils/ApiError.js';
import { success } from '../utils/respond.js';
import { attachNotificationStream,publishNotificationEvent } from '../services/notificationService.js';

const router=Router();
router.use(requireAuth);
const validId=id=>{if(!mongoose.isValidObjectId(id))throw new ApiError(404,'Notification not found.');};

router.get('/',asyncHandler(async(req,res)=>{
  const limit=Math.min(100,Math.max(1,Number(req.query.limit)||30));
  const filter={recipient:req.user._id};if(req.query.unread==='true')filter.readAt=null;
  const [items,unread]=await Promise.all([
    Notification.find(filter).sort({createdAt:-1}).limit(limit).populate('actor','name jobTitle avatarColor').lean(),
    Notification.countDocuments({recipient:req.user._id,readAt:null})
  ]);
  success(res,{items,unread});
}));

router.get('/stream',async(req,res,next)=>{
  try{
    res.status(200);res.set({'Content-Type':'text/event-stream','Cache-Control':'no-cache, no-transform','Connection':'keep-alive','X-Accel-Buffering':'no','Content-Encoding':'identity'});res.flushHeaders();
    res.write('retry: 5000\n\n');
    const cleanup=attachNotificationStream(req.user._id,res);
    const unread=await Notification.countDocuments({recipient:req.user._id,readAt:null});
    res.write(`event: count\ndata: ${JSON.stringify({unread})}\n\n`);
    const heartbeat=setInterval(()=>res.write(': heartbeat\n\n'),25000);
    req.on('close',()=>{clearInterval(heartbeat);cleanup();});
  }catch(error){next(error);}
});

router.patch('/read-all',asyncHandler(async(req,res)=>{
  await Notification.updateMany({recipient:req.user._id,readAt:null},{$set:{readAt:new Date()}});
  publishNotificationEvent(req.user._id,'read-all',{unread:0});success(res,null,'All notifications marked as read.');
}));

router.patch('/:id/read',asyncHandler(async(req,res)=>{
  validId(req.params.id);const item=await Notification.findOneAndUpdate({_id:req.params.id,recipient:req.user._id,readAt:null},{$set:{readAt:new Date()}},{new:true}).lean();
  if(!item){const existing=await Notification.findOne({_id:req.params.id,recipient:req.user._id}).lean();if(!existing)throw new ApiError(404,'Notification not found.');return success(res,existing,'Notification already read.');}
  const unread=await Notification.countDocuments({recipient:req.user._id,readAt:null});publishNotificationEvent(req.user._id,'read',{id:item._id,readAt:item.readAt,unread});success(res,item,'Notification marked as read.');
}));

router.delete('/:id',asyncHandler(async(req,res)=>{
  validId(req.params.id);const item=await Notification.findOneAndDelete({_id:req.params.id,recipient:req.user._id});if(!item)throw new ApiError(404,'Notification not found.');
  const unread=await Notification.countDocuments({recipient:req.user._id,readAt:null});publishNotificationEvent(req.user._id,'deleted',{id:item._id,unread});success(res,null,'Notification deleted.');
}));

export default router;

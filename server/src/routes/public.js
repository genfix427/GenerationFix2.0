import crypto from 'node:crypto';
import { Router } from 'express';
import { rateLimit } from 'express-rate-limit';
import BlogPost from '../models/BlogPost.js';
import ContactMessage from '../models/ContactMessage.js';
import Enquiry from '../models/Enquiry.js';
import NewsletterSubscriber from '../models/NewsletterSubscriber.js';
import Service from '../models/Service.js';
import { validate } from '../middleware/validate.js';
import { contactSchema,enquirySchema,newsletterSchema } from '../validators/schemas.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { ApiError } from '../utils/ApiError.js';
import { success } from '../utils/respond.js';
import { sendEnquiryEmails,sendSubscriptionEmail } from '../services/emailService.js';
import { notifyCeo } from '../services/notificationService.js';
import { env } from '../config/env.js';
import { retiredServiceSlugs } from '../config/serviceCatalog.js';
import { readingMinutes,sanitizeBlogContent } from '../utils/blogContent.js';

const router=Router();
const publicLimit=rateLimit({windowMs:15*60*1000,limit:20,standardHeaders:true,legacyHeaders:false,message:{success:false,message:'Too many requests. Please wait and try again.'}});
const hash=value=>crypto.createHmac('sha256',env.JWT_ACCESS_SECRET).update(String(value)).digest('hex');

router.get('/services',asyncHandler(async(_req,res)=>success(res,await Service.find({status:'published',deletedAt:null,slug:{$nin:retiredServiceSlugs}}).sort({order:1}).lean())));
router.get('/services/:slug',asyncHandler(async(req,res)=>{if(retiredServiceSlugs.includes(req.params.slug))throw new ApiError(404,'Service not found.');const item=await Service.findOne({slug:req.params.slug,status:'published',deletedAt:null}).lean();if(!item)throw new ApiError(404,'Service not found.');success(res,item);}));

router.post('/enquiries',publicLimit,validate(enquirySchema),asyncHandler(async(req,res)=>{
  const fingerprint=hash(`${req.body.email.toLowerCase()}|${req.body.service}`);
  const duplicate=await Enquiry.findOne({fingerprint,createdAt:{$gte:new Date(Date.now()-10*60*1000)}});
  if(duplicate)throw new ApiError(409,`We already received this request. Your reference is ${duplicate.referenceId}.`);
  const referenceId=`GF-${new Date().toISOString().slice(0,10).replaceAll('-','')}-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
  const enquiry=await Enquiry.create({...req.body,referenceId,fingerprint,ipHash:hash(req.ip)});
  await notifyCeo({type:'enquiry',severity:'action',title:'New website enquiry',message:`${enquiry.fullName} from ${enquiry.businessName} requested ${enquiry.service}.`,link:'/enquiries',entityType:'Enquiry',entityId:enquiry._id}).catch(err=>req.log?.error({err,referenceId},'enquiry_notification_failed'));
  sendEnquiryEmails(enquiry).catch(err=>req.log?.error({err,referenceId},'enquiry_email_failed'));
  success(res,{referenceId},'Your request has been received. Our team will review it and follow up shortly.',201);
}));

router.post('/newsletter/subscribe',publicLimit,validate(newsletterSchema),asyncHandler(async(req,res)=>{
  const email=req.body.email.toLowerCase();let subscriber=await NewsletterSubscriber.findOne({email}).select('+unsubscribeToken');
  if(subscriber?.status==='subscribed')return success(res,null,'You are already subscribed.');
  if(subscriber){subscriber.status='subscribed';subscriber.consentAt=new Date();subscriber.unsubscribedAt=undefined;subscriber.source=req.body.source;await subscriber.save();}
  else{subscriber=await NewsletterSubscriber.create({email,status:'subscribed',source:req.body.source,consentAt:new Date(),consentIpHash:hash(req.ip),unsubscribeToken:crypto.randomBytes(32).toString('hex')});}
  await notifyCeo({type:'newsletter',severity:'success',title:'New newsletter subscriber',message:`${subscriber.email} joined the newsletter audience.`,link:'/newsletter',entityType:'NewsletterSubscriber',entityId:subscriber._id}).catch(err=>req.log?.error({err},'subscriber_notification_failed'));
  sendSubscriptionEmail(subscriber).catch(err=>req.log?.error({err},'subscription_email_failed'));
  success(res,null,'You’re subscribed. Welcome to GenerationsFix insights.',201);
}));

router.get('/newsletter/unsubscribe/:token',asyncHandler(async(req,res)=>{const subscriber=await NewsletterSubscriber.findOne({unsubscribeToken:req.params.token}).select('+unsubscribeToken');if(!subscriber)throw new ApiError(404,'This unsubscribe link is invalid.');subscriber.status='unsubscribed';subscriber.unsubscribedAt=new Date();await subscriber.save();success(res,null,'You have been unsubscribed.');}));

router.post('/contact',publicLimit,validate(contactSchema),asyncHandler(async(req,res)=>{
  const message=await ContactMessage.create(req.body);
  await notifyCeo({type:'contact',severity:'action',title:'New contact message',message:`${message.name} sent “${message.subject}”.`,link:'/contacts',entityType:'ContactMessage',entityId:message._id}).catch(err=>req.log?.error({err},'contact_notification_failed'));
  success(res,null,'Thanks for reaching out. We’ll review your message shortly.',201);
}));

router.get('/blog',asyncHandler(async(_req,res)=>{const items=await BlogPost.find({status:'published'}).select('title slug excerpt category featuredImage seo publishedAt updatedAt author content').populate('author','name jobTitle').sort({publishedAt:-1}).lean();success(res,items.map(item=>({...item,readingMinutes:readingMinutes(item.content),content:undefined})));}));
router.get('/blog/:slug',asyncHandler(async(req,res)=>{const item=await BlogPost.findOne({slug:req.params.slug,status:'published'}).populate('author','name jobTitle').lean();if(!item)throw new ApiError(404,'Article not found.');item.content=sanitizeBlogContent(item.content);item.readingMinutes=readingMinutes(item.content);success(res,item);}));

export default router;

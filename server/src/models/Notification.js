import mongoose from 'mongoose';

const schema = new mongoose.Schema({
  recipient:{type:mongoose.Schema.Types.ObjectId,ref:'AdminUser',required:true,index:true},
  actor:{type:mongoose.Schema.Types.ObjectId,ref:'AdminUser'},
  type:{type:String,enum:['project','task','contribution','enquiry','contact','newsletter','team','system'],default:'system',index:true},
  severity:{type:String,enum:['info','success','warning','action'],default:'info'},
  title:{type:String,required:true,trim:true,maxlength:140},
  message:{type:String,required:true,trim:true,maxlength:500},
  link:{type:String,trim:true,maxlength:300,default:'/'},
  entityType:{type:String,trim:true,maxlength:80},
  entityId:mongoose.Schema.Types.ObjectId,
  readAt:{type:Date,default:null,index:true},
  expiresAt:{type:Date,default:()=>new Date(Date.now()+90*24*60*60*1000)}
},{timestamps:true});

schema.index({recipient:1,readAt:1,createdAt:-1});
schema.index({expiresAt:1},{expireAfterSeconds:0});
export default mongoose.model('Notification',schema);

import mongoose from 'mongoose';

const schema = new mongoose.Schema({
  project:{type:mongoose.Schema.Types.ObjectId,ref:'Project',required:true,index:true},
  author:{type:mongoose.Schema.Types.ObjectId,ref:'AdminUser',required:true,index:true},
  workDate:{type:Date,required:true,index:true},
  category:{type:String,enum:['development','design','marketing','meeting','research','operations','other'],default:'other'},
  summary:{type:String,required:true,trim:true,maxlength:180},
  details:{type:String,required:true,trim:true,maxlength:4000},
  hours:{type:Number,min:0,max:24,default:0},
  blockers:{type:String,trim:true,maxlength:1000,default:''}
},{timestamps:true});

schema.index({project:1,workDate:-1,createdAt:-1});
schema.index({author:1,workDate:-1,createdAt:-1});
export default mongoose.model('ProjectUpdate',schema);

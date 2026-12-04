import mongoose from 'mongoose';

const schema = new mongoose.Schema({
  project:{type:mongoose.Schema.Types.ObjectId,ref:'Project',required:true,index:true},
  title:{type:String,required:true,trim:true,maxlength:180},
  description:{type:String,trim:true,maxlength:2000,default:''},
  kind:{type:String,enum:['task','todo'],default:'task'},
  status:{type:String,enum:['todo','in-progress','review','done'],default:'todo',index:true},
  priority:{type:String,enum:['low','medium','high','urgent'],default:'medium'},
  assignedTo:{type:mongoose.Schema.Types.ObjectId,ref:'AdminUser',required:true,index:true},
  createdBy:{type:mongoose.Schema.Types.ObjectId,ref:'AdminUser',required:true},
  dueDate:Date,
  completedAt:Date
},{timestamps:true});

schema.index({project:1,status:1,dueDate:1});
schema.index({assignedTo:1,status:1,dueDate:1});
export default mongoose.model('ProjectTask',schema);

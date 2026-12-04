import mongoose from 'mongoose';

const schema = new mongoose.Schema({
  name:{type:String,required:true,trim:true,maxlength:140},
  code:{type:String,required:true,unique:true,uppercase:true,trim:true,index:true},
  description:{type:String,trim:true,maxlength:3000,default:''},
  client:{
    name:{type:String,trim:true,maxlength:140,default:''},
    email:{type:String,trim:true,lowercase:true,maxlength:200,default:''},
    phone:{type:String,trim:true,maxlength:40,default:''}
  },
  status:{type:String,enum:['planning','active','on-hold','completed','archived'],default:'planning',index:true},
  priority:{type:String,enum:['low','medium','high','urgent'],default:'medium',index:true},
  startDate:Date,
  dueDate:Date,
  budget:{type:Number,min:0,default:0},
  progress:{type:Number,min:0,max:100,default:0},
  tags:[{type:String,trim:true,maxlength:40}],
  members:[{type:mongoose.Schema.Types.ObjectId,ref:'AdminUser'}],
  createdBy:{type:mongoose.Schema.Types.ObjectId,ref:'AdminUser',required:true},
  archivedAt:Date
},{timestamps:true});

schema.index({name:'text',code:'text','client.name':'text'});
schema.index({members:1,status:1,dueDate:1});
export default mongoose.model('Project',schema);

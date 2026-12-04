import mongoose from 'mongoose';
const schema = new mongoose.Schema({ actor:{type:mongoose.Schema.Types.ObjectId,ref:'AdminUser'},action:{type:String,required:true},entityType:String,entityId:mongoose.Schema.Types.ObjectId,metadata:mongoose.Schema.Types.Mixed,ipHash:String },{timestamps:true}); schema.index({createdAt:-1}); export default mongoose.model('ActivityLog',schema);

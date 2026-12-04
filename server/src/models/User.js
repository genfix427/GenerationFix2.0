import mongoose from 'mongoose'; import bcrypt from 'bcryptjs';
const schema = new mongoose.Schema({ name:{type:String,required:true,trim:true}, email:{type:String,required:true,unique:true,lowercase:true,index:true}, passwordHash:{type:String,required:true,select:false}, role:{type:String,enum:['admin','manager','editor','marketing'],default:'marketing'}, active:{type:Boolean,default:true}, loginAttempts:{type:Number,default:0}, lockedUntil:Date, lastLoginAt:Date },{timestamps:true});
schema.methods.verifyPassword = function(value){ return bcrypt.compare(value,this.passwordHash); };
schema.statics.hashPassword = value => bcrypt.hash(value,12);
export default mongoose.model('AdminUser',schema);

import Notification from '../models/Notification.js';
import User from '../models/User.js';
import { notificationSection } from '../utils/notificationSection.js';

const streams = new Map();
const serialize = value => JSON.stringify(value);

export function publishNotificationEvent(userId,event,payload){
  const clients=streams.get(String(userId));
  if(!clients)return;
  const frame=`event: ${event}\ndata: ${serialize(payload)}\n\n`;
  for(const response of clients){try{response.write(frame);}catch{clients.delete(response);}}
  if(!clients.size)streams.delete(String(userId));
}

export function attachNotificationStream(userId,response){
  const key=String(userId);const clients=streams.get(key)||new Set();clients.add(response);streams.set(key,clients);
  return()=>{const active=streams.get(key);active?.delete(response);if(!active?.size)streams.delete(key);};
}

export function closeNotificationStreams(){
  for(const clients of streams.values())for(const response of clients){try{response.end();}catch{}}
  streams.clear();
}

export async function notifyUsers({recipients,exclude=[],actor,type='system',severity='info',title,message,link='/',entityType,entityId}){
  const excluded=new Set(exclude.filter(Boolean).map(String));
  const ids=[...new Set((recipients||[]).filter(Boolean).map(String))].filter(id=>!excluded.has(id));
  if(!ids.length)return[];
  const documents=await Notification.insertMany(ids.map(recipient=>({recipient,actor,type,severity,title,message,link,entityType,entityId})));
  if(actor)await Notification.populate(documents,{path:'actor',select:'name jobTitle avatarColor'});
  for(const notification of documents){const plain=notification.toObject();plain.section=notificationSection(plain);publishNotificationEvent(notification.recipient,'notification',plain);}
  return documents;
}

export async function notifyCeo(payload,exclude=[]){
  const leaders=await User.find({active:true,role:{$in:['ceo','admin']}}).select('_id').lean();
  return notifyUsers({...payload,recipients:leaders.map(user=>user._id),exclude});
}

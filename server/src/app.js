import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import cookieParser from 'cookie-parser';
import mongoose from 'mongoose';
import pinoHttp from 'pino-http';
import { rateLimit } from 'express-rate-limit';
import swaggerUi from 'swagger-ui-express';
import { env } from './config/env.js';
import authRoutes from './routes/auth.js';
import publicRoutes from './routes/public.js';
import adminRoutes from './routes/admin.js';
import crmRoutes from './routes/crm.js';
import notificationRoutes from './routes/notifications.js';
import { notFound,errorHandler } from './middleware/error.js';
import { success } from './utils/respond.js';
import { ApiError } from './utils/ApiError.js';

const app=express();
const normalizeOrigin=value=>{try{return new URL(value).origin;}catch{return value.replace(/\/$/,'');}};
const productionOrigins=[
  'https://www.generationsfix.com',
  'https://admin.generationsfix.com'
];
const configuredOrigins=new Set([
  ...productionOrigins,
  ...env.CLIENT_URL.split(',')
].map(value=>normalizeOrigin(value.trim())).filter(Boolean));
const requestOrigin=req=>`${req.protocol}://${req.get('host')}`;
const originAllowed=(origin,req)=>!origin||configuredOrigins.has(normalizeOrigin(origin))||normalizeOrigin(origin)===requestOrigin(req);

app.set('trust proxy',1);
app.disable('x-powered-by');
app.use(pinoHttp({
  genReqId:req=>req.headers['x-request-id']||crypto.randomUUID(),
  redact:['req.headers.authorization','req.headers.cookie','res.headers.set-cookie','req.body.password']
}));
app.use(helmet({contentSecurityPolicy:env.NODE_ENV==='production'?undefined:false,crossOriginResourcePolicy:{policy:'cross-origin'}}));
app.use((req,res,next)=>cors({
  origin(origin,callback){return originAllowed(origin,req)?callback(null,true):callback(new ApiError(403,'Origin is not allowed.'));},
  credentials:true,
  methods:['GET','POST','PUT','PATCH','DELETE','OPTIONS']
})(req,res,next));
app.use(compression({filter:(req,res)=>req.path.endsWith('/notifications/stream')?false:compression.filter(req,res)}));
app.use(express.json({limit:'1mb'}));
app.use(express.urlencoded({extended:false,limit:'1mb'}));
app.use(cookieParser());
app.use((req,_res,next)=>{
  if(['POST','PUT','PATCH','DELETE'].includes(req.method)&&!originAllowed(req.headers.origin,req))return next(new ApiError(403,'Request origin is not allowed.'));
  next();
});
app.use((req,_res,next)=>{
  const dangerous=/^\$/;
  const clean=value=>{
    if(Array.isArray(value))return value.map(clean);
    if(value&&typeof value==='object')return Object.fromEntries(Object.entries(value).filter(([key])=>!dangerous.test(key)&&!key.includes('.')).map(([key,item])=>[key,clean(item)]));
    return value;
  };
  req.body=clean(req.body);
  next();
});

app.use('/api/v1',rateLimit({windowMs:60*1000,limit:300,standardHeaders:true,legacyHeaders:false}));
app.get('/api/v1/health',(_req,res)=>{
  const databaseReady=mongoose.connection.readyState===1;
  return success(res,{status:databaseReady?'healthy':'unavailable',database:databaseReady?'ready':'disconnected',timestamp:new Date().toISOString(),uptime:process.uptime()},databaseReady?'API is healthy.':'Database is unavailable.',databaseReady?200:503);
});

if(env.NODE_ENV!=='production'||env.ENABLE_API_DOCS){
  const openapi={openapi:'3.0.3',info:{title:'GenerationsFix API',version:'1.0.0'},servers:[{url:'/api/v1'}],paths:{'/health':{get:{summary:'Health check',responses:{200:{description:'Healthy'},503:{description:'Database unavailable'}}}},'/enquiries':{post:{summary:'Submit a consultation enquiry',responses:{201:{description:'Created'},422:{description:'Validation error'},429:{description:'Rate limited'}}}},'/services':{get:{summary:'List published services',responses:{200:{description:'Success'}}}},'/newsletter/subscribe':{post:{summary:'Subscribe with consent',responses:{201:{description:'Subscribed'}}}}}};
  app.use('/api/docs',swaggerUi.serve,swaggerUi.setup(openapi,{customSiteTitle:'GenerationsFix API'}));
}

app.use('/api/v1/auth',authRoutes);
app.use('/api/v1/admin/notifications',notificationRoutes);
app.use('/api/v1/admin/crm',crmRoutes);
app.use('/api/v1/admin',adminRoutes);
app.use('/api/v1',publicRoutes);

if(env.NODE_ENV==='production'){
  const directory=path.dirname(fileURLToPath(import.meta.url));
  const clientDist=path.resolve(directory,'../../client/dist');
  const adminDist=path.resolve(directory,'../../admin/dist');
  for(const indexPath of [path.join(clientDist,'index.html'),path.join(adminDist,'index.html')]){
    if(!fs.existsSync(indexPath))throw new Error(`Production asset is missing: ${indexPath}. Run npm run build before starting.`);
  }
  const immutableAssets={maxAge:'1y',immutable:true,index:false};
  const publicAssets={maxAge:'1h',index:false};
  const sendSpa=(file,res)=>{res.set('Cache-Control','no-store');res.sendFile(file);};

  app.use('/admin/assets',express.static(path.join(adminDist,'assets'),immutableAssets));
  app.use('/admin',express.static(adminDist,publicAssets));
  app.get(/^\/admin(?:\/.*)?$/,(req,res)=>sendSpa(path.join(adminDist,'index.html'),res));
  app.use('/assets',express.static(path.join(clientDist,'assets'),immutableAssets));
  app.use(express.static(clientDist,publicAssets));
  app.get(/^(?!\/api(?:\/|$)).*/,(req,res)=>sendSpa(path.join(clientDist,'index.html'),res));
}

app.use(notFound);
app.use(errorHandler);

export default app;

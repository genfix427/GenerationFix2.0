import crypto from 'node:crypto'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
import express from 'express'; import cors from 'cors'; import helmet from 'helmet'; import compression from 'compression'; import cookieParser from 'cookie-parser'; import pinoHttp from 'pino-http'; import { rateLimit } from 'express-rate-limit'; import swaggerUi from 'swagger-ui-express';
import { env } from './config/env.js'; import authRoutes from './routes/auth.js'; import publicRoutes from './routes/public.js'; import adminRoutes from './routes/admin.js'; import crmRoutes from './routes/crm.js'; import notificationRoutes from './routes/notifications.js'; import { notFound,errorHandler } from './middleware/error.js'; import { success } from './utils/respond.js'; import { ApiError } from './utils/ApiError.js';
const app=express(); const allowedOrigins=env.CLIENT_URL.split(',').map(x=>x.trim());
app.set('trust proxy',1);app.disable('x-powered-by');app.use(pinoHttp({genReqId:req=>req.headers['x-request-id']||crypto.randomUUID(),redact:['req.headers.authorization','req.headers.cookie','res.headers.set-cookie','req.body.password']}));
app.use(helmet({contentSecurityPolicy:env.NODE_ENV==='production'?undefined:false,crossOriginResourcePolicy:{policy:'cross-origin'}}));app.use(cors({origin(origin,cb){if(!origin||allowedOrigins.includes(origin))return cb(null,true);cb(new ApiError(403,'Origin is not allowed.'));},credentials:true,methods:['GET','POST','PUT','PATCH','DELETE','OPTIONS']}));app.use(compression({filter:(req,res)=>req.path.endsWith('/notifications/stream')?false:compression.filter(req,res)}));app.use(express.json({limit:'1mb'}));app.use(express.urlencoded({extended:false,limit:'1mb'}));app.use(cookieParser());
app.use((req,_res,next)=>{if(['POST','PUT','PATCH','DELETE'].includes(req.method)&&req.headers.origin&&!allowedOrigins.includes(req.headers.origin))return next(new ApiError(403,'Request origin is not allowed.'));next();});
app.use((req,_res,next)=>{const dangerous=/^\$/;const clean=value=>{if(Array.isArray(value))return value.map(clean);if(value&&typeof value==='object'){return Object.fromEntries(Object.entries(value).filter(([k])=>!dangerous.test(k)&&!k.includes('.')).map(([k,v])=>[k,clean(v)]));}return value;};req.body=clean(req.body);next();});
app.use('/api/v1',rateLimit({windowMs:60*1000,limit:300,standardHeaders:true,legacyHeaders:false}));
app.get('/api/v1/health',(_req,res)=>success(res,{status:'healthy',timestamp:new Date().toISOString(),uptime:process.uptime()},'API is healthy.'));
const openapi={openapi:'3.0.3',info:{title:'GenerationsFix API',version:'1.0.0'},servers:[{url:'/api/v1'}],paths:{'/health':{get:{summary:'Health check',responses:{200:{description:'Healthy'}}}},'/enquiries':{post:{summary:'Submit a consultation enquiry',responses:{201:{description:'Created'},422:{description:'Validation error'},429:{description:'Rate limited'}}}},'/services':{get:{summary:'List published services',responses:{200:{description:'Success'}}}},'/newsletter/subscribe':{post:{summary:'Subscribe with consent',responses:{201:{description:'Subscribed'}}}}}};
app.use('/api/docs',swaggerUi.serve,swaggerUi.setup(openapi,{customSiteTitle:'GenerationsFix API'}));app.use('/api/v1/auth',authRoutes);app.use('/api/v1/admin/notifications',notificationRoutes);app.use('/api/v1/admin/crm',crmRoutes);app.use('/api/v1/admin',adminRoutes);app.use('/api/v1',publicRoutes);
if(env.NODE_ENV==='production'){
  const __dirname=path.dirname(fileURLToPath(import.meta.url));
  const clientDist=path.resolve(__dirname,'../../client/dist');
  const adminDist=path.resolve(__dirname,'../../admin/dist');
  app.use('/admin',express.static(adminDist,{maxAge:'1y',immutable:true,index:false}));
  app.get(/^\/admin(?:\/.*)?$/,(req,res)=>res.sendFile(path.join(adminDist,'index.html')));
  app.use(express.static(clientDist,{maxAge:'1y',immutable:true,index:false}));
  app.get(/^(?!\/api\/).*/,(req,res)=>res.sendFile(path.join(clientDist,'index.html')));
}
app.use(notFound);app.use(errorHandler);export default app;

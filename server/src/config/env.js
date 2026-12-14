import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import { z } from 'zod';

const configDirectory=path.dirname(fileURLToPath(import.meta.url));
dotenv.config({path:path.resolve(configDirectory,'../../../.env'),quiet:true});
dotenv.config({path:path.resolve(configDirectory,'../../.env'),quiet:true});

const emptyToUndefined=value=>typeof value==='string'&&value.trim()===''?undefined:value;
const optionalString=z.preprocess(emptyToUndefined,z.string().trim().optional());
const optionalEmail=z.preprocess(emptyToUndefined,z.email().optional());
const optionalUrl=z.preprocess(emptyToUndefined,z.url().optional());
const booleanValue=z.preprocess(value=>{
  if(typeof value==='string')return ['1','true','yes','on'].includes(value.toLowerCase());
  return value;
},z.boolean().default(false));
const defaultOrigin=process.env.RENDER_EXTERNAL_URL||'http://localhost:5173';

const schema=z.object({
  NODE_ENV:z.enum(['development','test','production']).default('development'),
  PORT:z.coerce.number().int().min(1).max(65535).default(5000),
  CLIENT_URL:z.string().trim().min(1).default(defaultOrigin),
  RENDER_EXTERNAL_URL:optionalUrl,
  FRONTEND_DEPLOY_HOOK_URL:optionalUrl,
  MONGODB_URI:z.string().trim().min(1).default('mongodb://127.0.0.1:27017/generationsfix'),
  JWT_ACCESS_SECRET:z.string().min(32).default('development-access-secret-change-me-123456'),
  ENABLE_API_DOCS:booleanValue,
  BREVO_API_KEY:optionalString,
  BREVO_SMTP_HOST:z.string().trim().default('smtp-relay.brevo.com'),
  BREVO_SMTP_PORT:z.coerce.number().int().min(1).max(65535).default(587),
  BREVO_SMTP_USER:optionalString,
  BREVO_SMTP_KEY:optionalString,
  MAIL_FROM_NAME:z.string().trim().min(1).max(100).default('GenerationsFix'),
  MAIL_FROM_ADDRESS:z.email().default('support@generationsfix.com'),
  ADMIN_NOTIFICATION_EMAIL:optionalEmail
}).superRefine((data,ctx)=>{
  const origins=data.CLIENT_URL.split(',').map(value=>value.trim()).filter(Boolean);
  for(const origin of origins){
    try{const parsed=new URL(origin);if(parsed.origin!==origin.replace(/\/$/,''))throw new Error();if(data.NODE_ENV==='production'&&parsed.protocol!=='https:')throw new Error();}
    catch{ctx.addIssue({code:'custom',path:['CLIENT_URL'],message:'Use comma-separated origins such as https://example.com with no path.'});break;}
  }
  if(data.NODE_ENV!=='production')return;
  if(/(?:localhost|127\.0\.0\.1)/i.test(data.MONGODB_URI))ctx.addIssue({code:'custom',path:['MONGODB_URI'],message:'Production requires a remote MongoDB connection.'});
  if(data.JWT_ACCESS_SECRET==='development-access-secret-change-me-123456'||data.JWT_ACCESS_SECRET.length<48)ctx.addIssue({code:'custom',path:['JWT_ACCESS_SECRET'],message:'Production requires a unique secret of at least 48 characters.'});
  if((data.BREVO_API_KEY||data.BREVO_SMTP_USER||data.BREVO_SMTP_KEY)&&data.MAIL_FROM_ADDRESS.endsWith('@example.com'))ctx.addIssue({code:'custom',path:['MAIL_FROM_ADDRESS'],message:'Configure a verified sender address before enabling email delivery.'});
});

const parsed=schema.safeParse(process.env);
if(!parsed.success){
  console.error('Invalid environment configuration',parsed.error.flatten().fieldErrors);
  process.exit(1);
}

export const env=parsed.data;

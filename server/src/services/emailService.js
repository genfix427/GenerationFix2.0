import nodemailer from 'nodemailer';
import { env } from '../config/env.js';

let transporter;
const escape=value=>String(value).replace(/[&<>'"]/g,character=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[character]));

function smtpTransport(){
  if(!env.BREVO_SMTP_USER||!env.BREVO_SMTP_KEY)return null;
  transporter||=nodemailer.createTransport({host:env.BREVO_SMTP_HOST,port:env.BREVO_SMTP_PORT,secure:env.BREVO_SMTP_PORT===465,auth:{user:env.BREVO_SMTP_USER,pass:env.BREVO_SMTP_KEY},pool:true,maxConnections:3});
  return transporter;
}

async function sendViaBrevoApi({to,subject,html}){
  const response=await fetch('https://api.brevo.com/v3/smtp/email',{
    method:'POST',
    headers:{accept:'application/json','api-key':env.BREVO_API_KEY,'content-type':'application/json'},
    body:JSON.stringify({sender:{name:env.MAIL_FROM_NAME,email:env.MAIL_FROM_ADDRESS},to:[{email:to}],subject,htmlContent:html}),
    signal:AbortSignal.timeout(10_000)
  });
  if(!response.ok){const detail=(await response.text()).slice(0,500);throw new Error(`Brevo API returned ${response.status}: ${detail}`);}
  return response.json();
}

async function sendMail({to,subject,html}){
  if(env.BREVO_API_KEY)return sendViaBrevoApi({to,subject,html});
  const smtp=smtpTransport();
  if(!smtp)return {skipped:true};
  return smtp.sendMail({from:`${env.MAIL_FROM_NAME} <${env.MAIL_FROM_ADDRESS}>`,to,subject,html});
}

export async function sendEnquiryEmails(enquiry){
  const customer=sendMail({to:enquiry.email,subject:`We received your request - ${enquiry.referenceId}`,html:`<h1>Thank you, ${escape(enquiry.fullName)}.</h1><p>We received your GenerationsFix consultation request and will review it shortly.</p><p><strong>Reference:</strong> ${escape(enquiry.referenceId)}</p>`});
  const admin=env.ADMIN_NOTIFICATION_EMAIL?sendMail({to:env.ADMIN_NOTIFICATION_EMAIL,subject:`New enquiry ${enquiry.referenceId}`,html:`<h1>New website enquiry</h1><p>${escape(enquiry.fullName)} from ${escape(enquiry.businessName)}</p><p>Service: ${escape(enquiry.service)}</p>`}):Promise.resolve({skipped:true});
  return Promise.all([customer,admin]);
}

export async function sendSubscriptionEmail(subscriber){
  return sendMail({to:subscriber.email,subject:'Welcome to GenerationsFix insights',html:'<h1>You are subscribed.</h1><p>Expect occasional, practical ideas about digital growth. You can unsubscribe at any time.</p>'});
}

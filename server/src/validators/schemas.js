import { z } from 'zod';
const text = (min,max) => z.string().trim().min(min).max(max);
export const enquirySchema = z.object({ fullName:text(2,100),businessName:text(2,120),email:z.email().max(200),phone:text(7,30),websiteUrl:z.union([z.literal(''),z.url().max(300)]).optional(),location:text(2,120),service:text(1,100),budget:text(1,80),goals:text(10,1000),preferredContact:z.enum(['email','phone','video']),consent:z.literal(true),company:z.string().max(0).optional() });
export const newsletterSchema = z.object({email:z.email().max(200),consent:z.literal(true),source:z.string().max(50).default('website')});
export const contactSchema = z.object({name:text(2,100),email:z.email().max(200),subject:text(2,160),message:text(10,2000)});
export const loginSchema = z.object({email:z.email(),password:z.string().min(8).max(128)});
export const serviceSchema = z.object({title:text(2,120),slug:z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),shortDescription:text(10,500),description:z.string().max(20000).default(''),category:text(2,100),features:z.array(z.string().max(200)).default([]),deliverables:z.array(z.string().max(200)).default([]),faqs:z.array(z.object({question:z.string().max(300),answer:z.string().max(2000)})).default([]),pricing:z.string().max(200).default(''),seo:z.object({title:z.string().max(70).optional(),description:z.string().max(170).optional()}).default({}),status:z.enum(['draft','published']).default('draft'),order:z.coerce.number().int().min(0).max(10000).default(0)});
const blogImageUrl = z.string().trim().max(1000).refine(value => value === '' || value.startsWith('/') || /^https?:\/\//i.test(value), 'Use an HTTPS image URL or a site-relative path.');
const optionalImageDimension = z.union([z.literal(''), z.coerce.number().int().min(1).max(12000)]).optional().transform(value => value === '' ? undefined : value);
export const blogPostSchema = z.object({
  title:text(2,140),
  slug:z.string().trim().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/,'Use lowercase words separated by hyphens.'),
  excerpt:text(20,320),
  content:text(20,100000),
  category:text(2,80),
  featuredImage:z.object({
    url:blogImageUrl,
    alt:z.string().trim().max(180).default(''),
    width:optionalImageDimension,
    height:optionalImageDimension
  }),
  seo:z.object({
    title:z.string().trim().max(60).default(''),
    description:z.string().trim().max(160).default(''),
    focusKeyword:z.string().trim().max(100).default(''),
    keywords:z.array(z.string().trim().min(1).max(80)).max(10).default([])
  }),
  status:z.enum(['draft','published']).default('draft')
}).superRefine((value,ctx)=>{
  if(/<h1\b/i.test(value.content))ctx.addIssue({code:'custom',path:['content'],message:'Article content must not contain an H1; the page title is the only H1.'});
  if(value.status!=='published')return;
  if(value.excerpt.length<80)ctx.addIssue({code:'custom',path:['excerpt'],message:'Published articles need an excerpt of at least 80 characters.'});
  if(value.seo.title.length<30)ctx.addIssue({code:'custom',path:['seo','title'],message:'Use an SEO title between 30 and 60 characters.'});
  if(value.seo.description.length<120)ctx.addIssue({code:'custom',path:['seo','description'],message:'Use an SEO description between 120 and 160 characters.'});
  if(value.seo.focusKeyword.length<2)ctx.addIssue({code:'custom',path:['seo','focusKeyword'],message:'Add the primary topic or focus keyword.'});
  if(!value.featuredImage.url)ctx.addIssue({code:'custom',path:['featuredImage','url'],message:'Published articles require a featured image.'});
  if(value.featuredImage.alt.length<8)ctx.addIssue({code:'custom',path:['featuredImage','alt'],message:'Add descriptive featured-image alt text.'});
  if(!value.featuredImage.width||!value.featuredImage.height)ctx.addIssue({code:'custom',path:['featuredImage'],message:'Add the featured image width and height.'});
  if(!/<h2\b/i.test(value.content))ctx.addIssue({code:'custom',path:['content'],message:'Published articles need at least one H2 section.'});
});
export const enquiryUpdateSchema = z.object({status:z.enum(['New','Contacted','Qualified','Proposal Sent','Converted','Rejected']).optional(),priority:z.enum(['Low','Normal','High','Urgent']).optional(),followUpAt:z.coerce.date().nullable().optional(),note:z.string().trim().min(1).max(2000).optional()}).refine(v=>Object.keys(v).length>0);

const objectId = z.string().regex(/^[a-f\d]{24}$/i, 'Invalid record identifier.');
const optionalDate = z.union([z.literal(''),z.coerce.date()]).optional().transform(value=>value || undefined);
const projectFields = {
  name:text(2,140),
  description:z.string().trim().max(3000).default(''),
  client:z.object({
    name:z.string().trim().max(140).default(''),
    email:z.union([z.literal(''),z.email().max(200)]).default(''),
    phone:z.string().trim().max(40).default('')
  }).default({}),
  status:z.enum(['planning','active','on-hold','completed','archived']).default('planning'),
  priority:z.enum(['low','medium','high','urgent']).default('medium'),
  startDate:optionalDate,
  dueDate:optionalDate,
  budget:z.coerce.number().min(0).max(1000000000).default(0),
  progress:z.coerce.number().int().min(0).max(100).default(0),
  tags:z.array(z.string().trim().min(1).max(40)).max(12).default([]),
  members:z.array(objectId).max(100).default([])
};
export const projectCreateSchema = z.object(projectFields);
export const projectUpdateSchema = z.object({
  name:projectFields.name.optional(),description:z.string().trim().max(3000).optional(),
  client:projectFields.client.optional(),status:projectFields.status.optional(),priority:projectFields.priority.optional(),
  startDate:optionalDate,dueDate:optionalDate,budget:z.coerce.number().min(0).max(1000000000).optional(),
  progress:z.coerce.number().int().min(0).max(100).optional(),tags:z.array(z.string().trim().min(1).max(40)).max(12).optional(),
  members:z.array(objectId).max(100).optional()
}).refine(value=>Object.keys(value).length>0);
export const projectContributionSchema = z.object({
  workDate:z.coerce.date(),
  category:z.enum(['development','design','marketing','meeting','research','operations','other']).default('other'),
  summary:text(2,180),details:text(2,4000),hours:z.coerce.number().min(0).max(24).default(0),
  blockers:z.string().trim().max(1000).default('')
});
export const projectTaskSchema = z.object({
  title:text(2,180),description:z.string().trim().max(2000).default(''),kind:z.enum(['task','todo']).default('task'),
  status:z.enum(['todo','in-progress','review','done']).default('todo'),priority:z.enum(['low','medium','high','urgent']).default('medium'),
  assignedTo:objectId,dueDate:optionalDate
});
export const taskUpdateSchema = z.object({
  title:text(2,180).optional(),description:z.string().trim().max(2000).optional(),kind:z.enum(['task','todo']).optional(),
  status:z.enum(['todo','in-progress','review','done']).optional(),priority:z.enum(['low','medium','high','urgent']).optional(),
  assignedTo:objectId.optional(),dueDate:optionalDate
}).refine(value=>Object.keys(value).length>0);
export const teamMemberSchema = z.object({
  name:text(2,100),email:z.email().max(200),password:z.string().min(12).max(128),
  jobTitle:z.string().trim().min(2).max(100).default('Team member'),role:z.enum(['ceo','employee']).default('employee')
});
export const teamMemberUpdateSchema = z.object({
  name:text(2,100).optional(),jobTitle:z.string().trim().min(2).max(100).optional(),
  active:z.boolean().optional(),role:z.enum(['ceo','employee']).optional()
}).refine(value=>Object.keys(value).length>0);
export const contactMessageUpdateSchema = z.object({
  status:z.enum(['new','read','closed']).optional(),
  notes:z.string().trim().max(2000).optional()
}).refine(value=>Object.keys(value).length>0);
export const subscriberUpdateSchema = z.object({
  status:z.enum(['pending','subscribed','unsubscribed','suppressed']).optional(),
  segments:z.array(z.string().trim().min(1).max(60)).max(20).optional()
}).refine(value=>Object.keys(value).length>0);

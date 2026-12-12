import { connectDatabase,disconnectDatabase } from '../src/config/db.js';
import Service from '../src/models/Service.js';
import User from '../src/models/User.js';

const services=[
  ['SEO Services','seo','Organic Growth'],['Website Development','website-development','Digital Experience'],['PPC & Google Ads','ppc','Paid Growth'],['Social Media Marketing','social-media-marketing','Social'],['Email Marketing','email-marketing','Lifecycle'],['Lead Generation','lead-generation','Demand Generation'],['Branding','branding','Brand Strategy'],['Technical SEO','technical-seo','Organic Growth'],['Social Media Management','social-media-management','Social'],['Facebook & Instagram Ads','facebook-instagram-advertising','Paid Growth'],['Content Marketing','content-marketing','Content']
];

async function seed(){
  const email=process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password=process.env.ADMIN_PASSWORD;
  if(!email||!password||password.length<12)throw new Error('Set ADMIN_EMAIL and ADMIN_PASSWORD (12+ characters) before seeding.');
  await connectDatabase();

  const existing=await User.findOne({email});
  if(!existing){
    const passwordHash=await User.hashPassword(password);
    await User.create({name:'GenerationsFix CEO',email,passwordHash,role:'ceo',jobTitle:'Chief Executive Officer',active:true});
    console.log('Created the initial CEO account.');
  }else{
    console.log('CEO account already exists; the stored password was not changed.');
  }

  for(let index=0;index<services.length;index+=1){
    const [title,slug,category]=services[index];
    await Service.findOneAndUpdate({slug},{$set:{title,slug,category,status:'published',order:index},$setOnInsert:{shortDescription:`A focused ${title} engagement designed around customer intent, commercial clarity, and measurable learning.`}},{upsert:true,setDefaultsOnInsert:true});
  }
  console.log(`Verified ${services.length} service records.`);
  await disconnectDatabase();
}

seed().catch(async error=>{
  console.error(error.message);
  await disconnectDatabase().catch(()=>{});
  process.exit(1);
});

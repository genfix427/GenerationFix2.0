import crypto from 'node:crypto';
import mongoose from 'mongoose';
import { Router } from 'express';
import ActivityLog from '../models/ActivityLog.js';
import Project from '../models/Project.js';
import ProjectTask from '../models/ProjectTask.js';
import ProjectUpdate from '../models/ProjectUpdate.js';
import User from '../models/User.js';
import { requireAuth, allowRoles } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import {
  projectCreateSchema, projectUpdateSchema, projectContributionSchema,
  projectTaskSchema, taskUpdateSchema, teamMemberSchema, teamMemberUpdateSchema
} from '../validators/schemas.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { ApiError } from '../utils/ApiError.js';
import { success } from '../utils/respond.js';
import { notifyCeo,notifyUsers } from '../services/notificationService.js';

const router = Router();
router.use(requireAuth);

const isCeo = user => ['ceo','admin'].includes(user.role);
const projectScope = user => isCeo(user) ? {} : {$or:[{createdBy:user._id},{members:user._id}]};
const assertId = id => {
  if (!mongoose.isValidObjectId(id)) throw new ApiError(404,'Record not found.');
};
const findProject = async (id,user) => {
  assertId(id);
  const project = await Project.findOne({_id:id,...projectScope(user)});
  if (!project) throw new ApiError(404,'Project not found or you do not have access.');
  return project;
};
const audit = (user,action,entityType,entityId,metadata) => ActivityLog.create({actor:user._id,action,entityType,entityId,metadata});

router.get('/summary',asyncHandler(async(req,res)=>{
  const projects = await Project.find(projectScope(req.user)).select('_id status progress dueDate').lean();
  const projectIds = projects.map(item=>item._id);
  const taskFilter = isCeo(req.user) ? {project:{$in:projectIds}} : {project:{$in:projectIds},assignedTo:req.user._id};
  const [taskCounts,overdueTasks,hoursResult,recentUpdates] = await Promise.all([
    ProjectTask.aggregate([{$match:taskFilter},{$group:{_id:'$status',count:{$sum:1}}}]),
    ProjectTask.countDocuments({...taskFilter,status:{$ne:'done'},dueDate:{$lt:new Date()}}),
    ProjectUpdate.aggregate([{$match:{project:{$in:projectIds},...(isCeo(req.user)?{}:{author:req.user._id})}},{$group:{_id:null,hours:{$sum:'$hours'}}}]),
    ProjectUpdate.find({project:{$in:projectIds}}).sort({workDate:-1,createdAt:-1}).limit(6)
      .populate('author','name jobTitle avatarColor').populate('project','name code').lean()
  ]);
  const statuses = Object.fromEntries(taskCounts.map(item=>[item._id,item.count]));
  success(res,{
    role:isCeo(req.user)?'ceo':'employee',
    projects:{total:projects.length,active:projects.filter(item=>item.status==='active').length,completed:projects.filter(item=>item.status==='completed').length},
    tasks:{total:Object.values(statuses).reduce((sum,value)=>sum+value,0),done:statuses.done||0,inProgress:statuses['in-progress']||0,overdue:overdueTasks},
    hours:hoursResult[0]?.hours||0,
    averageProgress:projects.length?Math.round(projects.reduce((sum,item)=>sum+item.progress,0)/projects.length):0,
    recentUpdates
  });
}));

router.get('/projects',asyncHandler(async(req,res)=>{
  const filter = {...projectScope(req.user)};
  if (req.query.status) filter.status = String(req.query.status);
  if (req.query.priority) filter.priority = String(req.query.priority);
  if (req.query.search) filter.$text = {$search:String(req.query.search).slice(0,100)};
  const projects = await Project.find(filter).sort({updatedAt:-1})
    .populate('createdBy','name role jobTitle avatarColor').populate('members','name role jobTitle avatarColor').lean();
  const ids = projects.map(item=>item._id);
  const counts = await ProjectTask.aggregate([{$match:{project:{$in:ids}}},{$group:{_id:{project:'$project',status:'$status'},count:{$sum:1}}}]);
  const taskMap = counts.reduce((map,item)=>{
    const key=String(item._id.project);map[key]||={total:0,done:0};map[key].total+=item.count;if(item._id.status==='done')map[key].done+=item.count;return map;
  },{});
  success(res,projects.map(item=>({...item,tasks:taskMap[String(item._id)]||{total:0,done:0}})));
}));

router.post('/projects',validate(projectCreateSchema),asyncHandler(async(req,res)=>{
  const allowedMembers = isCeo(req.user) ? req.body.members : [];
  const members = [...new Set([String(req.user._id),...allowedMembers])];
  if (members.length) {
    const activeCount = await User.countDocuments({_id:{$in:members},active:true});
    if (activeCount !== members.length) throw new ApiError(422,'One or more selected team members are unavailable.');
  }
  const code = `GF-${new Date().getFullYear()}-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
  const project = await Project.create({...req.body,code,members,createdBy:req.user._id});
  await audit(req.user,'crm.project.create','Project',project._id,{code});
  await project.populate([{path:'createdBy',select:'name role jobTitle avatarColor'},{path:'members',select:'name role jobTitle avatarColor'}]);
  const projectNotice={actor:req.user._id,type:'project',severity:'success',title:'New project created',message:`${req.user.name} created ${project.name}.`,link:`/projects/${project._id}`,entityType:'Project',entityId:project._id};
  if(isCeo(req.user))await notifyUsers({...projectNotice,recipients:project.members.map(member=>member._id),exclude:[req.user._id]}).catch(err=>req.log?.error({err},'project_notification_failed'));
  else await notifyCeo(projectNotice,[req.user._id]).catch(err=>req.log?.error({err},'project_notification_failed'));
  success(res,{...project.toObject(),tasks:{total:0,done:0}},'Project created.',201);
}));

router.get('/projects/:id',asyncHandler(async(req,res)=>{
  const project = await findProject(req.params.id,req.user);
  await project.populate([{path:'createdBy',select:'name role jobTitle avatarColor email'},{path:'members',select:'name role jobTitle avatarColor email'}]);
  const [tasks,updates] = await Promise.all([
    ProjectTask.find({project:project._id}).sort({status:1,dueDate:1,createdAt:-1})
      .populate('assignedTo','name role jobTitle avatarColor').populate('createdBy','name').lean(),
    ProjectUpdate.find({project:project._id}).sort({workDate:-1,createdAt:-1})
      .populate('author','name role jobTitle avatarColor').lean()
  ]);
  success(res,{project,tasks,updates,permissions:{isCeo:isCeo(req.user),canEdit:isCeo(req.user)||String(project.createdBy._id)===String(req.user._id)}});
}));

router.patch('/projects/:id',validate(projectUpdateSchema),asyncHandler(async(req,res)=>{
  const project = await findProject(req.params.id,req.user);
  const canEdit = isCeo(req.user)||String(project.createdBy)===String(req.user._id);
  if (!canEdit) throw new ApiError(403,'Only the CEO or project creator can edit this project.');
  if (!isCeo(req.user)) {
    delete req.body.members;
    if (req.body.status==='archived') throw new ApiError(403,'Only the CEO can archive projects.');
  }
  if (isCeo(req.user) && req.body.members) {
    const assignees = await ProjectTask.distinct('assignedTo',{project:project._id});
    req.body.members = [...new Set([String(project.createdBy),...req.body.members.map(String),...assignees.map(String)])];
  }
  Object.assign(project,req.body);
  if (req.body.status==='archived') project.archivedAt=new Date();
  await project.save();
  await project.populate([{path:'createdBy',select:'name role jobTitle avatarColor email'},{path:'members',select:'name role jobTitle avatarColor email'}]);
  await audit(req.user,'crm.project.update','Project',project._id,{fields:Object.keys(req.body)});
  if(req.body.status!==undefined||req.body.progress!==undefined)await notifyUsers({recipients:project.members.map(member=>member._id),exclude:[req.user._id],actor:req.user._id,type:'project',severity:'info',title:'Project updated',message:`${project.name} is ${project.progress}% complete and currently ${project.status.replaceAll('-',' ')}.`,link:`/projects/${project._id}`,entityType:'Project',entityId:project._id}).catch(err=>req.log?.error({err},'project_update_notification_failed'));
  success(res,project,'Project updated.');
}));

router.post('/projects/:id/updates',validate(projectContributionSchema),asyncHandler(async(req,res)=>{
  const project = await findProject(req.params.id,req.user);
  const update = await ProjectUpdate.create({...req.body,project:project._id,author:req.user._id});
  await update.populate('author','name role jobTitle avatarColor');
  await audit(req.user,'crm.contribution.create','ProjectUpdate',update._id,{project:project._id,hours:update.hours});
  await notifyCeo({actor:req.user._id,type:'contribution',severity:'info',title:'New project contribution',message:`${req.user.name} logged ${update.hours}h on ${project.name}: ${update.summary}.`,link:`/projects/${project._id}`,entityType:'ProjectUpdate',entityId:update._id},[req.user._id]).catch(err=>req.log?.error({err},'contribution_notification_failed'));
  success(res,update,'Work update added.',201);
}));

router.patch('/updates/:id',validate(projectContributionSchema),asyncHandler(async(req,res)=>{
  assertId(req.params.id);
  const existing = await ProjectUpdate.findById(req.params.id);
  if (!existing) throw new ApiError(404,'Work update not found.');
  await findProject(existing.project,req.user);
  if (!isCeo(req.user)&&String(existing.author)!==String(req.user._id)) throw new ApiError(403,'You can only edit your own work updates.');
  Object.assign(existing,req.body);await existing.save();await existing.populate('author','name role jobTitle avatarColor');
  await audit(req.user,'crm.contribution.update','ProjectUpdate',existing._id);
  success(res,existing,'Work update changed.');
}));

router.delete('/updates/:id',asyncHandler(async(req,res)=>{
  assertId(req.params.id);
  const existing = await ProjectUpdate.findById(req.params.id);
  if (!existing) throw new ApiError(404,'Work update not found.');
  await findProject(existing.project,req.user);
  if (!isCeo(req.user)&&String(existing.author)!==String(req.user._id)) throw new ApiError(403,'You can only delete your own work updates.');
  await existing.deleteOne();await audit(req.user,'crm.contribution.delete','ProjectUpdate',existing._id);
  success(res,null,'Work update deleted.');
}));

router.post('/projects/:id/tasks',allowRoles('ceo','admin'),validate(projectTaskSchema),asyncHandler(async(req,res)=>{
  const project = await findProject(req.params.id,req.user);
  const assignee = await User.findOne({_id:req.body.assignedTo,active:true});
  if (!assignee) throw new ApiError(422,'Select an active team member.');
  const task = await ProjectTask.create({...req.body,project:project._id,createdBy:req.user._id,completedAt:req.body.status==='done'?new Date():undefined});
  if (!project.members.some(id=>String(id)===String(assignee._id))) {project.members.push(assignee._id);await project.save();}
  await task.populate([{path:'assignedTo',select:'name role jobTitle avatarColor'},{path:'createdBy',select:'name'}]);
  await audit(req.user,'crm.task.create','ProjectTask',task._id,{project:project._id,assignedTo:assignee._id});
  await notifyUsers({recipients:[assignee._id],exclude:[req.user._id],actor:req.user._id,type:'task',severity:'action',title:task.kind==='todo'?'New todo assigned':'New task assigned',message:`${req.user.name} assigned “${task.title}” in ${project.name}.`,link:`/projects/${project._id}`,entityType:'ProjectTask',entityId:task._id}).catch(err=>req.log?.error({err},'task_assignment_notification_failed'));
  success(res,task,'Task assigned.',201);
}));

router.get('/tasks',asyncHandler(async(req,res)=>{
  const filter = isCeo(req.user) ? {} : {assignedTo:req.user._id};
  if (req.query.status) filter.status=String(req.query.status);
  if (req.query.project) {assertId(req.query.project);filter.project=req.query.project;}
  const tasks = await ProjectTask.find(filter).sort({status:1,dueDate:1,createdAt:-1})
    .populate('project','name code status').populate('assignedTo','name role jobTitle avatarColor').populate('createdBy','name').lean();
  success(res,tasks);
}));

router.patch('/tasks/:id',validate(taskUpdateSchema),asyncHandler(async(req,res)=>{
  assertId(req.params.id);
  const task = await ProjectTask.findById(req.params.id);
  if (!task) throw new ApiError(404,'Task not found.');
  const previousStatus=task.status;const taskCreator=task.createdBy;
  await findProject(task.project,req.user);
  if (!isCeo(req.user)) {
    if (String(task.assignedTo)!==String(req.user._id)) throw new ApiError(403,'This task is not assigned to you.');
    const disallowed=Object.keys(req.body).filter(key=>key!=='status');
    if (disallowed.length) throw new ApiError(403,'Employees can update task status only.');
  }
  Object.assign(task,req.body);
  task.completedAt=task.status==='done'?(task.completedAt||new Date()):undefined;
  await task.save();await task.populate([{path:'project',select:'name code status'},{path:'assignedTo',select:'name role jobTitle avatarColor'},{path:'createdBy',select:'name'}]);
  await audit(req.user,'crm.task.update','ProjectTask',task._id,{fields:Object.keys(req.body)});
  if(req.body.status&&req.body.status!==previousStatus)await notifyUsers({recipients:[taskCreator],exclude:[req.user._id],actor:req.user._id,type:'task',severity:req.body.status==='done'?'success':'info',title:req.body.status==='done'?'Task completed':'Task status updated',message:`${req.user.name} moved “${task.title}” to ${req.body.status.replaceAll('-',' ')}.`,link:`/projects/${task.project._id}`,entityType:'ProjectTask',entityId:task._id}).catch(err=>req.log?.error({err},'task_status_notification_failed'));
  success(res,task,'Task updated.');
}));

router.delete('/tasks/:id',allowRoles('ceo','admin'),asyncHandler(async(req,res)=>{
  assertId(req.params.id);const task=await ProjectTask.findByIdAndDelete(req.params.id);
  if(!task)throw new ApiError(404,'Task not found.');await audit(req.user,'crm.task.delete','ProjectTask',task._id);success(res,null,'Task deleted.');
}));

router.get('/employees',allowRoles('ceo','admin'),asyncHandler(async(_req,res)=>{
  const employees=await User.find({role:'employee'}).select('name email role jobTitle avatarColor active lastLoginAt createdAt').sort({active:-1,name:1}).lean();
  if(!employees.length)return success(res,[]);
  const ids=employees.map(employee=>employee._id);const now=new Date();
  const [taskStats,contributionStats,projectStats]=await Promise.all([
    ProjectTask.aggregate([
      {$match:{assignedTo:{$in:ids}}},
      {$group:{_id:'$assignedTo',total:{$sum:1},done:{$sum:{$cond:[{$eq:['$status','done']},1,0]}},inProgress:{$sum:{$cond:[{$eq:['$status','in-progress']},1,0]}},review:{$sum:{$cond:[{$eq:['$status','review']},1,0]}},overdue:{$sum:{$cond:[{$and:[{$ne:['$status','done']},{$ne:['$dueDate',null]},{$lt:['$dueDate',now]}]},1,0]}},lastAssignedAt:{$max:'$createdAt'}}}
    ]),
    ProjectUpdate.aggregate([
      {$match:{author:{$in:ids}}},
      {$group:{_id:'$author',hours:{$sum:'$hours'},contributions:{$sum:1},lastContributionAt:{$max:'$workDate'}}}
    ]),
    Project.aggregate([
      {$match:{members:{$in:ids}}},{$unwind:'$members'},{$match:{members:{$in:ids}}},
      {$group:{_id:'$members',total:{$sum:1},active:{$sum:{$cond:[{$eq:['$status','active']},1,0]}},averageProgress:{$avg:'$progress'}}}
    ])
  ]);
  const byId=items=>new Map(items.map(item=>[String(item._id),item]));const tasksByEmployee=byId(taskStats);const contributionsByEmployee=byId(contributionStats);const projectsByEmployee=byId(projectStats);
  success(res,employees.map(employee=>{
    const tasks=tasksByEmployee.get(String(employee._id))||{};const contributions=contributionsByEmployee.get(String(employee._id))||{};const projects=projectsByEmployee.get(String(employee._id))||{};
    const total=tasks.total||0;const done=tasks.done||0;
    return {...employee,metrics:{tasks:{total,done,inProgress:tasks.inProgress||0,review:tasks.review||0,overdue:tasks.overdue||0,completionRate:total?Math.round(done/total*100):0,lastAssignedAt:tasks.lastAssignedAt||null},projects:{total:projects.total||0,active:projects.active||0,averageProgress:projects.total?Math.round(projects.averageProgress||0):0},contributions:{total:contributions.contributions||0,hours:contributions.hours||0,lastContributionAt:contributions.lastContributionAt||null}}};
  }));
}));

router.get('/employees/:id',allowRoles('ceo','admin'),asyncHandler(async(req,res)=>{
  assertId(req.params.id);
  const employee=await User.findOne({_id:req.params.id,role:'employee'}).select('name email role jobTitle avatarColor active lastLoginAt createdAt updatedAt').lean();
  if(!employee)throw new ApiError(404,'Employee not found.');
  const [tasks,contributions,projects,activity]=await Promise.all([
    ProjectTask.find({assignedTo:employee._id}).sort({status:1,dueDate:1,createdAt:-1}).populate('project','name code status progress').populate('createdBy','name').lean(),
    ProjectUpdate.find({author:employee._id}).sort({workDate:-1,createdAt:-1}).populate('project','name code status').lean(),
    Project.find({$or:[{members:employee._id},{createdBy:employee._id}]}).sort({status:1,updatedAt:-1}).select('name code description client status priority progress startDate dueDate members createdBy updatedAt').lean(),
    ActivityLog.find({actor:employee._id}).sort({createdAt:-1}).limit(200).select('action entityType entityId metadata createdAt').lean()
  ]);
  const now=new Date();const thirtyDaysAgo=new Date(now);thirtyDaysAgo.setDate(thirtyDaysAgo.getDate()-30);
  const taskCounts=tasks.reduce((counts,task)=>{counts[task.status]=(counts[task.status]||0)+1;return counts;},{});const totalTasks=tasks.length;const completedTasks=taskCounts.done||0;
  const overdueTasks=tasks.filter(task=>task.status!=='done'&&task.dueDate&&new Date(task.dueDate)<now).length;
  const totalHours=contributions.reduce((sum,item)=>sum+(item.hours||0),0);const last30Hours=contributions.filter(item=>new Date(item.workDate)>=thirtyDaysAgo).reduce((sum,item)=>sum+(item.hours||0),0);
  const categories=contributions.reduce((items,item)=>{items[item.category]=(items[item.category]||0)+(item.hours||0);return items;},{});
  const activeProjects=projects.filter(project=>project.status==='active').length;const averageProgress=projects.length?Math.round(projects.reduce((sum,project)=>sum+(project.progress||0),0)/projects.length):0;
  success(res,{employee,metrics:{tasks:{total:totalTasks,done:completedTasks,todo:taskCounts.todo||0,inProgress:taskCounts['in-progress']||0,review:taskCounts.review||0,overdue:overdueTasks,completionRate:totalTasks?Math.round(completedTasks/totalTasks*100):0},contributions:{total:contributions.length,hours:totalHours,last30Hours,categories,lastContributionAt:contributions[0]?.workDate||null},projects:{total:projects.length,active:activeProjects,averageProgress}},tasks,contributions,projects,activity});
}));

router.get('/team',asyncHandler(async(_req,res)=>{
  const users=await User.find({role:{$in:['ceo','employee','admin']}}).select('name email role jobTitle avatarColor active lastLoginAt createdAt').sort({active:-1,name:1}).lean();
  success(res,users.map(user=>({...user,role:user.role==='admin'?'ceo':user.role})));
}));

router.post('/team',allowRoles('ceo','admin'),validate(teamMemberSchema),asyncHandler(async(req,res)=>{
  const {password,...profile}=req.body;const passwordHash=await User.hashPassword(password);
  const user=await User.create({...profile,email:profile.email.toLowerCase(),passwordHash});
  await audit(req.user,'crm.team.create','AdminUser',user._id,{role:user.role});
  await notifyUsers({recipients:[user._id],actor:req.user._id,type:'team',severity:'success',title:'Welcome to GenerationsFix CRM',message:`Your ${user.role} workspace is ready. Projects and assignments will appear here.`,link:'/',entityType:'AdminUser',entityId:user._id}).catch(err=>req.log?.error({err},'team_welcome_notification_failed'));
  success(res,{id:user.id,name:user.name,email:user.email,role:user.role,jobTitle:user.jobTitle,active:user.active},'Team member created.',201);
}));

router.patch('/team/:id',allowRoles('ceo','admin'),validate(teamMemberUpdateSchema),asyncHandler(async(req,res)=>{
  assertId(req.params.id);
  if(String(req.params.id)===String(req.user._id)&&req.body.active===false)throw new ApiError(422,'You cannot deactivate your own account.');
  const user=await User.findByIdAndUpdate(req.params.id,req.body,{new:true,runValidators:true}).select('name email role jobTitle avatarColor active lastLoginAt');
  if(!user)throw new ApiError(404,'Team member not found.');await audit(req.user,'crm.team.update','AdminUser',user._id,{fields:Object.keys(req.body)});success(res,user,'Team member updated.');
}));

export default router;

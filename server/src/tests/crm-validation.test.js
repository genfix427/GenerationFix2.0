import { describe, expect, it } from 'vitest';
import { contactMessageUpdateSchema, projectContributionSchema, projectCreateSchema, projectTaskSchema, subscriberUpdateSchema, teamMemberSchema } from '../validators/schemas.js';

describe('CRM validation', () => {
  it('accepts a complete project', () => {
    const result = projectCreateSchema.safeParse({
      name:'Client growth platform',description:'A coordinated website and acquisition launch.',
      client:{name:'Coastal Health',email:'hello@coastal.example',phone:''},status:'active',priority:'high',
      startDate:'2026-12-04',dueDate:'2027-02-01',budget:25000,progress:10,tags:['website'],members:[]
    });
    expect(result.success).toBe(true);
  });

  it('requires a dated and meaningful contribution', () => {
    expect(projectContributionSchema.safeParse({workDate:'',summary:'x',details:'',hours:25}).success).toBe(false);
  });

  it('requires a valid assignee for tasks', () => {
    expect(projectTaskSchema.safeParse({title:'Prepare launch plan',assignedTo:'invalid'}).success).toBe(false);
  });

  it('requires secure credentials for a team member', () => {
    expect(teamMemberSchema.safeParse({name:'Avery Stone',email:'avery@example.com',password:'short',jobTitle:'Designer',role:'employee'}).success).toBe(false);
  });

  it('accepts valid contact inbox and newsletter management changes', () => {
    expect(contactMessageUpdateSchema.safeParse({status:'read',notes:'Followed up by email.'}).success).toBe(true);
    expect(subscriberUpdateSchema.safeParse({status:'subscribed',segments:['monthly digest']}).success).toBe(true);
  });
});

import { render, screen } from '@testing-library/react';
import { MemoryRouter, Outlet, Route, Routes } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { api } from '../lib';
import EmployeeDetail from './EmployeeDetail';
import Employees from './Employees';

vi.mock('../lib', () => ({
  api:{ get:vi.fn() },
  formatDate:value=>value ? 'Dec 6, 2026' : 'None',
  initials:name=>String(name || 'GF').split(/\s+/).slice(0,2).map(part=>part[0]).join('').toUpperCase()
}));

const employee={_id:'employee-1',name:'Avery Stone',email:'avery@example.com',role:'employee',jobTitle:'Frontend developer',active:true,metrics:{tasks:{total:8,done:6,inProgress:1,review:1,overdue:0,completionRate:75},projects:{total:3,active:2,averageProgress:60},contributions:{total:4,hours:18,lastContributionAt:'2026-12-06'}}};

describe('Employee performance', () => {
  beforeEach(() => api.get.mockReset());

  it('renders the CEO employee directory with delivery metrics', async () => {
    api.get.mockResolvedValue({data:{data:[employee]}});
    render(<MemoryRouter initialEntries={['/employees']}><Routes><Route element={<Outlet context={{isCeo:true}}/>}><Route path="/employees" element={<Employees/>}/></Route></Routes></MemoryRouter>);
    expect(await screen.findByText('Avery Stone')).toBeInTheDocument();
    expect(screen.getAllByText('75%').length).toBeGreaterThan(0);
    expect(screen.getByText('18.0h')).toBeInTheDocument();
    expect(screen.getByText('View employee profile')).toBeInTheDocument();
  });

  it('renders complete employee task and contribution navigation', async () => {
    api.get.mockResolvedValue({data:{data:{
      employee:{...employee,createdAt:'2026-01-01',lastLoginAt:'2026-12-06'},
      metrics:{tasks:{total:1,done:1,todo:0,inProgress:0,review:0,overdue:0,completionRate:100},contributions:{total:1,hours:3,last30Hours:3,categories:{development:3},lastContributionAt:'2026-12-06'},projects:{total:1,active:1,averageProgress:80}},
      tasks:[{_id:'task-1',kind:'task',title:'Ship employee view',description:'Complete the UI',priority:'high',status:'done',completedAt:'2026-12-06',project:{_id:'project-1',name:'CRM',code:'GF-CRM'}}],
      contributions:[{_id:'update-1',summary:'Built employee profile',details:'Implemented the complete view.',hours:3,category:'development',workDate:'2026-12-06',project:{_id:'project-1',name:'CRM',code:'GF-CRM'}}],
      projects:[{_id:'project-1',name:'CRM',code:'GF-CRM',status:'active',priority:'high',progress:80}],activity:[]
    }}});
    render(<MemoryRouter initialEntries={['/employees/employee-1']}><Routes><Route element={<Outlet context={{isCeo:true}}/>}><Route path="/employees/:id" element={<EmployeeDetail/>}/></Route></Routes></MemoryRouter>);
    expect(await screen.findByRole('heading',{name:'Avery Stone'})).toBeInTheDocument();
    expect(screen.getByText('Ship employee view')).toBeInTheDocument();
    expect(screen.getByRole('button',{name:/Contribution log/})).toBeInTheDocument();
    expect(screen.getByRole('button',{name:/CRM activity/})).toBeInTheDocument();
  });
});

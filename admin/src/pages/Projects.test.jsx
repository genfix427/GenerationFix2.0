import { render, screen } from '@testing-library/react';
import { MemoryRouter, Outlet, Route, Routes } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { api } from '../lib';
import Projects from './Projects';

vi.mock('../lib', () => ({
  api:{ get:vi.fn() },
  formatDate:()=>'No target date'
}));

describe('Projects', () => {
  beforeEach(() => {
    api.get.mockImplementation(url => Promise.resolve({data:{data:url.endsWith('/projects') ? [{
      _id:'project-1',name:'Legacy project',code:'GF-2026-ABC123',status:'active',progress:0,members:[]
    }] : []}}));
  });

  it('renders project records that do not yet include task totals', async () => {
    render(<MemoryRouter initialEntries={['/projects']}><Routes>
      <Route element={<Outlet context={{isCeo:true}}/>}><Route path="/projects" element={<Projects/>}/></Route>
    </Routes></MemoryRouter>);

    expect(await screen.findByText('Legacy project')).toBeInTheDocument();
    expect(screen.getByText('0/0 tasks done')).toBeInTheDocument();
  });
});

import { render,screen,waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach,describe,expect,it,vi } from 'vitest';
import Blog from './Blog';
import { api } from '../lib';

vi.mock('../lib',()=>({api:{get:vi.fn()}}));

const livePost={_id:'post-1',slug:'miami-growth-guide',title:'A Miami Growth Guide',excerpt:'Useful advice for growing a Miami business with a clear and measurable digital strategy.',category:'Strategy',readingMinutes:4,featuredImage:{url:'/images/growth-system.webp',alt:'Marketing performance dashboard',width:1600,height:900}};

describe('Blog',()=>{
  beforeEach(()=>vi.clearAllMocks());
  it('refreshes an empty prerendered list from the live API',async()=>{api.get.mockResolvedValue({data:{data:[livePost]}});render(<MemoryRouter><Blog initialPosts={[]}/></MemoryRouter>);expect(await screen.findByRole('heading',{name:livePost.title})).toBeInTheDocument();expect(api.get).toHaveBeenCalledWith('/blog');});
  it('keeps prerendered articles if live revalidation fails',async()=>{api.get.mockRejectedValue(new Error('offline'));render(<MemoryRouter><Blog initialPosts={[livePost]}/></MemoryRouter>);expect(screen.getByRole('heading',{name:livePost.title})).toBeInTheDocument();await waitFor(()=>expect(api.get).toHaveBeenCalledWith('/blog'));expect(screen.getByRole('heading',{name:livePost.title})).toBeInTheDocument();});
});

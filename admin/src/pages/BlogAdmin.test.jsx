import { fireEvent,render,screen,waitFor } from '@testing-library/react';
import { MemoryRouter,Outlet,Route,Routes } from 'react-router-dom';
import { beforeEach,describe,expect,it,vi } from 'vitest';
import { api } from '../lib';
import BlogAdmin,{ blogPayload,blogSeoChecks } from './BlogAdmin';

vi.mock('../lib',()=>({api:{get:vi.fn(),put:vi.fn(),post:vi.fn(),delete:vi.fn()},formatDate:()=> 'Dec 14, 2026'}));

const complete={slug:'miami-seo-guide',excerpt:'A detailed guide for Miami businesses that want better local visibility, qualified traffic, and measurable organic growth.',content:'<p>Introduction</p><h2>Build the right foundation</h2><p>Useful guidance.</p>',featuredImage:{url:'/images/guide.webp',alt:'Miami business team reviewing an SEO strategy',width:1600,height:900},seo:{title:'Miami SEO Guide for Sustainable Local Growth',description:'A practical guide to improving local search visibility with useful content, stronger location signals, technical foundations, and measurable SEO work.',focusKeyword:'Miami SEO'}};

describe('blog SEO publishing checks',()=>{
  it('passes a complete article',()=>expect(blogSeoChecks(complete).every(([,passed])=>passed)).toBe(true));
  it('flags incomplete SEO fields',()=>{const checks=Object.fromEntries(blogSeoChecks({...complete,seo:{title:'Short',description:'Short',focusKeyword:''},featuredImage:{url:'',alt:'',width:'',height:''}}));expect(checks['SEO title is 30–60 characters']).toBe(false);expect(checks['Featured image dimensions are set']).toBe(false);expect(checks['Focus topic is defined']).toBe(false);});
});

describe('blog editing',()=>{
  const article={...complete,_id:'blog-1',title:'Miami SEO Guide for Business Owners',category:'SEO',status:'published',updatedAt:'2026-12-14',seo:{...complete.seo,keywords:['local SEO Miami']},author:{_id:'admin-1',name:'CEO'},readingMinutes:4};
  beforeEach(()=>{vi.clearAllMocks();api.get.mockResolvedValue({data:{data:[article]}});});
  it('submits only editable fields to the update endpoint',async()=>{api.put.mockResolvedValue({data:{data:{...article,title:'Updated Miami SEO Guide'}}});render(<MemoryRouter initialEntries={['/blog']}><Routes><Route element={<Outlet context={{isCeo:true}}/>}><Route path="/blog" element={<BlogAdmin/>}/></Route></Routes></MemoryRouter>);expect(await screen.findByText(article.title)).toBeInTheDocument();fireEvent.click(screen.getByRole('button',{name:'Edit'}));fireEvent.change(screen.getByDisplayValue(article.title),{target:{value:'Updated Miami SEO Guide'}});fireEvent.click(screen.getByRole('button',{name:'Save changes'}));await waitFor(()=>expect(api.put).toHaveBeenCalled());const[url,payload]=api.put.mock.calls[0];expect(url).toBe('/admin/blog/blog-1');expect(payload.title).toBe('Updated Miami SEO Guide');expect(payload).not.toHaveProperty('_id');expect(payload).not.toHaveProperty('author');});
  it('normalizes keyword text and keeps image dimensions',()=>{const payload=blogPayload({...article,keywordsText:'Miami SEO, local growth'});expect(payload.seo.keywords).toEqual(['Miami SEO','local growth']);expect(payload.featuredImage.width).toBe(1600);expect(Object.keys(payload).sort()).toEqual(['category','content','excerpt','featuredImage','seo','slug','status','title'].sort());});
});

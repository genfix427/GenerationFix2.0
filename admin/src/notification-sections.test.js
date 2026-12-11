import { describe,expect,it } from 'vitest';
import { decrementSectionCount,sectionForNotification,sectionForPath } from './notification-sections';

describe('notification sidebar badges',()=>{
  it('maps notifications and detail pages to sidebar tabs',()=>{
    expect(sectionForNotification({type:'enquiry',link:'/enquiries'})).toBe('/enquiries');
    expect(sectionForNotification({type:'task',link:'/projects/abc'})).toBe('/tasks');
    expect(sectionForPath('/projects/abc')).toBe('/projects');
  });

  it('removes empty badge counts',()=>{
    expect(decrementSectionCount({'/enquiries':2},'/enquiries')).toEqual({'/enquiries':1});
    expect(decrementSectionCount({'/enquiries':1},'/enquiries')).toEqual({});
  });
});

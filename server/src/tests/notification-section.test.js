import { describe,expect,it } from 'vitest';
import { normalizeNotificationSection,notificationSection,notificationSectionCounts } from '../utils/notificationSection.js';

describe('notification sidebar sections',()=>{
  it('groups detail links under their parent tab',()=>{
    expect(normalizeNotificationSection('/projects/abc')).toBe('/projects');
    expect(notificationSection({type:'enquiry',link:'/enquiries'})).toBe('/enquiries');
    expect(notificationSection({type:'task',link:'/projects/abc'})).toBe('/tasks');
  });

  it('creates independent unread counts for each sidebar tab',()=>{
    expect(notificationSectionCounts([
      {type:'enquiry',link:'/enquiries'},
      {type:'enquiry',link:'/enquiries'},
      {type:'contact',link:'/contacts'},
      {type:'task',link:'/projects/abc'}
    ])).toEqual({'/enquiries':2,'/contacts':1,'/tasks':1});
  });
});

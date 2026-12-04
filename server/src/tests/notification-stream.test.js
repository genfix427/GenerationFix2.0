import { describe,expect,it,vi } from 'vitest';
import { attachNotificationStream,publishNotificationEvent } from '../services/notificationService.js';

describe('notification event stream',()=>{
  it('delivers a named event only while the recipient is connected',()=>{
    const response={write:vi.fn()};
    const cleanup=attachNotificationStream('user-1',response);

    publishNotificationEvent('user-1','notification',{_id:'notice-1',title:'New task'});

    expect(response.write).toHaveBeenCalledTimes(1);
    expect(response.write.mock.calls[0][0]).toContain('event: notification');
    expect(response.write.mock.calls[0][0]).toContain('"_id":"notice-1"');

    cleanup();
    publishNotificationEvent('user-1','notification',{_id:'notice-2'});
    expect(response.write).toHaveBeenCalledTimes(1);
  });
});

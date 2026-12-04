import { fireEvent,render,screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe,expect,it,vi } from 'vitest';
import NotificationPanel from './NotificationPanel';

const item={_id:'notice-1',type:'task',severity:'action',title:'New task assigned',message:'Review the launch plan.',link:'/projects/1',createdAt:new Date().toISOString(),readAt:null};

describe('NotificationPanel',()=>{
  it('renders unread activity and supports mark-all and item actions',()=>{
    const onRead=vi.fn();const onReadAll=vi.fn();const onClose=vi.fn();
    render(<MemoryRouter><NotificationPanel open items={[item]} unread={1} status="online" onClose={onClose} onRead={onRead} onReadAll={onReadAll}/></MemoryRouter>);

    expect(screen.getByText('1 unread')).toBeInTheDocument();
    expect(screen.getByText('New task assigned')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button',{name:/mark all as read/i}));
    expect(onReadAll).toHaveBeenCalledOnce();
    fireEvent.click(screen.getByRole('link',{name:/new task assigned/i}));
    expect(onRead).toHaveBeenCalledWith(item);
    expect(onClose).toHaveBeenCalled();
  });
});

import { afterEach,describe,expect,it,vi } from 'vitest';
import { env } from '../config/env.js';
import { sendSubscriptionEmail } from '../services/emailService.js';

const original={apiKey:env.BREVO_API_KEY,fromName:env.MAIL_FROM_NAME,fromAddress:env.MAIL_FROM_ADDRESS};
afterEach(()=>{
  env.BREVO_API_KEY=original.apiKey;
  env.MAIL_FROM_NAME=original.fromName;
  env.MAIL_FROM_ADDRESS=original.fromAddress;
  vi.unstubAllGlobals();
});

describe('transactional email delivery',()=>{
  it('uses the Brevo HTTPS API when an API key is configured',async()=>{
    env.BREVO_API_KEY='test-api-key';
    env.MAIL_FROM_NAME='GenerationsFix';
    env.MAIL_FROM_ADDRESS='hello@generationsfix.com';
    const fetchMock=vi.fn().mockResolvedValue(new Response(JSON.stringify({messageId:'message-1'}),{status:201,headers:{'content-type':'application/json'}}));
    vi.stubGlobal('fetch',fetchMock);

    await sendSubscriptionEmail({email:'subscriber@example.com'});

    expect(fetchMock).toHaveBeenCalledOnce();
    const [url,request]=fetchMock.mock.calls[0];
    expect(url).toBe('https://api.brevo.com/v3/smtp/email');
    expect(request.headers['api-key']).toBe('test-api-key');
    const body=JSON.parse(request.body);
    expect(body.sender.email).toBe('hello@generationsfix.com');
    expect(body.to).toEqual([{email:'subscriber@example.com'}]);
  });
});

import { Logger } from '@nestjs/common';

import type { Env } from '../../core/config/env.js';
import { SmsClient } from './sms.client.js';

const client = (smsApiKey = 'sm_test'): SmsClient => new SmsClient({ smsApiKey } as unknown as Env);

describe('SmsClient', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('is off without an API key', () => {
    expect(client('').isEnabled).toBe(false);
    expect(client().isEnabled).toBe(true);
  });

  it('posts the code StartMessaging expects, with the key in X-API-Key', async () => {
    const fetch = vi.fn(async () => new Response('{"success":true,"data":{"status":"sent"}}', { status: 201 }));
    vi.stubGlobal('fetch', fetch);
    await client().sendOtp('+919000000001', '123456');
    const [url, init] = fetch.mock.calls[0] as unknown as [string, { headers: Record<string, string>; body: string }];
    expect(url).toBe('https://api.startmessaging.com/otp/send');
    expect(init.headers['x-api-key']).toBe('sm_test');
    expect(JSON.parse(init.body)).toEqual({ phoneNumber: '+919000000001', variables: { otp: '123456' } });
  });

  it('a refused or failed send is a 503', async () => {
    vi.spyOn(Logger.prototype, 'warn').mockImplementation(() => undefined);
    vi.stubGlobal('fetch', vi.fn(async () => new Response('{"success":false,"message":"Insufficient balance"}', { status: 402 })));
    await expect(client().sendOtp('+919000000001', '123456')).rejects.toMatchObject({ status: 503 });
    vi.stubGlobal('fetch', vi.fn(async () => Promise.reject(new Error('timeout'))));
    await expect(client().sendOtp('+919000000001', '123456')).rejects.toMatchObject({ status: 503 });
  });
});

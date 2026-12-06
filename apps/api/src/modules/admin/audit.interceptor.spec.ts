import { AuditInterceptor } from './audit.interceptor.js';

describe('AuditInterceptor.trim', () => {
  it('never stores a password, and counts long arrays', () => {
    const cells = Array.from({ length: 25 }, (_, i) => `c${i}`);
    expect(AuditInterceptor.trim({ email: 'a@b.in', password: 'secret123', currentPassword: 'old', newPassword: 'new', cells, name: 'Selvi' })).toEqual({
      email: 'a@b.in',
      password: '[hidden]',
      currentPassword: '[hidden]',
      newPassword: '[hidden]',
      cells: '[25 items]',
      name: 'Selvi',
    });
    expect(AuditInterceptor.trim(undefined)).toBeNull();
  });
});

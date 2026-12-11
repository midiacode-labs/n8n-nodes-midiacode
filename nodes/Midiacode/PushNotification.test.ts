/* eslint-disable @typescript-eslint/no-explicit-any */
import { validatePushShortCode } from './PushNotification';

const ctx = { getNode: () => ({ name: 'Midiacode' }) } as any;
const run = (body: Record<string, unknown>) =>
    validatePushShortCode.call(ctx, { url: '/x', body } as any);

describe('validatePushShortCode', () => {
    it.each(['abc123', '800mR5iB', 'A'])('accepts %s', async (code) => {
        const out = await run({ short_code: code });
        expect((out.body as any).short_code).toBe(code);
    });

    it('trims whitespace', async () => {
        expect(((await run({ short_code: ' abc123 ' })).body as any).short_code).toBe('abc123');
    });

    it.each(['', undefined, null])('drops empty short code (%p)', async (code) => {
        expect('short_code' in ((await run({ short_code: code })).body as any)).toBe(false);
    });

    it.each(['https://mdc.to/abc123', 'not a code', 'abc-123', 'ABCDEFGHIJK'])(
        'rejects %s',
        async (code) => {
            await expect(run({ short_code: code })).rejects.toThrow('Invalid Short Code');
        },
    );
});

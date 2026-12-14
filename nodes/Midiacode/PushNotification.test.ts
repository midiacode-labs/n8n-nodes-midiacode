/* eslint-disable @typescript-eslint/no-explicit-any */
import { validatePushShortCode } from './PushNotification';

const ctx = { getNode: () => ({ name: 'Midiacode' }), getItemIndex: () => 2 } as any;
const run = (body: Record<string, unknown>) =>
    validatePushShortCode.call(ctx, { url: '/x', body } as any);

describe('validatePushShortCode', () => {
    it.each(['abc123', '800mR5iB', 'A'])('accepts %s', async (code) => {
        const out = await run({ short_code: code });
        expect((out.body as any).short_code).toBe(code);
    });

    it('accepts a numeric short code as text', async () => {
        expect(((await run({ short_code: 123456 })).body as any).short_code).toBe('123456');
    });

    it.each([NaN, Infinity, 1.5])('rejects the number %p', async (code) => {
        await expect(run({ short_code: code })).rejects.toThrow('Invalid Short Code');
    });

    it('reports the failing item index', async () => {
        await expect(run({ short_code: 'abc-123' })).rejects.toMatchObject({
            context: { itemIndex: 2 },
        });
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

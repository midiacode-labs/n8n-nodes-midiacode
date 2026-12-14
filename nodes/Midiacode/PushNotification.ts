import { NodeOperationError } from 'n8n-workflow';
import type { IExecuteSingleFunctions, IHttpRequestOptions } from 'n8n-workflow';

export const SHORT_CODE_RE = /^[A-Za-z0-9]{1,10}$/;

/** preSend hook for Push Notification > Send: only a bare content short code may reach the API. */
export async function validatePushShortCode(
    this: IExecuteSingleFunctions,
    requestOptions: IHttpRequestOptions,
): Promise<IHttpRequestOptions> {
    const body = requestOptions.body as Record<string, unknown>;
    const raw = Number.isSafeInteger(body.short_code) ? String(body.short_code) : body.short_code;
    const shortCode = typeof raw === 'string' ? raw.trim() : raw;

    if (shortCode === undefined || shortCode === null || shortCode === '') {
        delete body.short_code;
    } else if (typeof shortCode !== 'string' || !SHORT_CODE_RE.test(shortCode)) {
        throw new NodeOperationError(
            this.getNode(),
            `Invalid Short Code "${String(shortCode)}"`,
            {
                description:
                    'Use only the content short code (up to 10 letters or digits), not a link or free text.',
                itemIndex: this.getItemIndex(),
            },
        );
    } else {
        body.short_code = shortCode;
    }
    return requestOptions;
}

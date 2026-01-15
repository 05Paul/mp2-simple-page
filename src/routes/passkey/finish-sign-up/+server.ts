import { json, fail } from '@sveltejs/kit';
import { env } from '$env/dynamic/private';
import type { RequestHandler } from './$types';

export const POST: RequestHandler = async ({ request }) => {
    const body = await request.json();

    // Example: WebAuthn credential
    const user_id = body.user_id;
    const register_public_key_credential = body.register_public_key_credential;

    const res = await fetch(`${env.API_URL}/passkey/finish-registration`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ user_id, register_public_key_credential })
    });

    if (res.ok) {

        return json({
            redirectTo: '/passkey/sign-in'
        });
    }

    return fail(401);
};

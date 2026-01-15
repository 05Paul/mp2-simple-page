import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

export const POST: RequestHandler = async ({ request }) => {
    const body = await request.json();

    // Example: WebAuthn credential
    const { credential } = body;

    // TODO:
    // - verify attestation
    // - store passkey
    // - update user state

    return json({ ok: true });
};

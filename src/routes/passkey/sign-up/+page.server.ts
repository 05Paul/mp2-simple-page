import { fail, redirect } from '@sveltejs/kit';
import { env } from '$env/dynamic/private';

function base64urlToUint8Array(base64url: string): Uint8Array {
    const padding = '='.repeat((4 - (base64url.length % 4)) % 4);
    const base64 = (base64url + padding).replace(/-/g, '+').replace(/_/g, '/');

    const raw = atob(base64);
    return Uint8Array.from(raw, (c) => c.charCodeAt(0));
}

export const actions = {
    default: async ({ request, fetch }) => {
        const data: FormData = await request.formData();
        const phase = data.get('phase');

        if (phase === 'start') {
            const name = data.get('username');
            const mail = data.get('email');

            const res = await fetch(`${env.API_URL}/passkey/start-registration`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name,
                    mail
                })
            });

            if (res.ok) {
                const text: string = await res.text();
                const data = JSON.parse(text);
                return {
                    phase: 'start',
                    data
                };
            }

        }

        if (phase === 'finish') {
            const user_id = data.get('user-id');
            const credential = JSON.parse(data.get('credential') as string);

            const res = await fetch(`${env.API_URL}/passkey/finish-registration`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    user_id,
                    register_public_key_credential: credential
                })
            });

            if (res.ok) {
                throw redirect(303, '/passkey/sign-in');
            }

        }


        return fail(400, { error: 'Bad request' });
    }
};


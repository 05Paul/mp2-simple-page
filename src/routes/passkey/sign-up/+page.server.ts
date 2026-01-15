import { fail } from '@sveltejs/kit';
import { env } from '$env/dynamic/private';

export const actions = {
    default: async ({ request, fetch }) => {
        const data: FormData = await request.formData();

        const name = data.get('username');
        const mail = data.get('email');

        const res = await fetch(`${env.API_URL}/passkey/start-registration`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, mail })
        });

        if (res.ok) {
            const text: string = await res.text();
            const data = JSON.parse(text);
            return data;
        }


        return fail(400, { error: 'Bad request' });
    }
};


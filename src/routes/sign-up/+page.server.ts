import { fail, redirect } from '@sveltejs/kit';
import { env } from '$env/dynamic/private';

export const actions = {
  default: async ({ request, fetch }) => {
    const data = await request.formData();

    const name = data.get('username');
    const mail = data.get('email');
    const password = data.get('password');

    const res = await fetch(`${env.API_URL}/sign-up`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, mail, password })
    });

    if (!res.ok) {
      return fail(400, { error: 'Bad request' });
    }

    throw redirect(303, '/sign-in');
  }
};


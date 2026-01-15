import { fail, redirect } from '@sveltejs/kit';
import { env } from '$env/dynamic/private';

export const actions = {
  default: async ({ request, fetch }) => {
    const data = await request.formData();

    const mail = data.get('email');
    const password = data.get('password');

    const res = await fetch(`${env.API_URL}/sign-in`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ mail, password })
    });

    if (!res.ok) {
      return fail(401, { error: 'Invalid credentials' });
    }

    throw redirect(303, '/dashboard');
  }
};


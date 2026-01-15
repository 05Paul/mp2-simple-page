import { json } from '@sveltejs/kit';

export async function POST({ request, fetch }) {
  const body = await request.json();

  const res = await fetch('https://127.0.0.1:8080/sign-in', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });

  return json(await res.json(), { status: res.status });
}

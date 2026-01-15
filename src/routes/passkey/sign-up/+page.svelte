<script lang="ts">
	import { enhance } from '$app/forms';
	import { goto } from '$app/navigation';

	function base64urlToUint8Array(base64url: string): Uint8Array {
		const padding = '='.repeat((4 - (base64url.length % 4)) % 4);
		const base64 = (base64url + padding).replace(/-/g, '+').replace(/_/g, '/');

		const raw = atob(base64);
		return Uint8Array.from(raw, (c) => c.charCodeAt(0));
	}
</script>

<div class="flex min-h-full justify-center px-6 py-12 lg:px-8">
	<div class="card preset-filled-surface-100-900 p-5">
		<main>
			<div class="sm:mx-auto sm:w-full sm:max-w-sm">
				<h2 class="mt-10 text-center text-2xl/9 font-bold tracking-tight">Create an account</h2>
			</div>

			<div class="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
				<form
					action="/passkey/sign-up"
					method="POST"
					class="space-y-6"
					use:enhance={({}) => {
						return async ({ result }) => {
							if (result.type === 'success') {
								const data = result.data;
								const user_id = data.user_id;

								const pk = data.creation_challenge_response.publicKey;
								pk.user.id = base64urlToUint8Array(pk.user.id);
								const cred = await navigator.credentials.create({
									publicKey: pk
								});

								const res = await fetch('/finish', {
									method: 'POST',
									headers: { 'Content-Type': 'application/json' },
									body: JSON.stringify({
										user_id: user_id,
										register_public_key_credential: cred
									})
								});

								const body = await res.json();

								if (res.ok) {
									goto(body.redirectTo);
								}
							}
						};
					}}
				>
					<div>
						<label for="username" class="label">
							<span class="label-text">Username</span>
						</label>
						<div class="mt-2">
							<input
								id="username"
								type="text"
								name="username"
								required
								autocomplete="username"
								class="input"
							/>
						</div>
					</div>

					<div>
						<label for="email" class="label">
							<span class="label-text">Email address</span>
						</label>
						<div class="mt-2">
							<input
								id="email"
								type="email"
								name="email"
								required
								autocomplete="email"
								class="input"
							/>
						</div>
					</div>

					<div>
						<button type="submit" class="btn w-full preset-filled-primary-500">Sign up</button>
					</div>
				</form>

				<p class="mt-10 text-center text-sm/6">
					Already have an account?
					<a href="/sign-in" class="anchor">Sign in</a>
				</p>
			</div>
		</main>
	</div>
</div>

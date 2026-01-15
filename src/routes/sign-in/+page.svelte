<div class="flex min-h-full justify-center px-6 py-12 lg:px-8">
	<div class="card preset-filled-surface-100-900 p-5">
		<main>
			<div class="sm:mx-auto sm:w-full sm:max-w-sm">
				<h2 class="mt-10 text-center text-2xl/9 font-bold tracking-tight">Sign in</h2>
			</div>

			<div class="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
				<form action="/sign-in" method="POST" class="space-y-6">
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
						<div class="flex items-center justify-between">
							<label for="label"><span class="label-text">Password</span></label>
						</div>
						<div class="mt-2">
							<input
								id="password"
								type="password"
								name="password"
								required
								autocomplete="current-password"
								class="input"
							/>
						</div>
					</div>

					<div>
						<button type="submit" class="btn w-full preset-filled-primary-500">Sign in</button>
					</div>
				</form>

				<p class="mt-10 text-center text-sm/6">
					No account?
					<a href="/sign-up" class="anchor">Sign up</a>
				</p>
			</div>
		</main>
	</div>
</div>

import * as cookie from 'cookie';
import type { Actions } from './$types';
import { fail, redirect } from '@sveltejs/kit';

export function load({ cookies }) {
	if (cookies.get('sid')) {
		throw redirect(303, '/va');
	}
}

export const actions = {
	default: async ({ cookies, request }) => {
		const formData = await request.formData();

		const email = formData.get('email');
		const password = formData.get('password');

		const res = await fetch('https://newsky.app/api/pilot/login', {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json'
			},
			body: JSON.stringify({
				email: email,
				password: password
			})
		});

		if (res.status == 200) {
			for (const str of res.headers.getSetCookie()) {
				const cookieParsed = cookie.parseSetCookie(str);

				cookies.set(cookieParsed.name, String(cookieParsed.value), {
					path: '/',
					expires: cookieParsed.expires,
					maxAge: cookieParsed.maxAge,
					secure: cookieParsed.secure,
					priority: cookieParsed.priority
				});
			}
			throw redirect(303, '/va');
		} else if (res.status == 401) {
			cookies.delete('sid', { path: '/' });
			throw redirect(303, '/login');
		} else {
			cookies.delete('sid', { path: '/' });
			throw redirect(303, '/login');
		}
	}
} satisfies Actions;

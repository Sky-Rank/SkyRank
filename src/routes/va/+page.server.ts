import { redirect } from '@sveltejs/kit';
import { API } from '$lib/utils/constants';

export async function load({ cookies }) {
	const res = await fetch(API.DOMAIN + API.ENPOINT.AIRLINE.MY, {
		method: 'GET',
		headers: {
			'Content-Type': 'application/json',
			Cookie: `sid=${cookies.get('sid')}`
		}
	});

	if (res.status == 200) {
		return { status: res.status, data: await res.json() };
	} else if (res.status == 401) {
		cookies.delete('sid', { path: '/' });
		throw redirect(303, '/login');
	} else {
		throw redirect(303, '/login');
	}
}

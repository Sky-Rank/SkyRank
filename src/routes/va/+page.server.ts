import { redirect } from '@sveltejs/kit';

export async function load({ cookies }) {
	const res = await fetch('https://newsky.app/api/airline/my', {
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

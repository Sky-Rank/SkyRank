import { redirect } from '@sveltejs/kit';
import { getMonthlyFlights, extractFlightsData } from '$lib/utils/index.js';
import { API } from '$lib/utils/constants';

export async function load({ cookies, params }) {
	if (cookies.get('sid')) {
		let monthlyFlights = await getMonthlyFlights(params.slug, cookies);
		let data = extractFlightsData(monthlyFlights.results);

		let user = cookies.get('user');

		return {
			user: user ? JSON.parse(user) : null,
			vaMetric: data.vaMetrics,
			pilotMetric: data.pilotsMetrics
		};
	} else {
		throw redirect(303, '/login');
	}
}

export const actions = {
	logout: async ({ cookies }) => {
		let cookie = cookies.get('sid');
		if (cookie) {
			const res = await fetch(API.DOMAIN + API.ENPOINT.PILOT.LOGOUT, {
				method: 'GET',
				headers: {
					'Content-Type': 'application/json',
					Cookie: `sid=${cookie}`
				}
			});

			if (res.status == 200) {
				cookies.delete('sid', { path: '/' });
				throw redirect(303, '/login');
			} else if (res.status == 401) {
				cookies.delete('sid', { path: '/' });
				throw redirect(303, '/login');
			} else {
				throw redirect(303, '/login');
			}
		} else {
			throw redirect(303, '/login');
		}
	}
};

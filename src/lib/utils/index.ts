import Database from 'better-sqlite3';
import { redirect, type Cookies } from '@sveltejs/kit';
import type { Root, Result } from '../../types';
import { API } from '$lib/utils/constants';

type VaFlightRequests = {
	id: string;
	data: string;
	updatedAt: string;
	createdAt: string;
};

type VaMetric = {
	title: string;
	metric: number;
};

type MetricKey = 'totalFlights' | 'totalDistance' | 'totalTime';
type PilotMetric = {
	pilotId: string;
	pilotFullName: string;
	pilotAvatar: string;
	metric: number;
};
type PilotStat = {
	pilotId: string;
	pilotFullName: string;
	pilotAvatar: string;
	totalFlights: number;
	totalDistance: number;
	totalTime: number;
};
type Metric = {
	flightsData: PilotMetric[];
	distanceData: PilotMetric[];
	hoursData: PilotMetric[];
};
type ExtractFlightsResult = {
	pilotsMetrics: Metric;
	vaMetrics: VaMetric[];
};

/**
 * Receives a list of flights and returns metrics from it
 * @param flights
 * @returns ExtractFlightsResult
 */
export function extractFlightsData(flights: Result[]): ExtractFlightsResult {
	let output: ExtractFlightsResult = {
		pilotsMetrics: {
			flightsData: [],
			distanceData: [],
			hoursData: []
		},
		vaMetrics: [
			{ title: 'Flights Flown', metric: 0 },
			{ title: 'NM Travelled', metric: 0 },
			{ title: 'Flight Hours', metric: 0 }
		]
	};

	let pilotMetrics = new Map<string, PilotStat>();

	flights.forEach((flight) => {
		//Prepare flight data to use afterwards
		const pilotId = flight.pilot._id;
		const pilotFullName = flight.pilot.fullname;
		const pilotAvatar = flight.pilot.avatar;

		// Calculate Metric only for already finished flights
		if (flight.open && flight.close) {
			// Check if pilot doesn't exists
			if (!pilotMetrics.get(pilotId)) {
				// Set new empty metric pilot
				pilotMetrics.set(pilotId, {
					pilotId,
					pilotFullName,
					pilotAvatar,
					totalFlights: 0,
					totalDistance: 0,
					totalTime: 0
				});
			}

			// Calculate pilot metrics
			const metrics = pilotMetrics.get(pilotId);
			if (metrics) {
				metrics.totalFlights++;
				metrics.totalDistance += flight.result?.totals.distance ?? 0;
				metrics.totalTime += flight.result?.totals.time ?? 0;
			}

			// Calculate va metrics
			output.vaMetrics[0].metric++;
			output.vaMetrics[1].metric += flight.result?.totals.distance ?? 0;
			output.vaMetrics[2].metric += flight.result?.totals.time ?? 0;
		}
	});

	let valuesList = Array.from(pilotMetrics.values());

	//Order By totalFlights DESC
	valuesList.sort((a: PilotStat, b: PilotStat) => b.totalFlights - a.totalFlights);
	output.pilotsMetrics.flightsData.push(...toPilotMetric(valuesList, 'totalFlights'));

	//Order By totalDistance DESC
	valuesList.sort((a: PilotStat, b: PilotStat) => b.totalDistance - a.totalDistance);
	output.pilotsMetrics.distanceData.push(...toPilotMetric(valuesList, 'totalDistance'));

	//Order By totalTime DESC
	valuesList.sort((a: PilotStat, b: PilotStat) => b.totalTime - a.totalTime);
	output.pilotsMetrics.hoursData.push(...toPilotMetric(valuesList, 'totalTime'));

	output.pilotsMetrics.hoursData.forEach((element) => {
		element.metric = Number((element.metric / 60).toFixed(1));
	});

	output.vaMetrics[2].metric = Number((output.vaMetrics[2].metric / 60).toFixed(1));

	return output;
}

/**
 * Gets Monthly Flights either from API or Storage
 * @param vaId
 * @param cookies
 * @returns Promise<Object>
 */
export async function getMonthlyFlights(vaId: String, cookies: Cookies): Promise<Root> {
	// Server Checks if theres already a response from that day for that Virtual Airliner on SQLite DB file...
	const db = new Database('database.sqlite');
	const stmt = db.prepare(`
		SELECT * FROM vaFlightRequests WHERE id = ?
	`);
	const row = stmt.get(vaId) as VaFlightRequests | undefined;

	// There's no request for that VA on that day || There's an outdated request for that VA
	if (!row || !isToday(row.updatedAt)) {
		// Server gets flights from the API for the current month

		const now = new Date();

		const firstDay = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1, 0, 0, 0, 0));
		const lastDay = new Date(
			Date.UTC(now.getUTCFullYear(), now.getUTCMonth() + 1, 0, 23, 59, 59, 999)
		);

		const res = await fetch(
			API.DOMAIN + API.ENPOINT.AIRLINE.BYDATE.START + vaId + API.ENPOINT.AIRLINE.BYDATE.END,
			{
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
					Cookie: `sid=${cookies.get('sid')}`
				},
				body: JSON.stringify({
					start: firstDay.toISOString(),
					end: lastDay.toISOString(),
					includeDeleted: false
				})
			}
		);

		if (res.status == 200) {
			let responseBody = await res.json();

			// Server updates or inserts the fetch data to SQLite DB file
			if (row) {
				// Update
				const updateRequest = db.prepare(`
					UPDATE vaFlightRequests
					SET updatedAt = @updatedAt, data = @data
					WHERE id = @id
				`);

				updateRequest.run({
					id: vaId,
					updatedAt: new Date().toISOString(),
					data: JSON.stringify(responseBody)
				});
			} else {
				// Insert
				const insertFlightRequest = db.prepare(`
					INSERT INTO vaFlightRequests (id, data, updatedAt, createdAt)
					VALUES (@id, @data, @updatedAt, @createdAt)
				`);
				insertFlightRequest.run({
					id: vaId,
					data: JSON.stringify(responseBody),
					updatedAt: new Date().toISOString(),
					createdAt: new Date().toISOString()
				});
			}

			return responseBody;
		} else if (res.status == 401) {
			throw redirect(303, '/login');
		} else {
			throw redirect(303, '/login');
		}
	} else {
		// Server gets flights from the SQLite DB file
		return JSON.parse(row.data);
	}
}

/**
 * Confirms if ISO Date given is from today or not
 * @param isoDate
 * @returns Boolean
 */
export function isToday(isoDate: string): Boolean {
	const date = new Date(isoDate);
	const now = new Date();

	return (
		date.getFullYear() === now.getFullYear() &&
		date.getMonth() === now.getMonth() &&
		date.getDate() === now.getDate()
	);
}

/**
 * Builds a PilotMetric[] out of a PilotStat[] and MetricKey given
 * @param list
 * @param stat
 * @returns PilotMetric[]
 */
export function toPilotMetric(list: PilotStat[], stat: MetricKey): PilotMetric[] {
	return list.map(({ pilotId, pilotFullName, pilotAvatar, [stat]: metric }) => ({
		pilotId,
		pilotFullName,
		pilotAvatar,
		metric
	}));
}

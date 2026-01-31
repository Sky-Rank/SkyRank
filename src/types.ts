export interface Root {
	results: Result[];
	totalResults: number;
}

export interface Result {
	_id: string;
	pilot: Pilot;
	aircraft: Aircraft;
	airline: Airline;
	deleted: boolean;
	type: string;
	flightNumber: string;
	payload: Payload;
	ofp: Ofp;
	depTime: string;
	duration: number;
	arrTime: string;
	depTimeAct?: string;
	delay: number;
	takeoffTimeAct?: string;
	durationAct?: number;
	arrTimeAct?: string;
	open?: string;
	close?: string;
	simulator: string;
	network: Network;
	version: string;
	createdAt: string;
	updatedAt: string;
	dep: Dep;
	arr: Arr;
	lastState?: LastState;
	result?: Result2;
	charter?: Charter;
	rating?: number;
}

export interface Pilot {
	_id: string;
	fullname: string;
	avatar: string;
}

export interface Aircraft {
	_id: string;
	name: string;
	cabin: Cabin;
	simBriefProfile?: string;
	airframe: Airframe;
}

export interface Cabin {
	total: number;
}

export interface Airframe {
	ident: string;
	icao: string;
	name: string;
}

export interface Airline {
	_id: string;
	icao: string;
	fullname: string;
	shortname: string;
	logo: string;
}

export interface Payload {
	pax: number;
	paxCapacity: number;
	cargo: number;
	cargoCapacity: number;
}

export interface Ofp {
	available: boolean;
}

export interface Network {
	name?: string;
	pings: number;
	pingsTotal: number;
	ratio: number;
	lastPing?: string;
}

export interface Dep {
	icao: string;
	name: string;
	city: string;
}

export interface Arr {
	icao: string;
	name: string;
	city: string;
}

export interface LastState {
	timestamp: number;
	frame: number;
	location: Location;
	speed: Speed;
}

export interface Location {
	lat: number;
	lon: number;
	alt: number;
	altAbs: number;
	agl: number;
	hdg: number;
}

export interface Speed {
	ias: number;
	tas: number;
	mach: number;
	gs: number;
	vs: number;
}

export interface Result2 {
	totals: Totals;
}

export interface Totals {
	lifespan: number;
	time: number;
	distance: number;
	directDist: number;
	fuel: number;
	expenses?: number;
	penalties?: number;
	revenue?: number;
	balance?: number;
	prices?: Prices;
	payload?: Payload2;
}

export interface Prices {
	ticketPrice: number;
	cargoUnitPrice: number;
	costScalars: CostScalars;
}

export interface CostScalars {
	timeAcceleration: number;
	dep: number;
	arr: number;
	fuel: number;
	ground: number;
}

export interface Payload2 {
	pax: number;
	cargo: number;
	paxByClass: PaxByClass;
}

export interface PaxByClass {
	F: number;
	C: number;
	Y: number;
}

export interface Charter {
	_id: string;
}

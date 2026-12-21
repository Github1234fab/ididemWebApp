// src/routes/[type_photo=intentions]/[ville]/+page.js
import { redirect } from '@sveltejs/kit';

export const prerender = false;

/** @type {import('./$types').PageLoad} */
export function load({ params }) {
	const typePhoto = (params.type_photo || '').toLowerCase();

	switch (typePhoto) {
		case 'e-photo-ants-en-ligne':
			redirect(301, '/e-photo-ants');
		case 'photo-passeport-en-ligne':
			redirect(301, '/photo-passeport-en-ligne');
		case 'photo-carte-identite-en-ligne':
			redirect(301, '/photo-carte-identite-en-ligne');
		case 'portrait-professionnel-en-ligne':
			redirect(301, '/photo?formula=casual');
		case 'photo-identite-en-ligne':
		default:
			redirect(301, '/');
	}
}

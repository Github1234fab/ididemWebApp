// src/lib/data/redirects.js
//
// Table de vérité UNIQUE des redirections 301 héritées (anciennes pages « villes »
// et anciennes intentions SEO). Règle : une ancienne URL = UN SEUL saut vers la
// page pilier nationale correspondante, sans URL intermédiaire jamais servie.
//
// Ce module remplace l'ancien `villes.js` et ses ~500 lignes de données locales
// (villesSEO / villeGenerique), devenues inutiles depuis la suppression des pages villes.

/**
 * Anciennes URL à 2 segments : /[intention]/[ville] → page pilier nationale.
 * @type {Record<string, string>}
 */
export const LEGACY_INTENTION_TARGETS = {
	'e-photo-ants-en-ligne': '/e-photo-ants',
	'photo-passeport-en-ligne': '/photo-passeport-en-ligne',
	'photo-carte-identite-en-ligne': '/photo-carte-identite-en-ligne',
	'portrait-professionnel-en-ligne': '/photo?formula=casual',
	'photo-identite-en-ligne': '/',
	'photo-titre-de-sejour-en-ligne': '/photo-titre-de-sejour',
	'photo-permis-de-conduire-en-ligne': '/photo-permis-de-conduire',
	'photo-identite-bebe-en-ligne': '/photo-identite-bebe',
	'photo-bebe-en-ligne': '/photo-identite-bebe',
	'photo-visa-en-ligne': '/photo-visa',
	'photo-carte-vitale-en-ligne': '/photo-carte-vitale',
	'application-photo-identite-en-ligne': '/application-photo-identite'
};

/**
 * Anciennes URL à UN SEUL segment (sans ville) : uniquement celles qui ne sont
 * pas des pages canoniques. `/photo-passeport-en-ligne`, `/photo-carte-identite-en-ligne`
 * ou `/photo-carte-vitale` sont des pages piliers actives et ne sont jamais redirigées.
 * @type {Record<string, string>}
 */
export const LEGACY_BARE_TARGETS = {
	'e-photo-ants-en-ligne': '/e-photo-ants',
	'photo-identite-en-ligne': '/',
	'portrait-professionnel-en-ligne': '/photo?formula=casual',
	'photo-titre-de-sejour-en-ligne': '/photo-titre-de-sejour',
	'photo-permis-de-conduire-en-ligne': '/photo-permis-de-conduire',
	'photo-identite-bebe-en-ligne': '/photo-identite-bebe',
	'photo-bebe-en-ligne': '/photo-identite-bebe',
	'photo-visa-en-ligne': '/photo-visa',
	'photo-carte-vitale-en-ligne': '/photo-carte-vitale',
	'application-photo-identite-en-ligne': '/application-photo-identite'
};

/**
 * Cible 301 (un seul saut) pour une ancienne URL /[intention]/[ville].
 * @param {string} typePhoto
 * @param {string} slugVille
 * @returns {string | null}
 */
export function getRedirectTarget(typePhoto, slugVille) {
	if (!slugVille) return null;
	return LEGACY_INTENTION_TARGETS[(typePhoto || '').toLowerCase()] ?? null;
}

/**
 * Cible 301 (un seul saut) pour une ancienne URL à un seul segment.
 * @param {string} segment
 * @returns {string | null}
 */
export function getBareRedirectTarget(segment) {
	return LEGACY_BARE_TARGETS[(segment || '').toLowerCase()] ?? null;
}

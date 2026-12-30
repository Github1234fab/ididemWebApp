import { getBareRedirectTarget, getRedirectTarget } from '$lib/data/redirects.js';

const PERMANENT_REDIRECT_CACHE = 'public, max-age=31536000, immutable';

// Routes privées / transactionnelles : jamais indexées, jamais citées par les moteurs de réponse IA
const NO_INDEX_PATHS = ['/api', '/admin', '/signer', '/photo/success', '/photo/cancel'];

/** @param {string} pathname */
function isNoIndexPath(pathname) {
	return NO_INDEX_PATHS.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`));
}

/** @param {string} location */
function permanentRedirect(location) {
	return new Response(null, {
		status: 301,
		headers: {
			Location: location,
			'Cache-Control': PERMANENT_REDIRECT_CACHE
		}
	});
}

/**
 * Ajoute l'en-tête noindex sans jamais faire échouer la requête
 * (les routes /api/* de paiement doivent rester disponibles dans tous les cas).
 * @param {Response} response
 */
function markNoIndex(response) {
	try {
		response.headers.set('X-Robots-Tag', 'noindex, follow');
	} catch {
		// En-têtes immuables (réponse servie par le CDN de l'hébergeur) : on ignore.
	}
	return response;
}

/** @type {import('@sveltejs/kit').Handle} */
export async function handle({ event, resolve }) {
	const pathname = event.url.pathname;

	// Ne jamais intercepter les requêtes API, fichiers statiques ou routes spéciales
	if (
		pathname.startsWith('/api') ||
		pathname.startsWith('/_app') ||
		pathname.startsWith('/assets') ||
		pathname.startsWith('/admin') ||
		pathname.startsWith('/signer')
	) {
		const privateResponse = await resolve(event);
		return isNoIndexPath(pathname) ? markNoIndex(privateResponse) : privateResponse;
	}

	// Nettoyer le slash final éventuel (sauf pour la racine '/')
	const cleanPath = pathname.length > 1 && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
	const parts = cleanPath.split('/').filter(Boolean);

	// Cas 1 : ancienne URL à 2 segments (ex: /e-photo-ants-en-ligne/paris)
	// Redirection 301 en UN SEUL saut vers la page pilier nationale (aucune chaîne de redirections)
	if (parts.length === 2) {
		const target = getRedirectTarget(parts[0], parts[1]);
		if (target && target !== pathname) {
			return permanentRedirect(target);
		}
	}

	// Cas 2 : ancienne intention seule sans ville (ex: /e-photo-ants-en-ligne)
	// Les slugs canoniques (/photo-passeport-en-ligne, /photo-carte-identite-en-ligne, ...) ne sont jamais redirigés.
	if (parts.length === 1) {
		const bareTarget = getBareRedirectTarget(parts[0]);
		if (bareTarget && bareTarget !== pathname) {
			return permanentRedirect(bareTarget);
		}
	}

	// Cas 3 : Trailing slash sur URL canonique (ex: /photo-identite-en-ligne/paris/)
	if (pathname.length > 1 && pathname.endsWith('/')) {
		return permanentRedirect(cleanPath);
	}

	const response = await resolve(event);
	return isNoIndexPath(pathname) ? markNoIndex(response) : response;
}

// src/lib/data/sitemap-pages.js
//
// SOURCE DE VÉRITÉ UNIQUE des URLs indexables du site.
// Consommée par :
//   - src/routes/sitemap.xml/+server.js  (sitemap XML)
//   - indexnow/index.js                  (ping IndexNow, modes --local et par défaut)
//
// Ajouter une page pilier = 1 entrée ici + 1 route + ses liens internes.

/**
 * @typedef {Object} SitemapPage
 * @property {string} path - chemin commençant par '/' ('' pour la racine)
 * @property {string} priority - priorité du sitemap (0.0 à 1.0)
 */

/** @type {SitemapPage[]} */
export const nationalPages = [
	{ path: '', priority: '1.0' },
	{ path: '/photo', priority: '0.8' },
	{ path: '/e-photo-ants', priority: '0.9' },
	{ path: '/photo-permis-de-conduire', priority: '0.9' },
	{ path: '/photo-titre-de-sejour', priority: '0.9' },
	{ path: '/photo-passeport-en-ligne', priority: '0.9' },
	{ path: '/photo-carte-identite-en-ligne', priority: '0.9' },
	{ path: '/photo-carte-vitale', priority: '0.9' },
	{ path: '/photo-visa', priority: '0.9' },
	{ path: '/application-photo-identite', priority: '0.9' },
	{ path: '/photo-identite-bebe', priority: '0.9' },
	{ path: '/garantie-conformite', priority: '0.8' }
];

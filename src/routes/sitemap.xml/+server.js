import { nationalPages } from '$lib/data/sitemap-pages.js';

export async function GET() {
	const domain = 'https://ididem.com';

	// Date de dernière mise à jour éditoriale RÉELLE (à bumper à la main).
	// Une date recalculée à chaque requête est ignorée par Google : le lastmod doit
	// correspondre à un vrai changement de contenu.
	const lastmod = '2026-12-30';
	const entries = [];

	for (const page of nationalPages) {
		entries.push({
			loc: `${domain}${page.path}`,
			priority: page.priority,
			changefreq: 'weekly'
		});
	}

	// Générer l'XML
	const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
	${entries.map(entry => `
	<url>
		<loc>${entry.loc}</loc>
		<lastmod>${lastmod}</lastmod>
		<changefreq>${entry.changefreq}</changefreq>
		<priority>${entry.priority}</priority>
	</url>`).join('')}
</urlset>`;

	return new Response(sitemap, {
		headers: {
			'Content-Type': 'application/xml',
			'Cache-Control': 'max-age=0, s-maxage=3600'
		}
	});
}

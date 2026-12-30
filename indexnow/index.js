// indexnow/index.js
// Ping IndexNow pour ididem.com (Bing, Yandex, Seznam, Naver, Yep).
// Pendant "IA" de google-indexer : ChatGPT Search et Microsoft Copilot s'appuient
// sur l'index Bing, donc être indexé sur Bing conditionne les citations IA.
//
// Usage :
//   node index.js                      -> envoie TOUTES les URLs du sitemap EN LIGNE
//   node index.js --local              -> idem, mais avec la liste du code (ignore le cache CDN)
//   node index.js <url> [<url> ...]    -> envoie uniquement les URLs passées
//   node index.js --dry-run            -> affiche le payload sans rien envoyer
//
// Prérequis : la clé doit être publiée sur https://ididem.com/<KEY>.txt
// (fichier static/<KEY>.txt déployé). Le script le vérifie avant d'envoyer.

import { nationalPages } from '../src/lib/data/sitemap-pages.js';

const HOST = 'ididem.com';
const KEY = '4f8d2a91c7b34e6fa5d18c93b7e2a6d4';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const SITEMAP_URL = `https://${HOST}/sitemap.xml`;
const ENDPOINT = 'https://api.indexnow.org/indexnow';

const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const useLocal = args.includes('--local');
const cliUrls = args.filter((arg) => arg.startsWith('http'));

/** URLs du code local (même source que le sitemap) — insensible au cache CDN. */
function getLocalUrls() {
	return nationalPages.map((page) => `https://${HOST}${page.path}`);
}

async function getUrlsFromSitemap() {
	const res = await fetch(SITEMAP_URL, { headers: { 'user-agent': 'ididem-indexnow' } });
	if (!res.ok) {
		throw new Error(`Sitemap inaccessible (${res.status}) : ${SITEMAP_URL}`);
	}
	const xml = await res.text();
	return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)]
		.map((match) => match[1].trim())
		.filter((url) => url.startsWith(`https://${HOST}`));
}

async function checkKeyFile() {
	try {
		const res = await fetch(KEY_LOCATION);
		const body = (await res.text()).trim();
		if (!res.ok || body !== KEY) {
			console.error(`La clé n'est pas correctement publiée sur ${KEY_LOCATION}`);
			console.error(`Vérifiez que static/${KEY}.txt est déployé et contient exactement la clé.`);
			process.exit(1);
		}
	} catch (err) {
		console.error(`Vérification de la clé impossible : ${err.message}`);
		process.exit(1);
	}
}

async function run() {
	/** @type {string[]} */
	let urls;

	if (cliUrls.length > 0) {
		urls = cliUrls;
	} else if (useLocal) {
		urls = getLocalUrls();
	} else {
		urls = await getUrlsFromSitemap();
		const missing = getLocalUrls().filter((url) => !urls.includes(url));
		if (missing.length > 0) {
			console.warn(`\nATTENTION : ${missing.length} URL(s) du code local absente(s) du sitemap en ligne :`);
			missing.forEach((url) => console.warn(`  - ${url}`));
			console.warn('Cause probable : déploiement pas encore fait, ou cache CDN du sitemap (s-maxage=3600).');
			console.warn('Relancez après déploiement, ou utilisez --local pour forcer la liste du code.\n');
		}
	}

	if (urls.length === 0) {
		console.error('Aucune URL à envoyer.');
		process.exit(1);
	}

	console.log(`IndexNow -> ${urls.length} URL(s) pour ${HOST}`);
	urls.forEach((url) => console.log(`  - ${url}`));

	if (dryRun) {
		console.log('\n--dry-run : rien envoyé.');
		return;
	}

	await checkKeyFile();

	const res = await fetch(ENDPOINT, {
		method: 'POST',
		headers: { 'Content-Type': 'application/json; charset=utf-8' },
		body: JSON.stringify({ host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList: urls })
	});

	// 200 = accepte, 202 = accepte (verification en cours)
	if (res.status === 200 || res.status === 202) {
		console.log(`\nOK (${res.status}) — URLs transmises à Bing, Yandex, Seznam et Naver.`);
		return;
	}

	const body = await res.text().catch(() => '');
	console.error(`\nERREUR ${res.status} : ${body}`);
	if (res.status === 403) {
		console.error('403 = clé invalide ou keyLocation non accessible.');
	}
	if (res.status === 429) {
		console.error('429 = trop de requêtes, réessayez dans quelques minutes.');
	}
	process.exit(1);
}

run().catch((err) => {
	console.error(`Échec : ${err.message}`);
	process.exit(1);
});

import { json } from '@sveltejs/kit';
import { env } from '$env/dynamic/private';

/**
 * Envoie une notification push urgente via ntfy.sh si Google Apps Script échoue.
 * @param {typeof globalThis.fetch} fetchFn
 * @param {string} title
 * @param {string} message
 */
async function sendNtfyAlert(fetchFn, title, message) {
	const ntfyChannel = env.NTFY_CHANNEL || 'ididem-calls-alerts-f2x';
	try {
		await fetchFn(`https://ntfy.sh/${ntfyChannel}`, {
			method: 'POST',
			headers: {
				'Title': title,
				'Priority': '5',
				'Tags': 'rotating_light,warning'
			},
			body: message
		});
	} catch (ntfyErr) {
		console.error('[Delivery Alert] Échec d\'envoi de l\'alerte ntfy:', ntfyErr);
	}
}

/** @type {import('./$types').RequestHandler} */
export async function POST({ request, fetch }) {
	let sessionIdForAlert = 'inconnue';
	let emailForAlert = 'inconnu';

	try {
		const { email, sessionId, delivery, address, formulaId, photoData } = await request.json();
		sessionIdForAlert = sessionId || 'inconnue';
		emailForAlert = email || 'inconnu';

		const webappUrl = env.GOOGLE_SHEET_WEBAPP_URL;
		if (!webappUrl) {
			console.warn('GOOGLE_SHEET_WEBAPP_URL is not defined in .env. Skipping Google Sheets integration.');
			await sendNtfyAlert(
				fetch,
				'IDidem - GOOGLE_SHEET_WEBAPP_URL manquante',
				`Session: ${sessionIdForAlert}\nClient: ${emailForAlert}\nImpossible d'envoyer l'alerte livraison postale.`
			);
			return json({ success: false, error: 'Google Sheet Webapp URL missing' }, { status: 500 });
		}

		console.log(`Sending delivery alert to Google Sheet: ${email} (session: ${sessionId}, formule: ${formulaId})...`);

		// Envoyer la requête au Google Apps Script Web App
		const response = await fetch(webappUrl, {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json'
			},
			body: JSON.stringify({
				action: 'send-delivery-alert',
				email,
				sessionId,
				delivery,
				address,
				formulaId,
				photoData
			})
		});

		const resultText = await response.text();
		console.log('Google Apps Script delivery response:', resultText);

		if (!response.ok || resultText.trim() !== 'SUCCESS') {
			const errorDetail = `HTTP ${response.status} - ${resultText.slice(0, 200)}`;
			console.error('[Delivery Alert] Échec Apps Script:', errorDetail);
			await sendNtfyAlert(
				fetch,
				'IDidem - ECHEC ENVOI LIVRAISON POSTALE',
				`Session: ${sessionIdForAlert}\nClient: ${emailForAlert}\nFormule: ${formulaId || 'inconnue'}\nLe script Google n'a pas confirmé l'envoi.\nDétail: ${errorDetail}`
			);
			return json({ success: false, error: errorDetail }, { status: 502 });
		}

		return json({ success: true });
	} catch (err) {
		const errorMessage = err instanceof Error ? err.message : 'Internal Server Error';
		console.error('Error sending delivery alert:', err);
		await sendNtfyAlert(
			fetch,
			'IDidem - ERREUR SERVEUR LIVRAISON',
			`Session: ${sessionIdForAlert}\nClient: ${emailForAlert}\nErreur: ${errorMessage}`
		);
		return json({ error: errorMessage }, { status: 500 });
	}
}

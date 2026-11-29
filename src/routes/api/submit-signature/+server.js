import { json } from '@sveltejs/kit';
import { env } from '$env/dynamic/private';
import { writeFileSync, mkdirSync } from 'fs';
import { join } from 'path';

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
		console.error('[Submit Signature] Échec d\'envoi de l\'alerte ntfy:', ntfyErr);
	}
}

/** @type {import('./$types').RequestHandler} */
export async function POST({ request, fetch }) {
	let sessionIdForAlert = 'inconnue';
	let emailForAlert = 'inconnu';

	try {
		const { name, email, phone, birthdate, sessionId, signatureData, photoData, coords, purpose } = await request.json();
		sessionIdForAlert = sessionId || 'inconnue';
		emailForAlert = email || 'inconnu';

		if (!name || !email || !sessionId || !signatureData) {
			return json({ error: 'Missing required fields' }, { status: 400 });
		}

		// Sauvegarder les coordonnées du tracé localement sur le serveur
		if (coords && Array.isArray(coords)) {
			try {
				const safeSessionId = sessionId.toLowerCase().replace(/[^a-z0-9_-]/g, '');
				const dirPath = join(process.cwd(), 'src', 'lib', 'server', 'data');
				mkdirSync(dirPath, { recursive: true });
				const filePath = join(dirPath, `${safeSessionId}.json`);
				writeFileSync(filePath, JSON.stringify(coords));
				console.log(`[Submit Signature] Coordonnées sauvegardées dans: ${filePath}`);
			} catch (fsErr) {
				console.error('[Submit Signature] Erreur lors de la sauvegarde des coordonnées:', fsErr);
			}
		}

		const webappUrl = env.GOOGLE_SHEET_WEBAPP_URL;
		if (!webappUrl) {
			console.warn('GOOGLE_SHEET_WEBAPP_URL is not defined in .env. Skipping Google Sheets integration.');
			await sendNtfyAlert(
				fetch,
				'IDidem - GOOGLE_SHEET_WEBAPP_URL manquante',
				`Session: ${sessionId}\nClient: ${email}\nImpossible d'envoyer la e-Photo au Google Sheet (variable d'environnement absente).`
			);
			return json({ success: false, error: 'Google Sheet Webapp URL missing' }, { status: 500 });
		}

		console.log(`[Submit Signature] Relay signature for session ${sessionId} (${email})...`);

		// Envoyer la requête au Google Apps Script Web App
		const response = await fetch(webappUrl, {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json'
			},
			body: JSON.stringify({
				action: 'submit-signature',
				name,
				email,
				phone: phone || '',
				purpose: purpose || '',
				birthdate: birthdate || '',
				sessionId,
				signatureData,
				photoData: photoData || '', // Image Base64 de la photo
				coords: coords ? JSON.stringify(coords) : '' // Tracé des coordonnées de signature
			})
		});

		const resultText = await response.text();
		console.log('[Submit Signature] Google Apps Script response:', resultText);

		// Vérifier que Apps Script a bien répondu { success: true } (et pas une erreur ou une page HTML Google)
		let parsed = null;
		try {
			parsed = JSON.parse(resultText);
		} catch {
			// Réponse non-JSON (souvent page HTML de login/erreur Google)
		}

		if (!response.ok || !parsed || !parsed.success || parsed.error) {
			const errorDetail = parsed?.error || `HTTP ${response.status} - ${resultText.slice(0, 200)}`;
			console.error('[Submit Signature] Échec Apps Script:', errorDetail);
			await sendNtfyAlert(
				fetch,
				'IDidem - ECHEC ENVOI E-PHOTO',
				`Session: ${sessionId}\nClient: ${email}\nLe script Google n'a pas confirmé l'envoi du mail.\nDétail: ${errorDetail}`
			);
			return json({ success: false, error: errorDetail }, { status: 502 });
		}

		return json({ success: true });
	} catch (err) {
		const errorMessage = err instanceof Error ? err.message : 'Internal Server Error';
		console.error('[Submit Signature] Error submitting signature:', err);
		await sendNtfyAlert(
			fetch,
			'IDidem - ERREUR SERVEUR E-PHOTO',
			`Session: ${sessionIdForAlert}\nClient: ${emailForAlert}\nErreur lors de la transmission e-Photo: ${errorMessage}`
		);
		return json({ error: errorMessage }, { status: 500 });
	}
}

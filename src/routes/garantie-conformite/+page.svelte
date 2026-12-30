<!-- src/routes/garantie-conformite/+page.svelte -->
<script>
	const faqs = [
		{
			q: "Quand suis-je débité pour une e-Photo ANTS sur ididem.com ?",
			a: "Sur ididem.com, le paiement d'une e-Photo ANTS (6,99 €) fonctionne par empreinte bancaire sécurisée (pré-autorisation Stripe). Votre carte n'est débitée qu'une fois votre photo contrôlée et votre e-Photo officielle générée par notre photographe agréé."
		},
		{
			q: "Comment fonctionne la garantie en cas de refus en mairie, préfecture ou sur l'ANTS ?",
			a: "Si une photo ou une e-Photo réalisée avec IDidem est refusée par une administration (mairie, préfecture, ANTS ou portail ANEF), il vous suffit d'envoyer un e-mail à contact@gralypho.com avec votre référence de commande et le motif du refus. Sous 24 à 48h ouvrées, nous vous proposons au choix une nouvelle prise de vue gratuite ou un remboursement intégral."
		},
		{
			q: "Qu'est-ce qui est automatique et qu'est-ce qui est vérifié par un humain ?",
			a: "Sur votre smartphone, notre outil assure le guidage biométrique (proportions du visage 32 à 36 mm selon la norme ISO/IEC 19794-5) et le détourage automatique sur fond uni réglementaire. Pour les e-Photos ANTS (permis de conduire et titre de séjour), un photographe professionnel agréé effectue en plus un contrôle humain de conformité avant d'émettre votre code officiel à 22 caractères. C'est généralement envoyé en moins d'1h en journée (4h max entre 9h et 19h, et dès 9h le lendemain matin pour les commandes de nuit)."
		},
		{
			q: "Que deviennent mes photos et ma signature après la commande ?",
			a: "Vos photos d'identité et votre signature électronique sont utilisées exclusivement pour générer votre planche ou votre code e-Photo ANTS. Elles ne sont jamais revendues à des tiers ni utilisées pour entraîner des modèles d'intelligence artificielle publics, conformément au RGPD."
		}
	];

	const jsonLd = JSON.stringify({
		'@context': 'https://schema.org',
		'@graph': [
			{
				'@type': 'BreadcrumbList',
				'itemListElement': [
					{ '@type': 'ListItem', 'position': 1, 'name': 'Accueil', 'item': 'https://ididem.com' },
					{ '@type': 'ListItem', 'position': 2, 'name': 'Garantie conformité & Traçabilité ANTS', 'item': 'https://ididem.com/garantie-conformite' }
				]
			},
			{
				'@type': 'FAQPage',
				'mainEntity': faqs.map(f => ({
					'@type': 'Question',
					'name': f.q,
					'acceptedAnswer': {
						'@type': 'Answer',
						'text': f.a
					}
				}))
			}
		]
	});
</script>

<svelte:head>
	<title>Garantie Conformité ANTS, Fonctionnement & Confidentialité | IDidem</title>
	<meta name="description" content="Découvrez comment IDidem garantit la conformité ANTS et OACI de vos photos d'identité : contrôle humain, empreinte bancaire non débitée avant validation, remboursement sous 48h et confidentialité RGPD." />
	<link rel="canonical" href="https://ididem.com/garantie-conformite" />
	<meta property="og:title" content="Garantie Conformité ANTS, Fonctionnement & Confidentialité | IDidem" />
	<meta property="og:description" content="Traçabilité ANTS, contrôle humain par photographe agréé, garantie remboursement en cas de refus administratif et protection de vos données biométriques." />
	<meta property="og:url" content="https://ididem.com/garantie-conformite" />
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content="IDidem" />
	<meta property="og:locale" content="fr_FR" />
	<meta property="og:image" content="https://ididem.com/assets/app-screenshot-1.png" />
	<meta name="twitter:card" content="summary" />
	<meta name="twitter:title" content="Garantie Conformité ANTS, Fonctionnement & Confidentialité | IDidem" />
	<meta name="twitter:image" content="https://ididem.com/assets/app-screenshot-1.png" />
	{@html `<script type="application/ld+json">${jsonLd}</script>`}
</svelte:head>

<main class="trust-page">
	<section class="trust-hero">
		<div class="container">
			<span class="trust-badge">TRANSPARENCE • CONFORMITÉ ANTS & OACI</span>
			<h1>Garantie de conformité, traçabilité ANTS et protection de vos données</h1>
			<p class="trust-lead">
				Faire une photo d'identité officielle en ligne exige une transparence totale. Voici exactement comment vos photos sont vérifiées, comment fonctionne votre paiement, et ce que nous faisons en cas de refus administratif.
			</p>
		</div>
	</section>

	<section class="trust-section">
		<div class="container">
			<div class="trust-grid">
				<!-- 1. Automatique vs Humain -->
				<article class="trust-card">
					<span class="card-step">01 • CONTRÔLE & TRAÇABILITÉ</span>
					<h2>Ce qui est automatique vs vérifié par un photographe</h2>
					<p>Nous ne nous contentons pas d'un simple filtre automatique. Chaque étape répond aux normes officielles françaises (ISO/IEC 19794-5) :</p>
					<ul>
						<li><strong>Guidage biométrique sur smartphone (automatique)</strong> : cadrage du visage entre 32 et 36 mm (70–80 % de la hauteur), alignement des yeux et essais illimités gratuits avant tout paiement.</li>
						<li><strong>Détourage et fond réglementaire (automatique)</strong> : suppression de l'arrière-plan et application d'un fond uni gris clair conforme aux exigences des mairies et préfectures (le fond blanc pur étant interdit pour les titres français).</li>
						<li><strong>Contrôle humain & délivrance du code ANTS (e-Photo)</strong> : chaque e-Photo est vérifiée manuellement par un photographe professionnel agréé (photo + signature) avant émission du code officiel à 22 caractères pour éviter tout rejet. Envoi par e-mail <strong>généralement en moins d'1h en journée</strong> <span style="font-size: 0.8rem; color: #64748b;">(4h max entre 9h et 19h, et dès 9h le lendemain matin pour les commandes de nuit)</span>.</li>
					</ul>
				</article>

				<!-- 2. Garantie & Empreinte -->
				<article class="trust-card highlight-card">
					<span class="card-step">02 • GARANTIE CONCRÈTE</span>
					<h2>Empreinte bancaire et procédure claire en cas de refus</h2>
					<p>Aucune promesse vague : nos engagements sont simples, écrits noir sur blanc et sans frais cachés.</p>
					<ul>
						<li><strong>Empreinte bancaire sécurisée (e-Photo web à 6,99 €)</strong> : sur ididem.com, Stripe place uniquement une pré-autorisation. Votre carte n'est débitée qu'après validation de votre e-Photo par notre photographe.</li>
						<li><strong>En cas de refus administratif</strong> (mairie, préfecture, ANTS ou portail ANEF) : écrivez simplement à <a href="mailto:contact@gralypho.com">contact@gralypho.com</a> en joignant votre référence de commande et le motif du refus.</li>
						<li><strong>Délai de traitement garanti (24 à 48h ouvrées)</strong> : nous vous proposons immédiatement, selon votre préférence, une <strong>nouvelle prise de vue gratuite</strong> ou un <strong>remboursement intégral</strong>.</li>
					</ul>
				</article>

				<!-- 3. Cas difficiles -->
				<article class="trust-card">
					<span class="card-step">03 • CAS PARTICULIERS</span>
					<h2>Nos recommandations pour réussir du premier coup</h2>
					<p>La majorité des rejets en administration proviennent des mêmes 4 situations. Voici comment les éviter facilement :</p>
					<ul>
						<li><strong>Lunettes</strong> : tolérées uniquement sans reflet et avec une monture fine. Pour 0 % de risque de rejet biométrique, nous recommandons de les retirer.</li>
						<li><strong>Ombres sur le visage</strong> : placez-vous face à une fenêtre en lumière naturelle du jour, sans flash direct et sans lumière latérale forte.</li>
						<li><strong>Nourrissons & bébés</strong> : allongez bébé sur le dos sur un drap clair, attendez qu'il ouvre les yeux en regardant l'objectif, sans tétine ni main visible dans le cadre.</li>
						<li><strong>Visas hors UE (USA 5×5 cm, Inde, Chine, Canada)</strong> : ces formats internationaux à fond blanc sont pris en charge sur l'application mobile IDidem (iOS & Android, traduite en 11 langues).</li>
					</ul>
				</article>

				<!-- 4. Confidentialité -->
				<article class="trust-card">
					<span class="card-step">04 • CONFIDENTIALITÉ & RGPD</span>
					<h2>Protection stricte de vos données biométriques</h2>
					<p>Une photo d'identité et une signature manuscrite sont des données sensibles. Nos règles sont strictes :</p>
					<ul>
						<li><strong>Usage strictement limité</strong> : vos photos et signatures servent uniquement à produire votre planche 35×45 mm ou votre code e-Photo ANTS.</li>
						<li><strong>Zéro revente, zéro entraînement IA</strong> : vos clichés ne sont jamais revendus, partagés à des fins publicitaires ou utilisés pour entraîner des IA publiques.</li>
						<li><strong>Paiements chiffrés</strong> : toutes les transactions sont traitées par Stripe (Web) ou par Apple / Google (Applications mobiles). IDidem ne stocke jamais vos coordonnées bancaires.</li>
					</ul>
				</article>
			</div>

			<!-- Grille tarifaire transparente -->
			<div class="pricing-recap">
				<h2>Tarifs fixes et transparents, sans abonnement</h2>
				<div class="recap-grid">
					<div class="recap-item">
						<strong>e-Photo ANTS (Permis & Titre de séjour)</strong>
						<span class="recap-price">6,99 €</span>
						<p>Code officiel à 22 caractères + signature numérique + planche PDF vérifiés par un photographe agréé. Généralement envoyé en moins d'1h en journée <span style="font-size: 0.74rem; color: #64748b;">(4h max entre 9h et 19h, et dès 9h le lendemain matin pour les commandes de nuit)</span>.</p>
					</div>
					<div class="recap-item">
						<strong>Photo Officielle (Passeport, CNI, Bébé)</strong>
						<span class="recap-price">4,99 €</span>
						<p>6 photos d'identité 35×45 mm conformes OACI disponibles immédiatement en téléchargement HD.</p>
					</div>
					<div class="recap-item">
						<strong>Portrait Professionnel (CV & LinkedIn)</strong>
						<span class="recap-price">2,99 €</span>
						<p>Portrait HD détouré avec fond de studio au choix en téléchargement immédiat.</p>
					</div>
					<div class="recap-item">
						<strong>Option impression & envoi postal</strong>
						<span class="recap-price">+2,00 €</span>
						<p>Facultatif : tirage papier photo professionnel expédié chez vous sous 24h.</p>
					</div>
				</div>
			</div>

			<!-- FAQ technique -->
			<div class="faq-block">
				<h2>Questions fréquentes sur la conformité</h2>
				<div class="faq-items">
					{#each faqs as faq}
						<div class="faq-entry">
							<h3>{faq.q}</h3>
							<p>{faq.a}</p>
						</div>
					{/each}
				</div>
			</div>

			<!-- Actions finales -->
			<div class="trust-cta-box">
				<div>
					<h3>Prêt à réaliser votre photo en toute sérénité ?</h3>
					<p>Essais illimités gratuits avant paiement. Consultez aussi nos avis clients sur Trustpilot.</p>
				</div>
				<div class="trust-cta-actions">
					<a href="/photo" class="btn-orange">Prendre ma photo maintenant →</a>
					<a href="https://fr.trustpilot.com/review/ididem.com" target="_blank" rel="noopener noreferrer" class="btn-outline">Voir nos avis Trustpilot</a>
				</div>
			</div>
		</div>
	</section>
</main>

<style>
	.trust-page {
		background: #f8fafc;
		color: #0f172a;
	}
	.container {
		max-width: 1100px;
		margin: 0 auto;
		padding: 0 1.5rem;
	}
	.trust-hero {
		background: linear-gradient(180deg, #eff6ff 0%, #f8fafc 100%);
		border-bottom: 1px solid #e2e8f0;
		padding: 4.5rem 0 3.5rem;
		text-align: center;
	}
	.trust-badge {
		display: inline-block;
		background: #dbeafe;
		color: #1e40af;
		font-size: 0.78rem;
		font-weight: 800;
		letter-spacing: 0.6px;
		padding: 0.35rem 1rem;
		border-radius: 9999px;
		margin-bottom: 1.25rem;
	}
	.trust-hero h1 {
		font-size: clamp(1.9rem, 4vw, 2.75rem);
		font-weight: 900;
		line-height: 1.18;
		max-width: 820px;
		margin: 0 auto 1.25rem;
		color: #0f172a;
	}
	.trust-lead {
		font-size: 1.1rem;
		line-height: 1.65;
		color: #475569;
		max-width: 720px;
		margin: 0 auto;
	}
	.trust-section {
		padding: 4rem 0 5rem;
	}
	.trust-grid {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		gap: 1.75rem;
		margin-bottom: 3.5rem;
	}
	.trust-card {
		background: #ffffff;
		border: 1px solid #e2e8f0;
		border-radius: 18px;
		padding: 2rem;
		box-shadow: 0 4px 16px rgba(15, 23, 42, 0.04);
		display: flex;
		flex-direction: column;
		gap: 0.85rem;
	}
	.highlight-card {
		border: 2px solid #2563eb;
		box-shadow: 0 12px 28px rgba(37, 99, 235, 0.1);
	}
	.card-step {
		font-size: 0.74rem;
		font-weight: 800;
		color: #2563eb;
		letter-spacing: 0.5px;
	}
	.trust-card h2 {
		font-size: 1.3rem;
		font-weight: 800;
		color: #0f172a;
		margin: 0;
	}
	.trust-card p {
		font-size: 0.94rem;
		line-height: 1.6;
		color: #475569;
		margin: 0;
	}
	.trust-card ul {
		list-style: none;
		padding: 0;
		margin: 0.25rem 0 0;
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}
	.trust-card li {
		font-size: 0.92rem;
		line-height: 1.55;
		color: #334155;
		padding-left: 1rem;
		border-left: 3px solid #cbd5e1;
	}
	.highlight-card li {
		border-left-color: #2563eb;
	}
	.trust-card a {
		color: #2563eb;
		font-weight: 700;
		text-decoration: underline;
	}

	/* Pricing recap */
	.pricing-recap {
		background: #ffffff;
		border: 1px solid #e2e8f0;
		border-radius: 18px;
		padding: 2.25rem;
		margin-bottom: 3.5rem;
	}
	.pricing-recap h2 {
		font-size: 1.45rem;
		font-weight: 800;
		margin: 0 0 1.5rem;
		text-align: center;
	}
	.recap-grid {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: 1.25rem;
	}
	.recap-item {
		background: #f8fafc;
		border: 1px solid #e2e8f0;
		border-radius: 14px;
		padding: 1.25rem;
		display: flex;
		flex-direction: column;
		gap: 0.4rem;
	}
	.recap-item strong {
		font-size: 0.92rem;
		color: #0f172a;
	}
	.recap-price {
		font-size: 1.45rem;
		font-weight: 900;
		color: #2563eb;
	}
	.recap-item p {
		font-size: 0.83rem;
		line-height: 1.5;
		color: #475569;
		margin: 0;
	}

	/* FAQ */
	.faq-block {
		margin-bottom: 3.5rem;
	}
	.faq-block h2 {
		font-size: 1.5rem;
		font-weight: 800;
		margin: 0 0 1.5rem;
		text-align: center;
	}
	.faq-items {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		gap: 1.25rem;
	}
	.faq-entry {
		background: #ffffff;
		border: 1px solid #e2e8f0;
		border-radius: 14px;
		padding: 1.5rem;
	}
	.faq-entry h3 {
		font-size: 1rem;
		font-weight: 800;
		color: #0f172a;
		margin: 0 0 0.5rem;
	}
	.faq-entry p {
		font-size: 0.9rem;
		line-height: 1.6;
		color: #475569;
		margin: 0;
	}

	/* CTA box */
	.trust-cta-box {
		background: #0f172a;
		color: #ffffff;
		border-radius: 18px;
		padding: 2.25rem;
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 2rem;
		flex-wrap: wrap;
	}
	.trust-cta-box h3 {
		font-size: 1.35rem;
		font-weight: 800;
		margin: 0 0 0.4rem;
		color: #ffffff;
	}
	.trust-cta-box p {
		margin: 0;
		color: #cbd5e1;
		font-size: 0.95rem;
	}
	.trust-cta-actions {
		display: flex;
		gap: 0.85rem;
		flex-wrap: wrap;
	}
	.btn-orange {
		background: #ff7a00;
		color: #ffffff;
		font-weight: 700;
		padding: 0.85rem 1.5rem;
		border-radius: 10px;
		text-decoration: none;
		transition: background 0.2s ease, transform 0.2s ease;
	}
	.btn-orange:hover {
		background: #ea580c;
		transform: translateY(-1px);
	}
	.btn-outline {
		border: 1px solid #475569;
		color: #ffffff;
		font-weight: 700;
		padding: 0.85rem 1.35rem;
		border-radius: 10px;
		text-decoration: none;
		transition: background 0.2s ease;
	}
	.btn-outline:hover {
		background: #1e293b;
	}

	@media (max-width: 900px) {
		.trust-grid,
		.faq-items {
			grid-template-columns: 1fr;
		}
		.recap-grid {
			grid-template-columns: repeat(2, 1fr);
		}
	}
	@media (max-width: 560px) {
		.recap-grid {
			grid-template-columns: 1fr;
		}
	}
</style>

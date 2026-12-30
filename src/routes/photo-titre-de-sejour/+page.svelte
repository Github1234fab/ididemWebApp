<!-- src/routes/photo-titre-de-sejour/+page.svelte -->
<script>
	import LandingNational from '$lib/components/LandingNational.svelte';

	const landingData = {
		title: "e-Photo Titre de Séjour & Photo Numérique Carte de Séjour (ANEF) | IDidem",
		description: "Faites votre e-photo titre de séjour et photo numérique pour carte de séjour en ligne sur smartphone. Numéro e-photo ANTS officiel à 22 caractères agréé ANEF et préfecture.",
		canonical: "https://ididem.com/photo-titre-de-sejour",
		badge: "E-PHOTO TITRE DE SÉJOUR & CARTE DE SÉJOUR • PORTAIL ANEF / PRÉFECTURE",
		h1: "e-Photo Titre de Séjour & Photo Numérique en Ligne (ANEF / ANTS)",
		heroSubtitle: "<strong>Photo + Signature numérique intégrée</strong> sans Photomaton : réalisez votre e-photo officielle avec <strong>code officiel ANTS</strong> 100 % accepté sur le <strong>portail ANEF</strong> (administration-etrangers-en-france.interieur.gouv.fr) et en préfecture.",
		focusFormula: /** @type {'e-photo'} */ ('e-photo'),
		purpose: /** @type {'sejour'} */ ('sejour'),
		ctaText: "Faire ma e-photo Titre de Séjour / ANEF →",
		sampleImage: "/photo_homme.png",
		sampleCaption: "e-Photo Numérique Titre & Carte de Séjour Conforme ANEF",
		specTitle: "La e-photo et photo numérique ANTS pour Titre de Séjour, Carte de Séjour et ANEF",
		specText: "Pour toute première demande ou renouvellement de titre de séjour, carte de séjour, carte de résident, passeport talent ou naturalisation, le Ministère de l'Intérieur exige une e-photo (photo numérique avec signature) certifiée ANTS accompagnée de son numéro e-photo à 22 caractères. Depuis votre smartphone, obtenez votre code photo-signature officiel sans chercher de cabine Photomaton.",
		specPoints: [
			"Code à 22 caractères 100% compatible avec le téléservice ANEF et préfectures",
			"Valable pour première demande ou renouvellement de carte de séjour",
			"Accepté par toutes les préfectures et sous-préfectures de France",
			"Signature électronique manuscrite sécurisée sur l'écran tactile",
			"Planche 4 photos d'identité certifiées 35×45mm fournie en PDF pour votre dossier",
			"Contrôle de conformité garanti par des photographes professionnels agréés"
		],
		stepsTitle: "Comment faire votre e-photo de carte de séjour sur smartphone ?",
		steps: [
			{
				num: "1",
				title: "Prenez votre photo sur votre mobile",
				desc: "Placez-vous face à la lumière naturelle avec une expression neutre. L'application IDidem vérifie la netteté et supprime automatiquement l'arrière-plan."
			},
			{
				num: "2",
				title: "Signez sur votre écran",
				desc: "Tracez votre signature manuscrite sur l'écran du smartphone pour l'intégrer à la planche sécurisée."
			},
			{
				num: "3",
				title: "Intégrez le code sur le site de l'ANEF",
				desc: "Indiquez votre code unique à 22 caractères lors du dépôt de votre dossier de carte de séjour sur administration-etrangers-en-france.interieur.gouv.fr."
			}
		],
		faqs: [
			{
				q: "Faut-il une e-photo avec code pour renouveler une carte de séjour ?",
				a: "Oui. Pour toutes les téléprocédures sur la plateforme ANEF (renouvellement de carte de séjour, changement d'adresse ou statut, passeport talent), le code e-photo ANTS à 22 caractères est obligatoire et dispense d'envoyer des photos papier."
			},
			{
				q: "Le code e-photo IDidem fonctionne-t-il sur le site de l'ANEF ?",
				a: "Oui, parfaitement. Le portail officiel ANEF est directement connecté aux serveurs de l'ANTS. Votre code photo-signature à 22 caractères émis par IDidem est reconnu immédiatement par la plateforme."
			},
			{
				q: "Puis-je utiliser cette e-photo pour un rendez-vous physique en préfecture ?",
				a: "Oui. Si votre démarche nécessite un passage physique au guichet de la préfecture, vous recevez également la planche numérique officielle à imprimer, ou vous pouvez souscrire à l'envoi postal pour la recevoir directement chez vous."
			},
			{
				q: "Le port du voile religieux est-il autorisé sur la photo de carte de séjour ?",
				a: "Selon la réglementation officielle française, la tête doit être nue sur la photo d'identité officielle : aucun couvre-chef, foulard ou turban ne doit dissimuler le visage, la racine des cheveux, les oreilles ou le menton."
			},
			{
				q: "Combien de temps le code e-photo est-il valable ?",
				a: "Le code e-photo ANTS est valable 6 mois à compter de sa génération. Vous pouvez l'utiliser dès réception pour finaliser votre dossier."
			}
		]
	};
</script>

<LandingNational {...landingData} />

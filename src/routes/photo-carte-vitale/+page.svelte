<!-- src/routes/photo-carte-vitale/+page.svelte -->
<script>
	import LandingNational from '$lib/components/LandingNational.svelte';

	const landingData = {
		title: "Photo Carte Vitale en Ligne – Photo d'Identité Ameli (CPAM) | IDidem",
		description: "Faites votre photo pour carte Vitale en ligne sur smartphone en 2 minutes. Photo d'identité 35×45 mm, fond uni clair, conforme Ameli / CPAM. 6 photos prêtes à imprimer.",
		canonical: "https://ididem.com/photo-carte-vitale",
		badge: "CARTE VITALE & AMELI • PHOTO D'IDENTITÉ OFFICIELLE 35×45 MM",
		h1: "Photo Carte Vitale en Ligne : votre photo d'identité pour Ameli (CPAM)",
		heroSubtitle: "Joignez une <strong>photo d'identité conforme 35 × 45 mm</strong> à votre demande ou renouvellement de <strong>Carte Vitale</strong> : prise de vue sur smartphone, fond uni réglementaire automatique et <strong>6 photos d'identité</strong> prêtes à imprimer en 2 minutes.",
		focusFormula: /** @type {'officielle'} */ ('officielle'),
		ctaText: "Faire ma photo pour la Carte Vitale →",
		sampleImage: "/photo_homme.png",
		sampleCaption: "Photo d'Identité Officielle pour Carte Vitale (Ameli / CPAM)",
		specTitle: "Quel format de photo pour une demande de Carte Vitale ?",
		specText: "Lors d'une première demande, d'un renouvellement ou d'une mise à jour de Carte Vitale (perte, vol, changement de situation), votre organisme d'Assurance Maladie peut demander une photo d'identité récente au format officiel 35 × 45 mm : tête nue, visage de face, expression neutre et fond uni de couleur claire. Ce sont exactement les normes que nos photographes appliquent à chaque cliché.",
		specPoints: [
			"Format officiel 35 × 45 mm, visage centré (32 à 36 mm de hauteur)",
			"Fond uni de couleur claire, sans ombre ni reflet",
			"Tête nue : front, sourcils, oreilles et menton dégagés",
			"Bouche fermée, regard face à l'objectif, tête droite",
			"6 photos d'identité haute définition (300 DPI) prêtes à imprimer",
			"Contrôle de conformité par un photographe professionnel"
		],
		stepsTitle: "Comment faire votre photo de Carte Vitale sur smartphone ?",
		steps: [
			{
				num: "1",
				title: "Prenez la photo avec votre téléphone",
				desc: "Placez-vous face à la lumière du jour, sans ombre sur le visage. Le gabarit affiché à l'écran vous aide à aligner yeux et menton au bon endroit."
			},
			{
				num: "2",
				title: "Le fond réglementaire est appliqué automatiquement",
				desc: "L'arrière-plan est supprimé puis remplacé par un fond uni de couleur claire conforme aux exigences des photos d'identité françaises."
			},
			{
				num: "3",
				title: "Imprimez vos 6 photos ou recevez-les chez vous",
				desc: "Téléchargez immédiatement le fichier haute définition à imprimer, ou choisissez l'envoi postal de vos tirages pour +2,00 €."
			}
		],
		faqs: [
			{
				q: "Quelle photo faut-il pour une demande de Carte Vitale ?",
				a: "Une photo d'identité récente au format officiel 35 × 45 mm : tête nue, visage de face, expression neutre et fond uni de couleur claire. IDidem fournit une série de 6 photos d'identité conformes, prêtes à joindre à votre demande."
			},
			{
				q: "Une photo IDidem est-elle acceptée pour Ameli (Carte Vitale) ?",
				a: "Oui. Nos photos officielles 35 × 45 mm respectent la norme ISO/IEC 19794-5 (OACI), la même que celle exigée pour les titres d'identité français. Elles conviennent pour la Carte Vitale et la Carte Vitale européenne."
			},
			{
				q: "Faut-il imprimer la photo ou un fichier numérique suffit-il ?",
				a: "Pour un dossier papier ou un formulaire à compléter, la photo doit être imprimée. Vous téléchargez un fichier haute définition (300 DPI) à imprimer vous-même, ou vous recevez vos tirages à domicile avec l'option envoi postal (+2,00 €)."
			},
			{
				q: "Faut-il un code e-photo ANTS pour la Carte Vitale ?",
				a: "Non. Le code e-photo ANTS à 22 caractères sert uniquement aux téléprocédures du permis de conduire et du titre de séjour. Pour la Carte Vitale, une photo d'identité imprimée aux bonnes dimensions suffit."
			},
			{
				q: "Combien de temps ma photo reste-t-elle valable ?",
				a: "Une photo récente, généralement de moins de 6 mois, est demandée. Votre série de 6 photos d'identité vous laisse des exemplaires de réserve pour une autre démarche."
			},
			{
				q: "Combien coûte une photo pour la Carte Vitale chez IDidem ?",
				a: "4,99 € pour la formule Photo officielle OACI : 6 photos d'identité 35 × 45 mm en téléchargement immédiat, avec l'option envoi postal des tirages à +2,00 €. Sans abonnement."
			}
		]
	};
</script>

<LandingNational {...landingData} />

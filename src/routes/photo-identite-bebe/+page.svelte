<!-- src/routes/photo-identite-bebe/+page.svelte -->
<script>
	import LandingNational from '$lib/components/LandingNational.svelte';

	const landingData = {
		title: "Photo d'Identité Nourrisson, Bébé & Nouveau-Né en Ligne | IDidem",
		description: "Faites la photo d'identité de votre nourrisson, bébé ou nouveau-né en ligne à la maison sur smartphone. Alternative sans stress au Photomaton bébé, 100% conforme passeport et CNI.",
		canonical: "https://ididem.com/photo-identite-bebe",
		badge: "PHOTO D'IDENTITÉ NOURRISSON, BÉBÉ & NOUVEAU-NÉ • SANS STRESS",
		h1: "Photo d'Identité Nourrisson, Bébé et Nouveau-Né en Ligne à la Maison",
		heroSubtitle: "Oubliez la galère du Photomaton bébé : réalisez la photo d'identité officielle de votre nourrisson ou nouveau-né tranquillement à la maison sur smartphone, avec essais illimités. 100% conforme pour passeport et carte d'identité en mairie.",
		focusFormula: /** @type {'officielle'} */ ('officielle'),
		ctaText: "Photographier mon bébé au smartphone →",
		sampleImage: "/photo_enfant.png",
		sampleCaption: "Photo d'Identité Nourrisson & Bébé Conforme 35×45mm",
		specTitle: "Comment faire une photo d'identité pour un nourrisson ou un nouveau-né sans Photomaton ?",
		specText: "Réaliser la photo d'identité d'un nourrisson ou d'un nouveau-né en cabine Photomaton est presque impossible : le siège est inadapté, le flash éblouit et fait pleurer bébé, et les mains des parents ne doivent pas apparaître. Avec IDidem, vous photographiez votre bébé allongé au calme chez vous, et notre outil supprime automatiquement le fond (drap, ombres) pour générer une planche 35×45 mm garantie acceptée en mairie.",
		specPoints: [
			"Essais illimités gratuits : prenez votre temps jusqu'au cliché parfait",
			"Bébé peut être allongé confortablement sur le dos sur un drap clair",
			"Détourage IA de pointe : supprime les plis du lit ou les ombres",
			"Suppression automatique des mains des parents si elles soutiennent la tête",
			"Conforme aux normes spécifiques tolérées pour les nourrissons",
			"Validé par des photographes professionnels spécialisés"
		],
		stepsTitle: "Comment réussir la photo de votre bébé à la maison ?",
		steps: [
			{
				num: "1",
				title: "Allongez bébé sur un drap ou dans son transat",
				desc: "Placez votre nourrisson sur le dos sous une lumière douce du jour (près d'une fenêtre, sans flash direct). Attendez qu'il regarde en l'air les yeux ouverts."
			},
			{
				num: "2",
				title: "Prenez la photo au smartphone à hauteur",
				desc: "Positionnez votre smartphone bien parallèle au visage de bébé à environ 1 mètre. Notre gabarit intelligent vous guide pour cadrer sans forcer."
			},
			{
				num: "3",
				title: "Validation et planche 6 photos prête",
				desc: "Notre outil nettoie le fond, vérifie la conformité biométrique et vous délivre la planche 35×45mm garantie acceptée en Mairie."
			}
		],
		faqs: [
			{
				q: "Comment faire une photo d'identité pour un nourrisson ou nouveau-né sans Photomaton bébé ?",
				a: "Allongez votre nourrisson ou nouveau-né sur le dos sur un drap clair, près d'une fenêtre en lumière naturelle (sans flash), et prenez la photo par-dessus avec votre smartphone. IDidem supprime automatiquement le fond et génère une planche 35×45 mm 100% conforme pour passeport et carte d'identité en mairie."
			},
			{
				q: "Quelles sont les règles spécifiques pour la photo d'identité d'un bébé ?",
				a: "Pour les bébés de moins de 1 an, les mairies tolèrent une légère inclinaison de la tête. En revanche, les yeux doivent impérativement être ouverts, la bouche fermée (sans tétine), et aucune main ou personne tierce ne doit apparaître dans le champ de la photo."
			},
			{
				q: "Peut-on utiliser le flash pour photographier un nourrisson ?",
				a: "Non, il est fortement déconseillé d'utiliser le flash, d'abord pour le confort des yeux de votre bébé, ensuite parce que le flash crée des ombres dures et des reflets qui rendent la photo non conforme. Privilégiez une pièce lumineuse en journée."
			},
			{
				q: "Les photos de bébé faites avec IDidem sont-elles acceptées en Mairie ?",
				a: "Oui, à 100%. Des milliers de parents ont obtenu le passeport ou la carte d'identité de leur nourrisson grâce à IDidem. Notre garantie 'Conforme ou Remboursé' vous protège sans condition."
			},
			{
				q: "Mon bébé a la bouche légèrement entrouverte, est-ce un motif de rejet ?",
				a: "Pour les nourrissons de quelques mois, les agents de mairie font preuve de bienveillance si la bouche est légèrement entrouverte. L'essentiel est que le regard soit bien dirigé vers l'objectif et les deux yeux parfaitement visibles."
			}
		]
	};
</script>

<LandingNational {...landingData} />

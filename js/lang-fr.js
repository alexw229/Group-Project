/*
 * French text for the Language setting in the accessibility menu (js/a11y.js).
 * Load it in <head> before js/a11y.js on every page. Works the same way as js/lang-de.js:
 * see the notes at the top of that file.
 *
 * French notes:
 *   - French puts a space before : ! ? % and units. " " is a non-breaking space, so
 *     "Région : Europe" or "15 %" never splits across two lines.
 *   - Numbers use the French format through the locale: 84 075 075 and 572,3.
 *   - Amounts in millions of tonnes use the usual abbreviation Mt, which avoids
 *     "million"/"millions" changing with the number.
 *   - Where a count could be 1, the wording avoids plural endings ("Années de données : 35").
 */
window.CF_LANGUAGES = window.CF_LANGUAGES || {};
window.CF_LANGUAGES.fr = {
	name: "Français",
	locale: "fr-FR",

	words: {
		// ---------- every page: header, navigation, search and footer ----------
		"ClimaFlo home": "Accueil ClimaFlo",
		"Main navigation": "Navigation principale",
		"Home": "Accueil",
		"Countries": "Pays",
		"Available countries": "Pays disponibles",
		"Loading countries…": "Chargement des pays…",
		"Loading countries...": "Chargement des pays…",
		"Rankings": "Classements",
		"Comparisons": "Comparaisons",
		"News": "Actualités",
		"About us": "À propos",
		"Search for a country": "Rechercher un pays",
		"Search countries...": "Rechercher un pays…",
		"Search": "Rechercher",
		"Contact us": "Nous contacter",
		"© 2026 · Group 8 · University project": "© 2026 · Groupe 8 · Projet universitaire",
		"© ClimaFlo · Group 8 · University project": "© ClimaFlo · Groupe 8 · Projet universitaire",
		"Country list unavailable. Open via Live Server.": "Liste des pays indisponible. Ouvrez le site avec Live Server.",
		"Country search unavailable.": "Recherche de pays indisponible.",
		"Search unavailable. Open via Live Server.": "Recherche indisponible. Ouvrez le site avec Live Server.",

		// ---------- accessibility menu (js/a11y.js) ----------
		"Accessibility settings": "Paramètres d’accessibilité",
		"Accessibility": "Accessibilité",
		"Colours": "Couleurs",
		"Default": "Par défaut",
		"Red-green safe": "Adapté rouge-vert",
		"Blue-yellow safe": "Adapté bleu-jaune",
		"Text size": "Taille du texte",
		"Normal text": "Texte normal",
		"Large text": "Grand texte",
		"Larger text": "Très grand texte",
		"Reading": "Lecture",
		"Easier-to-read font and spacing": "Police et espacement plus lisibles",
		"Easier-to-read font on.": "Police plus lisible activée.",
		"Easier-to-read font off.": "Police plus lisible désactivée.",
		// The English word stays next to the French so anyone can find the way back.
		"Language": "Langue / Language",
		"Reset to default": "Rétablir les réglages par défaut",
		"Settings reset to default.": "Réglages par défaut rétablis.",

		// ---------- page titles ----------
		"ClimaFlo | Explore Climate Data": "ClimaFlo | Explorer les données climatiques",
		"Flags": "Drapeaux",
		"Select a Flag to view it's country info.": "Sélectionnez un drapeau pour consulter les informations sur le pays.",
		"ClimaFlo | About Us": "ClimaFlo | À propos",
		"ClimaFlo | News": "ClimaFlo | Actualités",
		"ClimaFlo | Visual Comparisons": "ClimaFlo | Comparaisons visuelles",
		"Country Info": "Infos pays",

		// ---------- home page (Mainpage.html, js/map.js, js/newsbar.js) ----------
		"DISCOVER OUR PLANET": "DÉCOUVREZ NOTRE PLANÈTE",
		"Explore global climate data.": "Explorez les données climatiques mondiales.",
		"Select a country on the map, explore energy and emissions information, and compare how countries are changing.":
			"Sélectionnez un pays sur la carte, consultez les données sur l’énergie et les émissions, et comparez l’évolution des pays.",
		"GET STARTED": "COMMENCER",
		"Explore ClimaFlo": "Découvrir ClimaFlo",
		"Find your way around the climate and energy information in this project.":
			"Retrouvez facilement les informations sur le climat et l’énergie de ce projet.",
		"Country rankings": "Classement des pays",
		"Compare country results": "Comparer les résultats des pays",
		"Country information": "Infos par pays",
		"Explore individual profiles": "Consulter chaque fiche pays",
		"Climate stories": "Actualités climat",
		"Discover the news section": "Découvrir la rubrique actualités",
		"CLIMATE · ENERGY · EMISSIONS": "CLIMAT · ÉNERGIE · ÉMISSIONS",
		"WORLD MAP": "CARTE DU MONDE",
		"Select a country": "Sélectionnez un pays",
		"Interactive map of the world": "Carte interactive du monde",
		"Map unavailable. Use the country links in the navigation instead.":
			"Carte indisponible. Utilisez plutôt les liens vers les pays dans la navigation.",
		"Map zoom": "Zoom de la carte",
		"Zoom in on map": "Zoomer sur la carte",
		"Zoom in": "Zoomer",
		"Zoom out of map": "Dézoomer la carte",
		"Zoom out": "Dézoomer",
		"Click to view climate information": "Cliquez pour voir les données climatiques",
		"FEATURED CLIMATE STORIES": "ACTUALITÉS CLIMAT À LA UNE",
		"Climate news": "Actualités climat",
		"View all": "Tout voir",
		"Loading stories from the News page…": "Chargement des articles de la page Actualités…",
		"Latest climate news": "Dernières actualités climat",
		"carousel": "carrousel",
		"News carousel controls": "Commandes du carrousel d’actualités",
		"Previous news story": "Article précédent",
		"Previous story": "Article précédent",
		"Next news story": "Article suivant",
		"Next story": "Article suivant",
		"Pause automatic rotation": "Mettre en pause le défilement automatique",
		"Pause": "Pause",
		"Play": "Lecture",
		"Try again": "Réessayer",
		"Synced from the News page · Click a story to read the full article.":
			"Synchronisé avec la page Actualités · Cliquez sur un article pour le lire en entier.",
		"Synced from the News page every 2 minutes · Stories open on the publisher's site.":
			"Synchronisé avec la page Actualités toutes les 2 minutes · Les articles s’ouvrent sur le site de l’éditeur.",
		"Could not load the News page. Run the project with Live Server, then try again.":
			"Impossible de charger la page Actualités. Lancez le projet avec Live Server, puis réessayez.",
		"Showing previously loaded stories. News page temporarily unavailable.":
			"Affichage des articles chargés précédemment. La page Actualités est temporairement indisponible.",
		"Read on News page": "Lire sur la page Actualités",
		"Read on the original site": "Lire sur le site d’origine (en anglais)",
		"Climate news illustration": "Illustration d’actualité climatique",
		"Illustrative image": "Image d’illustration",

		// ---------- news page (newspage.html) ----------
		"CLIMAFLO NEWS": "ACTUALITÉS CLIMAFLO",
		"Climate news and updates": "Actualités et nouvelles du climat",
		"Recent climate and energy stories from trusted sources. Each story links to the original article, which opens in a new tab. The homepage carousel shows the same stories.":
			"Des articles récents sur le climat et l’énergie, issus de sources fiables. Chaque article renvoie à l’article original en anglais, qui s’ouvre dans un nouvel onglet. Le carrousel de la page d’accueil présente les mêmes articles.",
		"Stories selected": "Articles sélectionnés le",
		"Featured climate stories": "Actualités climat à la une",
		"Featured stories": "À la une",
		"Three stories · Links go to the original publisher": "Trois articles · Les liens mènent à l’éditeur d’origine (en anglais)",
		"(opens in a new tab)": "(s’ouvre dans un nouvel onglet)",
		"Climate science": "Science du climat",
		"Renewable energy": "Énergies renouvelables",
		"Emissions": "Émissions",
		"Solar panels": "Panneaux solaires",
		"various boats including cargo ships in body of water": "Divers bateaux, dont des cargos, sur l’eau",
		"International Energy Agency ·": "Agence internationale de l’énergie ·",
		"Arctic Sea Ice Reaches 2026 Annual Minimum Extent": "La banquise arctique atteint son étendue minimale annuelle de 2026",
		"Arctic sea ice shrank to about 4.6 million square kilometres on 12 September, tying 2008, 2010 and 2025 for the 10th-lowest minimum in the satellite record.":
			"Le 12 septembre, la banquise arctique s’est réduite à environ 4,6 millions de kilomètres carrés, à égalité avec 2008, 2010 et 2025 pour le 10e minimum le plus bas jamais relevé par satellite.",
		"The 20 lowest minimums on record have all come since 2007.": "Les 20 minimums les plus bas jamais enregistrés sont tous survenus depuis 2007.",
		"Energy security concerns spur faster renewables growth across a widening constellation of countries":
			"La sécurité énergétique accélère l’essor des renouvelables dans un nombre croissant de pays",
		"The International Energy Agency's Renewables 2026 report expects global renewable power capacity to grow by almost 4,800 GW between 2026 and 2031, nearly 60% more than in the previous six years, as countries look to secure their energy supplies.":
			"Le rapport « Renewables 2026 » de l’Agence internationale de l’énergie prévoit que la capacité mondiale de production d’électricité renouvelable augmentera de près de 4 800 GW entre 2026 et 2031, soit près de 60 % de plus qu’au cours des six années précédentes, les pays cherchant à sécuriser leur approvisionnement énergétique.",
		"Analysis: Fossil-fuel CO2 emissions set to dip in 2026 as Iran conflict hits oil use":
			"Analyse : les émissions de CO₂ d’origine fossile devraient reculer en 2026, le conflit iranien pesant sur la consommation de pétrole",
		"Global Carbon Project figures suggest fossil CO2 emissions will fall by about 0.4% in 2026, to 38.2 billion tonnes, mainly because oil use dropped.":
			"Selon les chiffres du Global Carbon Project, les émissions fossiles de CO₂ devraient baisser d’environ 0,4 % en 2026, à 38,2 milliards de tonnes, principalement en raison du recul de la consommation de pétrole.",
		"Including land-use change, total CO2 emissions are still set to reach a record 43.3 billion tonnes.":
			"En incluant les changements d’affectation des terres, les émissions totales de CO₂ devraient néanmoins atteindre le record de 43,3 milliards de tonnes.",

		// ---------- about us (Aboutus.html) ----------
		"About Us": "À propos",
		"Ice melt": "Fonte des glaces",
		"Melting icebergs in the Arctic Ocean": "Icebergs en train de fondre dans l’océan Arctique",
		"Industrial Pollution": "Pollution industrielle",
		"factory site releasing large plumes of smoke and steam into the sky": "Site industriel rejetant d’épais panaches de fumée et de vapeur dans le ciel",
		"whywedothis": "Pourquoi nous faisons cela",
		"conceptual graphic representing ESG (Environmental, Social, and Governance) investing, green finance, and sustainable technology":
			"Illustration conceptuelle de l’investissement ESG (environnemental, social et de gouvernance), de la finance verte et des technologies durables",
		"What you can do": "Ce que vous pouvez faire",
		"Why we do this": "Pourquoi nous faisons cela",
		"Meet the Team": "L’équipe",
		"Role: Frontend Developer/ Project Manager": "Rôle : développement front-end / chef de projet",
		"Role: Frontend Developer": "Rôle : développement front-end",
		"Role: Backend Developer": "Rôle : développement back-end",
		"Role: Database Developer": "Rôle : développement de la base de données",
		"Role: Documentation": "Rôle : documentation",
		"Partial Role: Backend Developer": "Rôle secondaire : développement back-end",
		"Partial Role: Frontend Developer": "Rôle secondaire : développement front-end",
		"Welcome!": "Bienvenue !",
		"Our mission is to make global climate data clear, accessible, and meaningful for everyone.":
			"Notre mission est de rendre les données climatiques mondiales claires, accessibles et utiles pour tous.",
		"Unlike Traditional Websites where information is all clsutred within a small section and tones of writing just to confuse the user , we focus on providing a user-friendly experience that allows you to explore climate information without needing to be a data expert.":
			"Contrairement aux sites traditionnels, où toutes les informations sont entassées dans un petit espace et où de longs pavés de texte ne font qu’embrouiller l’utilisateur, nous misons sur une expérience simple qui vous permet d’explorer les données climatiques sans être expert.",
		"Our platform is designed to help you understand the impact of climate change on different countries and regions, empowering you to make informed decisions and take action.Climate change affects both natural environments and human societies through widespread disruptions to global weather, ecosystems, and human health.":
			"Notre plateforme vous aide à comprendre l’impact du changement climatique sur les différents pays et régions, pour que vous puissiez prendre des décisions éclairées et agir. Le changement climatique touche à la fois les milieux naturels et les sociétés humaines, en perturbant largement la météo mondiale, les écosystèmes et la santé humaine.",
		"As global surface temperatures rise due to greenhouse gas emissions, weather patterns become increasingly erratic , causing longer heatwaves, more severe droughts, and intense rainfall events that trigger flooding.":
			"À mesure que les émissions de gaz à effet de serre font grimper les températures à la surface du globe, la météo devient de plus en plus imprévisible : canicules plus longues, sécheresses plus sévères et pluies intenses qui provoquent des inondations.",
		"Warmer ocean temperatures drive thermal expansion and accelerate the melting of glaciers and ice sheets, causing rising sea levels that threaten coastal communities and low-lying regions.":
			"Le réchauffement des océans entraîne une dilatation thermique et accélère la fonte des glaciers et des calottes glaciaires, ce qui fait monter le niveau de la mer et menace les populations côtières et les régions de faible altitude.",
		"Additionally, oceans absorb excess carbon dioxide, leading to ocean acidification that harms coral reefs and marine food chains.":
			"En outre, les océans absorbent l’excès de dioxyde de carbone, ce qui provoque leur acidification et nuit aux récifs coralliens et aux chaînes alimentaires marines.",
		"These environmental shifts destroy critical habitats, pushing many species toward extinction while threatening global food production, damaging infrastructure, and increasing risks to human health through heat stress, vector-borne diseases, and climate-induced displacement.":
			"Ces bouleversements détruisent des habitats essentiels et poussent de nombreuses espèces vers l’extinction, tout en menaçant la production alimentaire mondiale, en endommageant les infrastructures et en aggravant les risques sanitaires liés aux fortes chaleurs, aux maladies à transmission vectorielle et aux déplacements de population dus au climat.",
		"Through our platform, you can actively engage in the fight against climate change by using clear, data-driven insights to make informed decisions and drive meaningful impact.":
			"Grâce à notre plateforme, vous pouvez participer activement à la lutte contre le changement climatique en vous appuyant sur des données claires pour prendre des décisions éclairées et agir concrètement.",
		"By exploring our interactive map, you can search and filter countries by their energy consumption, carbon footprint, and climate behavior trends to discover how different regions perform.":
			"Notre carte interactive vous permet de rechercher et de filtrer les pays selon leur consommation d’énergie, leur empreinte carbone et leurs tendances climatiques, pour découvrir les performances des différentes régions.",
		"You can use our color-coded climate rating scores to easily compare sustainability efforts worldwide, helping you evaluate your own habits or make environmentally conscious decisions when traveling.":
			"Nos notes climatiques à code couleur vous permettent de comparer facilement les efforts de durabilité dans le monde, pour évaluer vos propres habitudes ou faire des choix plus respectueux de l’environnement lorsque vous voyagez.",
		"For educators, activists, journalists, and everyday citizens, our site provides accessible, up-to-date data without overwhelming complexity, giving you the clear evidence needed to hold governments accountable to their climate promises and advocate for stronger policy changes in your community.":
			"Enseignants, militants, journalistes ou simples citoyens : notre site propose des données accessibles et à jour, sans complexité inutile, pour vous donner les preuves nécessaires afin de demander des comptes aux gouvernements sur leurs engagements climatiques et de défendre des politiques plus ambitieuses près de chez vous.",
		"At ClimaFlo, we believe that understanding the global climate crisis shouldn't require a degree in data science or environmental policy.":
			"Chez ClimaFlo, nous pensons qu’il ne devrait pas être nécessaire d’avoir un diplôme en science des données ou en politique environnementale pour comprendre la crise climatique mondiale.",
		"While traditional platforms focus heavily on short-term weather forecasts or present complex, dense information that can alienate everyday users, our web application bridges this gap by transforming intricate global climate metrics into an intuitive, engaging experience.":
			"Alors que les plateformes traditionnelles se concentrent sur les prévisions météo à court terme ou présentent des informations complexes et denses qui peuvent rebuter le grand public, notre application web comble ce manque en transformant des indicateurs climatiques mondiaux complexes en une expérience intuitive et attrayante.",
		"By offering clear country-level insights, energy waste statistics, and color-coded rating scores through an interactive map and smart filtering system, we empower a diverse audience—from everyday citizens and students to activists, journalists, and policymakers—to easily explore environmental trends, understand their local impact, and hold governments accountable to their climate targets.":
			"En proposant des données claires par pays, des statistiques sur le gaspillage d’énergie et des notes à code couleur grâce à une carte interactive et à un système de filtres intelligent, nous permettons à un large public — des citoyens et étudiants aux militants, journalistes et décideurs politiques — d’explorer facilement les tendances environnementales, d’en comprendre l’impact local et de demander des comptes aux gouvernements sur leurs objectifs climatiques.",

		// ---------- rankings (Rank.html, js/ranking.js) ----------
		"COUNTRY RANKINGS": "CLASSEMENT DES PAYS",
		"Check countries' environmental efficiency rankings and compare performance using climate and emissions data.":
			"Consultez le classement des pays selon leur efficacité environnementale et comparez leurs performances à partir des données climatiques et d’émissions.",
		"Scores compare countries by CO₂ emissions per person for the selected year. Higher scores indicate lower emissions per person.":
			"Les scores comparent les pays selon leurs émissions de CO₂ par habitant pour l’année sélectionnée. Plus le score est élevé, plus les émissions par habitant sont faibles.",
		"Loading rankings…": "Chargement des classements…",
		"Year": "Année",
		"Filter": "Filtrer",
		"Region": "Région",
		"Rating": "Note",
		"Good": "Bon",
		"Fair": "Moyen",
		"Poor": "Faible",
		"Score": "Score",
		"Lowest score": "Score minimum",
		"Highest score": "Score maximum",
		"Clear filters": "Effacer les filtres",
		"Sort by": "Trier",
		"Sort rankings by": "Trier le classement par",
		"Score: high to low": "Score : décroissant",
		"Score: low to high": "Score : croissant",
		"Country: A to Z": "Pays : de A à Z",
		"Country: Z to A": "Pays : de Z à A",
		"Country CO₂ emissions rankings": "Classement des pays selon leurs émissions de CO₂",
		"Rank": "Rang",
		"Country": "Pays",
		"No climate rankings are available.": "Aucun classement climatique n’est disponible.",
		"Rankings could not be loaded.": "Impossible de charger les classements.",
		// Regions from the data
		"Africa": "Afrique",
		"Americas": "Amériques",
		"Asia": "Asie",
		"Europe": "Europe",
		"Oceania": "Océanie",
		"Polar": "Régions polaires",

		// ---------- comparisons (VisualComparisions.html, js/VisualComparisons.js) ----------
		"Visual Comparisons": "Comparaisons visuelles",
		"Compare emissions and energy across years. Choose up to eight countries from the suggestions; your choices apply to all charts. Scroll down to view different charts":
			"Comparez les émissions et l’énergie au fil des années. Choisissez jusqu’à huit pays parmi les suggestions ; vos choix s’appliquent à tous les graphiques. Faites défiler la page pour voir les différents graphiques.",
		"WARNING:": "ATTENTION :",
		"some countries may not have recorded data for certian metrics": "certains pays n’ont pas de données pour certains indicateurs.",
		"Add country": "Ajouter un pays",
		"Reset": "Réinitialiser",
		"Loading country suggestions…": "Chargement des suggestions de pays…",
		"Select up to eight countries to compare their emissions and energy.":
			"Sélectionnez jusqu’à huit pays pour comparer leurs émissions et leur énergie.",
		"No matching countries.": "Aucun pays correspondant.",
		"1 matching countries": "1 pays correspondant",
		"Couldn't update the comparisons.": "Impossible de mettre à jour les comparaisons.",
		"The comparisons are unavailable.": "Les comparaisons sont indisponibles.",
		"CO₂ emissions": "Émissions de CO₂",
		"Total CO₂ emissions in million tonnes.": "Émissions totales de CO₂ en millions de tonnes.",
		"Line chart comparing total CO₂ emissions by country and year": "Graphique linéaire comparant les émissions totales de CO₂ par pays et par année",
		"Primary energy consumption, measured in TWh.": "Consommation d’énergie primaire, en TWh.",
		"Line chart comparing primary energy consumption by country and year": "Graphique linéaire comparant la consommation d’énergie primaire par pays et par année",
		"Renewable energy share": "Part des énergies renouvelables",
		"Renewable energy as a percentage of total energy.": "Énergies renouvelables en pourcentage de l’énergie totale.",
		"Line chart comparing renewable energy share by country and year": "Graphique linéaire comparant la part des énergies renouvelables par pays et par année",
		"Average yearly CO₂ emissions": "Émissions annuelles moyennes de CO₂",
		"Average emissions added from 1990–2024 (million tonnes).": "Émissions moyennes cumulées sur 1990–2024 (millions de tonnes).",
		"Pie chart comparing average annual global and selected-country CO₂ emissions added up from 1990 to 2024":
			"Graphique circulaire comparant les émissions annuelles moyennes de CO₂ du monde et des pays sélectionnés, cumulées de 1990 à 2024",
		"Average yearly primary energy": "Énergie primaire annuelle moyenne",
		"Average primary energy added up from 1990–2024 (TWh).": "Énergie primaire moyenne cumulée sur 1990–2024 (TWh).",
		"Pie chart comparing average annual global and selected-country primary energy added up from 1990 to 2024":
			"Graphique circulaire comparant l’énergie primaire annuelle moyenne du monde et des pays sélectionnés, cumulée de 1990 à 2024",
		"Average renewable share": "Part moyenne des renouvelables",
		"Selected countries' average renewable share, 1990–2024.": "Part moyenne des renouvelables dans les pays sélectionnés, 1990–2024.",
		"Pie chart comparing selected countries' average renewable energy shares added up from 1990 to 2024":
			"Graphique circulaire comparant la part moyenne des énergies renouvelables des pays sélectionnés de 1990 à 2024",
		// Chart text (drawn in the chart, not the page)
		"Total CO₂ emissions (million tonnes)": "Émissions totales de CO₂ (Mt)",
		"Primary energy (TWh)": "Énergie primaire (TWh)",
		"Renewable energy share (%)": "Part des énergies renouvelables (%)",
		"Rest of world": "Reste du monde",
		"no data available": "aucune donnée disponible",
		"Average global and selected-country totals from 1990 to 2024": "Totaux moyens du monde et des pays sélectionnés de 1990 à 2024",
		"Average renewable energy shares from 1990 to 2024": "Parts moyennes des énergies renouvelables de 1990 à 2024",
		"million tonnes": "millions de tonnes",
		"% renewable share": "% de part renouvelable",
		// Data tables under each comparison chart
		"View data table": "Afficher le tableau de données",
		"Hide data table": "Masquer le tableau de données",
		"Country name": "Pays",
		"Total CO₂": "CO₂ total",
		"Total CO₂ emissions by country": "Émissions totales de CO₂ par pays",
		"Primary energy by country": "Énergie primaire par pays",
		"Renewable energy share by country": "Part des énergies renouvelables par pays",
		"Average difference in total CO₂": "Écart moyen du CO₂ total",
		"Average difference in primary energy": "Écart moyen de l’énergie primaire",
		"Average difference in renewable energy share": "Écart moyen de la part des énergies renouvelables",
		"No data": "Aucune donnée",

		// ---------- country page (countryinfo.html and its scripts) ----------
		"Loading…": "Chargement…",
		"Country not found": "Pays introuvable",
		"Couldn't load country info": "Impossible de charger les infos du pays",
		"Country details": "Détails du pays",
		"Capital": "Capitale",
		"Population": "Population",
		"Not available": "Non disponible",
		"No data available": "Aucune donnée disponible",
		"Select a year": "Choisir une année",
		"Measured data": "Donnée mesurée",
		"Values": "Valeurs",
		"Historical data": "Données historiques",
		"(data unavailable)": "(données indisponibles)",
		// Emissions
		"View emissions by year": "Voir les émissions par année",
		"Select emissions data year": "Choisir l’année des données d’émissions",
		"Select a year to view emissions data.": "Choisissez une année pour voir les données d’émissions.",
		"No emissions data available": "Aucune donnée d’émissions disponible",
		"Emissions Overview": "Aperçu des émissions",
		"Choose one emissions overview": "Choisissez un aperçu des émissions",
		"Select an emissions overview to display.": "Sélectionnez un aperçu des émissions à afficher.",
		"Emissions overview is unavailable for this country.": "L’aperçu des émissions n’est pas disponible pour ce pays.",
		"Total CO2": "CO₂ total",
		"Land-use CO2": "CO₂ lié à l’usage des sols",
		"CO2 per person": "CO₂ par habitant",
		"Emissions data for selected year": "Données d’émissions pour l’année sélectionnée",
		"Total CO2 history": "Historique du CO₂ total",
		"Line graph showing total CO2 emissions annually in million tonnes.": "Courbe des émissions totales annuelles de CO₂, en millions de tonnes.",
		"Line chart showing total CO2 emissions by year": "Graphique linéaire des émissions totales de CO₂ par année",
		"Land-use CO2 history": "Historique du CO₂ lié à l’usage des sols",
		"Line graph showing annual CO2 emissions from land use in million tonnes.": "Courbe des émissions annuelles de CO₂ liées à l’usage des sols, en millions de tonnes.",
		"Line chart showing land-use CO2 emissions by year": "Graphique linéaire des émissions de CO₂ liées à l’usage des sols par année",
		"CO2 per person history": "Historique du CO₂ par habitant",
		"Line graph showing tonnes of CO2 emitted per person annually.": "Courbe des tonnes de CO₂ émises par habitant chaque année.",
		"Line chart showing CO2 emissions per person by year": "Graphique linéaire des émissions de CO₂ par habitant par année",
		"Tonnes per person": "Tonnes par habitant",
		"Million tonnes": "Millions de tonnes",
		// Energy
		"Energy": "Énergie",
		"View energy by year": "Voir l’énergie par année",
		"Select energy data year": "Choisir l’année des données d’énergie",
		"Select a year to view energy data.": "Choisissez une année pour voir les données d’énergie.",
		"No energy data available": "Aucune donnée d’énergie disponible",
		"Energy Overview": "Aperçu de l’énergie",
		"Choose which energy information to display.": "Choisissez les informations sur l’énergie à afficher.",
		"Energy overview is unavailable for this country.": "L’aperçu de l’énergie n’est pas disponible pour ce pays.",
		"Primary energy": "Énergie primaire",
		"primary energy": "Énergie primaire",
		"Renewable share": "Part renouvelable",
		"renewable share": "Part renouvelable",
		"Show renewable share": "Afficher la part renouvelable",
		"Latest primary energy (": "Énergie primaire la plus récente (",
		"Highest primary energy": "Énergie primaire maximale",
		"Lowest primary energy": "Énergie primaire minimale",
		"10-year average primary energy": "Énergie primaire, moyenne sur 10 ans",
		"Latest renewable share (": "Part renouvelable la plus récente (",
		"Highest renewable share": "Part renouvelable maximale",
		"Lowest renewable share": "Part renouvelable minimale",
		"10-year average renewable share": "Part renouvelable, moyenne sur 10 ans",
		"Energy data for selected year": "Données d’énergie pour l’année sélectionnée",
		"Primary energy history": "Historique de l’énergie primaire",
		"Line graph showing primary energy consumption annually in TWh.": "Courbe de la consommation annuelle d’énergie primaire, en TWh.",
		"Line chart showing primary energy consumption by year": "Graphique linéaire de la consommation d’énergie primaire par année",
		"Primary energy consumption & renewable share": "Consommation d’énergie primaire et part renouvelable",
		"Primary energy in TWh compared with renewable share percentage.": "Énergie primaire en TWh comparée à la part renouvelable en pourcentage.",
		"Mixed chart showing primary energy consumption and renewable share by year": "Graphique combiné de la consommation d’énergie primaire et de la part renouvelable par année",
		"Primary energy data is unavailable": "Données d’énergie primaire indisponibles",
		"Renewable energy data is unavailable": "Données d’énergies renouvelables indisponibles",
		"Renewable share (%)": "Part renouvelable (%)",
		// Temperature
		"Temperature": "Température",
		"View temperature by year": "Voir la température par année",
		"Select temperature data year": "Choisir l’année des données de température",
		"Select a year to view temperature data.": "Choisissez une année pour voir les données de température.",
		"No temperature data available": "Aucune donnée de température disponible",
		"Temperature Overview": "Aperçu des températures",
		"Annual anomalies relative to the dataset's reference average.": "Anomalies annuelles par rapport à la moyenne de référence du jeu de données.",
		"Temperature overview is unavailable for this country.": "L’aperçu des températures n’est pas disponible pour ce pays.",
		"Latest temperature anomaly (": "Anomalie de température la plus récente (",
		"Highest anomaly": "Anomalie maximale",
		"Lowest anomaly": "Anomalie minimale",
		"10-year average anomaly": "Anomalie moyenne sur 10 ans",
		"Recent average anomaly": "Anomalie moyenne récente",
		"Warmer than the reference average": "Plus chaud que la moyenne de référence",
		"Cooler than the reference average": "Plus froid que la moyenne de référence",
		"At the reference average": "Égal à la moyenne de référence",
		"Temperature data for selected year": "Données de température pour l’année sélectionnée",
		"Temperature anomaly": "Anomalie de température",
		"temperature anomaly": "Anomalie de température",
		"Temperature anomaly history": "Historique des anomalies de température",
		"Bar chart showing annual temperature anomaly in °C.": "Diagramme en barres de l’anomalie de température annuelle, en °C.",
		"Bar chart showing temperature anomaly by year in degrees Celsius": "Diagramme en barres de l’anomalie de température par année, en degrés Celsius",
		"Temperature anomaly data is unavailable": "Données d’anomalie de température indisponibles",
		"Temperature anomaly (°C)": "Anomalie de température (°C)"
	},

	templates: {
		// Every page
		"{#count} countries · A–Z": "{count} pays · A–Z",
		"No supported country called \"{name}\"": "Aucun pays pris en charge ne s’appelle « {name} »",
		"Language: {name}.": "Langue / Language : {name}.",

		// Home page map and news
		"{country}: open country information": "{country} : ouvrir la fiche du pays",
		"Region: {region}": "Région : {region}",
		"CO₂ emission score: {score}": "Score d’émissions de CO₂ : {score}",
		"Population: {population}": "Population : {population}",
		"Read on {source}": "Lire sur {source} (en anglais)",
		"Illustrative image · Photo: {credit}": "Image d’illustration · Photo : {credit}",

		// Rankings
		"{#count} countries ranked for {#year}.": "Classement {year} : {count} pays.",
		"Showing {#shown} of {#total} countries for {#year}.": "Pays affichés pour {year} : {shown} sur {total}.",
		"No countries match these filters for {#year}.": "Aucun pays ne correspond à ces filtres pour {year}.",
		"No rankings available for {#year}.": "Aucun classement disponible pour {year}.",
		"{#low} to {#high}": "de {low} à {high}",
		"{#score}/100": "{score}/100",
		"Filter ({#count})": "Filtrer ({count})",

		// Comparisons
		"Country {#number}": "Pays {number}",
		"Choose a country from the suggestions for Country {#number}.": "Choisissez un pays parmi les suggestions pour le champ Pays {number}.",
		"{country} is already selected.": "Déjà sélectionné : {country}.",
		"{#count} matching countries": "{count} pays correspondants",
		"Values are in {unit}.": "Valeurs en {unit}.",

		// Country page values and overviews
		"Flag of {country}": "Drapeau : {country}",
		"Energy data: {#year}": "Données d’énergie : {year}",
		"Emissions data: {#year}": "Données d’émissions : {year}",
		"Temperature data: {#year}": "Données de température : {year}",
		"Latest {metric} ({#year})": "{metric}, valeur la plus récente ({year})",
		"Highest {metric}": "{metric} : maximum",
		"Lowest {metric}": "{metric} : minimum",
		"10-year average {metric}": "{metric} : moyenne sur 10 ans",
		"Recent average {metric}": "{metric} : moyenne récente",
		"{#count} available years ({range})": "Années disponibles : {count} ({range})",
		"{#count} years of records": "Années de données : {count}",
		"{metric} data is unavailable": "{metric} : données indisponibles",

		// Numbers with units (page and charts)
		"{#value} million tonnes": "{value} Mt",
		"{#value} tonnes per person": "{value} t par habitant",
		"{#value} TWh primary energy": "{value} TWh d’énergie primaire",
		"{#value} TWh": "{value} TWh",
		"{#value}% renewable share": "{value} % de part renouvelable",
		"{#value} % renewable share": "{value} % de part renouvelable",
		"{#value} %": "{value}\u00a0%",
		"{#value}%": "{value} %",
		"{#value} °C": "{value} °C"
	},

	patterns: [
		// Dates such as "17 November 2026" -> "17 novembre 2026" ("1er" for the first of the month)
		[
			/^(\d{1,2}) (January|February|March|April|May|June|July|August|September|October|November|December) (\d{4})$/,
			(date, day, month, year) => `${day === "1" ? "1er" : day} ${{
				January: "janvier", February: "février", March: "mars", April: "avril", May: "mai", June: "juin",
				July: "juillet", August: "août", September: "septembre", October: "octobre", November: "novembre", December: "décembre"
			}[month]} ${year}`
		]
	]
};

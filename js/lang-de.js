/*
 * German text for the Language setting in the accessibility menu (js/a11y.js).
 * Load it in <head> straight before js/a11y.js on every page.
 *
 * The site is written in English. When German is chosen, js/a11y.js looks up each piece of
 * English text on the page here and shows the German instead. Text that isn't listed stays
 * in English, so a missing entry never breaks a page.
 *
 *   words      Exact English text -> German. Line breaks and extra spaces don't matter.
 *              Long paragraphs are listed one sentence at a time.
 *   templates  English with gaps -> German with the same gaps, for text a script builds.
 *              {name} fills with any text, {#name} only with a number. A gap's value is
 *              translated too if it is listed in `words`, and numbers are rewritten the
 *              German way (1,234.5 -> 1.234,5).
 *   patterns   Regular expressions for text with a fixed shape, such as dates.
 *
 * When you change English text in a page or a script, change its entry here too.
 */
window.CF_LANGUAGES = window.CF_LANGUAGES || {};
window.CF_LANGUAGES.de = {
	name: "Deutsch",
	locale: "de-DE",

	words: {
		// ---------- every page: header, navigation, search and footer ----------
		"ClimaFlo home": "ClimaFlo-Startseite",
		"Main navigation": "Hauptnavigation",
		"Home": "Startseite",
		"Countries": "Länder",
		"Available countries": "Verfügbare Länder",
		"Loading countries…": "Länder werden geladen …",
		"Loading countries...": "Länder werden geladen …",
		"Rankings": "Ranglisten",
		"Comparisons": "Vergleiche",
		"News": "Nachrichten",
		"About us": "Über uns",
		"Search for a country": "Nach einem Land suchen",
		"Search countries...": "Länder suchen …",
		"Search": "Suchen",
		"Contact us": "Kontakt",
		"© 2026 · Group 8 · University project": "© 2026 · Gruppe 8 · Universitätsprojekt",
		"© ClimaFlo · Group 8 · University project": "© ClimaFlo · Gruppe 8 · Universitätsprojekt",
		"Country list unavailable. Open via Live Server.": "Länderliste nicht verfügbar. Öffnen Sie die Seite über Live Server.",
		"Country search unavailable.": "Ländersuche nicht verfügbar.",
		"Search unavailable. Open via Live Server.": "Suche nicht verfügbar. Öffnen Sie die Seite über Live Server.",

		// ---------- accessibility menu (js/a11y.js) ----------
		"Accessibility settings": "Einstellungen zur Barrierefreiheit",
		"Accessibility": "Barrierefreiheit",
		"Colours": "Farben",
		"Default": "Standard",
		"Red-green safe": "Rot-Grün-sicher",
		"Blue-yellow safe": "Blau-Gelb-sicher",
		"Text size": "Textgröße",
		"Normal text": "Normale Schrift",
		"Large text": "Große Schrift",
		"Larger text": "Sehr große Schrift",
		"Reading": "Lesen",
		"Easier-to-read font and spacing": "Leichter lesbare Schrift und Abstände",
		"Easier-to-read font on.": "Leichter lesbare Schrift an.",
		"Easier-to-read font off.": "Leichter lesbare Schrift aus.",
		// The English word stays next to the German so anyone can find the way back.
		"Language": "Sprache / Language",
		"Reset to default": "Auf Standard zurücksetzen",
		"Settings reset to default.": "Einstellungen auf Standard zurückgesetzt.",

		// ---------- page titles ----------
		"ClimaFlo | Explore Climate Data": "ClimaFlo | Klimadaten entdecken",
		"Flags": "Flaggen",
		"Select a Flag to view it's country info.": "Wählen Sie eine Flagge aus, um die Länderinformationen anzusehen.",
		"ClimaFlo | About Us": "ClimaFlo | Über uns",
		"ClimaFlo | News": "ClimaFlo | Nachrichten",
		"ClimaFlo | Visual Comparisons": "ClimaFlo | Visuelle Vergleiche",
		"Country Info": "Länderinfo",

		// ---------- home page (Mainpage.html, js/map.js, js/newsbar.js) ----------
		"DISCOVER OUR PLANET": "ENTDECKEN SIE UNSEREN PLANETEN",
		"Explore global climate data.": "Globale Klimadaten entdecken.",
		"Select a country on the map, explore energy and emissions information, and compare how countries are changing.":
			"Wählen Sie ein Land auf der Karte, erkunden Sie Energie- und Emissionsdaten und vergleichen Sie, wie sich Länder verändern.",
		"GET STARTED": "LOS GEHT’S",
		"Explore ClimaFlo": "ClimaFlo entdecken",
		"Find your way around the climate and energy information in this project.":
			"Finden Sie sich in den Klima- und Energiedaten dieses Projekts zurecht.",
		"Country rankings": "Länder-Ranglisten",
		"Compare country results": "Ergebnisse der Länder vergleichen",
		"Country information": "Länderinformationen",
		"Explore individual profiles": "Einzelne Länderprofile erkunden",
		"Climate stories": "Klimameldungen",
		"Discover the news section": "Zum Nachrichtenbereich",
		"CLIMATE · ENERGY · EMISSIONS": "KLIMA · ENERGIE · EMISSIONEN",
		"WORLD MAP": "WELTKARTE",
		"Select a country": "Land auswählen",
		"Interactive map of the world": "Interaktive Weltkarte",
		"Map unavailable. Use the country links in the navigation instead.":
			"Karte nicht verfügbar. Nutzen Sie stattdessen die Länderlinks in der Navigation.",
		"Map zoom": "Kartenzoom",
		"Zoom in on map": "Karte vergrößern",
		"Zoom in": "Vergrößern",
		"Zoom out of map": "Karte verkleinern",
		"Zoom out": "Verkleinern",
		"Click to view climate information": "Klicken für Klimainformationen",
		"FEATURED CLIMATE STORIES": "AUSGEWÄHLTE KLIMAMELDUNGEN",
		"Climate news": "Klimanachrichten",
		"View all": "Alle anzeigen",
		"Loading stories from the News page…": "Meldungen werden von der Nachrichtenseite geladen …",
		"Latest climate news": "Neueste Klimanachrichten",
		"carousel": "Karussell",
		"News carousel controls": "Steuerung des Nachrichtenkarussells",
		"Previous news story": "Vorherige Meldung",
		"Previous story": "Vorherige Meldung",
		"Next news story": "Nächste Meldung",
		"Next story": "Nächste Meldung",
		"Pause automatic rotation": "Automatischen Wechsel anhalten",
		"Pause": "Pause",
		"Play": "Abspielen",
		"Try again": "Erneut versuchen",
		"Synced from the News page · Click a story to read the full article.":
			"Von der Nachrichtenseite übernommen · Klicken Sie auf eine Meldung, um den ganzen Artikel zu lesen.",
		"Synced from the News page every 2 minutes · Stories open on the publisher's site.":
			"Alle 2 Minuten von der Nachrichtenseite übernommen · Meldungen öffnen sich auf der Website des Herausgebers.",
		"Could not load the News page. Run the project with Live Server, then try again.":
			"Die Nachrichtenseite konnte nicht geladen werden. Starten Sie das Projekt mit Live Server und versuchen Sie es erneut.",
		"Showing previously loaded stories. News page temporarily unavailable.":
			"Zuvor geladene Meldungen werden angezeigt. Die Nachrichtenseite ist vorübergehend nicht verfügbar.",
		"Read on News page": "Auf der Nachrichtenseite lesen",
		"Read on the original site": "Auf der Originalseite lesen (Englisch)",
		"Climate news illustration": "Illustration zu Klimanachrichten",
		"Illustrative image": "Symbolbild",

		// ---------- news page (newspage.html) ----------
		"CLIMAFLO NEWS": "CLIMAFLO-NACHRICHTEN",
		"Climate news and updates": "Klimanachrichten und Neuigkeiten",
		"Recent climate and energy stories from trusted sources. Each story links to the original article, which opens in a new tab. The homepage carousel shows the same stories.":
			"Aktuelle Klima- und Energiemeldungen aus vertrauenswürdigen Quellen. Jede Meldung verlinkt auf den englischsprachigen Originalartikel, der sich in einem neuen Tab öffnet. Das Karussell auf der Startseite zeigt dieselben Meldungen.",
		"Stories selected": "Ausgewählt am",
		"Featured climate stories": "Ausgewählte Klimameldungen",
		"Featured stories": "Ausgewählte Meldungen",
		"Three stories · Links go to the original publisher": "Drei Meldungen · Links führen zum Originalartikel (Englisch)",
		"(opens in a new tab)": "(öffnet in einem neuen Tab)",
		"Climate science": "Klimawissenschaft",
		"Renewable energy": "Erneuerbare Energien",
		"Emissions": "Emissionen",
		"Solar panels": "Solarmodule",
		"various boats including cargo ships in body of water": "Verschiedene Schiffe, darunter Frachtschiffe, auf dem Wasser",
		"International Energy Agency ·": "Internationale Energieagentur ·",
		"Arctic Sea Ice Reaches 2026 Annual Minimum Extent": "Arktisches Meereis erreicht 2026 seine geringste Ausdehnung des Jahres",
		"Arctic sea ice shrank to about 4.6 million square kilometres on 12 September, tying 2008, 2010 and 2025 for the 10th-lowest minimum in the satellite record.":
			"Das arktische Meereis schrumpfte am 12. September auf etwa 4,6 Millionen Quadratkilometer – gleichauf mit 2008, 2010 und 2025 das zehntniedrigste Minimum seit Beginn der Satellitenmessungen.",
		"The 20 lowest minimums on record have all come since 2007.": "Die 20 niedrigsten jemals gemessenen Minima traten alle seit 2007 auf.",
		"Energy security concerns spur faster renewables growth across a widening constellation of countries":
			"Sorgen um die Energiesicherheit beschleunigen den Ausbau erneuerbarer Energien in immer mehr Ländern",
		"The International Energy Agency's Renewables 2026 report expects global renewable power capacity to grow by almost 4,800 GW between 2026 and 2031, nearly 60% more than in the previous six years, as countries look to secure their energy supplies.":
			"Der Bericht „Renewables 2026“ der Internationalen Energieagentur erwartet, dass die weltweite Leistung erneuerbarer Kraftwerke zwischen 2026 und 2031 um fast 4.800 GW wächst – fast 60 % mehr als in den sechs Jahren davor –, weil Länder ihre Energieversorgung sichern wollen.",
		"Analysis: Fossil-fuel CO2 emissions set to dip in 2026 as Iran conflict hits oil use":
			"Analyse: Fossile CO₂-Emissionen dürften 2026 sinken, weil der Iran-Konflikt den Ölverbrauch bremst",
		"Global Carbon Project figures suggest fossil CO2 emissions will fall by about 0.4% in 2026, to 38.2 billion tonnes, mainly because oil use dropped.":
			"Zahlen des Global Carbon Project deuten darauf hin, dass die fossilen CO₂-Emissionen 2026 um etwa 0,4 % auf 38,2 Milliarden Tonnen sinken – vor allem, weil weniger Öl verbraucht wurde.",
		"Including land-use change, total CO2 emissions are still set to reach a record 43.3 billion tonnes.":
			"Einschließlich Landnutzungsänderungen dürften die gesamten CO₂-Emissionen dennoch einen Rekordwert von 43,3 Milliarden Tonnen erreichen.",

		// ---------- about us (Aboutus.html) ----------
		"About Us": "Über uns",
		"Ice melt": "Eisschmelze",
		"Melting icebergs in the Arctic Ocean": "Schmelzende Eisberge im Arktischen Ozean",
		"Industrial Pollution": "Industrielle Umweltverschmutzung",
		"factory site releasing large plumes of smoke and steam into the sky": "Fabrikgelände, aus dem große Rauch- und Dampfwolken in den Himmel steigen",
		"whywedothis": "Warum wir das tun",
		"conceptual graphic representing ESG (Environmental, Social, and Governance) investing, green finance, and sustainable technology":
			"Konzeptgrafik zu ESG-Investitionen (Umwelt, Soziales und Unternehmensführung), grünen Finanzen und nachhaltiger Technologie",
		"What you can do": "Was Sie tun können",
		"Why we do this": "Warum wir das tun",
		"Meet the Team": "Unser Team",
		"Role: Frontend Developer/ Project Manager": "Rolle: Frontend-Entwicklung / Projektleitung",
		"Role: Frontend Developer": "Rolle: Frontend-Entwicklung",
		"Role: Backend Developer": "Rolle: Backend-Entwicklung",
		"Role: Database Developer": "Rolle: Datenbankentwicklung",
		"Role: Documentation": "Rolle: Dokumentation",
		"Partial Role: Backend Developer": "Nebenrolle: Backend-Entwicklung",
		"Partial Role: Frontend Developer": "Nebenrolle: Frontend-Entwicklung",
		"Welcome!": "Willkommen!",
		"Our mission is to make global climate data clear, accessible, and meaningful for everyone.":
			"Unser Ziel ist es, globale Klimadaten für alle klar, zugänglich und aussagekräftig zu machen.",
		"Unlike Traditional Websites where information is all clsutred within a small section and tones of writing just to confuse the user , we focus on providing a user-friendly experience that allows you to explore climate information without needing to be a data expert.":
			"Anders als herkömmliche Websites, auf denen alle Informationen auf engem Raum zusammengedrängt sind und Unmengen an Text die Nutzer nur verwirren, setzen wir auf eine benutzerfreundliche Darstellung, mit der Sie Klimainformationen erkunden können, ohne Datenexperte sein zu müssen.",
		"Our platform is designed to help you understand the impact of climate change on different countries and regions, empowering you to make informed decisions and take action.Climate change affects both natural environments and human societies through widespread disruptions to global weather, ecosystems, and human health.":
			"Unsere Plattform hilft Ihnen, die Auswirkungen des Klimawandels auf verschiedene Länder und Regionen zu verstehen, damit Sie fundierte Entscheidungen treffen und handeln können. Der Klimawandel betrifft sowohl die natürliche Umwelt als auch menschliche Gesellschaften – durch weitreichende Störungen des globalen Wetters, der Ökosysteme und der menschlichen Gesundheit.",
		"As global surface temperatures rise due to greenhouse gas emissions, weather patterns become increasingly erratic , causing longer heatwaves, more severe droughts, and intense rainfall events that trigger flooding.":
			"Da die globalen Oberflächentemperaturen durch Treibhausgasemissionen steigen, wird das Wetter immer unberechenbarer: Hitzewellen dauern länger, Dürren werden schwerer und heftige Regenfälle lösen Überschwemmungen aus.",
		"Warmer ocean temperatures drive thermal expansion and accelerate the melting of glaciers and ice sheets, causing rising sea levels that threaten coastal communities and low-lying regions.":
			"Wärmere Meere dehnen sich aus und beschleunigen das Abschmelzen von Gletschern und Eisschilden. Dadurch steigt der Meeresspiegel und bedroht Küstengemeinden und tief liegende Regionen.",
		"Additionally, oceans absorb excess carbon dioxide, leading to ocean acidification that harms coral reefs and marine food chains.":
			"Außerdem nehmen die Ozeane überschüssiges Kohlendioxid auf. Das führt zur Versauerung der Meere, die Korallenriffen und Nahrungsketten im Meer schadet.",
		"These environmental shifts destroy critical habitats, pushing many species toward extinction while threatening global food production, damaging infrastructure, and increasing risks to human health through heat stress, vector-borne diseases, and climate-induced displacement.":
			"Diese Umweltveränderungen zerstören wichtige Lebensräume und bringen viele Arten an den Rand des Aussterbens. Zugleich gefährden sie die weltweite Nahrungsmittelproduktion, beschädigen Infrastruktur und erhöhen die Gesundheitsrisiken für Menschen durch Hitzestress, von Insekten übertragene Krankheiten und klimabedingte Vertreibung.",
		"Through our platform, you can actively engage in the fight against climate change by using clear, data-driven insights to make informed decisions and drive meaningful impact.":
			"Mit unserer Plattform können Sie sich aktiv gegen den Klimawandel engagieren: Klare, datenbasierte Erkenntnisse helfen Ihnen, fundierte Entscheidungen zu treffen und etwas zu bewirken.",
		"By exploring our interactive map, you can search and filter countries by their energy consumption, carbon footprint, and climate behavior trends to discover how different regions perform.":
			"Auf unserer interaktiven Karte können Sie Länder nach Energieverbrauch, CO₂-Fußabdruck und Klimatrends suchen und filtern und so herausfinden, wie verschiedene Regionen abschneiden.",
		"You can use our color-coded climate rating scores to easily compare sustainability efforts worldwide, helping you evaluate your own habits or make environmentally conscious decisions when traveling.":
			"Mit unseren farbcodierten Klimabewertungen vergleichen Sie ganz einfach die Nachhaltigkeitsbemühungen weltweit – das hilft Ihnen, Ihre eigenen Gewohnheiten zu prüfen oder auf Reisen umweltbewusste Entscheidungen zu treffen.",
		"For educators, activists, journalists, and everyday citizens, our site provides accessible, up-to-date data without overwhelming complexity, giving you the clear evidence needed to hold governments accountable to their climate promises and advocate for stronger policy changes in your community.":
			"Lehrkräften, Aktivistinnen und Aktivisten, Journalistinnen und Journalisten sowie allen Bürgerinnen und Bürgern bietet unsere Website zugängliche, aktuelle Daten ohne überwältigende Komplexität – mit klaren Belegen, um Regierungen an ihre Klimaversprechen zu erinnern und sich vor Ort für eine stärkere Klimapolitik einzusetzen.",
		"At ClimaFlo, we believe that understanding the global climate crisis shouldn't require a degree in data science or environmental policy.":
			"Bei ClimaFlo sind wir überzeugt: Um die globale Klimakrise zu verstehen, sollte man kein Studium in Datenwissenschaft oder Umweltpolitik brauchen.",
		"While traditional platforms focus heavily on short-term weather forecasts or present complex, dense information that can alienate everyday users, our web application bridges this gap by transforming intricate global climate metrics into an intuitive, engaging experience.":
			"Während herkömmliche Plattformen sich stark auf kurzfristige Wettervorhersagen konzentrieren oder komplexe, dichte Informationen bieten, die viele Menschen abschrecken, schließt unsere Webanwendung diese Lücke: Sie macht vielschichtige globale Klimakennzahlen intuitiv und anschaulich erlebbar.",
		"By offering clear country-level insights, energy waste statistics, and color-coded rating scores through an interactive map and smart filtering system, we empower a diverse audience—from everyday citizens and students to activists, journalists, and policymakers—to easily explore environmental trends, understand their local impact, and hold governments accountable to their climate targets.":
			"Mit klaren Länderdaten, Statistiken zur Energieverschwendung und farbcodierten Bewertungen auf einer interaktiven Karte mit intelligenten Filtern ermöglichen wir einem vielfältigen Publikum – von Bürgerinnen und Bürgern über Studierende bis hin zu Aktivisten, Journalistinnen und Entscheidungsträgern –, Umwelttrends einfach zu erkunden, ihre Auswirkungen vor Ort zu verstehen und Regierungen an ihre Klimaziele zu erinnern.",

		// ---------- rankings (Rank.html, js/ranking.js) ----------
		"COUNTRY RANKINGS": "LÄNDER-RANGLISTEN",
		"Check countries' environmental efficiency rankings and compare performance using climate and emissions data.":
			"Sehen Sie sich an, wie umwelteffizient die Länder abschneiden, und vergleichen Sie sie anhand von Klima- und Emissionsdaten.",
		"Scores compare countries by CO₂ emissions per person for the selected year. Higher scores indicate lower emissions per person.":
			"Die Punktzahlen vergleichen die Länder nach CO₂-Emissionen pro Kopf im ausgewählten Jahr. Eine höhere Punktzahl bedeutet niedrigere Emissionen pro Kopf.",
		"Loading rankings…": "Ranglisten werden geladen …",
		"Year": "Jahr",
		"Filter": "Filter",
		"Region": "Region",
		"Rating": "Bewertung",
		"Good": "Gut",
		"Fair": "Mittel",
		"Poor": "Schlecht",
		"Score": "Punktzahl",
		"Lowest score": "Niedrigste Punktzahl",
		"Highest score": "Höchste Punktzahl",
		"Clear filters": "Filter zurücksetzen",
		"Sort by": "Sortieren",
		"Sort rankings by": "Ranglisten sortieren nach",
		"Score: high to low": "Punktzahl: absteigend",
		"Score: low to high": "Punktzahl: aufsteigend",
		"Country: A to Z": "Land: A bis Z",
		"Country: Z to A": "Land: Z bis A",
		"Country CO₂ emissions rankings": "Rangliste der Länder nach CO₂-Emissionen",
		"Rank": "Rang",
		"Country": "Land",
		"No climate rankings are available.": "Es sind keine Klima-Ranglisten verfügbar.",
		"Rankings could not be loaded.": "Die Ranglisten konnten nicht geladen werden.",
		// Regions from the data
		"Africa": "Afrika",
		"Americas": "Amerika",
		"Asia": "Asien",
		"Europe": "Europa",
		"Oceania": "Ozeanien",
		"Polar": "Polargebiete",

		// ---------- comparisons (VisualComparisions.html, js/VisualComparisons.js) ----------
		"Visual Comparisons": "Visuelle Vergleiche",
		"Compare emissions and energy across years. Choose up to eight countries from the suggestions; your choices apply to all charts. Scroll down to view different charts":
			"Vergleichen Sie Emissionen und Energie über die Jahre. Wählen Sie bis zu acht Länder aus den Vorschlägen; Ihre Auswahl gilt für alle Diagramme. Scrollen Sie nach unten, um weitere Diagramme zu sehen.",
		"WARNING:": "ACHTUNG:",
		"some countries may not have recorded data for certian metrics": "Für manche Länder liegen nicht zu allen Kennzahlen Daten vor.",
		"Add country": "Land hinzufügen",
		"Reset": "Zurücksetzen",
		"Loading country suggestions…": "Ländervorschläge werden geladen …",
		"Select up to eight countries to compare their emissions and energy.":
			"Wählen Sie bis zu acht Länder, um ihre Emissionen und ihren Energieverbrauch zu vergleichen.",
		"No matching countries.": "Keine passenden Länder.",
		"1 matching countries": "1 passendes Land",
		"Couldn't update the comparisons.": "Die Vergleiche konnten nicht aktualisiert werden.",
		"The comparisons are unavailable.": "Die Vergleiche sind nicht verfügbar.",
		"CO₂ emissions": "CO₂-Emissionen",
		"Total CO₂ emissions in million tonnes.": "Gesamte CO₂-Emissionen in Millionen Tonnen.",
		"Line chart comparing total CO₂ emissions by country and year": "Liniendiagramm: gesamte CO₂-Emissionen nach Land und Jahr im Vergleich",
		"Primary energy consumption, measured in TWh.": "Primärenergieverbrauch in TWh.",
		"Line chart comparing primary energy consumption by country and year": "Liniendiagramm: Primärenergieverbrauch nach Land und Jahr im Vergleich",
		"Renewable energy share": "Anteil erneuerbarer Energien",
		"Renewable energy as a percentage of total energy.": "Erneuerbare Energien in Prozent der gesamten Energie.",
		"Line chart comparing renewable energy share by country and year": "Liniendiagramm: Anteil erneuerbarer Energien nach Land und Jahr im Vergleich",
		"Average yearly CO₂ emissions": "Durchschnittliche jährliche CO₂-Emissionen",
		"Average emissions added from 1990–2024 (million tonnes).": "Durchschnittliche Emissionen 1990–2024, zusammengerechnet (Millionen Tonnen).",
		"Pie chart comparing average annual global and selected-country CO₂ emissions added up from 1990 to 2024":
			"Kreisdiagramm: durchschnittliche jährliche CO₂-Emissionen weltweit und der ausgewählten Länder, zusammengerechnet für 1990 bis 2024",
		"Average yearly primary energy": "Durchschnittliche jährliche Primärenergie",
		"Average primary energy added up from 1990–2024 (TWh).": "Durchschnittliche Primärenergie 1990–2024, zusammengerechnet (TWh).",
		"Pie chart comparing average annual global and selected-country primary energy added up from 1990 to 2024":
			"Kreisdiagramm: durchschnittliche jährliche Primärenergie weltweit und der ausgewählten Länder, zusammengerechnet für 1990 bis 2024",
		"Average renewable share": "Durchschnittlicher Erneuerbaren-Anteil",
		"Selected countries' average renewable share, 1990–2024.": "Durchschnittlicher Anteil erneuerbarer Energien der ausgewählten Länder, 1990–2024.",
		"Pie chart comparing selected countries' average renewable energy shares added up from 1990 to 2024":
			"Kreisdiagramm: durchschnittliche Anteile erneuerbarer Energien der ausgewählten Länder für 1990 bis 2024",
		// Chart text (drawn in the chart, not the page)
		"Total CO₂ emissions (million tonnes)": "Gesamte CO₂-Emissionen (Mio. Tonnen)",
		"Primary energy (TWh)": "Primärenergie (TWh)",
		"Renewable energy share (%)": "Anteil erneuerbarer Energien (%)",
		"Rest of world": "Übrige Welt",
		"no data available": "keine Daten verfügbar",
		"Average global and selected-country totals from 1990 to 2024": "Durchschnittliche Gesamtwerte weltweit und der ausgewählten Länder von 1990 bis 2024",
		"Average renewable energy shares from 1990 to 2024": "Durchschnittliche Anteile erneuerbarer Energien von 1990 bis 2024",
		"million tonnes": "Mio. Tonnen",
		"% renewable share": "% Anteil erneuerbarer Energien",
		// Data tables under each comparison chart
		"View data table": "Datentabelle anzeigen",
		"Hide data table": "Datentabelle ausblenden",
		"Country name": "Land",
		"Total CO₂": "CO₂ gesamt",
		"Total CO₂ emissions by country": "CO₂-Gesamtemissionen nach Land",
		"Primary energy by country": "Primärenergie nach Land",
		"Renewable energy share by country": "Anteil erneuerbarer Energien nach Land",
		"Average difference in total CO₂": "Durchschnittlicher Unterschied: CO₂ gesamt",
		"Average difference in primary energy": "Durchschnittlicher Unterschied: Primärenergie",
		"Average difference in renewable energy share": "Durchschnittlicher Unterschied: Anteil erneuerbarer Energien",
		"No data": "Keine Daten",

		// ---------- country page (countryinfo.html and its scripts) ----------
		"Loading…": "Wird geladen …",
		"Country not found": "Land nicht gefunden",
		"Couldn't load country info": "Länderinformationen konnten nicht geladen werden",
		"Country details": "Länderdetails",
		"Capital": "Hauptstadt",
		"Population": "Bevölkerung",
		"Not available": "Nicht verfügbar",
		"No data available": "Keine Daten verfügbar",
		"Select a year": "Jahr auswählen",
		"Measured data": "Messgröße",
		"Values": "Werte",
		"Historical data": "Historische Daten",
		"(data unavailable)": "(keine Daten)",
		// Emissions
		"View emissions by year": "Emissionen nach Jahr anzeigen",
		"Select emissions data year": "Jahr für Emissionsdaten auswählen",
		"Select a year to view emissions data.": "Wählen Sie ein Jahr, um die Emissionsdaten zu sehen.",
		"No emissions data available": "Keine Emissionsdaten verfügbar",
		"Emissions Overview": "Emissionsübersicht",
		"Choose one emissions overview": "Eine Emissionsübersicht auswählen",
		"Select an emissions overview to display.": "Wählen Sie eine Emissionsübersicht aus.",
		"Emissions overview is unavailable for this country.": "Für dieses Land ist keine Emissionsübersicht verfügbar.",
		"Total CO2": "CO₂ gesamt",
		"Land-use CO2": "CO₂ aus Landnutzung",
		"CO2 per person": "CO₂ pro Kopf",
		"Emissions data for selected year": "Emissionsdaten für das ausgewählte Jahr",
		"Total CO2 history": "Verlauf: CO₂ gesamt",
		"Line graph showing total CO2 emissions annually in million tonnes.": "Liniendiagramm der jährlichen CO₂-Gesamtemissionen in Millionen Tonnen.",
		"Line chart showing total CO2 emissions by year": "Liniendiagramm der CO₂-Gesamtemissionen nach Jahr",
		"Land-use CO2 history": "Verlauf: CO₂ aus Landnutzung",
		"Line graph showing annual CO2 emissions from land use in million tonnes.": "Liniendiagramm der jährlichen CO₂-Emissionen aus Landnutzung in Millionen Tonnen.",
		"Line chart showing land-use CO2 emissions by year": "Liniendiagramm der CO₂-Emissionen aus Landnutzung nach Jahr",
		"CO2 per person history": "Verlauf: CO₂ pro Kopf",
		"Line graph showing tonnes of CO2 emitted per person annually.": "Liniendiagramm der jährlich pro Kopf ausgestoßenen Tonnen CO₂.",
		"Line chart showing CO2 emissions per person by year": "Liniendiagramm der CO₂-Emissionen pro Kopf nach Jahr",
		"Tonnes per person": "Tonnen pro Kopf",
		"Million tonnes": "Millionen Tonnen",
		// Energy
		"Energy": "Energie",
		"View energy by year": "Energie nach Jahr anzeigen",
		"Select energy data year": "Jahr für Energiedaten auswählen",
		"Select a year to view energy data.": "Wählen Sie ein Jahr, um die Energiedaten zu sehen.",
		"No energy data available": "Keine Energiedaten verfügbar",
		"Energy Overview": "Energieübersicht",
		"Choose which energy information to display.": "Wählen Sie, welche Energiedaten angezeigt werden.",
		"Energy overview is unavailable for this country.": "Für dieses Land ist keine Energieübersicht verfügbar.",
		"Primary energy": "Primärenergie",
		"primary energy": "Primärenergie",
		"Renewable share": "Erneuerbaren-Anteil",
		"renewable share": "Erneuerbaren-Anteil",
		"Show renewable share": "Erneuerbaren-Anteil anzeigen",
		"Latest primary energy (": "Primärenergie, neuester Wert (",
		"Highest primary energy": "Primärenergie: Höchstwert",
		"Lowest primary energy": "Primärenergie: Tiefstwert",
		"10-year average primary energy": "Primärenergie: 10-Jahres-Durchschnitt",
		"Latest renewable share (": "Erneuerbaren-Anteil, neuester Wert (",
		"Highest renewable share": "Erneuerbaren-Anteil: Höchstwert",
		"Lowest renewable share": "Erneuerbaren-Anteil: Tiefstwert",
		"10-year average renewable share": "Erneuerbaren-Anteil: 10-Jahres-Durchschnitt",
		"Energy data for selected year": "Energiedaten für das ausgewählte Jahr",
		"Primary energy history": "Verlauf: Primärenergie",
		"Line graph showing primary energy consumption annually in TWh.": "Liniendiagramm des jährlichen Primärenergieverbrauchs in TWh.",
		"Line chart showing primary energy consumption by year": "Liniendiagramm des Primärenergieverbrauchs nach Jahr",
		"Primary energy consumption & renewable share": "Primärenergieverbrauch und Erneuerbaren-Anteil",
		"Primary energy in TWh compared with renewable share percentage.": "Primärenergie in TWh im Vergleich zum Erneuerbaren-Anteil in Prozent.",
		"Mixed chart showing primary energy consumption and renewable share by year": "Kombiniertes Diagramm: Primärenergieverbrauch und Erneuerbaren-Anteil nach Jahr",
		"Primary energy data is unavailable": "Keine Daten zur Primärenergie verfügbar",
		"Renewable energy data is unavailable": "Keine Daten zu erneuerbaren Energien verfügbar",
		"Renewable share (%)": "Erneuerbaren-Anteil (%)",
		// Temperature
		"Temperature": "Temperatur",
		"View temperature by year": "Temperatur nach Jahr anzeigen",
		"Select temperature data year": "Jahr für Temperaturdaten auswählen",
		"Select a year to view temperature data.": "Wählen Sie ein Jahr, um die Temperaturdaten zu sehen.",
		"No temperature data available": "Keine Temperaturdaten verfügbar",
		"Temperature Overview": "Temperaturübersicht",
		"Annual anomalies relative to the dataset's reference average.": "Jährliche Abweichungen vom Referenzmittel des Datensatzes.",
		"Temperature overview is unavailable for this country.": "Für dieses Land ist keine Temperaturübersicht verfügbar.",
		"Latest temperature anomaly (": "Temperaturabweichung, neuester Wert (",
		"Highest anomaly": "Höchste Abweichung",
		"Lowest anomaly": "Niedrigste Abweichung",
		"10-year average anomaly": "Abweichung: 10-Jahres-Durchschnitt",
		"Recent average anomaly": "Abweichung: Durchschnitt der letzten Jahre",
		"Warmer than the reference average": "Wärmer als das Referenzmittel",
		"Cooler than the reference average": "Kühler als das Referenzmittel",
		"At the reference average": "Genau im Referenzmittel",
		"Temperature data for selected year": "Temperaturdaten für das ausgewählte Jahr",
		"Temperature anomaly": "Temperaturabweichung",
		"temperature anomaly": "Temperaturabweichung",
		"Temperature anomaly history": "Verlauf: Temperaturabweichung",
		"Bar chart showing annual temperature anomaly in °C.": "Balkendiagramm der jährlichen Temperaturabweichung in °C.",
		"Bar chart showing temperature anomaly by year in degrees Celsius": "Balkendiagramm der Temperaturabweichung nach Jahr in Grad Celsius",
		"Temperature anomaly data is unavailable": "Keine Daten zur Temperaturabweichung verfügbar",
		"Temperature anomaly (°C)": "Temperaturabweichung (°C)",

		// ---------- added later: flags page, map filters, contact pop-up, newsletter ----------
		"Country Flags": "Länderflaggen",
		"View a country by it's flag": "Ein Land über seine Flagge aufrufen",
		"Climate impact filters": "Filter nach Klimawirkung",
		"Explore country CO₂ emission scores by year. Select one or more impact ratings to highlight countries on the map.": "Erkunden Sie die CO₂-Punktzahlen der Länder nach Jahr. Wählen Sie eine oder mehrere Wirkungsstufen, um Länder auf der Karte hervorzuheben.",
		"Note:": "Hinweis:",
		"If the country is unavailable on the map please serach for the country in the search bar or use the country flags page to find the country you are looking for.": "Wenn ein Land nicht auf der Karte zu finden ist, suchen Sie es über die Suchleiste oder nutzen Sie die Seite mit den Länderflaggen.",
		"Bad": "Schlecht",
		"Not Good": "Nicht gut",
		"Okay": "In Ordnung",
		"Ratings are based on relative CO₂ emissions per person.": "Die Bewertungen beruhen auf den relativen CO₂-Emissionen pro Kopf.",
		"Loading country impact ratings…": "Wirkungsbewertungen der Länder werden geladen …",
		"Interactive map of the world. Zoom in, then drag or use arrow keys on a focused country to move around.": "Interaktive Weltkarte. Vergrößern Sie die Karte und verschieben Sie sie dann durch Ziehen oder mit den Pfeiltasten, wenn ein Land ausgewählt ist.",
		"Map score year": "Jahr der Kartenwertung",
		"some countries may not have data available for all years, so their rankings may be incomplete or unavailable.": "Für manche Länder liegen nicht für alle Jahre Daten vor, daher können ihre Ranglisten unvollständig sein oder fehlen.",
		"Country Comparisons": "Ländervergleiche",
		"CO₂ emissions pie chart data by country": "Daten des CO₂-Kreisdiagramms nach Land",
		"Average Yearly emissions": "Durchschnittliche jährliche Emissionen",
		"Primary energy pie chart data by country": "Daten des Primärenergie-Kreisdiagramms nach Land",
		"Average Yearly Primary energy": "Durchschnittliche jährliche Primärenergie",
		"Compare average renewable share": "Durchschnittlichen Erneuerbaren-Anteil vergleichen",
		"Renewable share pie chart data by country": "Daten des Kreisdiagramms zum Erneuerbaren-Anteil nach Land",
		"Average Renewable share": "Durchschnittlicher Erneuerbaren-Anteil",
		"Close contact and newsletter": "Kontakt und Newsletter schließen",
		"GET IN TOUCH": "KONTAKT AUFNEHMEN",
		"Questions about ClimaFlo? You can reach our team here.": "Fragen zu ClimaFlo? Hier erreichen Sie unser Team.",
		"Email": "E-Mail",
		"Phone": "Telefon",
		"Not provided": "Nicht angegeben",
		"STAY CONNECTED": "BLEIBEN SIE IN KONTAKT",
		"ClimaFlo newsletter": "ClimaFlo-Newsletter",
		"Get climate news and country updates emailed to you as a PDF.": "Erhalten Sie Klimanachrichten und Länder-Updates als PDF per E-Mail.",
		"Email address": "E-Mail-Adresse",
		"Choose a country": "Land auswählen",
		"I agree to receive this one-off newsletter email.": "Ich bin einverstanden, diesen einmaligen Newsletter per E-Mail zu erhalten.",
		"Your email is used only to send this newsletter. We don't save it or sign you up for monthly emails.": "Ihre E-Mail-Adresse wird nur für den Versand dieses Newsletters verwendet. Wir speichern sie nicht und melden Sie nicht für monatliche E-Mails an.",
		"Email my newsletter": "Newsletter per E-Mail senden",
		"Download PDF instead": "Stattdessen PDF herunterladen",
		"You can download the PDF without entering an email address.": "Sie können das PDF auch ohne E-Mail-Adresse herunterladen.",
		"Checking email service…": "E-Mail-Dienst wird geprüft …",
		"Email is not connected. Check the ClimaFlo terminal.": "E-Mail ist nicht verbunden. Prüfen Sie das ClimaFlo-Terminal.",
		"Could not check the email service. Start ClimaFlo with npm start and try again.": "Der E-Mail-Dienst konnte nicht geprüft werden. Starten Sie ClimaFlo mit npm start und versuchen Sie es erneut.",
		"Countries unavailable": "Länder nicht verfügbar",
		"Country data could not load. Reload the page to try again.": "Die Länderdaten konnten nicht geladen werden. Laden Sie die Seite neu, um es erneut zu versuchen.",
		"Creating and sending…": "Wird erstellt und gesendet …",
		"Please wait while your newsletter is prepared.": "Bitte warten Sie, während Ihr Newsletter erstellt wird.",
		"The request timed out. Check your inbox before trying again.": "Die Anfrage hat zu lange gedauert. Prüfen Sie Ihr Postfach, bevor Sie es erneut versuchen.",
		"Could not reach the newsletter server. Start it with npm start and try again.": "Der Newsletter-Server ist nicht erreichbar. Starten Sie ihn mit npm start und versuchen Sie es erneut.",
		"Open the project using npm start at http://localhost:3000.": "Öffnen Sie das Projekt mit npm start unter http://localhost:3000.",
		"Newsletter request failed.": "Die Newsletter-Anfrage ist fehlgeschlagen.",
		"Open this project on localhost.": "Öffnen Sie dieses Projekt auf localhost.",
		"Please submit the form from this website.": "Bitte senden Sie das Formular über diese Website ab.",
		"Please wait for the current PDF to finish.": "Bitte warten Sie, bis das aktuelle PDF fertig ist.",
		"Could not create the newsletter for this country.": "Der Newsletter für dieses Land konnte nicht erstellt werden.",
		"Enter a valid email, choose a country and confirm consent.": "Geben Sie eine gültige E-Mail-Adresse ein, wählen Sie ein Land und bestätigen Sie Ihre Einwilligung.",
		"Country data is unavailable. Choose another country.": "Für dieses Land sind keine Daten verfügbar. Wählen Sie ein anderes Land.",
		"Please wait one minute before requesting another email.": "Bitte warten Sie eine Minute, bevor Sie eine weitere E-Mail anfordern.",
		"The email could not be sent. Check the ClimaFlo terminal for the error code.": "Die E-Mail konnte nicht gesendet werden. Den Fehlercode finden Sie im ClimaFlo-Terminal.",
		"Invalid request.": "Ungültige Anfrage.",
		"Gmail is not connected. Check the server terminal.": "Gmail ist nicht verbunden. Prüfen Sie das Server-Terminal.",
		"Newsletter accepted by the mail server for xxxxxx. Check your inbox and spam folder.": "Der Mailserver hat den Newsletter für xxxxxx angenommen. Prüfen Sie Ihren Posteingang und den Spam-Ordner.",
		"Emissions information based on map filter": "Emissionsdaten zum Kartenfilter",
		"Close emissions information": "Emissionsdaten schließen",
		"Emissions for the rating year are unavailable.": "Für das Bewertungsjahr liegen keine Emissionsdaten vor.",
		"The rating compares CO₂ emissions per person with other countries in the same year.": "Die Bewertung vergleicht die CO₂-Emissionen pro Kopf mit anderen Ländern im selben Jahr.",
		"NASA visualization of Arctic sea ice": "NASA-Visualisierung des arktischen Meereises",
		"Error: Country Unavalible. Please select another flag.": "Fehler: Land nicht verfügbar. Bitte wählen Sie eine andere Flagge.",
		"not available": "nicht verfügbar",
		"No categories selected.": "Keine Kategorien ausgewählt."
	},

	templates: {
		// Every page
		"{#count} countries · A–Z": "{count} Länder · A–Z",
		"No supported country called \"{name}\"": "Kein unterstütztes Land mit dem Namen „{name}“",
		"Language: {name}.": "Sprache / Language: {name}.",

		// Home page map and news
		"{country}: open country information": "{country}: Länderinformationen öffnen",
		"Region: {region}": "Region: {region}",
		"CO₂ emission score: {score}": "CO₂-Punktzahl: {score}",
		"Population: {population}": "Bevölkerung: {population}",
		"Read on {source}": "Weiterlesen bei {source} (Englisch)",
		"Illustrative image · Photo: {credit}": "Symbolbild · Foto: {credit}",

		// Rankings
		"{#count} countries ranked for {#year}.": "{count} Länder in der Rangliste für {year}.",
		"Showing {#shown} of {#total} countries for {#year}.": "{shown} von {total} Ländern für {year} angezeigt.",
		"No countries match these filters for {#year}.": "Für {year} passen keine Länder zu diesen Filtern.",
		"No rankings available for {#year}.": "Für {year} ist keine Rangliste verfügbar.",
		"{#low} to {#high}": "{low} bis {high}",
		"{#score}/100": "{score}/100",
		"Filter ({#count})": "Filter ({count})",

		// Comparisons
		"Country {#number}": "Land {number}",
		"Choose a country from the suggestions for Country {#number}.": "Wählen Sie für Land {number} ein Land aus den Vorschlägen.",
		"{country} is already selected.": "{country} ist bereits ausgewählt.",
		"{#count} matching countries": "{count} passende Länder",
		"Values are in {unit}.": "Werte in {unit}.",

		// Country page values and overviews
		"Flag of {country}": "Flagge: {country}",
		"Energy data: {#year}": "Energiedaten: {year}",
		"Emissions data: {#year}": "Emissionsdaten: {year}",
		"Temperature data: {#year}": "Temperaturdaten: {year}",
		"Latest {metric} ({#year})": "{metric}, neuester Wert ({year})",
		"Highest {metric}": "{metric}: Höchstwert",
		"Lowest {metric}": "{metric}: Tiefstwert",
		"10-year average {metric}": "{metric}: 10-Jahres-Durchschnitt",
		"Recent average {metric}": "{metric}: Durchschnitt der letzten Jahre",
		"{#count} available years ({range})": "{count} verfügbare Jahre ({range})",
		"{#count} years of records": "Daten aus {count} Jahren",
		"{metric} data is unavailable": "{metric}: keine Daten verfügbar",

		// Numbers with units (page and charts)
		"{#value} million tonnes": "{value} Mio. Tonnen",
		"{#value} tonnes per person": "{value} Tonnen pro Kopf",
		"{#value} TWh primary energy": "{value} TWh Primärenergie",
		"{#value} TWh": "{value} TWh",
		"{#value}% renewable share": "{value} % Erneuerbaren-Anteil",
		"{#value} % renewable share": "{value} % Anteil erneuerbarer Energien",
		"{#value} %": "{value} %",
		"{#value}%": "{value} %",
		"{#value} °C": "{value} °C",

		// Map impact filters, map labels and the country-page filter note
		"Map impact: {impact}": "Kartenwirkung: {impact}",
		"Rating year: {year}": "Bewertungsjahr: {year}",
		"{country}: {#year} CO₂ emission score {score}; map impact {impact}; open country information": "{country}: CO₂-Punktzahl {year}: {score}; Kartenwirkung: {impact}; Länderinformationen öffnen",
		"{country}: map impact not available; open country information": "{country}: Kartenwirkung nicht verfügbar; Länderinformationen öffnen",
		"{names}: {#shown} of {#total} rated map areas highlighted for {#year}.": "{names}: {shown} von {total} bewerteten Kartengebieten für {year} hervorgehoben.",
		"Original map colours shown for {#year}.": "Ursprüngliche Kartenfarben für {year}.",
		"{#count} map areas have no rating.": "{count} Kartengebiete ohne Bewertung.",
		"Global emissions impact: {impact} — {#score}/100 ({#year}).": "Globale Emissionswirkung: {impact} – {score}/100 ({year}).",
		"{#value} tonnes of CO₂ per person in {#year}.": "{value} Tonnen CO₂ pro Kopf im Jahr {year}."
	},

	patterns: [
		// Dates such as "17 November 2026" -> "17. November 2026"
		[
			/^(\d{1,2}) (January|February|March|April|May|June|July|August|September|October|November|December) (\d{4})$/,
			(date, day, month, year) => `${day}. ${{
				January: "Januar", February: "Februar", March: "März", April: "April", May: "Mai", June: "Juni",
				July: "Juli", August: "August", September: "September", October: "Oktober", November: "November", December: "Dezember"
			}[month]} ${year}`
		]
	]
};

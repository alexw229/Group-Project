/*
 * Spanish text for the Language setting in the accessibility menu (js/a11y.js).
 * Load it in <head> before js/a11y.js on every page. Works the same way as js/lang-de.js:
 * see the notes at the top of that file.
 *
 * Spanish notes:
 *   - Neutral Spanish for readers in Spain and Latin America, addressing the reader as
 *     "usted" (the polite form), like the German and French pages.
 *   - Numbers use the Spanish format through the locale: 84.075.075 and 572,3. Four-digit
 *     numbers are written without a separator (4800), as the Spanish style guides recommend.
 *   - Amounts in millions of tonnes use the abbreviation Mt. " " is a non-breaking
 *     space, so "15 %" or "572,3 Mt" never splits across two lines.
 *   - Where a count could be 1, the wording avoids plural endings ("Años con datos: 35").
 */
window.CF_LANGUAGES = window.CF_LANGUAGES || {};
window.CF_LANGUAGES.es = {
	name: "Español",
	locale: "es-ES",

	words: {
		// ---------- every page: header, navigation, search and footer ----------
		"ClimaFlo home": "Inicio de ClimaFlo",
		"Main navigation": "Navegación principal",
		"Home": "Inicio",
		"Countries": "Países",
		"Available countries": "Países disponibles",
		"Loading countries…": "Cargando países…",
		"Loading countries...": "Cargando países…",
		"Rankings": "Clasificaciones",
		"Comparisons": "Comparaciones",
		"News": "Noticias",
		"About us": "Quiénes somos",
		"Search for a country": "Buscar un país",
		"Search countries...": "Buscar países…",
		"Search": "Buscar",
		"Contact us": "Contacto",
		"© 2026 · Group 8 · University project": "© 2026 · Grupo 8 · Proyecto universitario",
		"© ClimaFlo · Group 8 · University project": "© ClimaFlo · Grupo 8 · Proyecto universitario",
		"Country list unavailable. Open via Live Server.": "Lista de países no disponible. Abra el sitio con Live Server.",
		"Country search unavailable.": "Búsqueda de países no disponible.",
		"Search unavailable. Open via Live Server.": "Búsqueda no disponible. Abra el sitio con Live Server.",

		// ---------- accessibility menu (js/a11y.js) ----------
		"Accessibility settings": "Ajustes de accesibilidad",
		"Accessibility": "Accesibilidad",
		"Colours": "Colores",
		"Default": "Predeterminado",
		"Red-green safe": "Apto rojo-verde",
		"Blue-yellow safe": "Apto azul-amarillo",
		"Text size": "Tamaño del texto",
		"Normal text": "Texto normal",
		"Large text": "Texto grande",
		"Larger text": "Texto más grande",
		"Reading": "Lectura",
		"Easier-to-read font and spacing": "Fuente y espaciado más legibles",
		"Easier-to-read font on.": "Fuente más legible activada.",
		"Easier-to-read font off.": "Fuente más legible desactivada.",
		// The English word stays next to the Spanish so anyone can find the way back.
		"Language": "Idioma / Language",
		"Reset to default": "Restablecer ajustes",
		"Settings reset to default.": "Se han restablecido los ajustes predeterminados.",

		// ---------- page titles ----------
		"ClimaFlo | Explore Climate Data": "ClimaFlo | Explore datos climáticos",
		"Flags": "Banderas",
		"Select a Flag to view it's country info.": "Seleccione una bandera para ver la información del país.",
		"ClimaFlo | About Us": "ClimaFlo | Quiénes somos",
		"ClimaFlo | News": "ClimaFlo | Noticias",
		"ClimaFlo | Visual Comparisons": "ClimaFlo | Comparaciones visuales",
		"Country Info": "Información del país",

		// ---------- home page (Mainpage.html, js/map.js, js/newsbar.js) ----------
		"DISCOVER OUR PLANET": "DESCUBRA NUESTRO PLANETA",
		"Explore global climate data.": "Explore los datos climáticos mundiales.",
		"Select a country on the map, explore energy and emissions information, and compare how countries are changing.":
			"Seleccione un país en el mapa, consulte información sobre energía y emisiones, y compare cómo están cambiando los países.",
		"GET STARTED": "EMPEZAR",
		"Explore ClimaFlo": "Descubra ClimaFlo",
		"Find your way around the climate and energy information in this project.":
			"Oriéntese en la información sobre clima y energía de este proyecto.",
		"Country rankings": "Clasificación de países",
		"Compare country results": "Compare los resultados de los países",
		"Country information": "Información por país",
		"Explore individual profiles": "Consulte cada perfil",
		"Climate stories": "Noticias del clima",
		"Discover the news section": "Descubra la sección de noticias",
		"CLIMATE · ENERGY · EMISSIONS": "CLIMA · ENERGÍA · EMISIONES",
		"WORLD MAP": "MAPA MUNDIAL",
		"Select a country": "Seleccione un país",
		"Interactive map of the world": "Mapa interactivo del mundo",
		"Map unavailable. Use the country links in the navigation instead.":
			"Mapa no disponible. Use los enlaces de países de la navegación.",
		"Map zoom": "Zoom del mapa",
		"Zoom in on map": "Acercar el mapa",
		"Zoom in": "Acercar",
		"Zoom out of map": "Alejar el mapa",
		"Zoom out": "Alejar",
		"Click to view climate information": "Haga clic para ver la información climática",
		"FEATURED CLIMATE STORIES": "NOTICIAS DEL CLIMA DESTACADAS",
		"Climate news": "Noticias del clima",
		"View all": "Ver todo",
		"Loading stories from the News page…": "Cargando noticias desde la página de Noticias…",
		"Latest climate news": "Últimas noticias del clima",
		"carousel": "carrusel",
		"News carousel controls": "Controles del carrusel de noticias",
		"Previous news story": "Noticia anterior",
		"Previous story": "Noticia anterior",
		"Next news story": "Noticia siguiente",
		"Next story": "Noticia siguiente",
		"Pause automatic rotation": "Pausar el cambio automático",
		"Pause": "Pausa",
		"Play": "Reproducir",
		"Try again": "Reintentar",
		"Synced from the News page · Click a story to read the full article.":
			"Sincronizado con la página de Noticias · Haga clic en una noticia para leer el artículo completo.",
		"Synced from the News page every 2 minutes · Stories open on the publisher's site.":
			"Se sincroniza con la página de Noticias cada 2 minutos · Las noticias se abren en el sitio del editor.",
		"Could not load the News page. Run the project with Live Server, then try again.":
			"No se pudo cargar la página de Noticias. Ejecute el proyecto con Live Server y vuelva a intentarlo.",
		"Showing previously loaded stories. News page temporarily unavailable.":
			"Se muestran noticias cargadas anteriormente. La página de Noticias no está disponible temporalmente.",
		"Read on News page": "Leer en la página de Noticias",
		"Read on the original site": "Leer en el sitio original (en inglés)",
		"Climate news illustration": "Ilustración de noticias del clima",
		"Illustrative image": "Imagen ilustrativa",

		// ---------- news page (newspage.html) ----------
		"CLIMAFLO NEWS": "NOTICIAS DE CLIMAFLO",
		"Climate news and updates": "Noticias y novedades del clima",
		"Recent climate and energy stories from trusted sources. Each story links to the original article, which opens in a new tab. The homepage carousel shows the same stories.":
			"Noticias recientes sobre clima y energía de fuentes fiables. Cada noticia enlaza con el artículo original en inglés, que se abre en una pestaña nueva. El carrusel de la página de inicio muestra las mismas noticias.",
		"Stories selected": "Noticias seleccionadas el",
		"Featured climate stories": "Noticias del clima destacadas",
		"Featured stories": "Noticias destacadas",
		"Three stories · Links go to the original publisher": "Tres noticias · Los enlaces llevan al editor original (en inglés)",
		"(opens in a new tab)": "(se abre en una pestaña nueva)",
		"Climate science": "Ciencia del clima",
		"Renewable energy": "Energías renovables",
		"Emissions": "Emisiones",
		"Solar panels": "Paneles solares",
		"various boats including cargo ships in body of water": "Varios barcos, entre ellos buques de carga, en el agua",
		"International Energy Agency ·": "Agencia Internacional de la Energía ·",
		"Arctic Sea Ice Reaches 2026 Annual Minimum Extent": "El hielo marino del Ártico alcanza su extensión mínima anual de 2026",
		"Arctic sea ice shrank to about 4.6 million square kilometres on 12 September, tying 2008, 2010 and 2025 for the 10th-lowest minimum in the satellite record.":
			"El 12 de septiembre, el hielo marino del Ártico se redujo a unos 4,6 millones de kilómetros cuadrados, empatando con 2008, 2010 y 2025 como el décimo mínimo más bajo del registro satelital.",
		"The 20 lowest minimums on record have all come since 2007.": "Los 20 mínimos más bajos registrados se han producido todos desde 2007.",
		"Energy security concerns spur faster renewables growth across a widening constellation of countries":
			"La preocupación por la seguridad energética acelera el crecimiento de las renovables en cada vez más países",
		"The International Energy Agency's Renewables 2026 report expects global renewable power capacity to grow by almost 4,800 GW between 2026 and 2031, nearly 60% more than in the previous six years, as countries look to secure their energy supplies.":
			"El informe «Renewables 2026» de la Agencia Internacional de la Energía prevé que la capacidad mundial de generación renovable crezca casi 4800 GW entre 2026 y 2031, casi un 60 % más que en los seis años anteriores, a medida que los países buscan asegurar su suministro energético.",
		"Analysis: Fossil-fuel CO2 emissions set to dip in 2026 as Iran conflict hits oil use":
			"Análisis: las emisiones de CO₂ de combustibles fósiles bajarán en 2026 por el impacto del conflicto en Irán sobre el consumo de petróleo",
		"Global Carbon Project figures suggest fossil CO2 emissions will fall by about 0.4% in 2026, to 38.2 billion tonnes, mainly because oil use dropped.":
			"Las cifras del Global Carbon Project indican que las emisiones fósiles de CO₂ caerán alrededor de un 0,4 % en 2026, hasta 38.200 millones de toneladas, sobre todo por la caída del consumo de petróleo.",
		"Including land-use change, total CO2 emissions are still set to reach a record 43.3 billion tonnes.":
			"Si se incluyen los cambios de uso del suelo, las emisiones totales de CO₂ alcanzarán aun así un récord de 43.300 millones de toneladas.",

		// ---------- about us (Aboutus.html) ----------
		"About Us": "Quiénes somos",
		"Ice melt": "Deshielo",
		"Melting icebergs in the Arctic Ocean": "Icebergs derritiéndose en el océano Ártico",
		"Industrial Pollution": "Contaminación industrial",
		"factory site releasing large plumes of smoke and steam into the sky": "Instalación industrial que expulsa grandes columnas de humo y vapor al cielo",
		"whywedothis": "Por qué lo hacemos",
		"conceptual graphic representing ESG (Environmental, Social, and Governance) investing, green finance, and sustainable technology":
			"Gráfico conceptual sobre la inversión ESG (ambiental, social y de gobernanza), las finanzas verdes y la tecnología sostenible",
		"What you can do": "Lo que usted puede hacer",
		"Why we do this": "Por qué lo hacemos",
		"Meet the Team": "Conozca al equipo",
		"Role: Frontend Developer/ Project Manager": "Función: desarrollo frontend / dirección del proyecto",
		"Role: Frontend Developer": "Función: desarrollo frontend",
		"Role: Backend Developer": "Función: desarrollo backend",
		"Role: Database Developer": "Función: desarrollo de bases de datos",
		"Role: Documentation": "Función: documentación",
		"Partial Role: Backend Developer": "Función secundaria: desarrollo backend",
		"Partial Role: Frontend Developer": "Función secundaria: desarrollo frontend",
		"Welcome!": "¡Le damos la bienvenida!",
		"Our mission is to make global climate data clear, accessible, and meaningful for everyone.":
			"Nuestra misión es que los datos climáticos mundiales sean claros, accesibles y significativos para todos.",
		"Unlike Traditional Websites where information is all clsutred within a small section and tones of writing just to confuse the user , we focus on providing a user-friendly experience that allows you to explore climate information without needing to be a data expert.":
			"A diferencia de los sitios web tradicionales, donde toda la información se amontona en un espacio reducido y los bloques de texto solo confunden al usuario, nos centramos en ofrecer una experiencia sencilla que le permite explorar la información climática sin necesidad de ser experto en datos.",
		"Our platform is designed to help you understand the impact of climate change on different countries and regions, empowering you to make informed decisions and take action.Climate change affects both natural environments and human societies through widespread disruptions to global weather, ecosystems, and human health.":
			"Nuestra plataforma está pensada para ayudarle a entender el impacto del cambio climático en distintos países y regiones, para que pueda tomar decisiones informadas y actuar. El cambio climático afecta tanto a los entornos naturales como a las sociedades humanas, con alteraciones generalizadas del clima mundial, los ecosistemas y la salud humana.",
		"As global surface temperatures rise due to greenhouse gas emissions, weather patterns become increasingly erratic , causing longer heatwaves, more severe droughts, and intense rainfall events that trigger flooding.":
			"A medida que las temperaturas de la superficie terrestre aumentan por las emisiones de gases de efecto invernadero, el tiempo se vuelve cada vez más irregular: olas de calor más largas, sequías más graves y lluvias intensas que provocan inundaciones.",
		"Warmer ocean temperatures drive thermal expansion and accelerate the melting of glaciers and ice sheets, causing rising sea levels that threaten coastal communities and low-lying regions.":
			"El calentamiento de los océanos provoca su dilatación térmica y acelera el deshielo de glaciares y capas de hielo, lo que eleva el nivel del mar y amenaza a las comunidades costeras y a las zonas bajas.",
		"Additionally, oceans absorb excess carbon dioxide, leading to ocean acidification that harms coral reefs and marine food chains.":
			"Además, los océanos absorben el exceso de dióxido de carbono, lo que provoca su acidificación y daña los arrecifes de coral y las cadenas alimentarias marinas.",
		"These environmental shifts destroy critical habitats, pushing many species toward extinction while threatening global food production, damaging infrastructure, and increasing risks to human health through heat stress, vector-borne diseases, and climate-induced displacement.":
			"Estos cambios ambientales destruyen hábitats fundamentales y empujan a muchas especies hacia la extinción, a la vez que amenazan la producción mundial de alimentos, dañan las infraestructuras y aumentan los riesgos para la salud humana por el estrés térmico, las enfermedades transmitidas por vectores y los desplazamientos causados por el clima.",
		"Through our platform, you can actively engage in the fight against climate change by using clear, data-driven insights to make informed decisions and drive meaningful impact.":
			"A través de nuestra plataforma, puede participar activamente en la lucha contra el cambio climático usando información clara y basada en datos para tomar decisiones informadas y lograr un impacto real.",
		"By exploring our interactive map, you can search and filter countries by their energy consumption, carbon footprint, and climate behavior trends to discover how different regions perform.":
			"Con nuestro mapa interactivo puede buscar y filtrar países por su consumo de energía, su huella de carbono y sus tendencias climáticas para descubrir cómo se comportan las distintas regiones.",
		"You can use our color-coded climate rating scores to easily compare sustainability efforts worldwide, helping you evaluate your own habits or make environmentally conscious decisions when traveling.":
			"Puede usar nuestras puntuaciones climáticas por colores para comparar fácilmente los esfuerzos de sostenibilidad en todo el mundo, lo que le ayuda a evaluar sus propios hábitos o a tomar decisiones más respetuosas con el medio ambiente cuando viaja.",
		"For educators, activists, journalists, and everyday citizens, our site provides accessible, up-to-date data without overwhelming complexity, giving you the clear evidence needed to hold governments accountable to their climate promises and advocate for stronger policy changes in your community.":
			"Para docentes, activistas, periodistas y la ciudadanía en general, nuestro sitio ofrece datos accesibles y actualizados sin una complejidad abrumadora, con pruebas claras para exigir a los gobiernos que cumplan sus promesas climáticas y para defender políticas más ambiciosas en su comunidad.",
		"At ClimaFlo, we believe that understanding the global climate crisis shouldn't require a degree in data science or environmental policy.":
			"En ClimaFlo creemos que entender la crisis climática mundial no debería requerir un título en ciencia de datos ni en política ambiental.",
		"While traditional platforms focus heavily on short-term weather forecasts or present complex, dense information that can alienate everyday users, our web application bridges this gap by transforming intricate global climate metrics into an intuitive, engaging experience.":
			"Mientras que las plataformas tradicionales se centran sobre todo en previsiones meteorológicas a corto plazo o presentan información compleja y densa que puede alejar al público general, nuestra aplicación web cubre ese vacío al convertir complejos indicadores climáticos mundiales en una experiencia intuitiva y atractiva.",
		"By offering clear country-level insights, energy waste statistics, and color-coded rating scores through an interactive map and smart filtering system, we empower a diverse audience—from everyday citizens and students to activists, journalists, and policymakers—to easily explore environmental trends, understand their local impact, and hold governments accountable to their climate targets.":
			"Al ofrecer información clara por país, estadísticas sobre el desperdicio de energía y puntuaciones por colores mediante un mapa interactivo y un sistema de filtros inteligente, permitimos que un público diverso —desde la ciudadanía y el alumnado hasta activistas, periodistas y responsables políticos— explore fácilmente las tendencias ambientales, entienda su impacto local y exija a los gobiernos que cumplan sus objetivos climáticos.",

		// ---------- rankings (Rank.html, js/ranking.js) ----------
		"COUNTRY RANKINGS": "CLASIFICACIÓN DE PAÍSES",
		"Check countries' environmental efficiency rankings and compare performance using climate and emissions data.":
			"Consulte la clasificación de los países según su eficiencia ambiental y compare su desempeño con datos de clima y emisiones.",
		"Scores compare countries by CO₂ emissions per person for the selected year. Higher scores indicate lower emissions per person.":
			"Las puntuaciones comparan los países según sus emisiones de CO₂ por persona en el año seleccionado. Una puntuación más alta indica menos emisiones por persona.",
		"Loading rankings…": "Cargando clasificaciones…",
		"Year": "Año",
		"Filter": "Filtrar",
		"Region": "Región",
		"Rating": "Valoración",
		"Good": "Buena",
		"Fair": "Regular",
		"Poor": "Mala",
		"Score": "Puntuación",
		"Lowest score": "Puntuación mínima",
		"Highest score": "Puntuación máxima",
		"Clear filters": "Borrar filtros",
		"Sort by": "Ordenar",
		"Sort rankings by": "Ordenar la clasificación por",
		"Score: high to low": "Puntuación: de mayor a menor",
		"Score: low to high": "Puntuación: de menor a mayor",
		"Country: A to Z": "País: de la A a la Z",
		"Country: Z to A": "País: de la Z a la A",
		"Country CO₂ emissions rankings": "Clasificación de países por emisiones de CO₂",
		"Rank": "Puesto",
		"Country": "País",
		"No climate rankings are available.": "No hay clasificaciones climáticas disponibles.",
		"Rankings could not be loaded.": "No se pudieron cargar las clasificaciones.",
		// Regions from the data
		"Africa": "África",
		"Americas": "América",
		"Asia": "Asia",
		"Europe": "Europa",
		"Oceania": "Oceanía",
		"Polar": "Regiones polares",

		// ---------- comparisons (VisualComparisions.html, js/VisualComparisons.js) ----------
		"Visual Comparisons": "Comparaciones visuales",
		"Compare emissions and energy across years. Choose up to eight countries from the suggestions; your choices apply to all charts. Scroll down to view different charts":
			"Compare las emisiones y la energía a lo largo de los años. Elija hasta ocho países de las sugerencias; su selección se aplica a todos los gráficos. Desplácese hacia abajo para ver los distintos gráficos.",
		"WARNING:": "ATENCIÓN:",
		"some countries may not have recorded data for certian metrics": "algunos países pueden no tener datos registrados para ciertos indicadores.",
		"Add country": "Añadir país",
		"Reset": "Restablecer",
		"Loading country suggestions…": "Cargando sugerencias de países…",
		"Select up to eight countries to compare their emissions and energy.":
			"Seleccione hasta ocho países para comparar sus emisiones y su energía.",
		"No matching countries.": "No hay países que coincidan.",
		"1 matching countries": "1 país coincidente",
		"Couldn't update the comparisons.": "No se pudieron actualizar las comparaciones.",
		"The comparisons are unavailable.": "Las comparaciones no están disponibles.",
		"CO₂ emissions": "Emisiones de CO₂",
		"Total CO₂ emissions in million tonnes.": "Emisiones totales de CO₂ en millones de toneladas.",
		"Line chart comparing total CO₂ emissions by country and year": "Gráfico de líneas que compara las emisiones totales de CO₂ por país y año",
		"Primary energy consumption, measured in TWh.": "Consumo de energía primaria, en TWh.",
		"Line chart comparing primary energy consumption by country and year": "Gráfico de líneas que compara el consumo de energía primaria por país y año",
		"Renewable energy share": "Cuota de energías renovables",
		"Renewable energy as a percentage of total energy.": "Energías renovables como porcentaje de la energía total.",
		"Line chart comparing renewable energy share by country and year": "Gráfico de líneas que compara la cuota de energías renovables por país y año",
		"Average yearly CO₂ emissions": "Emisiones anuales medias de CO₂",
		"Average emissions added from 1990–2024 (million tonnes).": "Emisiones medias acumuladas en 1990–2024 (millones de toneladas).",
		"Pie chart comparing average annual global and selected-country CO₂ emissions added up from 1990 to 2024":
			"Gráfico circular que compara las emisiones anuales medias de CO₂ mundiales y de los países seleccionados, acumuladas de 1990 a 2024",
		"Average yearly primary energy": "Energía primaria anual media",
		"Average primary energy added up from 1990–2024 (TWh).": "Energía primaria media acumulada en 1990–2024 (TWh).",
		"Pie chart comparing average annual global and selected-country primary energy added up from 1990 to 2024":
			"Gráfico circular que compara la energía primaria anual media mundial y de los países seleccionados, acumulada de 1990 a 2024",
		"Average renewable share": "Cuota media de renovables",
		"Selected countries' average renewable share, 1990–2024.": "Cuota media de renovables de los países seleccionados, 1990–2024.",
		"Pie chart comparing selected countries' average renewable energy shares added up from 1990 to 2024":
			"Gráfico circular que compara la cuota media de energías renovables de los países seleccionados de 1990 a 2024",
		// Chart text (drawn in the chart, not the page)
		"Total CO₂ emissions (million tonnes)": "Emisiones totales de CO₂ (Mt)",
		"Primary energy (TWh)": "Energía primaria (TWh)",
		"Renewable energy share (%)": "Cuota de energías renovables (%)",
		"Rest of world": "Resto del mundo",
		"no data available": "no hay datos disponibles",
		"Average global and selected-country totals from 1990 to 2024": "Totales medios mundiales y de los países seleccionados de 1990 a 2024",
		"Average renewable energy shares from 1990 to 2024": "Cuotas medias de energías renovables de 1990 a 2024",
		"million tonnes": "millones de toneladas",
		"% renewable share": "% de cuota renovable",
		// Data tables under each comparison chart
		"View data table": "Ver tabla de datos",
		"Hide data table": "Ocultar tabla de datos",
		"Country name": "País",
		"Total CO₂": "CO₂ total",
		"Total CO₂ emissions by country": "Emisiones totales de CO₂ por país",
		"Primary energy by country": "Energía primaria por país",
		"Renewable energy share by country": "Cuota de energías renovables por país",
		"Average difference in total CO₂": "Diferencia media en el CO₂ total",
		"Average difference in primary energy": "Diferencia media en la energía primaria",
		"Average difference in renewable energy share": "Diferencia media en la cuota de energías renovables",
		"No data": "Sin datos",

		// ---------- country page (countryinfo.html and its scripts) ----------
		"Loading…": "Cargando…",
		"Country not found": "País no encontrado",
		"Couldn't load country info": "No se pudo cargar la información del país",
		"Country details": "Datos del país",
		"Capital": "Capital",
		"Population": "Población",
		"Not available": "No disponible",
		"No data available": "No hay datos disponibles",
		"Select a year": "Seleccione un año",
		"Measured data": "Dato medido",
		"Values": "Valores",
		"Historical data": "Datos históricos",
		"(data unavailable)": "(sin datos)",
		// Emissions
		"View emissions by year": "Ver emisiones por año",
		"Select emissions data year": "Seleccionar el año de los datos de emisiones",
		"Select a year to view emissions data.": "Seleccione un año para ver los datos de emisiones.",
		"No emissions data available": "No hay datos de emisiones disponibles",
		"Emissions Overview": "Resumen de emisiones",
		"Choose one emissions overview": "Elija un resumen de emisiones",
		"Select an emissions overview to display.": "Seleccione un resumen de emisiones para mostrarlo.",
		"Emissions overview is unavailable for this country.": "El resumen de emisiones no está disponible para este país.",
		"Total CO2": "CO₂ total",
		"Land-use CO2": "CO₂ por uso del suelo",
		"CO2 per person": "CO₂ por persona",
		"Emissions data for selected year": "Datos de emisiones del año seleccionado",
		"Total CO2 history": "Evolución del CO₂ total",
		"Line graph showing total CO2 emissions annually in million tonnes.": "Gráfico de líneas de las emisiones totales anuales de CO₂, en millones de toneladas.",
		"Line chart showing total CO2 emissions by year": "Gráfico de líneas de las emisiones totales de CO₂ por año",
		"Land-use CO2 history": "Evolución del CO₂ por uso del suelo",
		"Line graph showing annual CO2 emissions from land use in million tonnes.": "Gráfico de líneas de las emisiones anuales de CO₂ por uso del suelo, en millones de toneladas.",
		"Line chart showing land-use CO2 emissions by year": "Gráfico de líneas de las emisiones de CO₂ por uso del suelo por año",
		"CO2 per person history": "Evolución del CO₂ por persona",
		"Line graph showing tonnes of CO2 emitted per person annually.": "Gráfico de líneas de las toneladas de CO₂ emitidas por persona cada año.",
		"Line chart showing CO2 emissions per person by year": "Gráfico de líneas de las emisiones de CO₂ por persona por año",
		"Tonnes per person": "Toneladas por persona",
		"Million tonnes": "Millones de toneladas",
		// Energy
		"Energy": "Energía",
		"View energy by year": "Ver energía por año",
		"Select energy data year": "Seleccionar el año de los datos de energía",
		"Select a year to view energy data.": "Seleccione un año para ver los datos de energía.",
		"No energy data available": "No hay datos de energía disponibles",
		"Energy Overview": "Resumen de energía",
		"Choose which energy information to display.": "Elija qué información de energía mostrar.",
		"Energy overview is unavailable for this country.": "El resumen de energía no está disponible para este país.",
		"Primary energy": "Energía primaria",
		"primary energy": "Energía primaria",
		"Renewable share": "Cuota renovable",
		"renewable share": "Cuota renovable",
		"Show renewable share": "Mostrar la cuota renovable",
		"Latest primary energy (": "Energía primaria más reciente (",
		"Highest primary energy": "Energía primaria máxima",
		"Lowest primary energy": "Energía primaria mínima",
		"10-year average primary energy": "Energía primaria, media de 10 años",
		"Latest renewable share (": "Cuota renovable más reciente (",
		"Highest renewable share": "Cuota renovable máxima",
		"Lowest renewable share": "Cuota renovable mínima",
		"10-year average renewable share": "Cuota renovable, media de 10 años",
		"Energy data for selected year": "Datos de energía del año seleccionado",
		"Primary energy history": "Evolución de la energía primaria",
		"Line graph showing primary energy consumption annually in TWh.": "Gráfico de líneas del consumo anual de energía primaria, en TWh.",
		"Line chart showing primary energy consumption by year": "Gráfico de líneas del consumo de energía primaria por año",
		"Primary energy consumption & renewable share": "Consumo de energía primaria y cuota renovable",
		"Primary energy in TWh compared with renewable share percentage.": "Energía primaria en TWh comparada con el porcentaje de cuota renovable.",
		"Mixed chart showing primary energy consumption and renewable share by year": "Gráfico combinado del consumo de energía primaria y la cuota renovable por año",
		"Primary energy data is unavailable": "No hay datos de energía primaria",
		"Renewable energy data is unavailable": "No hay datos de energías renovables",
		"Renewable share (%)": "Cuota renovable (%)",
		// Temperature
		"Temperature": "Temperatura",
		"View temperature by year": "Ver temperatura por año",
		"Select temperature data year": "Seleccionar el año de los datos de temperatura",
		"Select a year to view temperature data.": "Seleccione un año para ver los datos de temperatura.",
		"No temperature data available": "No hay datos de temperatura disponibles",
		"Temperature Overview": "Resumen de temperatura",
		"Annual anomalies relative to the dataset's reference average.": "Anomalías anuales respecto a la media de referencia del conjunto de datos.",
		"Temperature overview is unavailable for this country.": "El resumen de temperatura no está disponible para este país.",
		"Latest temperature anomaly (": "Anomalía de temperatura más reciente (",
		"Highest anomaly": "Anomalía máxima",
		"Lowest anomaly": "Anomalía mínima",
		"10-year average anomaly": "Anomalía media de 10 años",
		"Recent average anomaly": "Anomalía media reciente",
		"Warmer than the reference average": "Más cálido que la media de referencia",
		"Cooler than the reference average": "Más frío que la media de referencia",
		"At the reference average": "Igual a la media de referencia",
		"Temperature data for selected year": "Datos de temperatura del año seleccionado",
		"Temperature anomaly": "Anomalía de temperatura",
		"temperature anomaly": "Anomalía de temperatura",
		"Temperature anomaly history": "Evolución de la anomalía de temperatura",
		"Bar chart showing annual temperature anomaly in °C.": "Gráfico de barras de la anomalía de temperatura anual, en °C.",
		"Bar chart showing temperature anomaly by year in degrees Celsius": "Gráfico de barras de la anomalía de temperatura por año, en grados Celsius",
		"Temperature anomaly data is unavailable": "No hay datos de anomalía de temperatura",
		"Temperature anomaly (°C)": "Anomalía de temperatura (°C)"
	},

	templates: {
		// Every page
		"{#count} countries · A–Z": "{count} países · A–Z",
		"No supported country called \"{name}\"": "No hay ningún país disponible llamado «{name}»",
		"Language: {name}.": "Idioma / Language: {name}.",

		// Home page map and news
		"{country}: open country information": "{country}: abrir la información del país",
		"Region: {region}": "Región: {region}",
		"CO₂ emission score: {score}": "Puntuación de emisiones de CO₂: {score}",
		"Population: {population}": "Población: {population}",
		"Read on {source}": "Leer en {source} (en inglés)",
		"Illustrative image · Photo: {credit}": "Imagen ilustrativa · Foto: {credit}",

		// Rankings
		"{#count} countries ranked for {#year}.": "Clasificación {year}: {count} países.",
		"Showing {#shown} of {#total} countries for {#year}.": "Países mostrados en {year}: {shown} de {total}.",
		"No countries match these filters for {#year}.": "Ningún país coincide con estos filtros en {year}.",
		"No rankings available for {#year}.": "No hay clasificación disponible para {year}.",
		"{#low} to {#high}": "de {low} a {high}",
		"{#score}/100": "{score}/100",
		"Filter ({#count})": "Filtrar ({count})",

		// Comparisons
		"Country {#number}": "País {number}",
		"Choose a country from the suggestions for Country {#number}.": "Elija un país de las sugerencias para el campo País {number}.",
		"{country} is already selected.": "Ya está seleccionado: {country}.",
		"{#count} matching countries": "{count} países coincidentes",
		"Values are in {unit}.": "Valores en {unit}.",

		// Country page values and overviews
		"Flag of {country}": "Bandera: {country}",
		"Energy data: {#year}": "Datos de energía: {year}",
		"Emissions data: {#year}": "Datos de emisiones: {year}",
		"Temperature data: {#year}": "Datos de temperatura: {year}",
		"Latest {metric} ({#year})": "{metric}, valor más reciente ({year})",
		"Highest {metric}": "{metric}: máximo",
		"Lowest {metric}": "{metric}: mínimo",
		"10-year average {metric}": "{metric}: media de 10 años",
		"Recent average {metric}": "{metric}: media reciente",
		"{#count} available years ({range})": "Años disponibles: {count} ({range})",
		"{#count} years of records": "Años con datos: {count}",
		"{metric} data is unavailable": "{metric}: no hay datos",

		// Numbers with units (page and charts)
		"{#value} million tonnes": "{value} Mt",
		"{#value} tonnes per person": "{value} t por persona",
		"{#value} TWh primary energy": "{value} TWh de energía primaria",
		"{#value} TWh": "{value} TWh",
		"{#value}% renewable share": "{value} % de cuota renovable",
		"{#value} % renewable share": "{value} % de cuota renovable",
		"{#value} %": "{value}\u00a0%",
		"{#value}%": "{value} %",
		"{#value} °C": "{value} °C"
	},

	patterns: [
		// Dates such as "17 November 2026" -> "17 de noviembre de 2026"
		[
			/^(\d{1,2}) (January|February|March|April|May|June|July|August|September|October|November|December) (\d{4})$/,
			(date, day, month, year) => `${day} de ${{
				January: "enero", February: "febrero", March: "marzo", April: "abril", May: "mayo", June: "junio",
				July: "julio", August: "agosto", September: "septiembre", October: "octubre", November: "noviembre", December: "diciembre"
			}[month]} de ${year}`
		]
	]
};

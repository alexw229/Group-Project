/*
 * Hindi text for the Language setting in the accessibility menu (js/a11y.js).
 * Load it in <head> before js/a11y.js on every page. Works the same way as js/lang-de.js:
 * see the notes at the top of that file.
 *
 * Hindi notes:
 *   - Numbers use the Indian grouping (lakh and crore): 84,075,075 is shown as 8,40,75,075.
 *     The locale "hi-IN" does this, and keeps the digits 0-9 used in the charts.
 *   - Sentences end with the purna viram (।) rather than a full stop.
 *   - Counts are written so the noun doesn't change with the number ("213 देश").
 */
window.CF_LANGUAGES = window.CF_LANGUAGES || {};
window.CF_LANGUAGES.hi = {
	name: "हिन्दी",
	locale: "hi-IN",

	words: {
		// ---------- every page: header, navigation, search and footer ----------
		"ClimaFlo home": "ClimaFlo होम",
		"Main navigation": "मुख्य नेविगेशन",
		"Home": "होम",
		"Countries": "देश",
		"Available countries": "उपलब्ध देश",
		"Loading countries…": "देश लोड हो रहे हैं…",
		"Loading countries...": "देश लोड हो रहे हैं…",
		"Rankings": "रैंकिंग",
		"Comparisons": "तुलना",
		"News": "समाचार",
		"About us": "हमारे बारे में",
		"Search for a country": "कोई देश खोजें",
		"Search countries...": "देश खोजें…",
		"Search": "खोजें",
		"Contact us": "संपर्क करें",
		"© 2026 · Group 8 · University project": "© 2026 · समूह 8 · विश्वविद्यालय परियोजना",
		"© ClimaFlo · Group 8 · University project": "© ClimaFlo · समूह 8 · विश्वविद्यालय परियोजना",
		"Country list unavailable. Open via Live Server.": "देशों की सूची उपलब्ध नहीं है। Live Server से खोलें।",
		"Country search unavailable.": "देश खोज उपलब्ध नहीं है।",
		"Search unavailable. Open via Live Server.": "खोज उपलब्ध नहीं है। Live Server से खोलें।",

		// ---------- accessibility menu (js/a11y.js) ----------
		"Accessibility settings": "सुलभता सेटिंग्स",
		"Accessibility": "सुलभता",
		"Colours": "रंग",
		"Default": "डिफ़ॉल्ट",
		"Red-green safe": "लाल-हरा अनुकूल",
		"Blue-yellow safe": "नीला-पीला अनुकूल",
		"Text size": "टेक्स्ट का आकार",
		"Normal text": "सामान्य टेक्स्ट",
		"Large text": "बड़ा टेक्स्ट",
		"Larger text": "और बड़ा टेक्स्ट",
		"Reading": "पढ़ना",
		"Easier-to-read font and spacing": "पढ़ने में आसान फ़ॉन्ट और अंतराल",
		"Easier-to-read font on.": "पढ़ने में आसान फ़ॉन्ट चालू।",
		"Easier-to-read font off.": "पढ़ने में आसान फ़ॉन्ट बंद।",
		// The English word stays next to the Hindi so anyone can find the way back.
		"Language": "भाषा / Language",
		"Reset to default": "डिफ़ॉल्ट पर रीसेट करें",
		"Settings reset to default.": "सेटिंग्स डिफ़ॉल्ट पर रीसेट हो गईं।",

		// ---------- page titles ----------
		"ClimaFlo | Explore Climate Data": "ClimaFlo | जलवायु डेटा देखें",
		"Flags": "झंडे",
		"Select a Flag to view it's country info.": "देश की जानकारी देखने के लिए कोई झंडा चुनें।",
		"ClimaFlo | About Us": "ClimaFlo | हमारे बारे में",
		"ClimaFlo | News": "ClimaFlo | समाचार",
		"ClimaFlo | Visual Comparisons": "ClimaFlo | दृश्य तुलना",
		"Country Info": "देश की जानकारी",

		// ---------- home page (Mainpage.html, js/map.js, js/newsbar.js) ----------
		"DISCOVER OUR PLANET": "हमारी पृथ्वी को जानें",
		"Explore global climate data.": "वैश्विक जलवायु डेटा देखें।",
		"Select a country on the map, explore energy and emissions information, and compare how countries are changing.":
			"मानचित्र पर कोई देश चुनें, ऊर्जा और उत्सर्जन की जानकारी देखें, और तुलना करें कि देश कैसे बदल रहे हैं।",
		"GET STARTED": "शुरू करें",
		"Explore ClimaFlo": "ClimaFlo को जानें",
		"Find your way around the climate and energy information in this project.":
			"इस परियोजना में जलवायु और ऊर्जा की जानकारी तक आसानी से पहुँचें।",
		"Country rankings": "देशों की रैंकिंग",
		"Compare country results": "देशों के परिणामों की तुलना करें",
		"Country information": "देशों की जानकारी",
		"Explore individual profiles": "हर देश की प्रोफ़ाइल देखें",
		"Climate stories": "जलवायु की खबरें",
		"Discover the news section": "समाचार अनुभाग देखें",
		"CLIMATE · ENERGY · EMISSIONS": "जलवायु · ऊर्जा · उत्सर्जन",
		"WORLD MAP": "विश्व मानचित्र",
		"Select a country": "कोई देश चुनें",
		"Interactive map of the world": "विश्व का इंटरैक्टिव मानचित्र",
		"Map unavailable. Use the country links in the navigation instead.":
			"मानचित्र उपलब्ध नहीं है। इसके बजाय नेविगेशन में देशों के लिंक का उपयोग करें।",
		"Map zoom": "मानचित्र ज़ूम",
		"Zoom in on map": "मानचित्र पर ज़ूम इन करें",
		"Zoom in": "ज़ूम इन",
		"Zoom out of map": "मानचित्र से ज़ूम आउट करें",
		"Zoom out": "ज़ूम आउट",
		"Click to view climate information": "जलवायु जानकारी देखने के लिए क्लिक करें",
		"FEATURED CLIMATE STORIES": "चुनिंदा जलवायु खबरें",
		"Climate news": "जलवायु समाचार",
		"View all": "सभी देखें",
		"Loading stories from the News page…": "समाचार पृष्ठ से खबरें लोड हो रही हैं…",
		"Latest climate news": "नवीनतम जलवायु समाचार",
		"carousel": "कैरोसेल",
		"News carousel controls": "समाचार कैरोसेल नियंत्रण",
		"Previous news story": "पिछली खबर",
		"Previous story": "पिछली खबर",
		"Next news story": "अगली खबर",
		"Next story": "अगली खबर",
		"Pause automatic rotation": "अपने-आप बदलना रोकें",
		"Pause": "रोकें",
		"Play": "चलाएँ",
		"Try again": "फिर से कोशिश करें",
		"Synced from the News page · Click a story to read the full article.":
			"समाचार पृष्ठ से ली गई · पूरा लेख पढ़ने के लिए किसी खबर पर क्लिक करें।",
		"Synced from the News page every 2 minutes · Stories open on the publisher's site.":
			"हर 2 मिनट में समाचार पृष्ठ से अपडेट · खबरें प्रकाशक की साइट पर खुलती हैं।",
		"Could not load the News page. Run the project with Live Server, then try again.":
			"समाचार पृष्ठ लोड नहीं हो सका। प्रोजेक्ट को Live Server से चलाएँ, फिर दोबारा कोशिश करें।",
		"Showing previously loaded stories. News page temporarily unavailable.":
			"पहले लोड की गई खबरें दिखाई जा रही हैं। समाचार पृष्ठ अभी उपलब्ध नहीं है।",
		"Read on News page": "समाचार पृष्ठ पर पढ़ें",
		"Read on the original site": "मूल साइट पर पढ़ें (अंग्रेज़ी में)",
		"Climate news illustration": "जलवायु समाचार का चित्र",
		"Illustrative image": "प्रतीकात्मक चित्र",

		// ---------- news page (newspage.html) ----------
		"CLIMAFLO NEWS": "ClimaFlo समाचार",
		"Climate news and updates": "जलवायु समाचार और अपडेट",
		"Recent climate and energy stories from trusted sources. Each story links to the original article, which opens in a new tab. The homepage carousel shows the same stories.":
			"भरोसेमंद स्रोतों से जलवायु और ऊर्जा की ताज़ा खबरें। हर खबर अंग्रेज़ी में मूल लेख से जुड़ी है, जो नए टैब में खुलता है। होमपेज का कैरोसेल यही खबरें दिखाता है।",
		"Stories selected": "खबरें चुनी गईं:",
		"Featured climate stories": "चुनिंदा जलवायु खबरें",
		"Featured stories": "चुनिंदा खबरें",
		"Three stories · Links go to the original publisher": "तीन खबरें · लिंक मूल प्रकाशक पर ले जाते हैं (अंग्रेज़ी में)",
		"(opens in a new tab)": "(नए टैब में खुलता है)",
		"Climate science": "जलवायु विज्ञान",
		"Renewable energy": "नवीकरणीय ऊर्जा",
		"Emissions": "उत्सर्जन",
		"Solar panels": "सौर पैनल",
		"various boats including cargo ships in body of water": "पानी में मालवाहक जहाज़ों सहित कई नावें",
		"International Energy Agency ·": "अंतर्राष्ट्रीय ऊर्जा एजेंसी ·",
		"Arctic Sea Ice Reaches 2026 Annual Minimum Extent": "आर्कटिक समुद्री बर्फ़ 2026 में अपने वार्षिक न्यूनतम विस्तार पर पहुँची",
		"Arctic sea ice shrank to about 4.6 million square kilometres on 12 September, tying 2008, 2010 and 2025 for the 10th-lowest minimum in the satellite record.":
			"12 सितंबर को आर्कटिक समुद्री बर्फ़ घटकर लगभग 46 लाख वर्ग किलोमीटर रह गई। उपग्रह रिकॉर्ड में यह 2008, 2010 और 2025 के बराबर 10वाँ सबसे कम न्यूनतम स्तर है।",
		"The 20 lowest minimums on record have all come since 2007.": "रिकॉर्ड के 20 सबसे कम न्यूनतम स्तर सभी 2007 के बाद आए हैं।",
		"Energy security concerns spur faster renewables growth across a widening constellation of countries":
			"ऊर्जा सुरक्षा की चिंताओं से और भी ज़्यादा देशों में नवीकरणीय ऊर्जा तेज़ी से बढ़ रही है",
		"The International Energy Agency's Renewables 2026 report expects global renewable power capacity to grow by almost 4,800 GW between 2026 and 2031, nearly 60% more than in the previous six years, as countries look to secure their energy supplies.":
			"अंतर्राष्ट्रीय ऊर्जा एजेंसी की “Renewables 2026” रिपोर्ट का अनुमान है कि 2026 से 2031 के बीच वैश्विक नवीकरणीय बिजली क्षमता लगभग 4,800 GW बढ़ेगी, जो पिछले छह वर्षों से लगभग 60% अधिक है, क्योंकि देश अपनी ऊर्जा आपूर्ति सुरक्षित करना चाहते हैं।",
		"Analysis: Fossil-fuel CO2 emissions set to dip in 2026 as Iran conflict hits oil use":
			"विश्लेषण: ईरान संघर्ष से तेल की खपत घटने के कारण 2026 में जीवाश्म ईंधन से CO₂ उत्सर्जन घटने की संभावना",
		"Global Carbon Project figures suggest fossil CO2 emissions will fall by about 0.4% in 2026, to 38.2 billion tonnes, mainly because oil use dropped.":
			"ग्लोबल कार्बन प्रोजेक्ट के आँकड़ों के अनुसार 2026 में जीवाश्म CO₂ उत्सर्जन लगभग 0.4% घटकर 38.2 अरब टन रह जाएगा, मुख्य रूप से तेल की खपत कम होने के कारण।",
		"Including land-use change, total CO2 emissions are still set to reach a record 43.3 billion tonnes.":
			"भूमि-उपयोग में बदलाव को शामिल करने पर कुल CO₂ उत्सर्जन फिर भी 43.3 अरब टन के रिकॉर्ड स्तर तक पहुँच सकता है।",

		// ---------- about us (Aboutus.html) ----------
		"About Us": "हमारे बारे में",
		"Ice melt": "पिघलती बर्फ़",
		"Melting icebergs in the Arctic Ocean": "आर्कटिक महासागर में पिघलते हिमखंड",
		"Industrial Pollution": "औद्योगिक प्रदूषण",
		"factory site releasing large plumes of smoke and steam into the sky": "एक कारखाना, जिससे आसमान में धुएँ और भाप के बड़े गुबार उठ रहे हैं",
		"whywedothis": "हम यह क्यों करते हैं",
		"conceptual graphic representing ESG (Environmental, Social, and Governance) investing, green finance, and sustainable technology":
			"ESG (पर्यावरण, सामाजिक और शासन) निवेश, हरित वित्त और टिकाऊ तकनीक को दर्शाने वाला वैचारिक चित्र",
		"What you can do": "आप क्या कर सकते हैं",
		"Why we do this": "हम यह क्यों करते हैं",
		"Meet the Team": "हमारी टीम",
		"Role: Frontend Developer/ Project Manager": "भूमिका: फ्रंटएंड डेवलपर / प्रोजेक्ट मैनेजर",
		"Role: Frontend Developer": "भूमिका: फ्रंटएंड डेवलपर",
		"Role: Backend Developer": "भूमिका: बैकएंड डेवलपर",
		"Role: Database Developer": "भूमिका: डेटाबेस डेवलपर",
		"Role: Documentation": "भूमिका: दस्तावेज़ीकरण",
		"Partial Role: Backend Developer": "आंशिक भूमिका: बैकएंड डेवलपर",
		"Partial Role: Frontend Developer": "आंशिक भूमिका: फ्रंटएंड डेवलपर",
		"Welcome!": "स्वागत है!",
		"Our mission is to make global climate data clear, accessible, and meaningful for everyone.":
			"हमारा लक्ष्य वैश्विक जलवायु डेटा को सभी के लिए स्पष्ट, सुलभ और सार्थक बनाना है।",
		"Unlike Traditional Websites where information is all clsutred within a small section and tones of writing just to confuse the user , we focus on providing a user-friendly experience that allows you to explore climate information without needing to be a data expert.":
			"पारंपरिक वेबसाइटों में सारी जानकारी एक छोटे से हिस्से में ठुँसी होती है और ढेर सारा लिखा हुआ उपयोगकर्ता को उलझा देता है। इसके विपरीत, हम एक आसान अनुभव पर ध्यान देते हैं, जिससे आप डेटा विशेषज्ञ हुए बिना जलवायु जानकारी देख सकें।",
		"Our platform is designed to help you understand the impact of climate change on different countries and regions, empowering you to make informed decisions and take action.Climate change affects both natural environments and human societies through widespread disruptions to global weather, ecosystems, and human health.":
			"हमारा प्लेटफ़ॉर्म आपको यह समझने में मदद करता है कि जलवायु परिवर्तन अलग-अलग देशों और क्षेत्रों को कैसे प्रभावित करता है, ताकि आप सोच-समझकर निर्णय ले सकें और कदम उठा सकें। जलवायु परिवर्तन वैश्विक मौसम, पारिस्थितिक तंत्रों और मानव स्वास्थ्य में व्यापक गड़बड़ी के ज़रिए प्रकृति और मानव समाज, दोनों को प्रभावित करता है।",
		"As global surface temperatures rise due to greenhouse gas emissions, weather patterns become increasingly erratic , causing longer heatwaves, more severe droughts, and intense rainfall events that trigger flooding.":
			"ग्रीनहाउस गैस उत्सर्जन से पृथ्वी की सतह का तापमान बढ़ने के साथ मौसम लगातार अनिश्चित होता जा रहा है: लू लंबी चलती है, सूखा ज़्यादा गंभीर होता है और भारी बारिश बाढ़ लाती है।",
		"Warmer ocean temperatures drive thermal expansion and accelerate the melting of glaciers and ice sheets, causing rising sea levels that threaten coastal communities and low-lying regions.":
			"गर्म होते महासागरों का पानी फैलता है और हिमनदों तथा बर्फ़ की चादरों का पिघलना तेज़ हो जाता है। इससे समुद्र का स्तर बढ़ता है, जो तटीय समुदायों और निचले इलाकों के लिए ख़तरा है।",
		"Additionally, oceans absorb excess carbon dioxide, leading to ocean acidification that harms coral reefs and marine food chains.":
			"इसके अलावा, महासागर अतिरिक्त कार्बन डाइऑक्साइड सोख लेते हैं। इससे समुद्र का अम्लीकरण होता है, जो प्रवाल भित्तियों और समुद्री खाद्य शृंखलाओं को नुकसान पहुँचाता है।",
		"These environmental shifts destroy critical habitats, pushing many species toward extinction while threatening global food production, damaging infrastructure, and increasing risks to human health through heat stress, vector-borne diseases, and climate-induced displacement.":
			"ये पर्यावरणीय बदलाव महत्वपूर्ण आवासों को नष्ट करते हैं और कई प्रजातियों को विलुप्ति की ओर धकेलते हैं। साथ ही ये वैश्विक खाद्य उत्पादन को ख़तरे में डालते हैं, बुनियादी ढाँचे को नुकसान पहुँचाते हैं और गर्मी के तनाव, मच्छर जैसे रोगवाहकों से फैलने वाली बीमारियों तथा जलवायु के कारण होने वाले विस्थापन से मानव स्वास्थ्य के जोखिम बढ़ाते हैं।",
		"Through our platform, you can actively engage in the fight against climate change by using clear, data-driven insights to make informed decisions and drive meaningful impact.":
			"हमारे प्लेटफ़ॉर्म पर स्पष्ट, डेटा-आधारित जानकारी की मदद से आप सोच-समझकर निर्णय ले सकते हैं, सार्थक प्रभाव डाल सकते हैं और जलवायु परिवर्तन के ख़िलाफ़ लड़ाई में सक्रिय रूप से भाग ले सकते हैं।",
		"By exploring our interactive map, you can search and filter countries by their energy consumption, carbon footprint, and climate behavior trends to discover how different regions perform.":
			"हमारे इंटरैक्टिव मानचित्र पर आप देशों को उनकी ऊर्जा खपत, कार्बन फ़ुटप्रिंट और जलवायु रुझानों के आधार पर खोज और फ़िल्टर कर सकते हैं और जान सकते हैं कि अलग-अलग क्षेत्र कैसा प्रदर्शन कर रहे हैं।",
		"You can use our color-coded climate rating scores to easily compare sustainability efforts worldwide, helping you evaluate your own habits or make environmentally conscious decisions when traveling.":
			"हमारे रंग-आधारित जलवायु रेटिंग स्कोर से आप दुनिया भर के स्थिरता प्रयासों की आसानी से तुलना कर सकते हैं। इससे आप अपनी आदतों का आकलन कर सकते हैं या यात्रा करते समय पर्यावरण के प्रति जागरूक निर्णय ले सकते हैं।",
		"For educators, activists, journalists, and everyday citizens, our site provides accessible, up-to-date data without overwhelming complexity, giving you the clear evidence needed to hold governments accountable to their climate promises and advocate for stronger policy changes in your community.":
			"शिक्षकों, कार्यकर्ताओं, पत्रकारों और आम नागरिकों के लिए हमारी साइट बिना जटिलता के सुलभ और ताज़ा डेटा देती है, ताकि आपके पास सरकारों को उनके जलवायु वादों के लिए जवाबदेह ठहराने और अपने समुदाय में बेहतर नीतियों की माँग करने के लिए स्पष्ट प्रमाण हों।",
		"At ClimaFlo, we believe that understanding the global climate crisis shouldn't require a degree in data science or environmental policy.":
			"ClimaFlo में हमारा मानना है कि वैश्विक जलवायु संकट को समझने के लिए डेटा विज्ञान या पर्यावरण नीति की डिग्री ज़रूरी नहीं होनी चाहिए।",
		"While traditional platforms focus heavily on short-term weather forecasts or present complex, dense information that can alienate everyday users, our web application bridges this gap by transforming intricate global climate metrics into an intuitive, engaging experience.":
			"पारंपरिक प्लेटफ़ॉर्म ज़्यादातर अल्पकालिक मौसम पूर्वानुमान पर ध्यान देते हैं या ऐसी जटिल और घनी जानकारी देते हैं जो आम उपयोगकर्ताओं को दूर कर देती है। हमारा वेब ऐप्लिकेशन जटिल वैश्विक जलवायु आँकड़ों को सहज और रोचक अनुभव में बदलकर इस कमी को पूरा करता है।",
		"By offering clear country-level insights, energy waste statistics, and color-coded rating scores through an interactive map and smart filtering system, we empower a diverse audience—from everyday citizens and students to activists, journalists, and policymakers—to easily explore environmental trends, understand their local impact, and hold governments accountable to their climate targets.":
			"इंटरैक्टिव मानचित्र और स्मार्ट फ़िल्टरिंग के ज़रिए हम देश-स्तर की स्पष्ट जानकारी, ऊर्जा की बर्बादी के आँकड़े और रंग-आधारित रेटिंग स्कोर देते हैं। इससे आम नागरिक, छात्र, कार्यकर्ता, पत्रकार और नीति-निर्माता, सभी आसानी से पर्यावरणीय रुझान समझ सकते हैं, उनके स्थानीय प्रभाव को जान सकते हैं और सरकारों को उनके जलवायु लक्ष्यों के लिए जवाबदेह ठहरा सकते हैं।",

		// ---------- rankings (Rank.html, js/ranking.js) ----------
		"COUNTRY RANKINGS": "देशों की रैंकिंग",
		"Check countries' environmental efficiency rankings and compare performance using climate and emissions data.":
			"देशों की पर्यावरणीय दक्षता रैंकिंग देखें और जलवायु व उत्सर्जन डेटा के आधार पर उनके प्रदर्शन की तुलना करें।",
		"Scores compare countries by CO₂ emissions per person for the selected year. Higher scores indicate lower emissions per person.":
			"स्कोर चुने गए वर्ष में प्रति व्यक्ति CO₂ उत्सर्जन के आधार पर देशों की तुलना करते हैं। अधिक स्कोर का अर्थ है प्रति व्यक्ति कम उत्सर्जन।",
		"Loading rankings…": "रैंकिंग लोड हो रही है…",
		"Year": "वर्ष",
		"Filter": "फ़िल्टर",
		"Region": "क्षेत्र",
		"Rating": "रेटिंग",
		"Good": "अच्छा",
		"Fair": "मध्यम",
		"Poor": "ख़राब",
		"Score": "स्कोर",
		"Lowest score": "न्यूनतम स्कोर",
		"Highest score": "अधिकतम स्कोर",
		"Clear filters": "फ़िल्टर हटाएँ",
		"Sort by": "क्रम",
		"Sort rankings by": "रैंकिंग का क्रम",
		"Score: high to low": "स्कोर: अधिक से कम",
		"Score: low to high": "स्कोर: कम से अधिक",
		"Country: A to Z": "देश: अ से ह",
		"Country: Z to A": "देश: ह से अ",
		"Country CO₂ emissions rankings": "CO₂ उत्सर्जन के आधार पर देशों की रैंकिंग",
		"Rank": "रैंक",
		"Country": "देश",
		"No climate rankings are available.": "कोई जलवायु रैंकिंग उपलब्ध नहीं है।",
		"Rankings could not be loaded.": "रैंकिंग लोड नहीं हो सकी।",
		// Regions from the data
		"Africa": "अफ़्रीका",
		"Americas": "अमेरिका महाद्वीप",
		"Asia": "एशिया",
		"Europe": "यूरोप",
		"Oceania": "ओशिनिया",
		"Polar": "ध्रुवीय क्षेत्र",

		// ---------- comparisons (VisualComparisions.html, js/VisualComparisons.js) ----------
		"Visual Comparisons": "दृश्य तुलना",
		"Compare emissions and energy across years. Choose up to eight countries from the suggestions; your choices apply to all charts. Scroll down to view different charts":
			"वर्षों के दौरान उत्सर्जन और ऊर्जा की तुलना करें। सुझावों में से अधिकतम आठ देश चुनें; आपका चयन सभी चार्टों पर लागू होगा। अलग-अलग चार्ट देखने के लिए नीचे स्क्रॉल करें।",
		"WARNING:": "चेतावनी:",
		"some countries may not have recorded data for certian metrics": "कुछ देशों के लिए कुछ मापदंडों का डेटा दर्ज नहीं हो सकता है।",
		"Add country": "देश जोड़ें",
		"Reset": "रीसेट करें",
		"Loading country suggestions…": "देशों के सुझाव लोड हो रहे हैं…",
		"Select up to eight countries to compare their emissions and energy.": "उत्सर्जन और ऊर्जा की तुलना के लिए अधिकतम आठ देश चुनें।",
		"No matching countries.": "कोई मिलता-जुलता देश नहीं।",
		"1 matching countries": "1 मिलता-जुलता देश",
		"Couldn't update the comparisons.": "तुलना अपडेट नहीं हो सकी।",
		"The comparisons are unavailable.": "तुलना उपलब्ध नहीं है।",
		"CO₂ emissions": "CO₂ उत्सर्जन",
		"Total CO₂ emissions in million tonnes.": "मिलियन टन में कुल CO₂ उत्सर्जन।",
		"Line chart comparing total CO₂ emissions by country and year": "देश और वर्ष के अनुसार कुल CO₂ उत्सर्जन की तुलना करने वाला लाइन चार्ट",
		"Primary energy consumption, measured in TWh.": "प्राथमिक ऊर्जा खपत, TWh में।",
		"Line chart comparing primary energy consumption by country and year": "देश और वर्ष के अनुसार प्राथमिक ऊर्जा खपत की तुलना करने वाला लाइन चार्ट",
		"Renewable energy share": "नवीकरणीय ऊर्जा का हिस्सा",
		"Renewable energy as a percentage of total energy.": "कुल ऊर्जा में नवीकरणीय ऊर्जा का प्रतिशत।",
		"Line chart comparing renewable energy share by country and year": "देश और वर्ष के अनुसार नवीकरणीय ऊर्जा के हिस्से की तुलना करने वाला लाइन चार्ट",
		"Average yearly CO₂ emissions": "औसत वार्षिक CO₂ उत्सर्जन",
		"Average emissions added from 1990–2024 (million tonnes).": "1990–2024 का जोड़ा गया औसत उत्सर्जन (मिलियन टन)।",
		"Pie chart comparing average annual global and selected-country CO₂ emissions added up from 1990 to 2024":
			"1990 से 2024 तक जोड़े गए, दुनिया और चुने गए देशों के औसत वार्षिक CO₂ उत्सर्जन की तुलना करने वाला पाई चार्ट",
		"Average yearly primary energy": "औसत वार्षिक प्राथमिक ऊर्जा",
		"Average primary energy added up from 1990–2024 (TWh).": "1990–2024 की जोड़ी गई औसत प्राथमिक ऊर्जा (TWh)।",
		"Pie chart comparing average annual global and selected-country primary energy added up from 1990 to 2024":
			"1990 से 2024 तक जोड़ी गई, दुनिया और चुने गए देशों की औसत वार्षिक प्राथमिक ऊर्जा की तुलना करने वाला पाई चार्ट",
		"Average renewable share": "औसत नवीकरणीय हिस्सा",
		"Selected countries' average renewable share, 1990–2024.": "चुने गए देशों का औसत नवीकरणीय हिस्सा, 1990–2024।",
		"Pie chart comparing selected countries' average renewable energy shares added up from 1990 to 2024":
			"1990 से 2024 तक चुने गए देशों के औसत नवीकरणीय ऊर्जा हिस्से की तुलना करने वाला पाई चार्ट",
		// Chart text (drawn in the chart, not the page)
		"Total CO₂ emissions (million tonnes)": "कुल CO₂ उत्सर्जन (मिलियन टन)",
		"Primary energy (TWh)": "प्राथमिक ऊर्जा (TWh)",
		"Renewable energy share (%)": "नवीकरणीय ऊर्जा का हिस्सा (%)",
		"Rest of world": "शेष विश्व",
		"no data available": "कोई डेटा उपलब्ध नहीं",
		"Average global and selected-country totals from 1990 to 2024": "1990 से 2024 तक दुनिया और चुने गए देशों का औसत कुल",
		"Average renewable energy shares from 1990 to 2024": "1990 से 2024 तक नवीकरणीय ऊर्जा का औसत हिस्सा",
		"million tonnes": "मिलियन टन",
		"% renewable share": "% नवीकरणीय हिस्सा",
		// Data tables under each comparison chart
		"View data table": "डेटा तालिका देखें",
		"Hide data table": "डेटा तालिका छिपाएँ",
		"Country name": "देश का नाम",
		"Total CO₂": "कुल CO₂",
		"Total CO₂ emissions by country": "देश के अनुसार कुल CO₂ उत्सर्जन",
		"Primary energy by country": "देश के अनुसार प्राथमिक ऊर्जा",
		"Renewable energy share by country": "देश के अनुसार नवीकरणीय ऊर्जा का हिस्सा",
		"Average difference in total CO₂": "कुल CO₂ में औसत अंतर",
		"Average difference in primary energy": "प्राथमिक ऊर्जा में औसत अंतर",
		"Average difference in renewable energy share": "नवीकरणीय ऊर्जा के हिस्से में औसत अंतर",
		"No data": "कोई डेटा नहीं",

		// ---------- country page (countryinfo.html and its scripts) ----------
		"Loading…": "लोड हो रहा है…",
		"Country not found": "देश नहीं मिला",
		"Couldn't load country info": "देश की जानकारी लोड नहीं हो सकी",
		"Country details": "देश का विवरण",
		"Capital": "राजधानी",
		"Population": "जनसंख्या",
		"Not available": "उपलब्ध नहीं",
		"No data available": "कोई डेटा उपलब्ध नहीं",
		"Select a year": "वर्ष चुनें",
		"Measured data": "मापा गया डेटा",
		"Values": "मान",
		"Historical data": "ऐतिहासिक डेटा",
		"(data unavailable)": "(डेटा उपलब्ध नहीं)",
		// Emissions
		"View emissions by year": "वर्ष के अनुसार उत्सर्जन देखें",
		"Select emissions data year": "उत्सर्जन डेटा का वर्ष चुनें",
		"Select a year to view emissions data.": "उत्सर्जन डेटा देखने के लिए वर्ष चुनें।",
		"No emissions data available": "कोई उत्सर्जन डेटा उपलब्ध नहीं",
		"Emissions Overview": "उत्सर्जन का सारांश",
		"Choose one emissions overview": "उत्सर्जन का एक सारांश चुनें",
		"Select an emissions overview to display.": "दिखाने के लिए उत्सर्जन का सारांश चुनें।",
		"Emissions overview is unavailable for this country.": "इस देश के लिए उत्सर्जन का सारांश उपलब्ध नहीं है।",
		"Total CO2": "कुल CO₂",
		"Land-use CO2": "भूमि-उपयोग CO₂",
		"CO2 per person": "प्रति व्यक्ति CO₂",
		"Emissions data for selected year": "चुने गए वर्ष का उत्सर्जन डेटा",
		"Total CO2 history": "कुल CO₂ का इतिहास",
		"Line graph showing total CO2 emissions annually in million tonnes.": "मिलियन टन में वार्षिक कुल CO₂ उत्सर्जन दिखाने वाला लाइन ग्राफ़।",
		"Line chart showing total CO2 emissions by year": "वर्ष के अनुसार कुल CO₂ उत्सर्जन दिखाने वाला लाइन चार्ट",
		"Land-use CO2 history": "भूमि-उपयोग CO₂ का इतिहास",
		"Line graph showing annual CO2 emissions from land use in million tonnes.": "मिलियन टन में भूमि उपयोग से होने वाला वार्षिक CO₂ उत्सर्जन दिखाने वाला लाइन ग्राफ़।",
		"Line chart showing land-use CO2 emissions by year": "वर्ष के अनुसार भूमि-उपयोग CO₂ उत्सर्जन दिखाने वाला लाइन चार्ट",
		"CO2 per person history": "प्रति व्यक्ति CO₂ का इतिहास",
		"Line graph showing tonnes of CO2 emitted per person annually.": "हर साल प्रति व्यक्ति उत्सर्जित CO₂ (टन में) दिखाने वाला लाइन ग्राफ़।",
		"Line chart showing CO2 emissions per person by year": "वर्ष के अनुसार प्रति व्यक्ति CO₂ उत्सर्जन दिखाने वाला लाइन चार्ट",
		"Tonnes per person": "टन प्रति व्यक्ति",
		"Million tonnes": "मिलियन टन",
		// Energy
		"Energy": "ऊर्जा",
		"View energy by year": "वर्ष के अनुसार ऊर्जा देखें",
		"Select energy data year": "ऊर्जा डेटा का वर्ष चुनें",
		"Select a year to view energy data.": "ऊर्जा डेटा देखने के लिए वर्ष चुनें।",
		"No energy data available": "कोई ऊर्जा डेटा उपलब्ध नहीं",
		"Energy Overview": "ऊर्जा का सारांश",
		"Choose which energy information to display.": "चुनें कि कौन-सी ऊर्जा जानकारी दिखानी है।",
		"Energy overview is unavailable for this country.": "इस देश के लिए ऊर्जा का सारांश उपलब्ध नहीं है।",
		"Primary energy": "प्राथमिक ऊर्जा",
		"primary energy": "प्राथमिक ऊर्जा",
		"Renewable share": "नवीकरणीय हिस्सा",
		"renewable share": "नवीकरणीय हिस्सा",
		"Show renewable share": "नवीकरणीय हिस्सा दिखाएँ",
		"Latest primary energy (": "नवीनतम प्राथमिक ऊर्जा (",
		"Highest primary energy": "अधिकतम प्राथमिक ऊर्जा",
		"Lowest primary energy": "न्यूनतम प्राथमिक ऊर्जा",
		"10-year average primary energy": "प्राथमिक ऊर्जा: 10 वर्ष का औसत",
		"Latest renewable share (": "नवीनतम नवीकरणीय हिस्सा (",
		"Highest renewable share": "अधिकतम नवीकरणीय हिस्सा",
		"Lowest renewable share": "न्यूनतम नवीकरणीय हिस्सा",
		"10-year average renewable share": "नवीकरणीय हिस्सा: 10 वर्ष का औसत",
		"Energy data for selected year": "चुने गए वर्ष का ऊर्जा डेटा",
		"Primary energy history": "प्राथमिक ऊर्जा का इतिहास",
		"Line graph showing primary energy consumption annually in TWh.": "TWh में वार्षिक प्राथमिक ऊर्जा खपत दिखाने वाला लाइन ग्राफ़।",
		"Line chart showing primary energy consumption by year": "वर्ष के अनुसार प्राथमिक ऊर्जा खपत दिखाने वाला लाइन चार्ट",
		"Primary energy consumption & renewable share": "प्राथमिक ऊर्जा खपत और नवीकरणीय हिस्सा",
		"Primary energy in TWh compared with renewable share percentage.": "TWh में प्राथमिक ऊर्जा की तुलना नवीकरणीय हिस्से के प्रतिशत से।",
		"Mixed chart showing primary energy consumption and renewable share by year": "वर्ष के अनुसार प्राथमिक ऊर्जा खपत और नवीकरणीय हिस्सा दिखाने वाला मिश्रित चार्ट",
		"Primary energy data is unavailable": "प्राथमिक ऊर्जा का डेटा उपलब्ध नहीं है",
		"Renewable energy data is unavailable": "नवीकरणीय ऊर्जा का डेटा उपलब्ध नहीं है",
		"Renewable share (%)": "नवीकरणीय हिस्सा (%)",
		// Temperature
		"Temperature": "तापमान",
		"View temperature by year": "वर्ष के अनुसार तापमान देखें",
		"Select temperature data year": "तापमान डेटा का वर्ष चुनें",
		"Select a year to view temperature data.": "तापमान डेटा देखने के लिए वर्ष चुनें।",
		"No temperature data available": "कोई तापमान डेटा उपलब्ध नहीं",
		"Temperature Overview": "तापमान का सारांश",
		"Annual anomalies relative to the dataset's reference average.": "डेटासेट के संदर्भ औसत की तुलना में वार्षिक विचलन।",
		"Temperature overview is unavailable for this country.": "इस देश के लिए तापमान का सारांश उपलब्ध नहीं है।",
		"Latest temperature anomaly (": "नवीनतम तापमान विचलन (",
		"Highest anomaly": "अधिकतम विचलन",
		"Lowest anomaly": "न्यूनतम विचलन",
		"10-year average anomaly": "10 वर्ष का औसत विचलन",
		"Recent average anomaly": "हाल के वर्षों का औसत विचलन",
		"Warmer than the reference average": "संदर्भ औसत से ज़्यादा गर्म",
		"Cooler than the reference average": "संदर्भ औसत से ज़्यादा ठंडा",
		"At the reference average": "संदर्भ औसत के बराबर",
		"Temperature data for selected year": "चुने गए वर्ष का तापमान डेटा",
		"Temperature anomaly": "तापमान विचलन",
		"temperature anomaly": "तापमान विचलन",
		"Temperature anomaly history": "तापमान विचलन का इतिहास",
		"Bar chart showing annual temperature anomaly in °C.": "°C में वार्षिक तापमान विचलन दिखाने वाला बार चार्ट।",
		"Bar chart showing temperature anomaly by year in degrees Celsius": "वर्ष के अनुसार तापमान विचलन (डिग्री सेल्सियस में) दिखाने वाला बार चार्ट",
		"Temperature anomaly data is unavailable": "तापमान विचलन का डेटा उपलब्ध नहीं है",
		"Temperature anomaly (°C)": "तापमान विचलन (°C)"
	},

	templates: {
		// Every page
		"{#count} countries · A–Z": "{count} देश · वर्णानुक्रम में",
		"No supported country called \"{name}\"": "“{name}” नाम का कोई समर्थित देश नहीं मिला",
		"Language: {name}.": "भाषा / Language: {name}।",

		// Home page map and news
		"{country}: open country information": "{country}: देश की जानकारी खोलें",
		"Region: {region}": "क्षेत्र: {region}",
		"CO₂ emission score: {score}": "CO₂ उत्सर्जन स्कोर: {score}",
		"Population: {population}": "जनसंख्या: {population}",
		"Read on {source}": "{source} पर पढ़ें (अंग्रेज़ी में)",
		"Illustrative image · Photo: {credit}": "प्रतीकात्मक चित्र · फ़ोटो: {credit}",

		// Rankings
		"{#count} countries ranked for {#year}.": "{year} की रैंकिंग में {count} देश।",
		"Showing {#shown} of {#total} countries for {#year}.": "{year}: {total} में से {shown} देश दिखाए जा रहे हैं।",
		"No countries match these filters for {#year}.": "{year} के लिए इन फ़िल्टरों से कोई देश मेल नहीं खाता।",
		"No rankings available for {#year}.": "{year} के लिए कोई रैंकिंग उपलब्ध नहीं है।",
		"{#low} to {#high}": "{low} से {high}",
		"{#score}/100": "{score}/100",
		"Filter ({#count})": "फ़िल्टर ({count})",

		// Comparisons
		"Country {#number}": "देश {number}",
		"Choose a country from the suggestions for Country {#number}.": "देश {number} के लिए सुझावों में से कोई देश चुनें।",
		"{country} is already selected.": "{country} पहले से चुना गया है।",
		"{#count} matching countries": "{count} मिलते-जुलते देश",
		"Values are in {unit}.": "मान {unit} में हैं।",

		// Country page values and overviews
		"Flag of {country}": "{country} का झंडा",
		"Energy data: {#year}": "ऊर्जा डेटा: {year}",
		"Emissions data: {#year}": "उत्सर्जन डेटा: {year}",
		"Temperature data: {#year}": "तापमान डेटा: {year}",
		"Latest {metric} ({#year})": "{metric}: नवीनतम ({year})",
		"Highest {metric}": "{metric}: अधिकतम",
		"Lowest {metric}": "{metric}: न्यूनतम",
		"10-year average {metric}": "{metric}: 10 वर्ष का औसत",
		"Recent average {metric}": "{metric}: हाल के वर्षों का औसत",
		"{#count} available years ({range})": "{count} वर्ष उपलब्ध ({range})",
		"{#count} years of records": "रिकॉर्ड: {count} वर्ष",
		"{metric} data is unavailable": "{metric} का डेटा उपलब्ध नहीं है",

		// Numbers with units (page and charts)
		"{#value} million tonnes": "{value} मिलियन टन",
		"{#value} tonnes per person": "{value} टन प्रति व्यक्ति",
		"{#value} TWh primary energy": "{value} TWh प्राथमिक ऊर्जा",
		"{#value} TWh": "{value} TWh",
		"{#value}% renewable share": "{value}% नवीकरणीय हिस्सा",
		"{#value} % renewable share": "{value}% नवीकरणीय ऊर्जा का हिस्सा",
		"{#value} %": "{value}%",
		"{#value}%": "{value}%",
		"{#value} °C": "{value} °C"
	},

	patterns: [
		// Dates such as "17 November 2026" -> "17 नवंबर 2026"
		[
			/^(\d{1,2}) (January|February|March|April|May|June|July|August|September|October|November|December) (\d{4})$/,
			(date, day, month, year) => `${day} ${{
				January: "जनवरी", February: "फ़रवरी", March: "मार्च", April: "अप्रैल", May: "मई", June: "जून",
				July: "जुलाई", August: "अगस्त", September: "सितंबर", October: "अक्टूबर", November: "नवंबर", December: "दिसंबर"
			}[month]} ${year}`
		]
	]
};

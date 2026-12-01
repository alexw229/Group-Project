/*
 * Arabic text for the Language setting in the accessibility menu (js/a11y.js).
 * Load it in <head> before js/a11y.js on every page. Works the same way as js/lang-de.js:
 * see the notes at the top of that file.
 *
 * Arabic notes:
 *   - Arabic is written right to left, so `direction: "rtl"` makes js/a11y.js set
 *     <html dir="rtl">. Layout fixes for right-to-left pages are in CSS/a11y.css.
 *   - Numbers use the digits 0-9, as on many Arabic websites, so they match the charts
 *     and the years in the drop-downs.
 *   - Arabic nouns change form with the number before them (1, 2, 3-10, 11 and over), so
 *     counts are written as "Number of countries: 213", which is correct for any number.
 */
window.CF_LANGUAGES = window.CF_LANGUAGES || {};
window.CF_LANGUAGES.ar = {
	name: "العربية",
	direction: "rtl",
	locale: "ar-u-nu-latn",

	words: {
		// ---------- every page: header, navigation, search and footer ----------
		"ClimaFlo home": "الصفحة الرئيسية لـ ClimaFlo",
		"Main navigation": "التنقل الرئيسي",
		"Home": "الرئيسية",
		"Countries": "الدول",
		"Available countries": "الدول المتاحة",
		"Loading countries…": "جارٍ تحميل الدول…",
		"Loading countries...": "جارٍ تحميل الدول…",
		"Rankings": "التصنيفات",
		"Comparisons": "المقارنات",
		"News": "الأخبار",
		"About us": "من نحن",
		"Search for a country": "ابحث عن دولة",
		"Search countries...": "ابحث عن الدول…",
		"Search": "بحث",
		"Contact us": "اتصل بنا",
		"© 2026 · Group 8 · University project": "© 2026 · المجموعة 8 · مشروع جامعي",
		"© ClimaFlo · Group 8 · University project": "© ClimaFlo · المجموعة 8 · مشروع جامعي",
		"Country list unavailable. Open via Live Server.": "قائمة الدول غير متاحة. افتح الموقع عبر Live Server.",
		"Country search unavailable.": "البحث عن الدول غير متاح.",
		"Search unavailable. Open via Live Server.": "البحث غير متاح. افتح الموقع عبر Live Server.",

		// ---------- accessibility menu (js/a11y.js) ----------
		"Accessibility settings": "إعدادات إمكانية الوصول",
		"Accessibility": "إمكانية الوصول",
		"Colours": "الألوان",
		"Default": "افتراضي",
		"Red-green safe": "مناسب لعمى الأحمر والأخضر",
		"Blue-yellow safe": "مناسب لعمى الأزرق والأصفر",
		"Text size": "حجم النص",
		"Normal text": "نص عادي",
		"Large text": "نص كبير",
		"Larger text": "نص أكبر",
		"Reading": "القراءة",
		"Easier-to-read font and spacing": "خط وتباعد أسهل للقراءة",
		"Easier-to-read font on.": "تم تفعيل الخط الأسهل للقراءة.",
		"Easier-to-read font off.": "تم إيقاف الخط الأسهل للقراءة.",
		// The English word stays next to the Arabic so anyone can find the way back.
		"Language": "اللغة / Language",
		"Reset to default": "استعادة الإعدادات الافتراضية",
		"Settings reset to default.": "تمت استعادة الإعدادات الافتراضية.",

		// ---------- page titles ----------
		"ClimaFlo | Explore Climate Data": "ClimaFlo | استكشف بيانات المناخ",
		"Flags": "الأعلام",
		"Select a Flag to view it's country info.": "اختر علماً لعرض معلومات الدولة.",
		"ClimaFlo | About Us": "ClimaFlo | من نحن",
		"ClimaFlo | News": "ClimaFlo | الأخبار",
		"ClimaFlo | Visual Comparisons": "ClimaFlo | مقارنات مرئية",
		"Country Info": "معلومات الدولة",

		// ---------- home page (Mainpage.html, js/map.js, js/newsbar.js) ----------
		"DISCOVER OUR PLANET": "اكتشف كوكبنا",
		"Explore global climate data.": "استكشف بيانات المناخ العالمية.",
		"Select a country on the map, explore energy and emissions information, and compare how countries are changing.":
			"اختر دولة على الخريطة، واستكشف معلومات الطاقة والانبعاثات، وقارن كيف تتغير الدول.",
		"GET STARTED": "ابدأ الآن",
		"Explore ClimaFlo": "استكشف ClimaFlo",
		"Find your way around the climate and energy information in this project.":
			"تعرّف على معلومات المناخ والطاقة في هذا المشروع.",
		"Country rankings": "تصنيفات الدول",
		"Compare country results": "قارن نتائج الدول",
		"Country information": "معلومات الدول",
		"Explore individual profiles": "استكشف ملف كل دولة",
		"Climate stories": "قصص المناخ",
		"Discover the news section": "اكتشف قسم الأخبار",
		"CLIMATE · ENERGY · EMISSIONS": "المناخ · الطاقة · الانبعاثات",
		"WORLD MAP": "خريطة العالم",
		"Select a country": "اختر دولة",
		"Interactive map of the world": "خريطة تفاعلية للعالم",
		"Map unavailable. Use the country links in the navigation instead.":
			"الخريطة غير متاحة. استخدم روابط الدول في قائمة التنقل بدلاً من ذلك.",
		"Map zoom": "تكبير الخريطة وتصغيرها",
		"Zoom in on map": "تكبير الخريطة",
		"Zoom in": "تكبير",
		"Zoom out of map": "تصغير الخريطة",
		"Zoom out": "تصغير",
		"Click to view climate information": "انقر لعرض معلومات المناخ",
		"FEATURED CLIMATE STORIES": "قصص مناخية مختارة",
		"Climate news": "أخبار المناخ",
		"View all": "عرض الكل",
		"Loading stories from the News page…": "جارٍ تحميل القصص من صفحة الأخبار…",
		"Latest climate news": "أحدث أخبار المناخ",
		"carousel": "عرض متتابع",
		"News carousel controls": "عناصر التحكم في عرض الأخبار",
		"Previous news story": "الخبر السابق",
		"Previous story": "الخبر السابق",
		"Next news story": "الخبر التالي",
		"Next story": "الخبر التالي",
		"Pause automatic rotation": "إيقاف التبديل التلقائي مؤقتاً",
		"Pause": "إيقاف مؤقت",
		"Play": "تشغيل",
		"Try again": "حاول مرة أخرى",
		"Synced from the News page · Click a story to read the full article.":
			"مأخوذ من صفحة الأخبار · انقر على قصة لقراءة المقال كاملاً.",
		"Synced from the News page every 2 minutes · Stories open on the publisher's site.":
			"يُحدَّث من صفحة الأخبار كل دقيقتين · تُفتح القصص على موقع الناشر.",
		"Could not load the News page. Run the project with Live Server, then try again.":
			"تعذّر تحميل صفحة الأخبار. شغّل المشروع باستخدام Live Server ثم حاول مرة أخرى.",
		"Showing previously loaded stories. News page temporarily unavailable.":
			"يتم عرض القصص المحمّلة سابقاً. صفحة الأخبار غير متاحة مؤقتاً.",
		"Read on News page": "اقرأ في صفحة الأخبار",
		"Read on the original site": "اقرأ على الموقع الأصلي (بالإنجليزية)",
		"Climate news illustration": "صورة توضيحية لأخبار المناخ",
		"Illustrative image": "صورة توضيحية",

		// ---------- news page (newspage.html) ----------
		"CLIMAFLO NEWS": "أخبار ClimaFlo",
		"Climate news and updates": "أخبار المناخ والمستجدات",
		"Recent climate and energy stories from trusted sources. Each story links to the original article, which opens in a new tab. The homepage carousel shows the same stories.":
			"أحدث قصص المناخ والطاقة من مصادر موثوقة. ترتبط كل قصة بالمقال الأصلي باللغة الإنجليزية، ويُفتح في علامة تبويب جديدة. ويعرض شريط الأخبار في الصفحة الرئيسية القصص نفسها.",
		"Stories selected": "تاريخ اختيار القصص:",
		"Featured climate stories": "قصص مناخية مختارة",
		"Featured stories": "قصص مختارة",
		"Three stories · Links go to the original publisher": "ثلاث قصص · تنقلك الروابط إلى الناشر الأصلي (بالإنجليزية)",
		"(opens in a new tab)": "(يُفتح في علامة تبويب جديدة)",
		"Climate science": "علوم المناخ",
		"Renewable energy": "الطاقة المتجددة",
		"Emissions": "الانبعاثات",
		"Solar panels": "ألواح شمسية",
		"various boats including cargo ships in body of water": "قوارب متنوعة بينها سفن شحن في المياه",
		"International Energy Agency ·": "الوكالة الدولية للطاقة ·",
		"Arctic Sea Ice Reaches 2026 Annual Minimum Extent": "الجليد البحري في القطب الشمالي يبلغ أدنى امتداد سنوي له في 2026",
		"Arctic sea ice shrank to about 4.6 million square kilometres on 12 September, tying 2008, 2010 and 2025 for the 10th-lowest minimum in the satellite record.":
			"تقلّص الجليد البحري في القطب الشمالي إلى نحو 4.6 مليون كيلومتر مربع في 12 سبتمبر، ليتساوى مع أعوام 2008 و2010 و2025 في عاشر أدنى مستوى منذ بدء الرصد بالأقمار الصناعية.",
		"The 20 lowest minimums on record have all come since 2007.": "وقد سُجّلت أدنى عشرين مستوى على الإطلاق كلها منذ عام 2007.",
		"Energy security concerns spur faster renewables growth across a widening constellation of countries":
			"مخاوف أمن الطاقة تسرّع نمو الطاقة المتجددة في عدد متزايد من الدول",
		"The International Energy Agency's Renewables 2026 report expects global renewable power capacity to grow by almost 4,800 GW between 2026 and 2031, nearly 60% more than in the previous six years, as countries look to secure their energy supplies.":
			"يتوقع تقرير «مصادر الطاقة المتجددة 2026» الصادر عن الوكالة الدولية للطاقة أن تنمو القدرة العالمية لتوليد الكهرباء من المصادر المتجددة بنحو 4,800 غيغاواط بين عامي 2026 و2031، أي بزيادة تقارب 60% عن السنوات الست السابقة، مع سعي الدول إلى تأمين إمداداتها من الطاقة.",
		"Analysis: Fossil-fuel CO2 emissions set to dip in 2026 as Iran conflict hits oil use":
			"تحليل: انبعاثات CO₂ من الوقود الأحفوري مرشحة للانخفاض في 2026 مع تأثير الصراع في إيران على استهلاك النفط",
		"Global Carbon Project figures suggest fossil CO2 emissions will fall by about 0.4% in 2026, to 38.2 billion tonnes, mainly because oil use dropped.":
			"تشير أرقام مشروع الكربون العالمي إلى أن انبعاثات CO₂ الأحفورية ستنخفض بنحو 0.4% في 2026 لتصل إلى 38.2 مليار طن، ويعود ذلك أساساً إلى تراجع استهلاك النفط.",
		"Including land-use change, total CO2 emissions are still set to reach a record 43.3 billion tonnes.":
			"وعند احتساب التغيّر في استخدام الأراضي، يُتوقع مع ذلك أن يبلغ إجمالي انبعاثات CO₂ مستوى قياسياً قدره 43.3 مليار طن.",

		// ---------- about us (Aboutus.html) ----------
		"About Us": "من نحن",
		"Ice melt": "ذوبان الجليد",
		"Melting icebergs in the Arctic Ocean": "جبال جليدية تذوب في المحيط المتجمد الشمالي",
		"Industrial Pollution": "التلوث الصناعي",
		"factory site releasing large plumes of smoke and steam into the sky": "موقع مصنع تتصاعد منه أعمدة كبيرة من الدخان والبخار إلى السماء",
		"whywedothis": "لماذا نقوم بهذا",
		"conceptual graphic representing ESG (Environmental, Social, and Governance) investing, green finance, and sustainable technology":
			"رسم مفاهيمي يمثّل الاستثمار وفق معايير الحوكمة البيئية والاجتماعية والمؤسسية (ESG) والتمويل الأخضر والتكنولوجيا المستدامة",
		"What you can do": "ما يمكنك فعله",
		"Why we do this": "لماذا نقوم بهذا",
		"Meet the Team": "تعرّف على الفريق",
		"Role: Frontend Developer/ Project Manager": "الدور: تطوير الواجهة الأمامية / إدارة المشروع",
		"Role: Frontend Developer": "الدور: تطوير الواجهة الأمامية",
		"Role: Backend Developer": "الدور: تطوير الواجهة الخلفية",
		"Role: Database Developer": "الدور: تطوير قواعد البيانات",
		"Role: Documentation": "الدور: التوثيق",
		"Partial Role: Backend Developer": "دور جزئي: تطوير الواجهة الخلفية",
		"Partial Role: Frontend Developer": "دور جزئي: تطوير الواجهة الأمامية",
		"Welcome!": "مرحباً بكم!",
		"Our mission is to make global climate data clear, accessible, and meaningful for everyone.":
			"مهمتنا أن نجعل بيانات المناخ العالمية واضحة وسهلة الوصول وذات معنى للجميع.",
		"Unlike Traditional Websites where information is all clsutred within a small section and tones of writing just to confuse the user , we focus on providing a user-friendly experience that allows you to explore climate information without needing to be a data expert.":
			"على عكس المواقع التقليدية التي تتكدّس فيها المعلومات في مساحة صغيرة مع كمٍّ هائل من النصوص التي تربك المستخدم، نركّز على تقديم تجربة سهلة الاستخدام تتيح لك استكشاف معلومات المناخ دون أن تكون خبيراً في البيانات.",
		"Our platform is designed to help you understand the impact of climate change on different countries and regions, empowering you to make informed decisions and take action.Climate change affects both natural environments and human societies through widespread disruptions to global weather, ecosystems, and human health.":
			"صُمّمت منصتنا لمساعدتك على فهم تأثير تغيّر المناخ في مختلف الدول والمناطق، بما يمكّنك من اتخاذ قرارات مدروسة والتحرك. ويؤثر تغيّر المناخ في البيئة الطبيعية والمجتمعات البشرية على حدٍّ سواء من خلال اضطرابات واسعة في الطقس العالمي والنظم البيئية وصحة الإنسان.",
		"As global surface temperatures rise due to greenhouse gas emissions, weather patterns become increasingly erratic , causing longer heatwaves, more severe droughts, and intense rainfall events that trigger flooding.":
			"ومع ارتفاع درجات حرارة سطح الأرض بسبب انبعاثات غازات الدفيئة، يصبح الطقس أكثر تقلباً، فتطول موجات الحر وتشتد موجات الجفاف وتهطل أمطار غزيرة تسبب الفيضانات.",
		"Warmer ocean temperatures drive thermal expansion and accelerate the melting of glaciers and ice sheets, causing rising sea levels that threaten coastal communities and low-lying regions.":
			"ويؤدي ارتفاع حرارة المحيطات إلى التمدد الحراري وتسارع ذوبان الأنهار الجليدية والصفائح الجليدية، ما يرفع مستوى سطح البحر ويهدد المجتمعات الساحلية والمناطق المنخفضة.",
		"Additionally, oceans absorb excess carbon dioxide, leading to ocean acidification that harms coral reefs and marine food chains.":
			"إضافة إلى ذلك، تمتص المحيطات ثاني أكسيد الكربون الزائد، ما يؤدي إلى تحمّض مياهها، وهو ما يضر بالشعاب المرجانية والسلاسل الغذائية البحرية.",
		"These environmental shifts destroy critical habitats, pushing many species toward extinction while threatening global food production, damaging infrastructure, and increasing risks to human health through heat stress, vector-borne diseases, and climate-induced displacement.":
			"وتدمّر هذه التحولات البيئية موائل حيوية وتدفع كثيراً من الأنواع نحو الانقراض، فيما تهدد إنتاج الغذاء العالمي وتلحق الضرر بالبنية التحتية وتزيد المخاطر على صحة الإنسان من خلال الإجهاد الحراري والأمراض المنقولة بالنواقل والنزوح الناجم عن المناخ.",
		"Through our platform, you can actively engage in the fight against climate change by using clear, data-driven insights to make informed decisions and drive meaningful impact.":
			"من خلال منصتنا، يمكنك المشاركة بفاعلية في مواجهة تغيّر المناخ عبر رؤى واضحة قائمة على البيانات تساعدك على اتخاذ قرارات مدروسة وإحداث أثر حقيقي.",
		"By exploring our interactive map, you can search and filter countries by their energy consumption, carbon footprint, and climate behavior trends to discover how different regions perform.":
			"ومن خلال خريطتنا التفاعلية، يمكنك البحث عن الدول وتصفيتها حسب استهلاكها للطاقة وبصمتها الكربونية واتجاهاتها المناخية لتكتشف أداء المناطق المختلفة.",
		"You can use our color-coded climate rating scores to easily compare sustainability efforts worldwide, helping you evaluate your own habits or make environmentally conscious decisions when traveling.":
			"ويمكنك استخدام تقييماتنا المناخية الملوّنة لمقارنة جهود الاستدامة حول العالم بسهولة، مما يساعدك على تقييم عاداتك أو اتخاذ قرارات واعية بيئياً عند السفر.",
		"For educators, activists, journalists, and everyday citizens, our site provides accessible, up-to-date data without overwhelming complexity, giving you the clear evidence needed to hold governments accountable to their climate promises and advocate for stronger policy changes in your community.":
			"ويوفر موقعنا للمعلمين والناشطين والصحفيين وعامة المواطنين بيانات محدّثة وسهلة الوصول دون تعقيد مرهق، ليمنحك الأدلة الواضحة اللازمة لمساءلة الحكومات عن وعودها المناخية والمطالبة بسياسات أقوى في مجتمعك.",
		"At ClimaFlo, we believe that understanding the global climate crisis shouldn't require a degree in data science or environmental policy.":
			"نؤمن في ClimaFlo بأن فهم أزمة المناخ العالمية لا ينبغي أن يتطلب شهادة في علم البيانات أو السياسات البيئية.",
		"While traditional platforms focus heavily on short-term weather forecasts or present complex, dense information that can alienate everyday users, our web application bridges this gap by transforming intricate global climate metrics into an intuitive, engaging experience.":
			"فبينما تركز المنصات التقليدية كثيراً على توقعات الطقس قصيرة المدى أو تقدّم معلومات معقدة ومكثفة قد تُنفّر المستخدمين العاديين، يسد تطبيقنا هذه الفجوة بتحويل مقاييس المناخ العالمية المعقدة إلى تجربة سهلة وجذابة.",
		"By offering clear country-level insights, energy waste statistics, and color-coded rating scores through an interactive map and smart filtering system, we empower a diverse audience—from everyday citizens and students to activists, journalists, and policymakers—to easily explore environmental trends, understand their local impact, and hold governments accountable to their climate targets.":
			"ومن خلال تقديم رؤى واضحة على مستوى الدول وإحصاءات عن هدر الطاقة وتقييمات ملوّنة عبر خريطة تفاعلية ونظام تصفية ذكي، نمكّن جمهوراً متنوعاً — من المواطنين والطلاب إلى الناشطين والصحفيين وصانعي السياسات — من استكشاف الاتجاهات البيئية بسهولة وفهم أثرها المحلي ومساءلة الحكومات عن أهدافها المناخية.",

		// ---------- rankings (Rank.html, js/ranking.js) ----------
		"COUNTRY RANKINGS": "تصنيفات الدول",
		"Check countries' environmental efficiency rankings and compare performance using climate and emissions data.":
			"اطّلع على تصنيف الدول حسب كفاءتها البيئية وقارن أداءها باستخدام بيانات المناخ والانبعاثات.",
		"Scores compare countries by CO₂ emissions per person for the selected year. Higher scores indicate lower emissions per person.":
			"تقارن الدرجات بين الدول حسب انبعاثات CO₂ للفرد في السنة المختارة. وتعني الدرجة الأعلى انبعاثات أقل للفرد.",
		"Loading rankings…": "جارٍ تحميل التصنيفات…",
		"Year": "السنة",
		"Filter": "تصفية",
		"Region": "المنطقة",
		"Rating": "التقييم",
		"Good": "جيد",
		"Fair": "متوسط",
		"Poor": "ضعيف",
		"Score": "الدرجة",
		"Lowest score": "أدنى درجة",
		"Highest score": "أعلى درجة",
		"Clear filters": "مسح التصفية",
		"Sort by": "ترتيب حسب",
		"Sort rankings by": "ترتيب التصنيفات حسب",
		"Score: high to low": "الدرجة: من الأعلى إلى الأدنى",
		"Score: low to high": "الدرجة: من الأدنى إلى الأعلى",
		"Country: A to Z": "الدولة: من أ إلى ي",
		"Country: Z to A": "الدولة: من ي إلى أ",
		"Country CO₂ emissions rankings": "تصنيف الدول حسب انبعاثات CO₂",
		"Rank": "المرتبة",
		"Country": "الدولة",
		"No climate rankings are available.": "لا توجد تصنيفات مناخية متاحة.",
		"Rankings could not be loaded.": "تعذّر تحميل التصنيفات.",
		// Regions from the data
		"Africa": "أفريقيا",
		"Americas": "الأمريكتان",
		"Asia": "آسيا",
		"Europe": "أوروبا",
		"Oceania": "أوقيانوسيا",
		"Polar": "المناطق القطبية",

		// ---------- comparisons (VisualComparisions.html, js/VisualComparisons.js) ----------
		"Visual Comparisons": "مقارنات مرئية",
		"Compare emissions and energy across years. Choose up to eight countries from the suggestions; your choices apply to all charts. Scroll down to view different charts":
			"قارن الانبعاثات والطاقة عبر السنوات. اختر حتى ثماني دول من الاقتراحات، وسيُطبَّق اختيارك على جميع الرسوم البيانية. مرّر للأسفل لعرض رسوم بيانية أخرى.",
		"WARNING:": "تنبيه:",
		"some countries may not have recorded data for certian metrics": "قد لا تتوفر لبعض الدول بيانات مسجّلة لبعض المقاييس.",
		"Add country": "إضافة دولة",
		"Reset": "إعادة تعيين",
		"Loading country suggestions…": "جارٍ تحميل اقتراحات الدول…",
		"Select up to eight countries to compare their emissions and energy.":
			"اختر حتى ثماني دول لمقارنة انبعاثاتها واستهلاكها للطاقة.",
		"No matching countries.": "لا توجد دول مطابقة.",
		"Couldn't update the comparisons.": "تعذّر تحديث المقارنات.",
		"The comparisons are unavailable.": "المقارنات غير متاحة.",
		"CO₂ emissions": "انبعاثات CO₂",
		"Total CO₂ emissions in million tonnes.": "إجمالي انبعاثات CO₂ بملايين الأطنان.",
		"Line chart comparing total CO₂ emissions by country and year": "رسم بياني خطي يقارن إجمالي انبعاثات CO₂ حسب الدولة والسنة",
		"Primary energy consumption, measured in TWh.": "استهلاك الطاقة الأولية بالتيراواط ساعة (TWh).",
		"Line chart comparing primary energy consumption by country and year": "رسم بياني خطي يقارن استهلاك الطاقة الأولية حسب الدولة والسنة",
		"Renewable energy share": "حصة الطاقة المتجددة",
		"Renewable energy as a percentage of total energy.": "الطاقة المتجددة كنسبة مئوية من إجمالي الطاقة.",
		"Line chart comparing renewable energy share by country and year": "رسم بياني خطي يقارن حصة الطاقة المتجددة حسب الدولة والسنة",
		"Average yearly CO₂ emissions": "متوسط انبعاثات CO₂ السنوية",
		"Average emissions added from 1990–2024 (million tonnes).": "متوسط الانبعاثات المجمّعة للفترة 1990–2024 (مليون طن).",
		"Pie chart comparing average annual global and selected-country CO₂ emissions added up from 1990 to 2024":
			"رسم بياني دائري يقارن متوسط انبعاثات CO₂ السنوية في العالم وفي الدول المختارة، مجمّعة من 1990 إلى 2024",
		"Average yearly primary energy": "متوسط الطاقة الأولية السنوية",
		"Average primary energy added up from 1990–2024 (TWh).": "متوسط الطاقة الأولية المجمّعة للفترة 1990–2024 (TWh).",
		"Pie chart comparing average annual global and selected-country primary energy added up from 1990 to 2024":
			"رسم بياني دائري يقارن متوسط الطاقة الأولية السنوية في العالم وفي الدول المختارة، مجمّعة من 1990 إلى 2024",
		"Average renewable share": "متوسط حصة الطاقة المتجددة",
		"Selected countries' average renewable share, 1990–2024.": "متوسط حصة الطاقة المتجددة في الدول المختارة، 1990–2024.",
		"Pie chart comparing selected countries' average renewable energy shares added up from 1990 to 2024":
			"رسم بياني دائري يقارن متوسط حصص الطاقة المتجددة في الدول المختارة من 1990 إلى 2024",
		// Chart text (drawn in the chart, not the page)
		"Total CO₂ emissions (million tonnes)": "إجمالي انبعاثات CO₂ (مليون طن)",
		"Primary energy (TWh)": "الطاقة الأولية (TWh)",
		"Renewable energy share (%)": "حصة الطاقة المتجددة (%)",
		"Rest of world": "بقية العالم",
		"no data available": "لا توجد بيانات",
		"Average global and selected-country totals from 1990 to 2024": "متوسط الإجماليات في العالم وفي الدول المختارة من 1990 إلى 2024",
		"Average renewable energy shares from 1990 to 2024": "متوسط حصص الطاقة المتجددة من 1990 إلى 2024",
		"million tonnes": "مليون طن",
		"% renewable share": "% حصة الطاقة المتجددة",
		// Data tables under each comparison chart
		"View data table": "عرض جدول البيانات",
		"Hide data table": "إخفاء جدول البيانات",
		"Country name": "اسم الدولة",
		"Total CO₂": "إجمالي CO₂",
		"Total CO₂ emissions by country": "إجمالي انبعاثات CO₂ حسب الدولة",
		"Primary energy by country": "الطاقة الأولية حسب الدولة",
		"Renewable energy share by country": "حصة الطاقة المتجددة حسب الدولة",
		"Average difference in total CO₂": "متوسط الفرق في إجمالي CO₂",
		"Average difference in primary energy": "متوسط الفرق في الطاقة الأولية",
		"Average difference in renewable energy share": "متوسط الفرق في حصة الطاقة المتجددة",
		"No data": "لا توجد بيانات",

		// ---------- country page (countryinfo.html and its scripts) ----------
		"Loading…": "جارٍ التحميل…",
		"Country not found": "لم يتم العثور على الدولة",
		"Couldn't load country info": "تعذّر تحميل معلومات الدولة",
		"Country details": "تفاصيل الدولة",
		"Capital": "العاصمة",
		"Population": "عدد السكان",
		"Not available": "غير متاح",
		"No data available": "لا توجد بيانات",
		"Select a year": "اختر سنة",
		"Measured data": "البيانات المقيسة",
		"Values": "القيم",
		"Historical data": "البيانات التاريخية",
		"(data unavailable)": "(لا توجد بيانات)",
		// Emissions
		"View emissions by year": "عرض الانبعاثات حسب السنة",
		"Select emissions data year": "اختر سنة بيانات الانبعاثات",
		"Select a year to view emissions data.": "اختر سنة لعرض بيانات الانبعاثات.",
		"No emissions data available": "لا توجد بيانات انبعاثات",
		"Emissions Overview": "نظرة عامة على الانبعاثات",
		"Choose one emissions overview": "اختر نظرة عامة واحدة على الانبعاثات",
		"Select an emissions overview to display.": "اختر نظرة عامة على الانبعاثات لعرضها.",
		"Emissions overview is unavailable for this country.": "النظرة العامة على الانبعاثات غير متاحة لهذه الدولة.",
		"Total CO2": "إجمالي CO₂",
		"Land-use CO2": "CO₂ من استخدام الأراضي",
		"CO2 per person": "CO₂ للفرد",
		"Emissions data for selected year": "بيانات الانبعاثات للسنة المختارة",
		"Total CO2 history": "سجل إجمالي CO₂",
		"Line graph showing total CO2 emissions annually in million tonnes.": "رسم بياني خطي يوضح إجمالي انبعاثات CO₂ السنوية بملايين الأطنان.",
		"Line chart showing total CO2 emissions by year": "رسم بياني خطي لإجمالي انبعاثات CO₂ حسب السنة",
		"Land-use CO2 history": "سجل CO₂ من استخدام الأراضي",
		"Line graph showing annual CO2 emissions from land use in million tonnes.": "رسم بياني خطي يوضح انبعاثات CO₂ السنوية الناتجة عن استخدام الأراضي بملايين الأطنان.",
		"Line chart showing land-use CO2 emissions by year": "رسم بياني خطي لانبعاثات CO₂ من استخدام الأراضي حسب السنة",
		"CO2 per person history": "سجل CO₂ للفرد",
		"Line graph showing tonnes of CO2 emitted per person annually.": "رسم بياني خطي يوضح أطنان CO₂ المنبعثة للفرد سنوياً.",
		"Line chart showing CO2 emissions per person by year": "رسم بياني خطي لانبعاثات CO₂ للفرد حسب السنة",
		"Tonnes per person": "طن للفرد",
		"Million tonnes": "مليون طن",
		// Energy
		"Energy": "الطاقة",
		"View energy by year": "عرض الطاقة حسب السنة",
		"Select energy data year": "اختر سنة بيانات الطاقة",
		"Select a year to view energy data.": "اختر سنة لعرض بيانات الطاقة.",
		"No energy data available": "لا توجد بيانات طاقة",
		"Energy Overview": "نظرة عامة على الطاقة",
		"Choose which energy information to display.": "اختر معلومات الطاقة التي تريد عرضها.",
		"Energy overview is unavailable for this country.": "النظرة العامة على الطاقة غير متاحة لهذه الدولة.",
		"Primary energy": "الطاقة الأولية",
		"primary energy": "الطاقة الأولية",
		"Renewable share": "حصة الطاقة المتجددة",
		"renewable share": "حصة الطاقة المتجددة",
		"Show renewable share": "عرض حصة الطاقة المتجددة",
		"Latest primary energy (": "أحدث قيمة للطاقة الأولية (",
		"Highest primary energy": "أعلى قيمة للطاقة الأولية",
		"Lowest primary energy": "أدنى قيمة للطاقة الأولية",
		"10-year average primary energy": "متوسط الطاقة الأولية لعشر سنوات",
		"Latest renewable share (": "أحدث قيمة لحصة الطاقة المتجددة (",
		"Highest renewable share": "أعلى حصة للطاقة المتجددة",
		"Lowest renewable share": "أدنى حصة للطاقة المتجددة",
		"10-year average renewable share": "متوسط حصة الطاقة المتجددة لعشر سنوات",
		"Energy data for selected year": "بيانات الطاقة للسنة المختارة",
		"Primary energy history": "سجل الطاقة الأولية",
		"Line graph showing primary energy consumption annually in TWh.": "رسم بياني خطي يوضح استهلاك الطاقة الأولية السنوي بالتيراواط ساعة (TWh).",
		"Line chart showing primary energy consumption by year": "رسم بياني خطي لاستهلاك الطاقة الأولية حسب السنة",
		"Primary energy consumption & renewable share": "استهلاك الطاقة الأولية وحصة الطاقة المتجددة",
		"Primary energy in TWh compared with renewable share percentage.": "الطاقة الأولية بالتيراواط ساعة (TWh) مقارنةً بنسبة حصة الطاقة المتجددة.",
		"Mixed chart showing primary energy consumption and renewable share by year": "رسم بياني مركّب يوضح استهلاك الطاقة الأولية وحصة الطاقة المتجددة حسب السنة",
		"Primary energy data is unavailable": "لا توجد بيانات للطاقة الأولية",
		"Renewable energy data is unavailable": "لا توجد بيانات للطاقة المتجددة",
		"Renewable share (%)": "حصة الطاقة المتجددة (%)",
		// Temperature
		"Temperature": "درجة الحرارة",
		"View temperature by year": "عرض درجة الحرارة حسب السنة",
		"Select temperature data year": "اختر سنة بيانات درجة الحرارة",
		"Select a year to view temperature data.": "اختر سنة لعرض بيانات درجة الحرارة.",
		"No temperature data available": "لا توجد بيانات لدرجة الحرارة",
		"Temperature Overview": "نظرة عامة على درجة الحرارة",
		"Annual anomalies relative to the dataset's reference average.": "الانحرافات السنوية مقارنةً بالمتوسط المرجعي لمجموعة البيانات.",
		"Temperature overview is unavailable for this country.": "النظرة العامة على درجة الحرارة غير متاحة لهذه الدولة.",
		"Latest temperature anomaly (": "أحدث انحراف في درجة الحرارة (",
		"Highest anomaly": "أعلى انحراف",
		"Lowest anomaly": "أدنى انحراف",
		"10-year average anomaly": "متوسط الانحراف لعشر سنوات",
		"Recent average anomaly": "متوسط الانحراف في السنوات الأخيرة",
		"Warmer than the reference average": "أدفأ من المتوسط المرجعي",
		"Cooler than the reference average": "أبرد من المتوسط المرجعي",
		"At the reference average": "مساوٍ للمتوسط المرجعي",
		"Temperature data for selected year": "بيانات درجة الحرارة للسنة المختارة",
		"Temperature anomaly": "انحراف درجة الحرارة",
		"temperature anomaly": "انحراف درجة الحرارة",
		"Temperature anomaly history": "سجل انحراف درجة الحرارة",
		"Bar chart showing annual temperature anomaly in °C.": "رسم بياني شريطي يوضح الانحراف السنوي في درجة الحرارة بالدرجات المئوية (°C).",
		"Bar chart showing temperature anomaly by year in degrees Celsius": "رسم بياني شريطي لانحراف درجة الحرارة حسب السنة بالدرجات المئوية",
		"Temperature anomaly data is unavailable": "لا توجد بيانات لانحراف درجة الحرارة",
		"Temperature anomaly (°C)": "انحراف درجة الحرارة (°C)"
	},

	templates: {
		// Every page
		"{#count} countries · A–Z": "عدد الدول: {count} · أ–ي",
		"No supported country called \"{name}\"": "لا توجد دولة مدعومة باسم «{name}»",
		"Language: {name}.": "اللغة / Language: {name}.",

		// Home page map and news
		"{country}: open country information": "{country}: فتح معلومات الدولة",
		"Region: {region}": "المنطقة: {region}",
		"CO₂ emission score: {score}": "درجة انبعاثات CO₂: {score}",
		"Population: {population}": "عدد السكان: {population}",
		"Read on {source}": "اقرأ على {source} (بالإنجليزية)",
		"Illustrative image · Photo: {credit}": "صورة توضيحية · تصوير: {credit}",

		// Rankings
		"{#count} countries ranked for {#year}.": "عدد الدول المصنّفة لعام {year}: {count}.",
		"Showing {#shown} of {#total} countries for {#year}.": "عدد الدول المعروضة لعام {year}: {shown} من {total}.",
		"No countries match these filters for {#year}.": "لا توجد دول تطابق عوامل التصفية هذه لعام {year}.",
		"No rankings available for {#year}.": "لا توجد تصنيفات متاحة لعام {year}.",
		"{#low} to {#high}": "من {low} إلى {high}",
		"{#score}/100": "{score}/100",
		"Filter ({#count})": "تصفية ({count})",

		// Comparisons
		"Country {#number}": "الدولة {number}",
		"Choose a country from the suggestions for Country {#number}.": "اختر دولة من الاقتراحات في خانة «الدولة {number}».",
		"{country} is already selected.": "تم اختيار {country} بالفعل.",
		"{#count} matching countries": "عدد الدول المطابقة: {count}",
		"Values are in {unit}.": "القيم بوحدة {unit}.",

		// Country page values and overviews
		"Flag of {country}": "علم {country}",
		"Energy data: {#year}": "بيانات الطاقة: {year}",
		"Emissions data: {#year}": "بيانات الانبعاثات: {year}",
		"Temperature data: {#year}": "بيانات درجة الحرارة: {year}",
		"Latest {metric} ({#year})": "أحدث قيمة: {metric} ({year})",
		"Highest {metric}": "أعلى قيمة: {metric}",
		"Lowest {metric}": "أدنى قيمة: {metric}",
		"10-year average {metric}": "متوسط عشر سنوات: {metric}",
		"Recent average {metric}": "متوسط السنوات الأخيرة: {metric}",
		"{#count} available years ({range})": "عدد السنوات المتاحة: {count} ({range})",
		"{#count} years of records": "عدد سنوات السجلات: {count}",
		"{metric} data is unavailable": "لا توجد بيانات: {metric}",

		// Numbers with units (page and charts)
		"{#value} million tonnes": "{value} مليون طن",
		"{#value} tonnes per person": "{value} طن للفرد",
		"{#value} TWh primary energy": "{value} TWh من الطاقة الأولية",
		"{#value} TWh": "{value} TWh",
		"{#value}% renewable share": "{value}% حصة الطاقة المتجددة",
		"{#value} % renewable share": "{value}% حصة الطاقة المتجددة",
		"{#value} %": "{value}%",
		"{#value}%": "{value}%",
		"{#value} °C": "{value} °C"
	},

	patterns: [
		// Dates such as "17 November 2026" -> "17 نوفمبر 2026"
		[
			/^(\d{1,2}) (January|February|March|April|May|June|July|August|September|October|November|December) (\d{4})$/,
			(date, day, month, year) => `${day} ${{
				January: "يناير", February: "فبراير", March: "مارس", April: "أبريل", May: "مايو", June: "يونيو",
				July: "يوليو", August: "أغسطس", September: "سبتمبر", October: "أكتوبر", November: "نوفمبر", December: "ديسمبر"
			}[month]} ${year}`
		]
	]
};

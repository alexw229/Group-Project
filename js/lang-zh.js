/*
 * Chinese (Simplified, Mandarin) text for the Language setting in the accessibility menu
 * (js/a11y.js). Load it in <head> before js/a11y.js on every page. Works the same way as
 * js/lang-de.js: see the notes at the top of that file.
 *
 * Chinese notes:
 *   - This is Simplified Chinese (mainland China, Singapore). Traditional Chinese (Taiwan,
 *     Hong Kong) would be a separate file with the code "zh-TW".
 *   - Chinese puts no spaces between sentences, so `sentenceSeparator` is empty.
 *   - Country names are sorted by pinyin, because the page scripts sort with this locale.
 *   - Chinese has no plurals, so counts just use the measure word 个 ("213 个国家").
 */
window.CF_LANGUAGES = window.CF_LANGUAGES || {};
window.CF_LANGUAGES["zh-CN"] = {
	name: "简体中文",
	locale: "zh-CN",
	sentenceSeparator: "",

	words: {
		// ---------- every page: header, navigation, search and footer ----------
		"ClimaFlo home": "ClimaFlo 首页",
		"Main navigation": "主导航",
		"Home": "首页",
		"Countries": "国家",
		"Available countries": "可选国家",
		"Loading countries…": "正在加载国家…",
		"Loading countries...": "正在加载国家…",
		"Rankings": "排名",
		"Comparisons": "比较",
		"News": "新闻",
		"About us": "关于我们",
		"Search for a country": "搜索国家",
		"Search countries...": "搜索国家…",
		"Search": "搜索",
		"Contact us": "联系我们",
		"© 2026 · Group 8 · University project": "© 2026 · 第 8 组 · 大学项目",
		"© ClimaFlo · Group 8 · University project": "© ClimaFlo · 第 8 组 · 大学项目",
		"Country list unavailable. Open via Live Server.": "国家列表不可用。请通过 Live Server 打开。",
		"Country search unavailable.": "国家搜索不可用。",
		"Search unavailable. Open via Live Server.": "搜索不可用。请通过 Live Server 打开。",

		// ---------- accessibility menu (js/a11y.js) ----------
		"Accessibility settings": "无障碍设置",
		"Accessibility": "无障碍",
		"Colours": "颜色",
		"Default": "默认",
		"Red-green safe": "红绿色盲友好",
		"Blue-yellow safe": "蓝黄色盲友好",
		"Text size": "文字大小",
		"Normal text": "正常文字",
		"Large text": "大号文字",
		"Larger text": "特大文字",
		"Reading": "阅读",
		"Easier-to-read font and spacing": "更易读的字体和间距",
		"Easier-to-read font on.": "已开启易读字体。",
		"Easier-to-read font off.": "已关闭易读字体。",
		// The English word stays next to the Chinese so anyone can find the way back.
		"Language": "语言 / Language",
		"Reset to default": "恢复默认设置",
		"Settings reset to default.": "已恢复默认设置。",

		// ---------- page titles ----------
		"ClimaFlo | Explore Climate Data": "ClimaFlo | 探索气候数据",
		"Flags": "国旗",
		"Select a Flag to view it's country info.": "选择一面国旗以查看对应国家的信息。",
		"ClimaFlo | About Us": "ClimaFlo | 关于我们",
		"ClimaFlo | News": "ClimaFlo | 新闻",
		"ClimaFlo | Visual Comparisons": "ClimaFlo | 可视化比较",
		"Country Info": "国家信息",

		// ---------- home page (Mainpage.html, js/map.js, js/newsbar.js) ----------
		"DISCOVER OUR PLANET": "探索我们的星球",
		"Explore global climate data.": "探索全球气候数据。",
		"Select a country on the map, explore energy and emissions information, and compare how countries are changing.":
			"在地图上选择一个国家，查看能源和排放信息，并比较各国的变化。",
		"GET STARTED": "开始使用",
		"Explore ClimaFlo": "探索 ClimaFlo",
		"Find your way around the climate and energy information in this project.": "了解本项目中的气候与能源信息。",
		"Country rankings": "国家排名",
		"Compare country results": "比较各国结果",
		"Country information": "国家信息",
		"Explore individual profiles": "查看各国概况",
		"Climate stories": "气候新闻",
		"Discover the news section": "浏览新闻栏目",
		"CLIMATE · ENERGY · EMISSIONS": "气候 · 能源 · 排放",
		"WORLD MAP": "世界地图",
		"Select a country": "选择一个国家",
		"Interactive map of the world": "交互式世界地图",
		"Map unavailable. Use the country links in the navigation instead.": "地图不可用。请改用导航栏中的国家链接。",
		"Map zoom": "地图缩放",
		"Zoom in on map": "放大地图",
		"Zoom in": "放大",
		"Zoom out of map": "缩小地图",
		"Zoom out": "缩小",
		"Click to view climate information": "点击查看气候信息",
		"FEATURED CLIMATE STORIES": "精选气候新闻",
		"Climate news": "气候新闻",
		"View all": "查看全部",
		"Loading stories from the News page…": "正在从新闻页面加载新闻…",
		"Latest climate news": "最新气候新闻",
		"carousel": "轮播",
		"News carousel controls": "新闻轮播控件",
		"Previous news story": "上一条新闻",
		"Previous story": "上一条新闻",
		"Next news story": "下一条新闻",
		"Next story": "下一条新闻",
		"Pause automatic rotation": "暂停自动轮播",
		"Pause": "暂停",
		"Play": "播放",
		"Try again": "重试",
		"Synced from the News page · Click a story to read the full article.": "同步自新闻页面 · 点击新闻阅读全文。",
		"Synced from the News page every 2 minutes · Stories open on the publisher's site.":
			"每 2 分钟从新闻页面同步一次 · 新闻将在发布者网站上打开。",
		"Could not load the News page. Run the project with Live Server, then try again.":
			"无法加载新闻页面。请使用 Live Server 运行项目，然后重试。",
		"Showing previously loaded stories. News page temporarily unavailable.": "正在显示之前加载的新闻。新闻页面暂时不可用。",
		"Read on News page": "在新闻页面阅读",
		"Read on the original site": "在原网站阅读（英文）",
		"Climate news illustration": "气候新闻配图",
		"Illustrative image": "示意图",

		// ---------- news page (newspage.html) ----------
		"CLIMAFLO NEWS": "ClimaFlo 新闻",
		"Climate news and updates": "气候新闻与动态",
		"Recent climate and energy stories from trusted sources. Each story links to the original article, which opens in a new tab. The homepage carousel shows the same stories.":
			"来自可靠来源的最新气候与能源新闻。每条新闻都链接到英文原文，并在新标签页中打开。首页轮播显示的是相同的新闻。",
		"Stories selected": "新闻选定于",
		"Featured climate stories": "精选气候新闻",
		"Featured stories": "精选新闻",
		"Three stories · Links go to the original publisher": "三条新闻 · 链接指向原发布者（英文）",
		"(opens in a new tab)": "（在新标签页中打开）",
		"Climate science": "气候科学",
		"Renewable energy": "可再生能源",
		"Emissions": "排放",
		"Solar panels": "太阳能电池板",
		"various boats including cargo ships in body of water": "水面上的各类船只，包括货船",
		"International Energy Agency ·": "国际能源署 ·",
		"Arctic Sea Ice Reaches 2026 Annual Minimum Extent": "北极海冰范围降至 2026 年最低值",
		"Arctic sea ice shrank to about 4.6 million square kilometres on 12 September, tying 2008, 2010 and 2025 for the 10th-lowest minimum in the satellite record.":
			"9 月 12 日，北极海冰面积缩小至约 460 万平方公里，与 2008 年、2010 年和 2025 年并列卫星观测记录中第十低的最小值。",
		"The 20 lowest minimums on record have all come since 2007.": "有记录以来最低的 20 个最小值全部出现在 2007 年之后。",
		"Energy security concerns spur faster renewables growth across a widening constellation of countries":
			"能源安全担忧推动越来越多国家加快发展可再生能源",
		"The International Energy Agency's Renewables 2026 report expects global renewable power capacity to grow by almost 4,800 GW between 2026 and 2031, nearly 60% more than in the previous six years, as countries look to secure their energy supplies.":
			"国际能源署《2026 年可再生能源》报告预计，随着各国寻求保障能源供应，2026 年至 2031 年间全球可再生能源发电装机容量将增长近 4,800 吉瓦，比前六年高出近 60%。",
		"Analysis: Fossil-fuel CO2 emissions set to dip in 2026 as Iran conflict hits oil use":
			"分析：伊朗冲突冲击石油消费，2026 年化石燃料二氧化碳排放量预计下降",
		"Global Carbon Project figures suggest fossil CO2 emissions will fall by about 0.4% in 2026, to 38.2 billion tonnes, mainly because oil use dropped.":
			"全球碳计划的数据显示，2026 年化石燃料二氧化碳排放量将下降约 0.4%，降至 382 亿吨，主要原因是石油消费减少。",
		"Including land-use change, total CO2 emissions are still set to reach a record 43.3 billion tonnes.":
			"若计入土地利用变化，二氧化碳总排放量仍将达到创纪录的 433 亿吨。",

		// ---------- about us (Aboutus.html) ----------
		"About Us": "关于我们",
		"Ice melt": "冰雪融化",
		"Melting icebergs in the Arctic Ocean": "北冰洋中正在融化的冰山",
		"Industrial Pollution": "工业污染",
		"factory site releasing large plumes of smoke and steam into the sky": "工厂向天空排放大量烟雾和蒸汽",
		"whywedothis": "我们为什么这样做",
		"conceptual graphic representing ESG (Environmental, Social, and Governance) investing, green finance, and sustainable technology":
			"代表 ESG（环境、社会和治理）投资、绿色金融和可持续技术的概念图",
		"What you can do": "你能做什么",
		"Why we do this": "我们为什么这样做",
		"Meet the Team": "团队成员",
		"Role: Frontend Developer/ Project Manager": "职责：前端开发 / 项目经理",
		"Role: Frontend Developer": "职责：前端开发",
		"Role: Backend Developer": "职责：后端开发",
		"Role: Database Developer": "职责：数据库开发",
		"Role: Documentation": "职责：文档编写",
		"Partial Role: Backend Developer": "兼任：后端开发",
		"Partial Role: Frontend Developer": "兼任：前端开发",
		"Welcome!": "欢迎！",
		"Our mission is to make global climate data clear, accessible, and meaningful for everyone.":
			"我们的使命是让全球气候数据对每个人都清晰、易懂且有意义。",
		"Unlike Traditional Websites where information is all clsutred within a small section and tones of writing just to confuse the user , we focus on providing a user-friendly experience that allows you to explore climate information without needing to be a data expert.":
			"传统网站往往把信息全部挤在一小块区域里，大段文字只会让用户困惑；而我们专注于提供友好的使用体验，让你无需成为数据专家也能探索气候信息。",
		"Our platform is designed to help you understand the impact of climate change on different countries and regions, empowering you to make informed decisions and take action.Climate change affects both natural environments and human societies through widespread disruptions to global weather, ecosystems, and human health.":
			"我们的平台旨在帮助你了解气候变化对不同国家和地区的影响，从而做出明智的决定并采取行动。气候变化会广泛扰乱全球天气、生态系统和人类健康，同时影响自然环境和人类社会。",
		"As global surface temperatures rise due to greenhouse gas emissions, weather patterns become increasingly erratic , causing longer heatwaves, more severe droughts, and intense rainfall events that trigger flooding.":
			"随着温室气体排放导致全球地表温度上升，天气变得越来越反常：热浪持续时间更长，干旱更加严重，强降雨频频引发洪水。",
		"Warmer ocean temperatures drive thermal expansion and accelerate the melting of glaciers and ice sheets, causing rising sea levels that threaten coastal communities and low-lying regions.":
			"海水变暖会引起热膨胀，并加速冰川和冰盖融化，导致海平面上升，威胁沿海社区和低洼地区。",
		"Additionally, oceans absorb excess carbon dioxide, leading to ocean acidification that harms coral reefs and marine food chains.":
			"此外，海洋吸收过量的二氧化碳，导致海洋酸化，损害珊瑚礁和海洋食物链。",
		"These environmental shifts destroy critical habitats, pushing many species toward extinction while threatening global food production, damaging infrastructure, and increasing risks to human health through heat stress, vector-borne diseases, and climate-induced displacement.":
			"这些环境变化破坏关键栖息地，将许多物种推向灭绝，同时威胁全球粮食生产、破坏基础设施，并通过高温热应激、病媒传播疾病和气候导致的流离失所增加人类健康风险。",
		"Through our platform, you can actively engage in the fight against climate change by using clear, data-driven insights to make informed decisions and drive meaningful impact.":
			"通过我们的平台，你可以借助清晰、以数据为依据的洞察做出明智决定，积极参与应对气候变化，产生切实影响。",
		"By exploring our interactive map, you can search and filter countries by their energy consumption, carbon footprint, and climate behavior trends to discover how different regions perform.":
			"通过我们的交互式地图，你可以按能源消耗、碳足迹和气候趋势搜索和筛选国家，了解不同地区的表现。",
		"You can use our color-coded climate rating scores to easily compare sustainability efforts worldwide, helping you evaluate your own habits or make environmentally conscious decisions when traveling.":
			"你可以使用我们以颜色区分的气候评分，轻松比较世界各地的可持续发展努力，帮助你审视自己的习惯，或在出行时做出更环保的选择。",
		"For educators, activists, journalists, and everyday citizens, our site provides accessible, up-to-date data without overwhelming complexity, giving you the clear evidence needed to hold governments accountable to their climate promises and advocate for stronger policy changes in your community.":
			"对于教育工作者、活动人士、记者和普通公民，我们的网站提供易于获取、及时更新且不过于复杂的数据，为你提供清晰的证据，督促政府兑现气候承诺，并在你所在的社区倡导更有力的政策变革。",
		"At ClimaFlo, we believe that understanding the global climate crisis shouldn't require a degree in data science or environmental policy.":
			"ClimaFlo 相信，理解全球气候危机不应该需要数据科学或环境政策方面的学位。",
		"While traditional platforms focus heavily on short-term weather forecasts or present complex, dense information that can alienate everyday users, our web application bridges this gap by transforming intricate global climate metrics into an intuitive, engaging experience.":
			"传统平台往往侧重短期天气预报，或者呈现复杂密集、让普通用户望而却步的信息；我们的网络应用则将繁复的全球气候指标转化为直观、引人入胜的体验，弥补了这一空白。",
		"By offering clear country-level insights, energy waste statistics, and color-coded rating scores through an interactive map and smart filtering system, we empower a diverse audience—from everyday citizens and students to activists, journalists, and policymakers—to easily explore environmental trends, understand their local impact, and hold governments accountable to their climate targets.":
			"我们通过交互式地图和智能筛选系统，提供清晰的国家层面洞察、能源浪费统计和以颜色区分的评分，让从普通公民、学生到活动人士、记者和政策制定者在内的广大受众，都能轻松探索环境趋势、了解其对当地的影响，并督促政府落实气候目标。",

		// ---------- rankings (Rank.html, js/ranking.js) ----------
		"COUNTRY RANKINGS": "国家排名",
		"Check countries' environmental efficiency rankings and compare performance using climate and emissions data.":
			"查看各国的环境效率排名，并利用气候和排放数据比较其表现。",
		"Scores compare countries by CO₂ emissions per person for the selected year. Higher scores indicate lower emissions per person.":
			"得分根据所选年份的人均二氧化碳排放量对各国进行比较。得分越高，表示人均排放量越低。",
		"Loading rankings…": "正在加载排名…",
		"Year": "年份",
		"Filter": "筛选",
		"Region": "地区",
		"Rating": "评级",
		"Good": "良好",
		"Fair": "一般",
		"Poor": "较差",
		"Score": "得分",
		"Lowest score": "最低得分",
		"Highest score": "最高得分",
		"Clear filters": "清除筛选",
		"Sort by": "排序",
		"Sort rankings by": "排名排序方式",
		"Score: high to low": "得分：从高到低",
		"Score: low to high": "得分：从低到高",
		"Country: A to Z": "国家：按拼音 A–Z",
		"Country: Z to A": "国家：按拼音 Z–A",
		"Country CO₂ emissions rankings": "各国二氧化碳排放排名",
		"Rank": "排名",
		"Country": "国家",
		"No climate rankings are available.": "暂无气候排名。",
		"Rankings could not be loaded.": "无法加载排名。",
		// Regions from the data
		"Africa": "非洲",
		"Americas": "美洲",
		"Asia": "亚洲",
		"Europe": "欧洲",
		"Oceania": "大洋洲",
		"Polar": "极地",

		// ---------- comparisons (VisualComparisions.html, js/VisualComparisons.js) ----------
		"Visual Comparisons": "可视化比较",
		"Compare emissions and energy across years. Choose up to eight countries from the suggestions; your choices apply to all charts. Scroll down to view different charts":
			"比较各年份的排放和能源数据。从建议中最多选择八个国家，所选国家将应用于所有图表。向下滚动可查看不同的图表。",
		"WARNING:": "注意：",
		"some countries may not have recorded data for certian metrics": "部分国家可能缺少某些指标的记录数据。",
		"Add country": "添加国家",
		"Reset": "重置",
		"Loading country suggestions…": "正在加载国家建议…",
		"Select up to eight countries to compare their emissions and energy.": "最多选择八个国家，比较它们的排放和能源数据。",
		"No matching countries.": "没有匹配的国家。",
		"Couldn't update the comparisons.": "无法更新比较结果。",
		"The comparisons are unavailable.": "比较功能不可用。",
		"CO₂ emissions": "二氧化碳排放",
		"Total CO₂ emissions in million tonnes.": "二氧化碳总排放量（百万吨）。",
		"Line chart comparing total CO₂ emissions by country and year": "按国家和年份比较二氧化碳总排放量的折线图",
		"Primary energy consumption, measured in TWh.": "一次能源消费量，单位为太瓦时（TWh）。",
		"Line chart comparing primary energy consumption by country and year": "按国家和年份比较一次能源消费量的折线图",
		"Renewable energy share": "可再生能源占比",
		"Renewable energy as a percentage of total energy.": "可再生能源占总能源的百分比。",
		"Line chart comparing renewable energy share by country and year": "按国家和年份比较可再生能源占比的折线图",
		"Average yearly CO₂ emissions": "年均二氧化碳排放量",
		"Average emissions added from 1990–2024 (million tonnes).": "1990–2024 年累计的年均排放量（百万吨）。",
		"Pie chart comparing average annual global and selected-country CO₂ emissions added up from 1990 to 2024":
			"比较 1990 年至 2024 年全球与所选国家年均二氧化碳排放量的饼图",
		"Average yearly primary energy": "年均一次能源",
		"Average primary energy added up from 1990–2024 (TWh).": "1990–2024 年累计的年均一次能源（TWh）。",
		"Pie chart comparing average annual global and selected-country primary energy added up from 1990 to 2024":
			"比较 1990 年至 2024 年全球与所选国家年均一次能源的饼图",
		"Average renewable share": "平均可再生能源占比",
		"Selected countries' average renewable share, 1990–2024.": "所选国家的平均可再生能源占比，1990–2024 年。",
		"Pie chart comparing selected countries' average renewable energy shares added up from 1990 to 2024":
			"比较 1990 年至 2024 年所选国家平均可再生能源占比的饼图",
		// Chart text (drawn in the chart, not the page)
		"Total CO₂ emissions (million tonnes)": "二氧化碳总排放量（百万吨）",
		"Primary energy (TWh)": "一次能源（TWh）",
		"Renewable energy share (%)": "可再生能源占比（%）",
		"Rest of world": "世界其他地区",
		"no data available": "暂无数据",
		"Average global and selected-country totals from 1990 to 2024": "1990 年至 2024 年全球与所选国家的年均总量",
		"Average renewable energy shares from 1990 to 2024": "1990 年至 2024 年平均可再生能源占比",
		"million tonnes": "百万吨",
		"% renewable share": "% 可再生能源占比",
		// Data tables under each comparison chart
		"View data table": "查看数据表",
		"Hide data table": "隐藏数据表",
		"Country name": "国家名称",
		"Total CO₂": "CO₂ 总量",
		"Total CO₂ emissions by country": "各国二氧化碳总排放量",
		"Primary energy by country": "各国一次能源",
		"Renewable energy share by country": "各国可再生能源占比",
		"Average difference in total CO₂": "二氧化碳总量平均差异",
		"Average difference in primary energy": "一次能源平均差异",
		"Average difference in renewable energy share": "可再生能源占比平均差异",
		"No data": "暂无数据",

		// ---------- country page (countryinfo.html and its scripts) ----------
		"Loading…": "正在加载…",
		"Country not found": "未找到该国家",
		"Couldn't load country info": "无法加载国家信息",
		"Country details": "国家详情",
		"Capital": "首都",
		"Population": "人口",
		"Not available": "暂无",
		"No data available": "暂无数据",
		"Select a year": "选择年份",
		"Measured data": "测量项目",
		"Values": "数值",
		"Historical data": "历史数据",
		"(data unavailable)": "（暂无数据）",
		// Emissions
		"View emissions by year": "按年份查看排放",
		"Select emissions data year": "选择排放数据年份",
		"Select a year to view emissions data.": "选择年份以查看排放数据。",
		"No emissions data available": "暂无排放数据",
		"Emissions Overview": "排放概览",
		"Choose one emissions overview": "选择一项排放概览",
		"Select an emissions overview to display.": "请选择要显示的排放概览。",
		"Emissions overview is unavailable for this country.": "该国家暂无排放概览。",
		"Total CO2": "CO₂ 总量",
		"Land-use CO2": "土地利用 CO₂",
		"CO2 per person": "人均 CO₂",
		"Emissions data for selected year": "所选年份的排放数据",
		"Total CO2 history": "CO₂ 总量历史",
		"Line graph showing total CO2 emissions annually in million tonnes.": "显示每年二氧化碳总排放量（百万吨）的折线图。",
		"Line chart showing total CO2 emissions by year": "按年份显示二氧化碳总排放量的折线图",
		"Land-use CO2 history": "土地利用 CO₂ 历史",
		"Line graph showing annual CO2 emissions from land use in million tonnes.": "显示每年土地利用二氧化碳排放量（百万吨）的折线图。",
		"Line chart showing land-use CO2 emissions by year": "按年份显示土地利用二氧化碳排放量的折线图",
		"CO2 per person history": "人均 CO₂ 历史",
		"Line graph showing tonnes of CO2 emitted per person annually.": "显示每年人均二氧化碳排放量（吨）的折线图。",
		"Line chart showing CO2 emissions per person by year": "按年份显示人均二氧化碳排放量的折线图",
		"Tonnes per person": "吨/人",
		"Million tonnes": "百万吨",
		// Energy
		"Energy": "能源",
		"View energy by year": "按年份查看能源",
		"Select energy data year": "选择能源数据年份",
		"Select a year to view energy data.": "选择年份以查看能源数据。",
		"No energy data available": "暂无能源数据",
		"Energy Overview": "能源概览",
		"Choose which energy information to display.": "选择要显示的能源信息。",
		"Energy overview is unavailable for this country.": "该国家暂无能源概览。",
		"Primary energy": "一次能源",
		"primary energy": "一次能源",
		"Renewable share": "可再生能源占比",
		"renewable share": "可再生能源占比",
		"Show renewable share": "显示可再生能源占比",
		// The ")" after the year is separate text in the page, so these keep a plain "(".
		"Latest primary energy (": "最新一次能源 (",
		"Highest primary energy": "一次能源最高值",
		"Lowest primary energy": "一次能源最低值",
		"10-year average primary energy": "一次能源 10 年平均值",
		"Latest renewable share (": "最新可再生能源占比 (",
		"Highest renewable share": "可再生能源占比最高值",
		"Lowest renewable share": "可再生能源占比最低值",
		"10-year average renewable share": "可再生能源占比 10 年平均值",
		"Energy data for selected year": "所选年份的能源数据",
		"Primary energy history": "一次能源历史",
		"Line graph showing primary energy consumption annually in TWh.": "显示每年一次能源消费量（TWh）的折线图。",
		"Line chart showing primary energy consumption by year": "按年份显示一次能源消费量的折线图",
		"Primary energy consumption & renewable share": "一次能源消费量与可再生能源占比",
		"Primary energy in TWh compared with renewable share percentage.": "一次能源（TWh）与可再生能源占比（%）的对比。",
		"Mixed chart showing primary energy consumption and renewable share by year": "按年份显示一次能源消费量和可再生能源占比的组合图",
		"Primary energy data is unavailable": "暂无一次能源数据",
		"Renewable energy data is unavailable": "暂无可再生能源数据",
		"Renewable share (%)": "可再生能源占比（%）",
		// Temperature
		"Temperature": "气温",
		"View temperature by year": "按年份查看气温",
		"Select temperature data year": "选择气温数据年份",
		"Select a year to view temperature data.": "选择年份以查看气温数据。",
		"No temperature data available": "暂无气温数据",
		"Temperature Overview": "气温概览",
		"Annual anomalies relative to the dataset's reference average.": "相对于数据集参考平均值的年度距平。",
		"Temperature overview is unavailable for this country.": "该国家暂无气温概览。",
		"Latest temperature anomaly (": "最新气温距平 (",
		"Highest anomaly": "最高距平",
		"Lowest anomaly": "最低距平",
		"10-year average anomaly": "10 年平均距平",
		"Recent average anomaly": "近年平均距平",
		"Warmer than the reference average": "高于参考平均值",
		"Cooler than the reference average": "低于参考平均值",
		"At the reference average": "等于参考平均值",
		"Temperature data for selected year": "所选年份的气温数据",
		"Temperature anomaly": "气温距平",
		"temperature anomaly": "气温距平",
		"Temperature anomaly history": "气温距平历史",
		"Bar chart showing annual temperature anomaly in °C.": "显示年度气温距平（°C）的柱状图。",
		"Bar chart showing temperature anomaly by year in degrees Celsius": "按年份显示气温距平（摄氏度）的柱状图",
		"Temperature anomaly data is unavailable": "暂无气温距平数据",
		"Temperature anomaly (°C)": "气温距平（°C）"
	},

	templates: {
		// Every page
		"{#count} countries · A–Z": "{count} 个国家 · 按拼音排序",
		"No supported country called \"{name}\"": "未找到名为“{name}”的国家",
		"Language: {name}.": "语言 / Language：{name}。",

		// Home page map and news
		"{country}: open country information": "{country}：打开国家信息",
		"Region: {region}": "地区：{region}",
		"CO₂ emission score: {score}": "二氧化碳排放得分：{score}",
		"Population: {population}": "人口：{population}",
		"Read on {source}": "在 {source} 阅读（英文）",
		"Illustrative image · Photo: {credit}": "示意图 · 摄影：{credit}",

		// Rankings
		"{#count} countries ranked for {#year}.": "{year} 年共有 {count} 个国家参与排名。",
		"Showing {#shown} of {#total} countries for {#year}.": "{year} 年：显示 {total} 个国家中的 {shown} 个。",
		"No countries match these filters for {#year}.": "{year} 年没有符合这些筛选条件的国家。",
		"No rankings available for {#year}.": "{year} 年暂无排名。",
		"{#low} to {#high}": "{low} 至 {high}",
		"{#score}/100": "{score}/100",
		"Filter ({#count})": "筛选（{count}）",

		// Comparisons
		"Country {#number}": "国家 {number}",
		"Choose a country from the suggestions for Country {#number}.": "请为“国家 {number}”从建议中选择一个国家。",
		"{country} is already selected.": "{country}已被选择。",
		"{#count} matching countries": "{count} 个匹配的国家",
		"Values are in {unit}.": "单位：{unit}。",

		// Country page values and overviews
		"Flag of {country}": "{country}国旗",
		"Energy data: {#year}": "能源数据：{year} 年",
		"Emissions data: {#year}": "排放数据：{year} 年",
		"Temperature data: {#year}": "气温数据：{year} 年",
		"Latest {metric} ({#year})": "{metric}：最新（{year} 年）",
		"Highest {metric}": "{metric}：最高值",
		"Lowest {metric}": "{metric}：最低值",
		"10-year average {metric}": "{metric}：10 年平均值",
		"Recent average {metric}": "{metric}：近年平均值",
		"{#count} available years ({range})": "{count} 个可用年份（{range}）",
		"{#count} years of records": "共 {count} 年的记录",
		"{metric} data is unavailable": "{metric}：暂无数据",

		// Numbers with units (page and charts)
		"{#value} million tonnes": "{value} 百万吨",
		"{#value} tonnes per person": "{value} 吨/人",
		"{#value} TWh primary energy": "一次能源 {value} TWh",
		"{#value} TWh": "{value} TWh",
		"{#value}% renewable share": "可再生能源占比 {value}%",
		"{#value} % renewable share": "可再生能源占比 {value}%",
		"{#value} %": "{value}%",
		"{#value}%": "{value}%",
		"{#value} °C": "{value} °C"
	},

	patterns: [
		// Dates such as "17 November 2026" -> "2026年11月17日"
		[
			/^(\d{1,2}) (January|February|March|April|May|June|July|August|September|October|November|December) (\d{4})$/,
			(date, day, month, year) => `${year}年${[
				"January", "February", "March", "April", "May", "June",
				"July", "August", "September", "October", "November", "December"
			].indexOf(month) + 1}月${day}日`
		]
	]
};

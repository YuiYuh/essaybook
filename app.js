/* EssayBook: public application shell. Private writing data is never bundled here. */
const $=s=>document.querySelector(s), esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const NAMES={framework:'框架背诵',home:'首页',history:'背诵记录',challenge:'随机默写',essays:'我的作文',sentences:'分类背诵',patterns:'全部好句',life:'生活用词',sprint:'需要背诵',learned:'已背诵',study:'好句背诵',phrases:'替换表达',favorites:'我的收藏',settings:'设置'};
const NAV=['home','framework','essays','sentences','patterns','life','history','sprint','learned'];
const TOOLS_NAV=['phrases','favorites'];
const MOBILE_NAV=['home','framework','essays','patterns','sprint','learned'];
/* Exam frameworks: public generic teaching material, no private essays or accounts. */
const FRAMEWORK_GROUPS=[{"id":"picture","title":"大作文 · 图画描述","guide":"单图（人物、动作、场景）→双图比较或对话/标题→寓意。一般现在时；只描述关键细节。","years":"2012、2013、2014、2015、2016、2017、2018、2019、2020、2021、2022、2023","cards":[{"id":"framework-v1-picture-1","zh":"单图：交代场景和人物动作","en":"The picture depicts [场景], in which [人物] is/are [动作].","note":"2015 手机：In the picture, four young people sit around a dinner table, each absorbed in a mobile phone.","tier":"必背"},{"id":"framework-v1-picture-2","zh":"单图：同一图中两人动作或观点对比","en":"One [人物] [动作/观点], while the other [相反动作/观点].","note":"2019 登山：One climber is ready to give up halfway, while his companion urges him to carry on.","tier":"必背"},{"id":"framework-v1-picture-3","zh":"双图：左图与右图","en":"In the left-hand picture, [描述], whereas in the right-hand picture, [描述].","note":"2017 藏书与读书：一人收藏书，另一人真正阅读。","tier":"必背"},{"id":"framework-v1-picture-4","zh":"双图：时间变化或前后呼应","en":"In the first picture, [过去场景]. Years later, as shown in the second picture, [变化].","note":"2014 相携：母亲牵着女儿，后来女儿扶着母亲。","tier":"备选"},{"id":"framework-v1-picture-5","zh":"对话与图注：转述对话 / 引用标题","en":"[人物] wonders whether [间接疑问句], while [人物] replies that [观点].\nThe caption below the drawing reads, “[原文]”.","note":"2018、2019、2021、2022；有标题才写 caption，不必逐字抄全部对话。","tier":"必背"},{"id":"framework-v1-picture-6","zh":"单图多元素：对照/共同场景","en":"In the foreground, [近处主体], while in the background, [远处细节].","note":"2023 龙舟赛：突出比赛、观众以及参与热情。","tier":"备选"}]},{"id":"chart","title":"大作文 · 图表描述","guide":"读标题、单位、时间；总趋势＋2—3个关键数据。静态不写增长；动态注意时态，单位和百分点。","years":"2024、2025、2026；折线等为形式备选","cards":[{"id":"framework-v1-chart-1","zh":"图表开头：柱状图/折线图/饼图/表格展示什么","en":"The [bar chart / line graph / pie chart / table] illustrates [指标/调查主题] [范围/时间].","note":"2025：The table illustrates changes in the ownership of household appliances per 100 households from 2014 to 2023.","tier":"必背"},{"id":"framework-v1-chart-2","zh":"动态图：从A增加/下降到B","en":"The number of [名词复数] rose/fell from [A] in [起始时间] to [B] in [结束时间].","note":"2024 公园数量；若是百分比，用 The proportion/share of ...。","tier":"必背"},{"id":"framework-v1-chart-3","zh":"动态图：两组相反趋势/对比","en":"While the figure for [A] increased from [起值] to [终值], that for [B] declined over the same period.","note":"figure 指数值；that 代替 the figure。","tier":"必背"},{"id":"framework-v1-chart-4","zh":"动态图：峰值、波动、持平","en":"The figure peaked at [数值] in [年份] before falling to [数值]. / It remained relatively stable at around [数值].","note":"折线题备用；只有实际存在峰值/波动才写。","tier":"备选"},{"id":"framework-v1-chart-5","zh":"静态图：最大比例与后续排名","en":"[A] accounts for the largest share, at [X]%, followed by [B] at [Y]%.","note":"2026 接受度；调查数据用一般现在时或按题中时间。最大占比不一定过半。","tier":"必背"},{"id":"framework-v1-chart-6","zh":"静态图：分别、最少与差异","en":"[A] and [B] account for [X]% and [Y]%, respectively, while [C] represents the smallest share.","note":"2026 关注点；respectively 表示一一对应。","tier":"必背"},{"id":"framework-v1-chart-7","zh":"增长幅度：百分点与倍数","en":"The share of [A] increased by [X] percentage points, from [起值]% to [终值]%. / The figure for [A] is twice that for [B].","note":"28%→40%是12个百分点，不是增长12%；倍数只在准确时使用。","tier":"备选"},{"id":"framework-v1-chart-8","zh":"混合图表：图画和柱状图结合","en":"The picture and the bar chart show two aspects of the same development. The picture depicts [场景], while the chart shows [主要数据趋势].","note":"2024 公园：居民健身与公园数量增长。","tier":"必背"},{"id":"framework-v1-chart-9","zh":"双图表：分别概述、建立联系","en":"The two charts show [第一张主题] and [第二张主题], respectively. According to the first chart, [关键数据]. The second chart reveals that [另一关键发现].","note":"2026 养老机器人：接受度＋关注点；两图都要描述。","tier":"必背"}]},{"id":"link","title":"大作文 · 首段到主体与段内衔接","guide":"图画提炼寓意；图表解释现象。主体每个论点都要有原因或结果，避免只堆连接词。","years":"适用于全部年份","cards":[{"id":"framework-v1-link-1","zh":"图画到寓意：图画突出……的重要性/问题","en":"The drawing highlights the importance of [名词/动名词]. / The scene draws our attention to the problem of [名词/动名词].","note":"正面用 importance，负面用 problem。","tier":"必背"},{"id":"framework-v1-link-2","zh":"图表到原因：多个因素解释趋势","en":"A combination of factors may account for this trend. / Several factors may help explain these findings.","note":"静态用 findings/pattern，动态图才用 trend。","tier":"必背"},{"id":"framework-v1-link-3","zh":"递进与新角度：另一个因素","en":"Another factor that cannot be overlooked is [名词短语/that从句].","note":"或 Beyond [已述因素], [另一因素] also plays a role. 不是机械重复 What's more。","tier":"必背"},{"id":"framework-v1-link-4","zh":"结果与解释：因果、换言之","en":"As a result, [结果]. / This is because [原因]. / In other words, [更具体解释].","note":"用已有动词搭配填入；论点→机制→结果。","tier":"必背"},{"id":"framework-v1-link-5","zh":"举例与辩证：具体例子、让步","en":"For instance, [具体例子]. / While [承认事实/优势], [指出限制或另一面].","note":"不要为了句式编造调查数据。","tier":"必背"},{"id":"framework-v1-link-6","zh":"文字材料/提纲题备用：转述核心观点","en":"The material raises an important question about [主题]. In my view, [观点].","note":"未将此形式计入近15年已考图表/图画频次。按题目任务写，不套描图。","tier":"备选"}]},{"id":"end","title":"大作文 · 结尾","guide":"总结/措施/展望，选与立意匹配的一种。不要空喊口号或重复数字。","years":"适用于全部年份","cards":[{"id":"framework-v1-end-1","zh":"正面主题：行动建议和意义","en":"A practical first step is to [具体行动]. By doing so, we can [实际意义].","note":"2017 阅读：每天留时间阅读和反思。","tier":"必背"},{"id":"framework-v1-end-2","zh":"负面主题：针对性措施","en":"To address this problem, [主体] should [措施], while [另一主体] can [措施].","note":"2015 手机：用餐时减少手机使用、重视面对面交流。","tier":"必背"},{"id":"framework-v1-end-3","zh":"辩证主题：承认价值，补充条件","en":"While [A] deserves recognition, [B] should not be overlooked. Only by [动名词] can we [目标].","note":"2026 养老机器人：肯定价值，同时保障安全。","tier":"必背"},{"id":"framework-v1-end-4","zh":"自然总结/展望：条件＋结果","en":"If [具体条件], [积极结果] is likely to follow. / [主题] can bring lasting benefits, provided that [条件].","note":"不必每篇都用倒装或 In conclusion。","tier":"备选"}]},{"id":"format","title":"小作文 · 通用格式与衔接","guide":"约100词；首段目的、主体逐项完成任务、结尾回应交际目的。题目指定署名优先，不写地址（若题目禁止）。","years":"全部书信/邮件及通知","cards":[{"id":"framework-v1-format-1","zh":"书信格式：称呼、正文、落款","en":"Dear [姓名/Professor + 姓氏],\n\n[写信目的]\n\n[任务1 + 任务2]\n\n[针对性结尾]\n\nYours sincerely,\nLi Ming","note":"不知道姓名：Dear Sir or Madam,；朋友可用 Yours,；正式以题目要求为准。署名不要写真名。","tier":"必背"},{"id":"framework-v1-format-2","zh":"回复邮件：回应来信＋交代两个任务","en":"Thank you for your interest in [主题]. I'd be happy to share some details about [任务1] and [任务2].","note":"2019、2024—2026；第二项若为建议，可改 offer some practical advice on ...。","tier":"必背"},{"id":"framework-v1-format-3","zh":"主体衔接：从任务一自然切到任务二","en":"As for [任务2], [具体回应]. / Regarding [任务2], [具体回应].","note":"不必每段都 To begin with / What's more。","tier":"必背"},{"id":"framework-v1-format-4","zh":"提供进一步帮助：通用结尾","en":"Should you need any further information, please feel free to contact me.","note":"可将 information 换为 assistance/advice，advice 不可数。","tier":"必背"}]},{"id":"letter","title":"小作文 · 高频书信","guide":"每类只背首尾和中文任务顺序；中间填具体对象、行动、理由。","years":"2012—2026 高频类型","cards":[{"id":"framework-v1-letter-1","zh":"建议信：目的→两条具体建议及好处→期待有用","en":"I'm writing to offer you some practical advice on [主题].\nYou could [建议], which would [好处]. It is also advisable to [建议].\nI hope you find these suggestions helpful.","note":"2012 留学生生活、2014 学生体质、2021 求职、2024 古代科学家报告。","tier":"必背"},{"id":"framework-v1-letter-2","zh":"推荐信：推荐对象→两个具体理由→期待采纳","en":"I would highly recommend [对象] because [理由].\nWhat makes it particularly appealing is [具体特点].\nI hope you will find it worthwhile.","note":"2015 书籍、2017 景点；成语题先给中文成语或译名。","tier":"必背"},{"id":"framework-v1-letter-3","zh":"邀请信：邀请角色→时间地点活动→确认出席","en":"I am writing to invite you to [参加/担任角色].\nThe event will take place at [地点] on [日期], and will feature [内容].\nWe would be delighted if you could join us. Could you let us know by [日期] whether you can attend?","note":"2013、2022 演讲比赛评委，2018 毕业典礼。","tier":"必背"},{"id":"framework-v1-letter-4","zh":"介绍/告知信：对象→具体细节→行动信息","en":"I'd like to introduce [对象], which [特点/目的].\n[具体内容]. If you're interested, you can [参与方式].\nPlease feel free to contact me for further details.","note":"2025 工匠展、2026 家书展出；回应问到的时间地点/安排。","tier":"必背"},{"id":"framework-v1-letter-5","zh":"欢迎＋建议：欢迎→生活学习建议→祝愿","en":"Welcome to [学校/地点]! I'm writing to offer a few tips to help you settle in.\nIt would be helpful to [建议].\nI hope you have a pleasant stay here.","note":"2012 欢迎国际学生；也可配合建议信。","tier":"备选"},{"id":"framework-v1-letter-6","zh":"综合回复：答复询问＋接受/分工/安排","en":"I'm glad to hear of your interest in [活动].\n[回答对方第一个问题]. As for [第二个问题], you could [具体行动].\nLet me know if [需要确认的事项].","note":"2019 支教项目、2025 工匠展筹备、2026 家书与参观。若不能接受邀请，明确说明并给替代安排。","tier":"必背"}]},{"id":"notice","title":"小作文 · 通知与招募","guide":"Notice 居中→日期（有要求则写）→活动目的/对象→时间地点/资格/报名→发布单位按题目。非书信，无 Dear/Yours（除非题目明确要求）。","years":"2016、2020、2023；2010 招募备用","cards":[{"id":"framework-v1-notice-1","zh":"通知：活动告知、服务说明","en":"Notice\n\n[活动] will be held at [地点] on [时间]. The event aims to [目的].\n[具体安排与要求]. For further information, please contact [联系方式].\n\n[发布单位/题目指定署名]","note":"2016 图书馆服务、2020 歌唱比赛。服务类用 This notice is intended to brief you on [服务]。","tier":"必背"},{"id":"framework-v1-notice-2","zh":"招募通知：对象、条件、报名、截止","en":"Notice\n\nWe are recruiting [人员] to [任务].\nApplicants should [资格要求] and be available [时间]. Interested students should submit their applications by [截止日期] via [方式].\n\n[发布单位/指定署名]","note":"2023 校园体育研究项目；不要漏申请方式和截止。","tier":"必背"}]},{"id":"extra","title":"小作文 · 低频与未考形式备用","guide":"近15年未必单独命题，不计入高频统计。只记差异，沿用通用格式。","years":"早年英语一/应用文常见功能补充","cards":[{"id":"framework-v1-extra-1","zh":"申请信：申请岗位→资格、经历、可用时间→面试","en":"I am writing to apply for [岗位].\nMy experience in [领域] has equipped me with [技能]. I am available [时间].\nI would welcome the opportunity to discuss my application in an interview.","note":"文化展讲解员：语言能力、文化知识、志愿经历。","tier":"备选"},{"id":"framework-v1-extra-2","zh":"询问信/求助信：说明缘由→具体问题/请求→感谢","en":"I'm writing to ask about [事项].\nCould you tell me [疑问词+陈述语序]? I would also appreciate your advice on [问题].\nThank you for your time and assistance.","note":"问题具体；不要把间接疑问句写成倒装。","tier":"备选"},{"id":"framework-v1-extra-3","zh":"请求信：明确请求→缘由→感谢","en":"I am writing to ask whether you could [请求].\n[原因与可行安排].\nI would be grateful for your assistance.","note":"与询问信共用感谢结尾。","tier":"备选"},{"id":"framework-v1-extra-4","zh":"道歉信：道歉→简洁原因→弥补方案→再次致歉","en":"I'm writing to apologize for [事情].\n[原因]. To make up for it, I can [补救措施].\nPlease accept my sincere apologies.","note":"早年2008 误带CD；不要只解释不补救。","tier":"备选"},{"id":"framework-v1-extra-5","zh":"感谢信：感谢事项→具体帮助及影响→再次感谢","en":"Thank you for [名词/动名词].\nYour help enabled me to [具体结果].\nI truly appreciate your kindness and support.","note":"不要只写 Thank you 三遍。","tier":"备选"},{"id":"framework-v1-extra-6","zh":"祝贺信：祝贺→肯定成果→祝愿","en":"Congratulations on [名词/动名词]!\n[具体成就及意义].\nI wish you every success in [未来事项].","note":"祝贺后若要求建议，接建议信模块。","tier":"备选"},{"id":"framework-v1-extra-7","zh":"投诉信：说明问题→事实→明确解决要求","en":"I'm writing to express my dissatisfaction with [对象].\n[具体问题及影响]. I would appreciate [合理解决方式].\nI look forward to your prompt response.","note":"保持礼貌，不用威胁语气。","tier":"备选"},{"id":"framework-v1-extra-8","zh":"慰问/安慰信：表达关心→帮助→祝愿","en":"I'm sorry to hear about [困难].\nPlease let me know if there is anything I can do to help.\nI hope things will get better soon.","note":"提供具体帮助可替代第二句。","tier":"备选"},{"id":"framework-v1-extra-9","zh":"辞职信：辞职意向→理由→交接及致歉","en":"I am writing to resign from my position as [岗位].\n[合理原因]. I will do my best to ensure a smooth handover.\nThank you for your understanding.","note":"早年2005；正式语体。","tier":"备选"},{"id":"framework-v1-extra-10","zh":"倡议书/公开呼吁：问题→行动→号召","en":"We are calling on [对象] to [行动].\nTo make a difference, we can [具体措施].\nLet's work together to [目标].","note":"若题目要求公开信或通知，格式随题；不是近15年单独已考类型。","tier":"备选"},{"id":"framework-v1-extra-11","zh":"备忘录/报告/摘要：非书信备用","en":"To: [收件人]\nFrom: [发件人]\nSubject: [主题]\n\n[目的 → 事实 → 建议/下一步]","note":"备忘录格式示意；报告用标题与事实、建议；摘要只概括原文，不自行评论。按题面要求优先。","tier":"备选"}]}];
const FRAMEWORK_YEARS=[["2012","单图对话·乐观心态","欢迎＋建议信·留学生生活"],["2013","单图·毕业选择","邀请信·演讲比赛评委"],["2014","双图·相携与孝道","建议信·改善学生体质"],["2015","单图·手机与聚会","推荐信·书籍"],["2016","双图·言传身教","通知·图书馆服务"],["2017","双图对比·藏书与阅读","推荐信·旅游景点"],["2018","单图对比·选课选择","邀请信·毕业典礼"],["2019","单图对话·途中坚持","回复信·农村小学支教"],["2020","双图·习惯与行动","通知·歌唱比赛"],["2021","单图对话·兴趣/文化","建议信·在中国求职"],["2022","单图对话·跨专业讲座","邀请信·演讲比赛评委"],["2023","单图综合·龙舟赛","招募通知·校园体育研究"],["2024","图画＋柱状图·城市公园","回复＋建议·古代科学家报告"],["2025","动态表格·家电拥有量","回复＋介绍/分工·工匠展"],["2026","饼图＋柱状图·养老机器人","回复＋介绍/告知·手写家书与展出"]];
const FRAMEWORK_SOURCES=[["2012–2026题型索引","https://www.jaydreamy.com/knowledge/read/english/english-16/"],["2012–2022小作文汇总","https://m.kyzs.com/article/14062.html"],["2012–2020大作文主题","https://www.xdf.cn/204/202409/13929663.html"],["2023–2025题目索引","https://k.feikntn111.com/exam/writing"],["2024–2026近年题目","https://mtoutiao.xdf.cn/kaoyan/202611/15491348.html"],["2026原题解析","https://kaoyan.xdf.cn/202512/15065818.html"]];

const LIFE_WORDS = [
  {
    "id": "life-v1-02-01",
    "rank": 1,
    "tier": "必背",
    "topic": "交通出行与新能源汽车",
    "zh": "新能源汽车",
    "en": "new energy vehicle (NEV)",
    "collocation": "sales of new energy vehicles"
  },
  {
    "id": "life-v1-01-01",
    "rank": 2,
    "tier": "必背",
    "topic": "家居用品与日常生活",
    "zh": "冰箱",
    "en": "refrigerator / fridge",
    "collocation": "buy a new refrigerator"
  },
  {
    "id": "life-v1-04-01",
    "rank": 3,
    "tier": "必背",
    "topic": "电子产品与数字生活",
    "zh": "智能手机",
    "en": "smartphone",
    "collocation": "spend time on smartphones"
  },
  {
    "id": "life-v1-05-01",
    "rank": 4,
    "tier": "必背",
    "topic": "校园教育与求职",
    "zh": "图书馆",
    "en": "library",
    "collocation": "study in the library"
  },
  {
    "id": "life-v1-07-01",
    "rank": 5,
    "tier": "必背",
    "topic": "环境保护与公共设施",
    "zh": "垃圾分类",
    "en": "waste sorting",
    "collocation": "promote waste sorting"
  },
  {
    "id": "life-v1-06-01",
    "rank": 6,
    "tier": "必背",
    "topic": "健康运动与养老",
    "zh": "养老院",
    "en": "nursing home",
    "collocation": "visit a nursing home"
  },
  {
    "id": "life-v1-03-01",
    "rank": 7,
    "tier": "必背",
    "topic": "消费购物与餐饮",
    "zh": "超市",
    "en": "supermarket",
    "collocation": "shop at a supermarket"
  },
  {
    "id": "life-v1-10-01",
    "rank": 8,
    "tier": "必背",
    "topic": "图画事物与常用动作",
    "zh": "长椅",
    "en": "bench",
    "collocation": "sit on a bench"
  },
  {
    "id": "life-v1-08-01",
    "rank": 9,
    "tier": "必背",
    "topic": "文化传承与旅游活动",
    "zh": "龙舟",
    "en": "dragon boat",
    "collocation": "take part in a dragon boat race"
  },
  {
    "id": "life-v1-09-01",
    "rank": 10,
    "tier": "必背",
    "topic": "家庭、社会与职业",
    "zh": "邻居",
    "en": "neighbor / neighbour",
    "collocation": "get along with neighbors"
  },
  {
    "id": "life-v1-02-02",
    "rank": 11,
    "tier": "必背",
    "topic": "交通出行与新能源汽车",
    "zh": "电动汽车",
    "en": "electric vehicle (EV)",
    "collocation": "drive an electric vehicle"
  },
  {
    "id": "life-v1-01-02",
    "rank": 12,
    "tier": "必背",
    "topic": "家居用品与日常生活",
    "zh": "空调",
    "en": "air conditioner",
    "collocation": "install an air conditioner"
  },
  {
    "id": "life-v1-04-02",
    "rank": 13,
    "tier": "必背",
    "topic": "电子产品与数字生活",
    "zh": "平板电脑",
    "en": "tablet",
    "collocation": "read books on a tablet"
  },
  {
    "id": "life-v1-05-02",
    "rank": 14,
    "tier": "必背",
    "topic": "校园教育与求职",
    "zh": "教学楼",
    "en": "teaching building",
    "collocation": "enter the teaching building"
  },
  {
    "id": "life-v1-07-02",
    "rank": 15,
    "tier": "必背",
    "topic": "环境保护与公共设施",
    "zh": "可回收垃圾",
    "en": "recyclable waste",
    "collocation": "separate recyclable waste"
  },
  {
    "id": "life-v1-06-02",
    "rank": 16,
    "tier": "必背",
    "topic": "健康运动与养老",
    "zh": "老年人",
    "en": "older adults / the elderly",
    "collocation": "provide support for older adults"
  },
  {
    "id": "life-v1-03-02",
    "rank": 17,
    "tier": "必背",
    "topic": "消费购物与餐饮",
    "zh": "便利店",
    "en": "convenience store",
    "collocation": "visit a convenience store"
  },
  {
    "id": "life-v1-10-02",
    "rank": 18,
    "tier": "必背",
    "topic": "图画事物与常用动作",
    "zh": "双肩包",
    "en": "backpack",
    "collocation": "carry a backpack"
  },
  {
    "id": "life-v1-08-02",
    "rank": 19,
    "tier": "必背",
    "topic": "文化传承与旅游活动",
    "zh": "非物质文化遗产",
    "en": "intangible cultural heritage",
    "collocation": "preserve intangible cultural heritage"
  },
  {
    "id": "life-v1-09-02",
    "rank": 20,
    "tier": "必背",
    "topic": "家庭、社会与职业",
    "zh": "独生子女",
    "en": "only child",
    "collocation": "grow up as an only child"
  },
  {
    "id": "life-v1-02-03",
    "rank": 21,
    "tier": "必背",
    "topic": "交通出行与新能源汽车",
    "zh": "充电桩",
    "en": "EV charger / charging point",
    "collocation": "install more EV chargers"
  },
  {
    "id": "life-v1-01-03",
    "rank": 22,
    "tier": "必背",
    "topic": "家居用品与日常生活",
    "zh": "洗衣机",
    "en": "washing machine",
    "collocation": "use a washing machine"
  },
  {
    "id": "life-v1-04-03",
    "rank": 23,
    "tier": "必背",
    "topic": "电子产品与数字生活",
    "zh": "笔记本电脑",
    "en": "laptop",
    "collocation": "work on a laptop"
  },
  {
    "id": "life-v1-05-03",
    "rank": 24,
    "tier": "必背",
    "topic": "校园教育与求职",
    "zh": "宿舍",
    "en": "dormitory",
    "collocation": "live in a dormitory"
  },
  {
    "id": "life-v1-07-03",
    "rank": 25,
    "tier": "必背",
    "topic": "环境保护与公共设施",
    "zh": "塑料袋",
    "en": "plastic bag",
    "collocation": "reduce the use of plastic bags"
  },
  {
    "id": "life-v1-06-03",
    "rank": 26,
    "tier": "必背",
    "topic": "健康运动与养老",
    "zh": "健身房",
    "en": "gym",
    "collocation": "work out at the gym"
  },
  {
    "id": "life-v1-03-03",
    "rank": 27,
    "tier": "必背",
    "topic": "消费购物与餐饮",
    "zh": "购物中心",
    "en": "shopping mall",
    "collocation": "go to a shopping mall"
  },
  {
    "id": "life-v1-10-03",
    "rank": 28,
    "tier": "必背",
    "topic": "图画事物与常用动作",
    "zh": "行李箱",
    "en": "suitcase",
    "collocation": "drag a suitcase"
  },
  {
    "id": "life-v1-08-03",
    "rank": 29,
    "tier": "必背",
    "topic": "文化传承与旅游活动",
    "zh": "传统习俗",
    "en": "traditional custom",
    "collocation": "keep traditional customs alive"
  },
  {
    "id": "life-v1-09-03",
    "rank": 30,
    "tier": "必背",
    "topic": "家庭、社会与职业",
    "zh": "家庭聚会",
    "en": "family gathering",
    "collocation": "attend a family gathering"
  },
  {
    "id": "life-v1-02-04",
    "rank": 31,
    "tier": "必背",
    "topic": "交通出行与新能源汽车",
    "zh": "充电站",
    "en": "charging station",
    "collocation": "build more charging stations"
  },
  {
    "id": "life-v1-01-04",
    "rank": 32,
    "tier": "必背",
    "topic": "家居用品与日常生活",
    "zh": "家用电器",
    "en": "household appliances",
    "collocation": "energy-efficient household appliances"
  },
  {
    "id": "life-v1-04-04",
    "rank": 33,
    "tier": "必背",
    "topic": "电子产品与数字生活",
    "zh": "智能手表",
    "en": "smartwatch",
    "collocation": "track exercise with a smartwatch"
  },
  {
    "id": "life-v1-05-04",
    "rank": 34,
    "tier": "必背",
    "topic": "校园教育与求职",
    "zh": "操场",
    "en": "sports ground",
    "collocation": "exercise on the sports ground"
  },
  {
    "id": "life-v1-07-04",
    "rank": 35,
    "tier": "必背",
    "topic": "环境保护与公共设施",
    "zh": "太阳能板",
    "en": "solar panel",
    "collocation": "install solar panels"
  },
  {
    "id": "life-v1-06-04",
    "rank": 36,
    "tier": "必背",
    "topic": "健康运动与养老",
    "zh": "跑步机",
    "en": "treadmill",
    "collocation": "run on a treadmill"
  },
  {
    "id": "life-v1-03-04",
    "rank": 37,
    "tier": "必背",
    "topic": "消费购物与餐饮",
    "zh": "食堂",
    "en": "canteen",
    "collocation": "eat in the school canteen"
  },
  {
    "id": "life-v1-10-04",
    "rank": 38,
    "tier": "必背",
    "topic": "图画事物与常用动作",
    "zh": "相机",
    "en": "camera",
    "collocation": "take photos with a camera"
  },
  {
    "id": "life-v1-08-04",
    "rank": 39,
    "tier": "必背",
    "topic": "文化传承与旅游活动",
    "zh": "手工艺品",
    "en": "handicraft",
    "collocation": "buy traditional handicrafts"
  },
  {
    "id": "life-v1-09-04",
    "rank": 40,
    "tier": "必背",
    "topic": "家庭、社会与职业",
    "zh": "托儿所",
    "en": "daycare center",
    "collocation": "send a child to a daycare center"
  },
  {
    "id": "life-v1-02-05",
    "rank": 41,
    "tier": "必背",
    "topic": "交通出行与新能源汽车",
    "zh": "混合动力汽车",
    "en": "hybrid vehicle",
    "collocation": "choose a hybrid vehicle"
  },
  {
    "id": "life-v1-01-05",
    "rank": 42,
    "tier": "必背",
    "topic": "家居用品与日常生活",
    "zh": "微波炉",
    "en": "microwave oven",
    "collocation": "heat food in a microwave oven"
  },
  {
    "id": "life-v1-04-05",
    "rank": 43,
    "tier": "必背",
    "topic": "电子产品与数字生活",
    "zh": "耳机",
    "en": "headphones",
    "collocation": "wear headphones"
  },
  {
    "id": "life-v1-05-05",
    "rank": 44,
    "tier": "必背",
    "topic": "校园教育与求职",
    "zh": "实验室",
    "en": "laboratory",
    "collocation": "work in a laboratory"
  },
  {
    "id": "life-v1-07-05",
    "rank": 45,
    "tier": "必背",
    "topic": "环境保护与公共设施",
    "zh": "风力发电机",
    "en": "wind turbine",
    "collocation": "build wind turbines"
  },
  {
    "id": "life-v1-06-05",
    "rank": 46,
    "tier": "必背",
    "topic": "健康运动与养老",
    "zh": "轮椅",
    "en": "wheelchair",
    "collocation": "use a wheelchair"
  },
  {
    "id": "life-v1-03-05",
    "rank": 47,
    "tier": "必背",
    "topic": "消费购物与餐饮",
    "zh": "外卖（餐食）",
    "en": "takeaway / takeout food",
    "collocation": "order takeout food"
  },
  {
    "id": "life-v1-10-05",
    "rank": 48,
    "tier": "必背",
    "topic": "图画事物与常用动作",
    "zh": "镜子",
    "en": "mirror",
    "collocation": "look in the mirror"
  },
  {
    "id": "life-v1-08-05",
    "rank": 49,
    "tier": "必背",
    "topic": "文化传承与旅游活动",
    "zh": "剪纸",
    "en": "paper cutting",
    "collocation": "learn the art of paper cutting"
  },
  {
    "id": "life-v1-09-05",
    "rank": 50,
    "tier": "必背",
    "topic": "家庭、社会与职业",
    "zh": "父母",
    "en": "parents",
    "collocation": "spend time with one's parents"
  },
  {
    "id": "life-v1-02-06",
    "rank": 51,
    "tier": "优先",
    "topic": "交通出行与新能源汽车",
    "zh": "共享单车",
    "en": "shared bicycle",
    "collocation": "ride a shared bicycle"
  },
  {
    "id": "life-v1-01-06",
    "rank": 52,
    "tier": "优先",
    "topic": "家居用品与日常生活",
    "zh": "电饭煲",
    "en": "rice cooker",
    "collocation": "cook rice with a rice cooker"
  },
  {
    "id": "life-v1-04-06",
    "rank": 53,
    "tier": "优先",
    "topic": "电子产品与数字生活",
    "zh": "充电宝",
    "en": "power bank",
    "collocation": "carry a power bank"
  },
  {
    "id": "life-v1-05-06",
    "rank": 54,
    "tier": "优先",
    "topic": "校园教育与求职",
    "zh": "讲座",
    "en": "lecture",
    "collocation": "attend a lecture"
  },
  {
    "id": "life-v1-07-06",
    "rank": 55,
    "tier": "优先",
    "topic": "环境保护与公共设施",
    "zh": "可再生能源",
    "en": "renewable energy",
    "collocation": "invest in renewable energy"
  },
  {
    "id": "life-v1-06-06",
    "rank": 56,
    "tier": "优先",
    "topic": "健康运动与养老",
    "zh": "拐杖",
    "en": "walking stick / cane",
    "collocation": "walk with a cane"
  },
  {
    "id": "life-v1-03-06",
    "rank": 57,
    "tier": "优先",
    "topic": "消费购物与餐饮",
    "zh": "外卖配送",
    "en": "food delivery",
    "collocation": "use food delivery services"
  },
  {
    "id": "life-v1-10-06",
    "rank": 58,
    "tier": "优先",
    "topic": "图画事物与常用动作",
    "zh": "梯子",
    "en": "ladder",
    "collocation": "climb a ladder"
  },
  {
    "id": "life-v1-08-06",
    "rank": 59,
    "tier": "优先",
    "topic": "文化传承与旅游活动",
    "zh": "书法",
    "en": "calligraphy",
    "collocation": "practice Chinese calligraphy"
  },
  {
    "id": "life-v1-09-06",
    "rank": 60,
    "tier": "优先",
    "topic": "家庭、社会与职业",
    "zh": "社区服务",
    "en": "community service",
    "collocation": "take part in community service"
  },
  {
    "id": "life-v1-02-07",
    "rank": 61,
    "tier": "优先",
    "topic": "交通出行与新能源汽车",
    "zh": "地铁",
    "en": "subway / metro",
    "collocation": "take the subway"
  },
  {
    "id": "life-v1-01-07",
    "rank": 62,
    "tier": "优先",
    "topic": "家居用品与日常生活",
    "zh": "吸尘器",
    "en": "vacuum cleaner",
    "collocation": "clean the floor with a vacuum cleaner"
  },
  {
    "id": "life-v1-04-07",
    "rank": 63,
    "tier": "优先",
    "topic": "电子产品与数字生活",
    "zh": "无人机",
    "en": "drone",
    "collocation": "operate a drone"
  },
  {
    "id": "life-v1-05-07",
    "rank": 64,
    "tier": "优先",
    "topic": "校园教育与求职",
    "zh": "奖学金",
    "en": "scholarship",
    "collocation": "receive a scholarship"
  },
  {
    "id": "life-v1-07-07",
    "rank": 65,
    "tier": "优先",
    "topic": "环境保护与公共设施",
    "zh": "空气污染",
    "en": "air pollution",
    "collocation": "reduce air pollution"
  },
  {
    "id": "life-v1-06-07",
    "rank": 66,
    "tier": "优先",
    "topic": "健康运动与养老",
    "zh": "体检",
    "en": "medical checkup",
    "collocation": "have a medical checkup"
  },
  {
    "id": "life-v1-03-07",
    "rank": 67,
    "tier": "优先",
    "topic": "消费购物与餐饮",
    "zh": "快递包裹",
    "en": "parcel / package",
    "collocation": "receive a parcel"
  },
  {
    "id": "life-v1-10-07",
    "rank": 68,
    "tier": "优先",
    "topic": "图画事物与常用动作",
    "zh": "路标",
    "en": "road sign",
    "collocation": "follow the road signs"
  },
  {
    "id": "life-v1-08-07",
    "rank": 69,
    "tier": "优先",
    "topic": "文化传承与旅游活动",
    "zh": "博物馆",
    "en": "museum",
    "collocation": "visit a museum"
  },
  {
    "id": "life-v1-09-07",
    "rank": 70,
    "tier": "优先",
    "topic": "家庭、社会与职业",
    "zh": "慈善机构",
    "en": "charity",
    "collocation": "donate to a charity"
  },
  {
    "id": "life-v1-02-08",
    "rank": 71,
    "tier": "优先",
    "topic": "交通出行与新能源汽车",
    "zh": "高铁",
    "en": "high-speed rail",
    "collocation": "travel by high-speed rail"
  },
  {
    "id": "life-v1-01-08",
    "rank": 72,
    "tier": "优先",
    "topic": "家居用品与日常生活",
    "zh": "扫地机器人",
    "en": "robot vacuum cleaner",
    "collocation": "use a robot vacuum cleaner"
  },
  {
    "id": "life-v1-04-08",
    "rank": 73,
    "tier": "优先",
    "topic": "电子产品与数字生活",
    "zh": "人工智能",
    "en": "artificial intelligence (AI)",
    "collocation": "apply artificial intelligence"
  },
  {
    "id": "life-v1-05-08",
    "rank": 74,
    "tier": "优先",
    "topic": "校园教育与求职",
    "zh": "学生社团",
    "en": "student club",
    "collocation": "join a student club"
  },
  {
    "id": "life-v1-07-08",
    "rank": 75,
    "tier": "优先",
    "topic": "环境保护与公共设施",
    "zh": "污水",
    "en": "wastewater",
    "collocation": "treat wastewater"
  },
  {
    "id": "life-v1-06-08",
    "rank": 76,
    "tier": "优先",
    "topic": "健康运动与养老",
    "zh": "社区诊所",
    "en": "community clinic",
    "collocation": "visit a community clinic"
  },
  {
    "id": "life-v1-03-08",
    "rank": 77,
    "tier": "优先",
    "topic": "消费购物与餐饮",
    "zh": "快递柜",
    "en": "parcel locker",
    "collocation": "collect a parcel from a locker"
  },
  {
    "id": "life-v1-10-08",
    "rank": 78,
    "tier": "优先",
    "topic": "图画事物与常用动作",
    "zh": "斑马线",
    "en": "zebra crossing",
    "collocation": "cross at a zebra crossing"
  },
  {
    "id": "life-v1-08-08",
    "rank": 79,
    "tier": "优先",
    "topic": "文化传承与旅游活动",
    "zh": "美术馆",
    "en": "art gallery",
    "collocation": "visit an art gallery"
  },
  {
    "id": "life-v1-09-08",
    "rank": 80,
    "tier": "优先",
    "topic": "家庭、社会与职业",
    "zh": "捐款",
    "en": "donation",
    "collocation": "make a donation"
  },
  {
    "id": "life-v1-02-09",
    "rank": 81,
    "tier": "优先",
    "topic": "交通出行与新能源汽车",
    "zh": "公交车",
    "en": "bus",
    "collocation": "commute by bus"
  },
  {
    "id": "life-v1-01-09",
    "rank": 82,
    "tier": "优先",
    "topic": "家居用品与日常生活",
    "zh": "热水器",
    "en": "water heater",
    "collocation": "install a water heater"
  },
  {
    "id": "life-v1-04-09",
    "rank": 83,
    "tier": "优先",
    "topic": "电子产品与数字生活",
    "zh": "机器人",
    "en": "robot",
    "collocation": "develop household robots"
  },
  {
    "id": "life-v1-05-09",
    "rank": 84,
    "tier": "优先",
    "topic": "校园教育与求职",
    "zh": "志愿者",
    "en": "volunteer",
    "collocation": "work as a volunteer"
  },
  {
    "id": "life-v1-07-09",
    "rank": 85,
    "tier": "优先",
    "topic": "环境保护与公共设施",
    "zh": "公园",
    "en": "park",
    "collocation": "go for a walk in the park"
  },
  {
    "id": "life-v1-06-09",
    "rank": 86,
    "tier": "优先",
    "topic": "健康运动与养老",
    "zh": "医疗保险",
    "en": "health insurance",
    "collocation": "provide health insurance"
  },
  {
    "id": "life-v1-03-09",
    "rank": 87,
    "tier": "优先",
    "topic": "消费购物与餐饮",
    "zh": "网购",
    "en": "online shopping",
    "collocation": "the popularity of online shopping"
  },
  {
    "id": "life-v1-10-09",
    "rank": 88,
    "tier": "优先",
    "topic": "图画事物与常用动作",
    "zh": "排队",
    "en": "line up / queue",
    "collocation": "line up at the entrance"
  },
  {
    "id": "life-v1-08-09",
    "rank": 89,
    "tier": "优先",
    "topic": "文化传承与旅游活动",
    "zh": "展览",
    "en": "exhibition",
    "collocation": "hold an exhibition"
  },
  {
    "id": "life-v1-09-09",
    "rank": 90,
    "tier": "优先",
    "topic": "家庭、社会与职业",
    "zh": "残障人士",
    "en": "people with disabilities",
    "collocation": "support people with disabilities"
  },
  {
    "id": "life-v1-02-10",
    "rank": 91,
    "tier": "优先",
    "topic": "交通出行与新能源汽车",
    "zh": "私家车",
    "en": "private car",
    "collocation": "rely on private cars"
  },
  {
    "id": "life-v1-01-10",
    "rank": 92,
    "tier": "优先",
    "topic": "家居用品与日常生活",
    "zh": "电视机",
    "en": "television / TV",
    "collocation": "watch television"
  },
  {
    "id": "life-v1-04-10",
    "rank": 93,
    "tier": "优先",
    "topic": "电子产品与数字生活",
    "zh": "社交媒体",
    "en": "social media",
    "collocation": "browse social media"
  },
  {
    "id": "life-v1-05-10",
    "rank": 94,
    "tier": "优先",
    "topic": "校园教育与求职",
    "zh": "实习",
    "en": "internship",
    "collocation": "complete an internship"
  },
  {
    "id": "life-v1-07-10",
    "rank": 95,
    "tier": "优先",
    "topic": "环境保护与公共设施",
    "zh": "绿地",
    "en": "green space",
    "collocation": "create more urban green spaces"
  },
  {
    "id": "life-v1-06-10",
    "rank": 96,
    "tier": "优先",
    "topic": "健康运动与养老",
    "zh": "人口老龄化",
    "en": "population ageing / aging",
    "collocation": "address population ageing"
  },
  {
    "id": "life-v1-03-10",
    "rank": 97,
    "tier": "优先",
    "topic": "消费购物与餐饮",
    "zh": "移动支付",
    "en": "mobile payment",
    "collocation": "use mobile payment"
  },
  {
    "id": "life-v1-10-10",
    "rank": 98,
    "tier": "优先",
    "topic": "图画事物与常用动作",
    "zh": "弯腰",
    "en": "bend down",
    "collocation": "bend down to pick something up"
  },
  {
    "id": "life-v1-08-10",
    "rank": 99,
    "tier": "优先",
    "topic": "文化传承与旅游活动",
    "zh": "旅游景点",
    "en": "tourist attraction",
    "collocation": "visit a tourist attraction"
  },
  {
    "id": "life-v1-09-10",
    "rank": 100,
    "tier": "优先",
    "topic": "家庭、社会与职业",
    "zh": "农民",
    "en": "farmer",
    "collocation": "help local farmers"
  },
  {
    "id": "life-v1-02-11",
    "rank": 101,
    "tier": "拓展",
    "topic": "交通出行与新能源汽车",
    "zh": "网约车",
    "en": "ride-hailing service",
    "collocation": "use a ride-hailing service"
  },
  {
    "id": "life-v1-01-11",
    "rank": 102,
    "tier": "拓展",
    "topic": "家居用品与日常生活",
    "zh": "电梯",
    "en": "elevator / lift",
    "collocation": "take the elevator"
  },
  {
    "id": "life-v1-04-11",
    "rank": 103,
    "tier": "拓展",
    "topic": "电子产品与数字生活",
    "zh": "短视频",
    "en": "short-form video",
    "collocation": "watch short-form videos"
  },
  {
    "id": "life-v1-05-11",
    "rank": 104,
    "tier": "拓展",
    "topic": "校园教育与求职",
    "zh": "招聘会",
    "en": "job fair",
    "collocation": "attend a job fair"
  },
  {
    "id": "life-v1-07-11",
    "rank": 105,
    "tier": "拓展",
    "topic": "环境保护与公共设施",
    "zh": "公共厕所",
    "en": "public restroom",
    "collocation": "provide public restrooms"
  },
  {
    "id": "life-v1-06-11",
    "rank": 106,
    "tier": "拓展",
    "topic": "健康运动与养老",
    "zh": "养老服务",
    "en": "elderly care services",
    "collocation": "improve elderly care services"
  },
  {
    "id": "life-v1-03-11",
    "rank": 107,
    "tier": "拓展",
    "topic": "消费购物与餐饮",
    "zh": "购物车",
    "en": "shopping cart",
    "collocation": "push a shopping cart"
  },
  {
    "id": "life-v1-10-11",
    "rank": 108,
    "tier": "拓展",
    "topic": "图画事物与常用动作",
    "zh": "捡垃圾",
    "en": "pick up litter",
    "collocation": "pick up litter in the park"
  },
  {
    "id": "life-v1-08-11",
    "rank": 109,
    "tier": "拓展",
    "topic": "文化传承与旅游活动",
    "zh": "纪念品",
    "en": "souvenir",
    "collocation": "buy a souvenir"
  },
  {
    "id": "life-v1-09-11",
    "rank": 110,
    "tier": "拓展",
    "topic": "家庭、社会与职业",
    "zh": "办公室",
    "en": "office",
    "collocation": "work in an office"
  },
  {
    "id": "life-v1-02-12",
    "rank": 111,
    "tier": "拓展",
    "topic": "交通出行与新能源汽车",
    "zh": "自行车道",
    "en": "bike lane",
    "collocation": "build more bike lanes"
  },
  {
    "id": "life-v1-01-12",
    "rank": 112,
    "tier": "拓展",
    "topic": "家居用品与日常生活",
    "zh": "沙发",
    "en": "sofa",
    "collocation": "sit on the sofa"
  },
  {
    "id": "life-v1-04-12",
    "rank": 113,
    "tier": "拓展",
    "topic": "电子产品与数字生活",
    "zh": "直播",
    "en": "live streaming",
    "collocation": "shop via live streaming"
  },
  {
    "id": "life-v1-05-12",
    "rank": 114,
    "tier": "拓展",
    "topic": "校园教育与求职",
    "zh": "网络课程",
    "en": "online course",
    "collocation": "take an online course"
  },
  {
    "id": "life-v1-07-12",
    "rank": 115,
    "tier": "拓展",
    "topic": "环境保护与公共设施",
    "zh": "无障碍设施",
    "en": "accessible facilities",
    "collocation": "improve accessible facilities"
  },
  {
    "id": "life-v1-06-12",
    "rank": 116,
    "tier": "拓展",
    "topic": "健康运动与养老",
    "zh": "护理机器人",
    "en": "care robot",
    "collocation": "use robots to assist older adults"
  },
  {
    "id": "life-v1-03-12",
    "rank": 117,
    "tier": "拓展",
    "topic": "消费购物与餐饮",
    "zh": "二维码",
    "en": "QR code",
    "collocation": "scan a QR code"
  },
  {
    "id": "life-v1-10-12",
    "rank": 118,
    "tier": "拓展",
    "topic": "图画事物与常用动作",
    "zh": "扶某人起来",
    "en": "help someone up",
    "collocation": "help a stranger up"
  },
  {
    "id": "life-v1-08-12",
    "rank": 119,
    "tier": "拓展",
    "topic": "文化传承与旅游活动",
    "zh": "导游",
    "en": "tour guide",
    "collocation": "work as a tour guide"
  },
  {
    "id": "life-v1-09-12",
    "rank": 120,
    "tier": "拓展",
    "topic": "家庭、社会与职业",
    "zh": "工作场所",
    "en": "workplace",
    "collocation": "improve the workplace"
  },
  {
    "id": "life-v1-02-13",
    "rank": 121,
    "tier": "拓展",
    "topic": "交通出行与新能源汽车",
    "zh": "停车场",
    "en": "parking lot / car park",
    "collocation": "park in a parking lot"
  },
  {
    "id": "life-v1-01-13",
    "rank": 122,
    "tier": "拓展",
    "topic": "家居用品与日常生活",
    "zh": "书架",
    "en": "bookshelf",
    "collocation": "put books on a bookshelf"
  },
  {
    "id": "life-v1-04-13",
    "rank": 123,
    "tier": "拓展",
    "topic": "电子产品与数字生活",
    "zh": "智能家居",
    "en": "smart home",
    "collocation": "use smart home devices"
  },
  {
    "id": "life-v1-05-13",
    "rank": 124,
    "tier": "拓展",
    "topic": "校园教育与求职",
    "zh": "教材",
    "en": "textbook",
    "collocation": "read a textbook"
  },
  {
    "id": "life-v1-07-13",
    "rank": 125,
    "tier": "拓展",
    "topic": "环境保护与公共设施",
    "zh": "社区活动中心",
    "en": "community center",
    "collocation": "visit the community center"
  },
  {
    "id": "life-v1-06-13",
    "rank": 126,
    "tier": "拓展",
    "topic": "健康运动与养老",
    "zh": "体育锻炼",
    "en": "physical exercise",
    "collocation": "engage in physical exercise"
  },
  {
    "id": "life-v1-03-13",
    "rank": 127,
    "tier": "拓展",
    "topic": "消费购物与餐饮",
    "zh": "快递员",
    "en": "delivery courier",
    "collocation": "work as a delivery courier"
  },
  {
    "id": "life-v1-10-13",
    "rank": 128,
    "tier": "拓展",
    "topic": "图画事物与常用动作",
    "zh": "让座",
    "en": "give up one's seat",
    "collocation": "give up one's seat to an older person"
  },
  {
    "id": "life-v1-08-13",
    "rank": 129,
    "tier": "拓展",
    "topic": "文化传承与旅游活动",
    "zh": "海报",
    "en": "poster",
    "collocation": "put up a poster"
  },
  {
    "id": "life-v1-09-13",
    "rank": 130,
    "tier": "拓展",
    "topic": "家庭、社会与职业",
    "zh": "自由职业者",
    "en": "freelancer",
    "collocation": "work as a freelancer"
  },
  {
    "id": "life-v1-02-14",
    "rank": 131,
    "tier": "拓展",
    "topic": "交通出行与新能源汽车",
    "zh": "交通信号灯",
    "en": "traffic light",
    "collocation": "stop at a red traffic light"
  },
  {
    "id": "life-v1-01-14",
    "rank": 132,
    "tier": "拓展",
    "topic": "家居用品与日常生活",
    "zh": "餐桌",
    "en": "dining table",
    "collocation": "sit around the dining table"
  },
  {
    "id": "life-v1-04-14",
    "rank": 133,
    "tier": "拓展",
    "topic": "电子产品与数字生活",
    "zh": "自动驾驶",
    "en": "autonomous driving",
    "collocation": "develop autonomous driving technology"
  },
  {
    "id": "life-v1-05-14",
    "rank": 134,
    "tier": "拓展",
    "topic": "校园教育与求职",
    "zh": "毕业论文",
    "en": "graduation thesis",
    "collocation": "write a graduation thesis"
  },
  {
    "id": "life-v1-07-14",
    "rank": 135,
    "tier": "拓展",
    "topic": "环境保护与公共设施",
    "zh": "消防站",
    "en": "fire station",
    "collocation": "build a fire station"
  },
  {
    "id": "life-v1-06-14",
    "rank": 136,
    "tier": "拓展",
    "topic": "健康运动与养老",
    "zh": "马拉松",
    "en": "marathon",
    "collocation": "run a marathon"
  },
  {
    "id": "life-v1-03-14",
    "rank": 137,
    "tier": "拓展",
    "topic": "消费购物与餐饮",
    "zh": "菜市场",
    "en": "food market",
    "collocation": "buy vegetables at a food market"
  },
  {
    "id": "life-v1-10-14",
    "rank": 138,
    "tier": "拓展",
    "topic": "图画事物与常用动作",
    "zh": "握手",
    "en": "shake hands",
    "collocation": "shake hands with each other"
  },
  {
    "id": "life-v1-08-14",
    "rank": 139,
    "tier": "拓展",
    "topic": "文化传承与旅游活动",
    "zh": "宣传册",
    "en": "brochure",
    "collocation": "hand out brochures"
  },
  {
    "id": "life-v1-09-14",
    "rank": 140,
    "tier": "拓展",
    "topic": "家庭、社会与职业",
    "zh": "远程办公",
    "en": "remote work",
    "collocation": "the rise of remote work"
  },
  {
    "id": "life-v1-02-15",
    "rank": 141,
    "tier": "拓展",
    "topic": "交通出行与新能源汽车",
    "zh": "人行横道",
    "en": "pedestrian crossing",
    "collocation": "use the pedestrian crossing"
  },
  {
    "id": "life-v1-01-15",
    "rank": 142,
    "tier": "拓展",
    "topic": "家居用品与日常生活",
    "zh": "垃圾桶",
    "en": "trash can / bin",
    "collocation": "throw waste into a bin"
  },
  {
    "id": "life-v1-04-15",
    "rank": 143,
    "tier": "拓展",
    "topic": "电子产品与数字生活",
    "zh": "人脸识别",
    "en": "facial recognition",
    "collocation": "use facial recognition"
  },
  {
    "id": "life-v1-05-15",
    "rank": 144,
    "tier": "拓展",
    "topic": "校园教育与求职",
    "zh": "学生会",
    "en": "student union",
    "collocation": "join the student union"
  },
  {
    "id": "life-v1-07-15",
    "rank": 145,
    "tier": "拓展",
    "topic": "环境保护与公共设施",
    "zh": "节能灯",
    "en": "energy-saving light bulb",
    "collocation": "use energy-saving light bulbs"
  },
  {
    "id": "life-v1-06-15",
    "rank": 146,
    "tier": "拓展",
    "topic": "健康运动与养老",
    "zh": "久坐",
    "en": "prolonged sitting",
    "collocation": "avoid prolonged sitting"
  },
  {
    "id": "life-v1-03-15",
    "rank": 147,
    "tier": "拓展",
    "topic": "消费购物与餐饮",
    "zh": "一次性餐具",
    "en": "disposable tableware",
    "collocation": "avoid disposable tableware"
  },
  {
    "id": "life-v1-10-15",
    "rank": 148,
    "tier": "拓展",
    "topic": "图画事物与常用动作",
    "zh": "鼓掌",
    "en": "applaud / clap",
    "collocation": "applaud the performers"
  },
  {
    "id": "life-v1-08-15",
    "rank": 149,
    "tier": "拓展",
    "topic": "文化传承与旅游活动",
    "zh": "活动场地",
    "en": "venue",
    "collocation": "choose a suitable venue"
  },
  {
    "id": "life-v1-09-15",
    "rank": 150,
    "tier": "拓展",
    "topic": "家庭、社会与职业",
    "zh": "失业",
    "en": "unemployment",
    "collocation": "reduce unemployment"
  },
  {
    "id": "life-v1-02-16",
    "rank": 151,
    "tier": "拓展",
    "topic": "交通出行与新能源汽车",
    "zh": "公共交通",
    "en": "public transport",
    "collocation": "improve public transport"
  },
  {
    "id": "life-v1-01-16",
    "rank": 152,
    "tier": "拓展",
    "topic": "家居用品与日常生活",
    "zh": "水龙头",
    "en": "tap / faucet",
    "collocation": "turn off the tap"
  },
  {
    "id": "life-v1-04-16",
    "rank": 153,
    "tier": "拓展",
    "topic": "电子产品与数字生活",
    "zh": "线上会议",
    "en": "online meeting",
    "collocation": "attend an online meeting"
  },
  {
    "id": "life-v1-05-16",
    "rank": 154,
    "tier": "拓展",
    "topic": "校园教育与求职",
    "zh": "职业教育",
    "en": "vocational education",
    "collocation": "promote vocational education"
  },
  {
    "id": "life-v1-07-16",
    "rank": 155,
    "tier": "拓展",
    "topic": "环境保护与公共设施",
    "zh": "垃圾填埋场",
    "en": "landfill",
    "collocation": "send waste to a landfill"
  },
  {
    "id": "life-v1-06-16",
    "rank": 156,
    "tier": "拓展",
    "topic": "健康运动与养老",
    "zh": "睡眠不足",
    "en": "sleep deprivation",
    "collocation": "suffer from sleep deprivation"
  },
  {
    "id": "life-v1-03-16",
    "rank": 157,
    "tier": "拓展",
    "topic": "消费购物与餐饮",
    "zh": "预制菜",
    "en": "pre-prepared meals",
    "collocation": "buy pre-prepared meals"
  },
  {
    "id": "life-v1-10-16",
    "rank": 158,
    "tier": "拓展",
    "topic": "图画事物与常用动作",
    "zh": "植树",
    "en": "plant trees",
    "collocation": "plant trees in the community"
  },
  {
    "id": "life-v1-08-16",
    "rank": 159,
    "tier": "拓展",
    "topic": "文化传承与旅游活动",
    "zh": "陶瓷制品",
    "en": "ceramics",
    "collocation": "make traditional ceramics"
  },
  {
    "id": "life-v1-09-16",
    "rank": 160,
    "tier": "拓展",
    "topic": "家庭、社会与职业",
    "zh": "收入",
    "en": "income",
    "collocation": "increase household income"
  },
  {
    "id": "life-v1-02-17",
    "rank": 161,
    "tier": "拓展",
    "topic": "交通出行与新能源汽车",
    "zh": "交通拥堵",
    "en": "traffic congestion",
    "collocation": "ease traffic congestion"
  },
  {
    "id": "life-v1-01-17",
    "rank": 162,
    "tier": "拓展",
    "topic": "家居用品与日常生活",
    "zh": "雨伞",
    "en": "umbrella",
    "collocation": "carry an umbrella"
  },
  {
    "id": "life-v1-04-17",
    "rank": 163,
    "tier": "拓展",
    "topic": "电子产品与数字生活",
    "zh": "个人信息",
    "en": "personal information",
    "collocation": "protect personal information"
  },
  {
    "id": "life-v1-05-17",
    "rank": 164,
    "tier": "拓展",
    "topic": "校园教育与求职",
    "zh": "学位",
    "en": "degree",
    "collocation": "earn a university degree"
  },
  {
    "id": "life-v1-07-17",
    "rank": 165,
    "tier": "拓展",
    "topic": "环境保护与公共设施",
    "zh": "森林",
    "en": "forest",
    "collocation": "protect forests"
  },
  {
    "id": "life-v1-06-17",
    "rank": 166,
    "tier": "拓展",
    "topic": "健康运动与养老",
    "zh": "心理健康",
    "en": "mental health",
    "collocation": "protect mental health"
  },
  {
    "id": "life-v1-03-17",
    "rank": 167,
    "tier": "拓展",
    "topic": "消费购物与餐饮",
    "zh": "购物袋",
    "en": "shopping bag",
    "collocation": "bring a reusable shopping bag"
  },
  {
    "id": "life-v1-10-17",
    "rank": 168,
    "tier": "拓展",
    "topic": "图画事物与常用动作",
    "zh": "低头看手机",
    "en": "look down at one's phone",
    "collocation": "look down at their phones"
  },
  {
    "id": "life-v1-08-17",
    "rank": 169,
    "tier": "拓展",
    "topic": "文化传承与旅游活动",
    "zh": "工匠",
    "en": "artisan",
    "collocation": "learn from local artisans"
  },
  {
    "id": "life-v1-09-17",
    "rank": 170,
    "tier": "拓展",
    "topic": "家庭、社会与职业",
    "zh": "房租",
    "en": "rent",
    "collocation": "pay the rent"
  },
  {
    "id": "life-v1-02-18",
    "rank": 171,
    "tier": "拓展",
    "topic": "交通出行与新能源汽车",
    "zh": "通勤",
    "en": "commute / commuting",
    "collocation": "a daily commute"
  },
  {
    "id": "life-v1-01-18",
    "rank": 172,
    "tier": "拓展",
    "topic": "家居用品与日常生活",
    "zh": "家具",
    "en": "furniture",
    "collocation": "buy new furniture"
  },
  {
    "id": "life-v1-04-18",
    "rank": 173,
    "tier": "拓展",
    "topic": "电子产品与数字生活",
    "zh": "网络诈骗",
    "en": "online fraud",
    "collocation": "prevent online fraud"
  },
  {
    "id": "life-v1-05-18",
    "rank": 174,
    "tier": "拓展",
    "topic": "校园教育与求职",
    "zh": "文凭",
    "en": "diploma",
    "collocation": "obtain a diploma"
  },
  {
    "id": "life-v1-07-18",
    "rank": 175,
    "tier": "拓展",
    "topic": "环境保护与公共设施",
    "zh": "自然资源",
    "en": "natural resources",
    "collocation": "conserve natural resources"
  },
  {
    "id": "life-v1-06-18",
    "rank": 176,
    "tier": "拓展",
    "topic": "健康运动与养老",
    "zh": "均衡饮食",
    "en": "balanced diet",
    "collocation": "maintain a balanced diet"
  },
  {
    "id": "life-v1-03-18",
    "rank": 177,
    "tier": "拓展",
    "topic": "消费购物与餐饮",
    "zh": "食品安全",
    "en": "food safety",
    "collocation": "ensure food safety"
  },
  {
    "id": "life-v1-10-18",
    "rank": 178,
    "tier": "拓展",
    "topic": "图画事物与常用动作",
    "zh": "面对面交流",
    "en": "face-to-face communication",
    "collocation": "engage in face-to-face communication"
  },
  {
    "id": "life-v1-08-18",
    "rank": 179,
    "tier": "拓展",
    "topic": "文化传承与旅游活动",
    "zh": "文化交流",
    "en": "cultural exchange",
    "collocation": "promote cultural exchange"
  },
  {
    "id": "life-v1-09-18",
    "rank": 180,
    "tier": "拓展",
    "topic": "家庭、社会与职业",
    "zh": "住房",
    "en": "housing",
    "collocation": "provide affordable housing"
  },
  {
    "id": "life-v1-02-19",
    "rank": 181,
    "tier": "拓展",
    "topic": "交通出行与新能源汽车",
    "zh": "高速公路",
    "en": "expressway / highway",
    "collocation": "drive on a highway"
  },
  {
    "id": "life-v1-01-19",
    "rank": 182,
    "tier": "拓展",
    "topic": "家居用品与日常生活",
    "zh": "家务",
    "en": "household chores",
    "collocation": "share household chores"
  },
  {
    "id": "life-v1-04-19",
    "rank": 183,
    "tier": "拓展",
    "topic": "电子产品与数字生活",
    "zh": "网络游戏",
    "en": "online game",
    "collocation": "play online games"
  },
  {
    "id": "life-v1-05-19",
    "rank": 184,
    "tier": "拓展",
    "topic": "校园教育与求职",
    "zh": "实践经验",
    "en": "hands-on experience",
    "collocation": "gain hands-on experience"
  },
  {
    "id": "life-v1-07-19",
    "rank": 185,
    "tier": "拓展",
    "topic": "环境保护与公共设施",
    "zh": "野生动物",
    "en": "wildlife",
    "collocation": "protect wildlife"
  },
  {
    "id": "life-v1-06-19",
    "rank": 186,
    "tier": "拓展",
    "topic": "健康运动与养老",
    "zh": "急救",
    "en": "first aid",
    "collocation": "learn basic first aid"
  },
  {
    "id": "life-v1-03-19",
    "rank": 187,
    "tier": "拓展",
    "topic": "消费购物与餐饮",
    "zh": "生活成本",
    "en": "cost of living",
    "collocation": "the rising cost of living"
  },
  {
    "id": "life-v1-10-19",
    "rank": 188,
    "tier": "拓展",
    "topic": "图画事物与常用动作",
    "zh": "肩并肩",
    "en": "side by side",
    "collocation": "walk side by side"
  },
  {
    "id": "life-v1-08-19",
    "rank": 189,
    "tier": "拓展",
    "topic": "文化传承与旅游活动",
    "zh": "传统节日",
    "en": "traditional festival",
    "collocation": "celebrate traditional festivals"
  },
  {
    "id": "life-v1-09-19",
    "rank": 190,
    "tier": "拓展",
    "topic": "家庭、社会与职业",
    "zh": "城乡差距",
    "en": "urban-rural gap",
    "collocation": "narrow the urban-rural gap"
  },
  {
    "id": "life-v1-02-20",
    "rank": 191,
    "tier": "拓展",
    "topic": "交通出行与新能源汽车",
    "zh": "碳排放",
    "en": "carbon emissions",
    "collocation": "reduce carbon emissions"
  },
  {
    "id": "life-v1-01-20",
    "rank": 192,
    "tier": "拓展",
    "topic": "家居用品与日常生活",
    "zh": "耐用消费品",
    "en": "durable consumer goods",
    "collocation": "ownership of durable consumer goods"
  },
  {
    "id": "life-v1-04-20",
    "rank": 193,
    "tier": "拓展",
    "topic": "电子产品与数字生活",
    "zh": "电子书",
    "en": "e-book",
    "collocation": "read an e-book"
  },
  {
    "id": "life-v1-05-20",
    "rank": 194,
    "tier": "拓展",
    "topic": "校园教育与求职",
    "zh": "就业机会",
    "en": "job opportunity",
    "collocation": "create more job opportunities"
  },
  {
    "id": "life-v1-07-20",
    "rank": 195,
    "tier": "拓展",
    "topic": "环境保护与公共设施",
    "zh": "环保意识",
    "en": "environmental awareness",
    "collocation": "raise environmental awareness"
  },
  {
    "id": "life-v1-06-20",
    "rank": 196,
    "tier": "拓展",
    "topic": "健康运动与养老",
    "zh": "户外活动",
    "en": "outdoor activity",
    "collocation": "take part in outdoor activities"
  },
  {
    "id": "life-v1-03-20",
    "rank": 197,
    "tier": "拓展",
    "topic": "消费购物与餐饮",
    "zh": "售后服务",
    "en": "after-sales service",
    "collocation": "provide after-sales service"
  },
  {
    "id": "life-v1-10-20",
    "rank": 198,
    "tier": "拓展",
    "topic": "图画事物与常用动作",
    "zh": "围成一圈",
    "en": "form a circle",
    "collocation": "sit in a circle"
  },
  {
    "id": "life-v1-08-20",
    "rank": 199,
    "tier": "拓展",
    "topic": "文化传承与旅游活动",
    "zh": "地方戏曲",
    "en": "local opera",
    "collocation": "watch a local opera performance"
  },
  {
    "id": "life-v1-09-20",
    "rank": 200,
    "tier": "拓展",
    "topic": "家庭、社会与职业",
    "zh": "公共服务",
    "en": "public services",
    "collocation": "improve public services"
  }
];
const LIFE_TOPICS = ["家居用品与日常生活", "交通出行与新能源汽车", "消费购物与餐饮", "电子产品与数字生活", "校园教育与求职", "健康运动与养老", "环境保护与公共设施", "文化传承与旅游活动", "家庭、社会与职业", "图画事物与常用动作"];
const LIFE_WORD_BY_ID = new Map(LIFE_WORDS.map(word=>[word.id,word]));

const PATTERN_CATEGORY = '通用句型';
const KEY='essaybook-local-v1',CONFIG='essaybook-cloud-config-v1';
const LOCAL_OWNER = 'essaybook-local-owner';
const RECOVERY_PREFIX = 'essaybook-recovery-';
const blank=()=>({schemaVersion:1,essays:[],phrases:[],favorites:[],reviews:{},collections:[],priorityRecall:{}});
let data=loadData(), config=loadConfig(), db=null, user=null, synced=false, localDirty=false;
let localRevision = 0;
let contentDirty = false;
let cloudError = '';
let localCacheWarning = false;
let initialCloudPending = Boolean(config.url && config.key);
const PHRASE_PAGE_SIZE = 40;
let ui={page:['framework','patterns','life','sprint','learned'].includes(new URLSearchParams(location.search).get('page')) ? new URLSearchParams(location.search).get('page') : 'home',sprintQueries:{patterns:'',sprint:'',learned:''},sprintRevealAll:false,sprintRevealed:new Set(),frameworkGroup:'all',frameworkFilter:'core',frameworkRevealAll:false,frameworkRevealed:new Set(),patternQuery:'',patternFormat:'',patternSection:'',patternMode:'priority',priorityScope:'patterns',priorityFilter:'pending',priorityQuery:'',priorityFocusId:null,priorityReveal:false,priorityUndo:null,lifeMode:'recall',lifeFilter:'pending',lifeQuery:'',lifeTopic:'',lifeFocusId:null,lifeReveal:false,lifeUndo:null,challenge:null,essay:null,variant:'final',readMode:'cn',shown:{},phraseQuery:'',phraseFilter:'expressions',phraseLimit:PHRASE_PAGE_SIZE,essayFilter:'all',onlyFavorites:false,sentenceKind:'essay',sentenceFormat:'picture',sentenceSection:'opening',studySelection:new Set(),showStudySelection:false,studyList:[],studyResults:new Map(),studyIndex:0,studyTitle:'好句背诵',studyReturn:'phrases',reveal:false,typed:'',comparison:false,changesOnly:false};
function loadData(){try{return {...blank(),...JSON.parse(localStorage.getItem(KEY))}}catch{return blank()}}
function loadConfig(){let stored={};try{stored=JSON.parse(localStorage.getItem(CONFIG))||{}}catch{}const preset=window.ESSAYBOOK_CLOUD||{};const ready=preset.key && !preset.key.startsWith('REPLACE_WITH_');return ready?{url:preset.url,key:preset.key}:stored}
function recoveryKeys() {
  const keys = [];
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key?.startsWith(RECOVERY_PREFIX)) keys.push(key);
  }
  return keys.sort().reverse();
}

function writeLocal(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch (error) {
    if (error.name !== 'QuotaExceededError') throw error;
    const keys = recoveryKeys();
    const copies = new Set();
    let removedDuplicate = false;
    for (const recoveryKey of keys) {
      const copy = localStorage.getItem(recoveryKey);
      if (copy === null) continue;
      if (copies.has(copy)) {
        localStorage.removeItem(recoveryKey);
        removedDuplicate = true;
      } else {
        copies.add(copy);
      }
    }
    if (!removedDuplicate) throw error;
    localStorage.setItem(key, value);
  }
}

function saveLocal(snapshot = data) {
  writeLocal(KEY, JSON.stringify(snapshot));
}

function saveRecoveryCopy(snapshot) {
  const value = JSON.stringify(snapshot);
  if (recoveryKeys().some(key => localStorage.getItem(key) === value)) return;
  let timestamp = Date.now();
  while (localStorage.getItem(RECOVERY_PREFIX + timestamp) !== null) timestamp++;
  writeLocal(RECOVERY_PREFIX + timestamp, value);
}

// Archive recovery copies outside the small localStorage quota.
function openRecoveryArchive(){
  return new Promise((resolve,reject)=>{
    if(!window.indexedDB)return reject(new Error('IndexedDB unavailable'));
    const req=window.indexedDB.open('essaybook-recovery-v2',1);
    req.onupgradeneeded=()=>{if(!req.result.objectStoreNames.contains('copies'))req.result.createObjectStore('copies',{keyPath:'key'});};
    req.onerror=()=>reject(req.error||new Error('Archive unavailable'));
    req.onblocked=()=>reject(new Error('Archive blocked'));
    req.onsuccess=()=>resolve(req.result);
  });
}
async function archiveRecoveryEntries(entries){
  if(!entries.length)return;
  const archive=await openRecoveryArchive();
  try{
    await new Promise((resolve,reject)=>{
      const tx=archive.transaction('copies','readwrite'),store=tx.objectStore('copies');
      for(const entry of entries)store.put(entry);
      tx.oncomplete=resolve;
      tx.onerror=tx.onabort=()=>reject(tx.error||new Error('Archive write failed'));
    });
  }finally{archive.close();}
}
async function migrateRecoveryCopies(){
  const entries=recoveryKeys().map(key=>({key,value:localStorage.getItem(key)})).filter(x=>x.value!==null);
  await archiveRecoveryEntries(entries);
  // Never remove a unique copy until its archival transaction has committed.
  for(const entry of entries)if(localStorage.getItem(entry.key)===entry.value)localStorage.removeItem(entry.key);
}
async function persistCloudCache(snapshot,recovery,stillCurrent=()=>true){
  if(recovery){
    try{await archiveRecoveryEntries([{key:RECOVERY_PREFIX+Date.now()+'-'+Math.random().toString(36).slice(2),value:JSON.stringify(recovery)}]);}
    catch(error){
      if(!stillCurrent())return null;
      try{saveRecoveryCopy(recovery);}catch(e){return false;}
    }
  }
  if(!stillCurrent())return null;
  try{saveLocal(snapshot);return true;}
  catch(error){
    if(error.name!=='QuotaExceededError')return false;
    try{await migrateRecoveryCopies();}catch(e){return false;}
    if(!stillCurrent())return null;
    try{saveLocal(snapshot);return true;}catch(e){return false;}
  }
}
async function exportRecoveryArchive(){
  try{
    const entries=recoveryKeys().map(key=>({key,value:localStorage.getItem(key)})).filter(x=>x.value!==null);
    try{
      const archive=await openRecoveryArchive();
      try{
        entries.push(...await new Promise((resolve,reject)=>{
          const req=archive.transaction('copies','readonly').objectStore('copies').getAll();
          req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);
        }));
      }finally{archive.close();}
    }catch(e){toast('归档不可读取，仅导出本机仍可访问的备份');}
    const snapshots=[...new Map(entries.map(e=>[e.value,e])).values()].map(e=>({key:e.key,snapshot:JSON.parse(e.value)}));
    if(!snapshots.length)return toast('暂无历史恢复备份');
    downloadJSON({recoveryCopies:snapshots},'essaybook-recovery-archive-'+new Date().toISOString().slice(0,10)+'.json');
  }catch(e){toast('恢复备份导出失败：'+e.message);}
}

// Supabase's JSONB output can reorder object keys without changing any data.
function sameSnapshot(left, right) {
  if (left === right) return true;
  if (!left || !right || typeof left !== 'object' || typeof right !== 'object') return false;
  if (Array.isArray(left) !== Array.isArray(right)) return false;
  const keys = Object.keys(left);
  return keys.length === Object.keys(right).length &&
    keys.every(key => Object.hasOwn(right, key) && sameSnapshot(left[key], right[key]));
}
let saveTimer;
function save({practiceOnly = false} = {}) {
  localDirty = true;
  contentDirty ||= !practiceOnly;
  localRevision++;
  try {
    saveLocal();
    localCacheWarning=false;
  } catch (error) {
    localCacheWarning=true;
    reportCloudError('本机保存失败', error);
    if (!user || !db) throw error;
  }
  if (!user || !db) return;
  const owner = user.id;
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    if (user?.id === owner) cloudSave();
  }, 900);
}
function toast(s){const e=$('#toast');e.textContent=s;e.classList.add('show');setTimeout(()=>e.classList.remove('show'),2700)}
function cloudNotice() {
  if (cloudError) return cloudError;
  if (user) return synced ? (localCacheWarning?'✓ 云端已同步；本机缓存空间不足，请保持联网。':'✓ 已连接云端，修改自动同步') : '正在连接或同步中';
  return config.url && config.key ? '连接已预配置，不用填写 URL 和 Key。' : '尚未配置公开连接密钥。';
}

function refreshCloudStatus() {
  $('#cloudBadge').innerHTML = `<span class="dot ${user && synced ? 'green' : ''}"></span><span>${user && synced ? (localCacheWarning?'云端已同步 · 本机缓存不足':'云端已连接') : user ? '云端未同步' : '本地模式'}</span>`;
  const notice = $('#cloudSyncNotice');
  if (notice) notice.textContent = cloudNotice();
}

function reportCloudError(label, error) {
  synced = false;
  const message = error.name === 'QuotaExceededError'
    ? '浏览器的本机存储空间已满。请先导出完整备份。'
    : error.message;
  cloudError = `${label}：${message}`;
  refreshCloudStatus();
  toast(cloudError);
}
const countWords=s=>(String(s||'').match(/\b[\w'-]+\b/g)||[]).length;
const paras=s=>String(s||'').split(/\n\s*\n/).map(x=>x.trim()).filter(Boolean);
const uniq=a=>[...new Set(a)];
function showPage(page) {
  flushRoundTyping();
  if (page !== 'challenge') clearChallenge();
  if (page !== 'patterns') {ui.priorityFocusId=null;ui.priorityReveal=false;}
  if (page !== 'life') {ui.lifeFocusId=null;ui.lifeReveal=false;}
  if (ui.page !== page) {
    ui.sprintRevealAll=false; ui.sprintRevealed.clear();
    ui.frameworkRevealAll=false; ui.frameworkRevealed.clear();
  }
  ui.page = page;
  ui.comparison = false;
  ui.changesOnly = false;
  draw();
  scrollTo(0, 0);
}
function btn(label, action, cls = '') {
  return `<button type="button" class="btn ${cls}" data-action="${esc(action)}">${label}</button>`;
}
function empty(title,desc,action='导入我的学习资料'){return `<div class="empty"><div style="font-size:29px">◌</div><strong>${title}</strong><p>${desc}</p>${btn(action,'import','primary')}</div>`}
function navBar() {
  const current = ui.page === 'study' ? ui.studyReturn : ui.page === 'challenge' ? 'home' : ui.page;
  const link = (id, active) => `<button type="button" class="navItem${active === id ? ' active' : ''}"
    data-page="${id}" ${active === id ? 'aria-current="page"' : ''}>${NAMES[id]}</button>`;
  $('#nav').innerHTML = NAV.map(item => link(item, current)).join('');
  $('#toolnav').innerHTML = TOOLS_NAV.map(item => link(item, current)).join('');
  $('.mobileBottom').innerHTML = MOBILE_NAV.map(item => link(item, current === 'history' ? 'home' : current)).join('');
  $('#breadcrumbs').textContent = NAMES[ui.page];
  $('#statPill').textContent = `${data.essays.length} 篇作文 · ${data.phrases.length} 条素材`;
  refreshCloudStatus();
}
function draw() {
  navBar();
  if (ui.page !== 'phrases' || !$('#phraseSearch')) {
    const render = {framework:renderFramework,home:renderHome,history:renderHistory,challenge:renderChallenge,essays:renderEssays,sentences:renderSentenceBank,patterns:renderSprintPage,sprint:renderSprintPage,learned:renderSprintPage,life:renderLife,study:renderStudy,phrases:renderPhrases,favorites:renderFavorites,settings:renderSettings};
    $('#app').innerHTML = render[ui.page]();
    if (ui.page === 'phrases') attachPhraseSearch();
    if (['patterns','sprint','learned'].includes(ui.page)) attachSprintSearch();
    if (ui.page === 'patterns' && $('#patternSearch')) attachPatternFilters();
    if (ui.page === 'patterns' && $('#prioritySearch')) attachPrioritySearch();
    if (ui.page === 'life' && $('#lifeSearch')) attachLife();
  }
  if (ui.page === 'phrases') updatePhraseResults();
  if (ui.page === 'patterns' && $('#patternSearch')) updatePatterns();
  if (ui.page === 'patterns' && $('#priorityList')) updatePriorityList();
  if (ui.page === 'life' && $('#lifeList')) updateLifeList();
  attach();
}
function layoutHeader(title, subtitle) {
  return `<h1 class="pageTitle">${title}</h1><p class="sub">${subtitle}</p>`;
}
function essayRow(essay) {
  return `<button type="button" class="essayItem" data-essay="${esc(essay.id)}">
    <span class="essay-year">${esc(essay.year)}</span>
    <span class="details"><b>${esc(essay.title)}</b><small>${esc(essay.kind)} · ${esc(essay.topic)}</small></span>
    <span class="arrow" aria-hidden="true">→</span>
  </button>`;
}
function renderHome() {
  if (ui.essay) return renderEssayDetail();
  const recent = data.essays.slice().reverse().slice(0, 3);
  return `<div class="home-page">
    <h1 class="pageTitle">学习首页</h1>
    ${renderRoundResume()}
    ${renderDailyStudy()}
    <div class="home-tools" role="group" aria-label="学习工具">
      <button type="button" class="btn ghost home-sprint-link" data-page="framework">框架背诵 <span>考前首尾与格式 →</span></button>
      <button type="button" class="btn ghost home-sprint-link" data-page="sprint">需要背诵 <span>${sprintPageCards('sprint').length} 句 →</span></button>
      <button type="button" class="btn ghost home-sprint-link" data-page="learned">已背诵 <span>${sprintPageCards('learned').length} 句 →</span></button>
      <button type="button" class="btn ghost" data-page="life">生活用词 →</button>
      ${btn('按题型分类背诵 <span aria-hidden="true">→</span>', 'sentenceMode', 'ghost')}
      ${btn('随机默写 <span aria-hidden="true">→</span>', 'randomChallenge', 'ghost')}
      ${btn('按中文查替换表达 <span>→</span>', 'toPhrases', 'ghost')}
      <button type="button" class="btn ghost" data-page="history">背诵记录 <span>→</span></button>
      <button type="button" class="btn ghost" data-page="favorites">我的收藏 <span>→</span></button>
    </div>
    <section class="home-archive" aria-labelledby="home-essays">
      <div class="panelTitle">
        <h2 class="sectionTitle" id="home-essays">我的作文</h2>
        <button type="button" class="btn ghost" data-page="essays">全部作文 →</button>
      </div>
      ${recent.length ? `<div class="home-essay-list">${recent.map(essayRow).join('')}</div>`
        : empty('暂无作文', '可以导入已有作文，或新建一篇。')}
      <div class="actions home-secondary">
        ${btn('整篇背诵 →', 'chooseEssay', 'ghost')}
        ${btn('打开 ChatGPT ↗', 'chatgpt', 'ghost')}
      </div>
    </section></div>`;
}
function renderEssays(){if(ui.essay)return renderEssayDetail();const list=data.essays.filter(e=>ui.essayFilter==='all'||e.kind===ui.essayFilter);return `${layoutHeader('我的作文','原稿、修改稿与推荐背诵版。')}<div class="toolbar"><div class="seg">${[['all','全部'],['大作文','大作文'],['小作文','小作文']].map(([k,v])=>`<button class="${ui.essayFilter===k?'on':''}" data-essayfilter="${k}">${v}</button>`).join('')}</div>${btn('导入作文数据','import')}${btn('新增作文','addEssay','soft')}</div>${list.length?`<div class="essayGrid">${list.map(e=>`<button class="essayCard" data-essay="${esc(e.id)}"><div><span class="tag">${esc(e.kind)}</span><span class="tag grey">${esc(e.topic)}</span><h3>${esc(e.year)} · ${esc(e.title)}</h3></div><div class="foot"><span>${countWords(e.original)} 词原稿</span><span>查看并背诵 →</span></div></button>`).join('')}</div>`:empty('暂无作文','请先导入作文数据，或者新建一篇。')}`}
function renderEssayDetail() {
  const essay = data.essays.find(item => item.id === ui.essay);
  if (!essay) {
    ui.essay = null;
    return renderEssays();
  }
  const source = essay[ui.variant] || '';
  const variants = [['original','原稿'], ['revised','AI修改'], ['final','背诵版']];
  const metadata = [essay.note, `${countWords(source)} 词`].filter(Boolean).map(esc).join(' · ');
  const heading = `<button type="button" class="btn ghost" data-action="backEssays">← 返回作文库</button>
    <div class="eyebrow essay-context">${esc(essay.year)} / ${esc(essay.kind)}</div>
    <h1 class="pageTitle">${esc(essay.title)}</h1>
    <p class="sub">${metadata}</p>
    <div class="toolbar">
      <div class="seg">${variants.map(([id,label]) => `<button type="button" class="${ui.variant === id ? 'on' : ''}"
        data-variant="${id}">${label}</button>`).join('')}</div>
      ${btn(ui.comparison ? '退出对照' : '逐句对照', 'compare')}
      ${btn('编辑当前版本', 'editEssay')}
      ${btn('添加到句子库', 'extractSentences', 'soft')}
    </div>`;
  if (ui.comparison) return heading + renderEssayComparison(essay, ui.changesOnly);
  const article = paras(source).map((paragraph, index) => `<div class="readingBlock">
    <div class="paraHeader">
      <span class="paraLabel">PARAGRAPH ${String(index + 1).padStart(2, '0')}</span>
      ${btn(ui.shown[index] ? '隐藏' : '显示', 'togglePara:' + index, 'ghost')}
    </div>
    ${ui.readMode === 'cn' ? `<div class="cnHint">第 ${index + 1} 段 · 根据这一段的观点自行回忆英文，点击下面区域查看原文。</div>` : ''}
    ${ui.readMode === 'en' || ui.shown[index] ? `<p class="article paragraph">${esc(paragraph)}</p>`
      : `<div class="hiddenText" data-action="togglePara:${index}">英文已隐藏 · 点击展开核对</div>`}
  </div>`).join('');
  return `${heading}
    <div class="toolbar">
      <div class="seg">${[['en','全文显示'],['cn','隐藏英文']].map(([id,label]) =>
        `<button type="button" class="${ui.readMode === id ? 'on' : ''}" data-readmode="${id}">${label}</button>`).join('')}</div>
      ${btn('全部显示', 'showAll')}${btn('全部隐藏', 'hideAll')}
      ${typeof source === 'string' && source.trim() ? btn('记录整篇背诵', 'recordEssay', 'soft') : ''}
    </div>
    <div class="readingBox">${article}</div>`;
}
function normalizeSearch(value) {
  return String(value ?? '').normalize('NFKC').toLowerCase().replace(/[‘’]/g, "'").replace(/\s+/g, ' ').trim();
}

const writingConcepts = (typeof WRITING_EXPRESSIONS === 'undefined' ? [] : WRITING_EXPRESSIONS).map(({ meaning, aliases, groups }) => ({
  terms: [meaning, ...aliases].map(normalizeSearch),
  groups: groups.map(({ id, label, keywords, entries }) => ({
    label,
    terms: [label, ...keywords].map(normalizeSearch),
    phrases: entries.map(([en, zh, example]) => ({ id: `builtin:${id}:${en}`, en, zh, example })),
  })),
}));
const builtinPhrases = writingConcepts.flatMap(concept => concept.groups.flatMap(group => group.phrases));

function isSentenceMaterial(phrase) {
  return Boolean(phrase?.id && typeof phrase.en === 'string' && phrase.en.trim() &&
    (isWritingPattern(phrase) || /句/.test(phrase.category || '')));
}

function isWritingPattern(phrase) {
  return phrase?.category === PATTERN_CATEGORY;
}

const SENTENCE_KINDS = [
  {id:'essay', label:'大作文'},
  {id:'task', label:'小作文'},
  {id:'other', label:'其他好句'},
];
const SENTENCE_FORMATS = [
  {id:'picture', kind:'essay', label:'看图大作文', plan:'先写画面里的动作或对比，再用画面证据解释寓意，最后给出具体建议。'},
  {id:'chart', kind:'essay', label:'图表大作文', plan:'先交代图表主题，选最能说明问题的数据，再解释可能原因并给出判断。'},
  {id:'material', kind:'essay', label:'材料大作文', plan:'先用自己的话概括材料并表态，再写理由或反例，最后收回同一个观点。'},
  {id:'reply', kind:'task', label:'回信与多任务', plan:'先接住来信，主体按题干顺序逐点回答，结尾说清下一步。'},
  {id:'invitation', kind:'task', label:'邀请函', plan:'开头说明邀请谁做什么，主体写时间、地点和安排，需要时在结尾请对方确认。'},
  {id:'suggestion', kind:'task', label:'建议信', plan:'开头交代要解决的问题，主体每条建议都配一个理由，结尾可以建议试行。'},
  {id:'introduction', kind:'task', label:'介绍与推荐', plan:'先说清介绍对象，再给具体特点或推荐理由，结尾给出体验或报名方式。'},
  {id:'notice', kind:'task', label:'通知与招募', plan:'先说通知什么和面向谁，主体写安排或要求，结尾交代截止和联系方式。'},
  {id:'minutes', kind:'task', label:'会议纪要', plan:'先记会议基本信息，主体记讨论和决议，结尾记负责人、期限或下次检查。'},
  {id:'apology', kind:'task', label:'道歉信', plan:'先为具体失误道歉，主体简述原因并提出补救，结尾确认对方是否方便。'},
  {id:'courtesy', kind:'task', label:'感谢与祝贺', plan:'开头点明感谢的帮助或祝贺的成就，主体补一处具体细节，结尾给贴合的祝愿。'},
  {id:'inquiry', kind:'task', label:'询问与求助', plan:'先写所问事项，按条说明问题或困难，结尾给方便对方回复的方式。'},
  {id:'complaint', kind:'task', label:'投诉信', plan:'先写具体问题，主体说明影响和期望的解决办法，结尾请对方确认处理时间。'},
  {id:'application', kind:'task', label:'申请信', plan:'先写申请的岗位，再用一个经历证明能力，结尾说明可面试或补充材料。'},
  {id:'other', kind:'other', label:'其他好句'},
];
const SENTENCE_SECTIONS = [
  {id:'opening', label:'首段'},
  {id:'body', label:'主体段'},
  {id:'closing', label:'结尾'},
];
const STUDY_MINUTE = 60 * 1000;
const STUDY_DAY = 24 * 60 * STUDY_MINUTE;
const STUDY_LEVELS = [
  {id:'again', label:'不熟', interval:30 * STUDY_MINUTE},
  {id:'familiar', label:'有点熟', interval:STUDY_DAY},
  {id:'known', label:'熟练', interval:3 * STUDY_DAY},
];
const STUDY_LEVEL_LABELS = new Map(STUDY_LEVELS.map(({id, label}) => [id, label]));
const ESSAY_VERSIONS = {original:'原稿', revised:'AI 修改稿', final:'背诵版'};
const HISTORY_FILTERS = ['今天', '昨天', '前天', '累计'];
const HISTORY_PAGE_SIZE = 30;
const historyDateFormat = new Intl.DateTimeFormat('zh-CN', {year:'numeric', month:'numeric', day:'numeric'});
const historyTimeFormat = new Intl.DateTimeFormat('zh-CN', {hour:'2-digit', minute:'2-digit', hourCycle:'h23'});
let historyFilter = '0', historyDate = '', historyLimit = HISTORY_PAGE_SIZE;

function practiceLog(snapshot) {
  const log = snapshot.practiceLog;
  return log && typeof log === 'object' && !Array.isArray(log) ? log : {};
}

function isPracticeEntry(entry) {
  return Array.isArray(entry) && typeof entry[0] === 'string' && typeof entry[1] === 'string' &&
    Number.isFinite(Date.parse(entry[1])) &&
    (STUDY_LEVEL_LABELS.has(entry[2]) || entry[2] === 'essay' || entry[2] === 'legacy');
}

function datedPractice(snapshot) {
  const events = Object.entries(practiceLog(snapshot)).filter(([, entry]) => isPracticeEntry(entry));
  const dated = new Set(events.filter(([, entry]) => entry[2] !== 'essay')
    .map(([, [id, at]]) => JSON.stringify([id, Date.parse(at)])));
  for (const [id, review] of Object.entries(snapshot.reviews || {})) {
    const at = Date.parse(review?.at);
    const key = JSON.stringify([id, at]);
    if (Number.isFinite(at) && !dated.has(key)) {
      events.push(['legacy:' + key, [id, new Date(at).toISOString(), 'legacy', review.last || '']]);
    }
  }
  return Object.fromEntries(events);
}

function gradeCounts(log) {
  const counts = new Map();
  for (const [id, , grade] of Object.values(log)) {
    if (!STUDY_LEVEL_LABELS.has(grade)) continue;
    if (!counts.has(id)) counts.set(id, {});
    const byGrade = counts.get(id);
    byGrade[grade] = (byGrade[grade] || 0) + 1;
  }
  return counts;
}

function reviewCount(value) {
  return Number.isSafeInteger(value) && value > 0 ? value : 0;
}

function mergePractice(first, second) {
  const firstLog = datedPractice(first);
  const secondLog = datedPractice(second);
  const combinedLog = {...firstLog, ...secondLog};
  // Historical timestamps can also arrive from a backup that predates the event log.
  // When both sources contain the same practice, keep its precise event only.
  for (const [id, at, grade] of Object.values(combinedLog)) {
    if (STUDY_LEVEL_LABELS.has(grade)) delete combinedLog['legacy:' + JSON.stringify([id, Date.parse(at)])];
  }
  const firstCounts = gradeCounts(firstLog);
  const secondCounts = gradeCounts(secondLog);
  const counts = gradeCounts(combinedLog);
  const ids = new Set([...Object.keys(first.reviews || {}), ...Object.keys(second.reviews || {}), ...counts.keys()]);
  const reviews = Object.fromEntries([...ids].map(id => {
    const left = Object.hasOwn(first.reviews || {}, id) ? first.reviews[id] : {};
    const right = Object.hasOwn(second.reviews || {}, id) ? second.reviews[id] : {};
    const latest = Date.parse(left?.at) > (Date.parse(right?.at) || -Infinity) ? left : right;
    const review = {...left, ...right, ...latest};
    for (const grade of STUDY_LEVEL_LABELS.keys()) {
      const legacy = Math.max(0,
        reviewCount(left?.[grade]) - (firstCounts.get(id)?.[grade] || 0),
        reviewCount(right?.[grade]) - (secondCounts.get(id)?.[grade] || 0));
      const total = legacy + (counts.get(id)?.[grade] || 0);
      if (total || Object.hasOwn(review, grade)) review[grade] = total;
    }
    return [id, review];
  }));
  return Object.keys(combinedLog).length ? {reviews, practiceLog:combinedLog} : {reviews};
}

function addPractice(id, at, grade, detail) {
  const random = crypto.getRandomValues(new Uint32Array(3));
  const key = Array.from(random, part => part.toString(36)).join('-');
  const entry = detail ? [id, at, grade, detail] : [id, at, grade];
  data.practiceLog = {...practiceLog(data), [key]:entry};
}

function localPracticeDate(date) {
  return [date.getFullYear(), date.getMonth() + 1, date.getDate()]
    .map(part => String(part).padStart(2, '0')).join('-');
}

function dateDaysAgo(days) {
  const date = new Date();
  date.setDate(date.getDate() - days);
  return localPracticeDate(date);
}

function getHistory(day) {
  const items = new Map();
  const preciseCounts = new Map();
  for (const [id, at, grade, detail] of Object.values(datedPractice(data))) {
    const essay = grade === 'essay';
    if (!essay && grade !== 'legacy') preciseCounts.set(id, (preciseCounts.get(id) || 0) + 1);
    if (day && localPracticeDate(new Date(at)) !== day) continue;
    const key = JSON.stringify([essay, id]);
    const item = items.get(key) || {id, essay, count:0, at:'', grade:'', detail:'', legacy:false};
    item.count++;
    item.legacy ||= grade === 'legacy';
    if (Date.parse(at) > (Date.parse(item.at) || -Infinity)) {
      Object.assign(item, {at, grade, detail});
    }
    items.set(key, item);
  }
  let hasLegacy = false;
  for (const [id, review] of Object.entries(data.reviews || {})) {
    const total = [...STUDY_LEVEL_LABELS.keys()].reduce((sum, grade) => sum + reviewCount(review?.[grade]), 0);
    const key = JSON.stringify([false, id]);
    const item = items.get(key);
    const legacy = total > (preciseCounts.get(id) || 0);
    hasLegacy ||= legacy;
    if (!day && total) {
      items.set(key, {...(item || {id, essay:false, at:'', grade:review?.last}), count:Math.max(total, item?.count || 0), legacy:legacy || item?.legacy});
    }
  }
  const rows = [...items.values()].sort((a, b) => (Date.parse(b.at) || 0) - (Date.parse(a.at) || 0));
  return {rows, hasLegacy:hasLegacy || rows.some(item => item.legacy)};
}

function renderHistory() {
  const all = historyFilter === '3';
  const day = all ? '' : historyFilter === 'date' ? historyDate : dateDaysAgo(Number(historyFilter));
  const {rows, hasLegacy} = getHistory(day);
  const phrases = new Map(data.phrases.map(phrase => [phrase?.id, phrase]));
  const essays = new Map(data.essays.map(essay => [essay?.id, essay]));
  const sentences = rows.filter(row => !row.essay);
  const essayCount = rows.length - sentences.length;
  const essayAttempts = rows.reduce((sum, row) => row.essay ? sum + row.count : sum, 0);
  const sentenceAttempts = sentences.reduce((sum, row) => sum + row.count, 0);
  const heading = all ? '累计背诵' : historyDateFormat.format(new Date(day + 'T12:00:00'));
  return `<div class="history-page">
    <h1 class="pageTitle">背诵记录</h1>
    <div class="history-filters">
      <div class="actions recall-filters" role="group" aria-label="背诵日期范围">
        ${HISTORY_FILTERS.map((label, i) => `<button type="button" class="btn recall-filter"
          data-action="historyFilter:${i}" aria-pressed="${String(i) === historyFilter}">${label}</button>`).join('')}
      </div>
      <label class="history-date">选择日期
        <input type="date" id="historyDate" max="${dateDaysAgo(0)}" value="${esc(historyFilter === 'date' ? historyDate : '')}">
      </label>
    </div>
    <section aria-labelledby="history-heading">
      <div class="history-summary">
        <h2 class="sectionTitle" id="history-heading">${heading}</h2>
        <p class="counter">${sentences.length} 句 · ${sentenceAttempts} 次练句${essayCount ? ` · ${essayCount} 篇作文、${essayAttempts} 次整篇背诵` : ''}</p>
      </div>
      ${rows.length ? `<ul class="history-list" aria-label="背过的内容">
        ${rows.slice(0, historyLimit).map(row => {
          const phrase = phrases.get(row.id);
          const essay = essays.get(row.id);
          const version = Object.hasOwn(ESSAY_VERSIONS, row.detail) ? ESSAY_VERSIONS[row.detail] : '';
          const level = row.essay ? version : STUDY_LEVEL_LABELS.get(row.grade === 'legacy' ? row.detail : row.grade);
          const time = row.at ? (all ? historyDateFormat : historyTimeFormat).format(new Date(row.at)) : '日期未记录';
          return `<li class="history-item">
            <div>
              <strong ${row.essay ? '' : 'lang="en"'}>${esc(row.essay ? essay?.title || '作文已不在档案中' : phrase?.en || '原句已不在句库')}</strong>
              ${!row.essay && phrase?.zh ? `<p>${esc(phrase.zh)}</p>` : ''}
            </div>
            <div class="history-item-meta"><span>${row.count} 次${level ? ` · ${level}` : ''}</span>
              ${row.at ? `<time datetime="${esc(row.at)}">${time}</time>` : `<span>${time}</span>`}
            </div>
          </li>`;
        }).join('')}
      </ul>` : empty(all ? '还没有背诵记录' : '这天没有背诵记录', '背完句子标记熟练度，或在作文页记录整篇背诵。')}
      ${rows.length > historyLimit ? btn(`再显示 ${Math.min(HISTORY_PAGE_SIZE, rows.length - historyLimit)} 条`, 'historyMore') : ''}
      ${hasLegacy ? '<p class="history-note">旧记录保留了累计次数和最近一次日期，更早的练习可能没有日期。</p>' : ''}
    </section>
  </div>`;
}

function setHistoryFilter(filter) {
  historyFilter = filter;
  historyLimit = HISTORY_PAGE_SIZE;
  draw();
}

function recordEssayPractice() {
  const essay = data.essays.find(item => item.id === ui.essay);
  if (typeof essay?.[ui.variant] !== 'string' || !essay[ui.variant].trim()) return toast('当前版本还没有正文');
  addPractice(essay.id, new Date().toISOString(), 'essay', ui.variant);
  save({practiceOnly:true});
  toast('已记下这次整篇背诵');
}

const REVIEW_ROUND_SIZE = 12;
const NEW_ROUND_SIZE = 6;

function getDailyStudy() {
  const due = [];
  const fresh = [];
  const now = Date.now();
  for (const phrase of data.phrases.filter(isSentenceMaterial)) {
    const review = data.reviews[phrase.id];
    const priority = STUDY_LEVELS.findIndex(level => level.id === review?.last);
    if (priority < 0) {
      fresh.push(phrase);
      continue;
    }
    const markedAt = Date.parse(review.at);
    const dueAt = Number.isFinite(markedAt) ? markedAt + STUDY_LEVELS[priority].interval : 0;
    if (dueAt <= now) due.push({phrase, priority, dueAt});
  }
  due.sort((a, b) => a.priority - b.priority || a.dueAt - b.dueAt);
  fresh.sort((a, b) => Number(b.study?.core === true) - Number(a.study?.core === true));
  return {due:due.map(item => item.phrase), fresh};
}

function renderDailyStudy(compact = false) {
  const hasSentences = data.phrases.some(isSentenceMaterial);
  if (compact && !hasSentences) return '';
  const {due, fresh} = getDailyStudy();
  const size = due.length ? Math.min(REVIEW_ROUND_SIZE, due.length) : Math.min(NEW_ROUND_SIZE, fresh.length);
  const message = !hasSentences ? '添加好句后就可以开始复习。' : due.length > size
    ? `${due.length} 句到时间了，这轮先复习 ${size} 句。`
    : due.length ? `${size} 句到时间了，按熟练度安排。`
    : size ? '暂时没有到期句子，可以先学一小组新句。' : '暂时没有到期的句子。';
  const label = due.length ? `复习 ${size} 句` : `先学 ${size} 句`;
  if (compact) return size ? btn(label, 'dailyStudy', 'soft') : '';
  return `<section class="recall-today" aria-labelledby="daily-study-heading">
    <div><h2 class="sectionTitle" id="daily-study-heading">今日复习</h2><p class="secondary">${message}</p></div>
    ${size ? btn(label, 'dailyStudy', 'primary') : ''}
  </section>`;
}

function startDailyStudy() {
  const {due, fresh} = getDailyStudy();
  const cards = due.length ? due.slice(0, REVIEW_ROUND_SIZE) : fresh.slice(0, NEW_ROUND_SIZE);
  if (!cards.length) return draw();
  startStudy(cards.map(phrase => phrase.id), {title:due.length ? '今日复习' : '新句练习', returnPage:ui.page});
}

function getSentenceBank() {
  const buckets = new Map(SENTENCE_FORMATS.map(format => [format.id, []]));
  for (const phrase of data.phrases.filter(isSentenceMaterial)) {
    const {format, section} = phrase.study || {};
    const key = buckets.has(format) && SENTENCE_SECTIONS.some(item => item.id === section) ? format : 'other';
    buckets.get(key).push(phrase);
  }
  const availableFormats = SENTENCE_FORMATS.map(format => ({...format, count:buckets.get(format.id).length})).filter(format => format.count);
  const kinds = SENTENCE_KINDS.map(kind => ({
    ...kind, count:availableFormats.filter(format => format.kind === kind.id).reduce((sum, format) => sum + format.count, 0),
  })).filter(kind => kind.count);
  const kind = kinds.find(item => item.id === ui.sentenceKind) || kinds[0];
  if (!kind) return {groups:new Map(), cards:[]};
  const formats = availableFormats.filter(format => format.kind === kind.id);
  const format = formats.find(item => item.id === ui.sentenceFormat) || formats[0];

  const bank = buckets.get(format.id);
  const sections = SENTENCE_SECTIONS.map(section => ({
    ...section, count:bank.filter(phrase => phrase.study?.section === section.id).length,
  })).filter(section => section.count && format.id !== 'other');
  const section = sections.find(item => item.id === ui.sentenceSection) || sections[0];
  const cards = section ? bank.filter(phrase => phrase.study.section === section.id) : bank;
  cards.sort((a, b) => Number(b.study?.core === true) - Number(a.study?.core === true));
  const groups = new Map();
  for (const phrase of cards) {
    const use = typeof phrase.study?.use === 'string' && phrase.study.use.trim() ? phrase.study.use : '我的好句';
    if (!groups.has(use)) groups.set(use, []);
    groups.get(use).push(phrase);
  }
  return {kinds, kind, formats, format, sections, section, groups, cards};
}

function renderSentenceBank() {
  const {kinds, kind, formats, format, sections, section, groups, cards} = getSentenceBank();
  const heading = `<div class="recall-page-heading"><h1 class="pageTitle">分类背诵</h1>${format ? renderDailyStudy(true) : ''}</div>`;
  if (!format) return `<div class="recall-bank">${heading}${empty('还没有可背的好句', '可以从自己的作文中提取，或导入已有素材。')}</div>`;

  const selected = activeStudyCards(ui.studySelection);
  const reviewingSelection = ui.showStudySelection;
  const selectionBar = `<div class="actions recall-selection${selected.length ? ' has-selection' : ''}" aria-label="选择要背的句子">
    <span class="counter" role="status">已选 ${selected.length} 句</span>
    ${reviewingSelection ? btn('返回分类', 'recallToggleSelection', 'ghost') : btn('全选当前', 'recallSelectAll', 'ghost')}
    ${selected.length && !reviewingSelection ? btn('查看已选', 'recallToggleSelection', 'ghost') : ''}
    ${selected.length && reviewingSelection ? btn('清空已选', 'recallClearSelection', 'ghost') : ''}
    <button type="button" class="btn primary" data-action="recallStudySelection" ${!selected.length ? 'disabled' : ''}>背诵已选</button>
  </div>`;
  if (reviewingSelection) return `<div class="recall-bank">${heading}${selectionBar}
    <h2 class="sectionTitle recall-selected-heading">已选句子</h2>
    ${selected.length ? `<div class="phraseList">${selected.map(phraseHTML).join('')}</div>`
      : '<p class="sub">还没有选中的句子。</p>'}</div>`;

  const priority = cards.filter(phrase => phrase.study?.core === true).length;
  const filterButton = (item, action, active) => `<button type="button" class="btn recall-filter"
    data-action="${action}:${item.id}" aria-pressed="${active}">${item.label}</button>`;
  return `<div class="recall-bank">${heading}
    <div class="recall-controls">
      <div class="recall-category">
        ${kinds.length > 1 ? `<div class="actions recall-filters" role="group" aria-label="大作文或小作文">
          ${kinds.map(item => filterButton(item, 'recallKind', item.id === kind.id)).join('')}
        </div>` : ''}
        <label class="recall-format" for="recallFormatPicker">
          <span>题型</span>
          <select class="select" id="recallFormatPicker">
            ${formats.map(item => `<option value="${esc(item.id)}" ${item.id === format.id ? 'selected' : ''}>${esc(item.label)}</option>`).join('')}
          </select>
        </label>
        ${sections.length ? `<div class="actions recall-filters recall-sections" role="group" aria-label="段落位置">
          ${sections.map(item => filterButton(item, 'recallSection', item.id === section.id)).join('')}
        </div>` : ''}
      </div>
      <div class="actions recall-start">
        ${priority && priority < cards.length ? btn(`先背 ${priority} 句重点`, 'recallPriority', 'primary') : ''}
        ${btn(`背当前 ${cards.length} 句`, 'recallAll', priority && priority < cards.length ? '' : 'primary')}
        ${format.plan ? `<details class="recall-guide"><summary>写法提示</summary><p class="recall-plan">${esc(format.plan)}</p></details>` : ''}
      </div>
    </div>
    ${selectionBar}
    ${[...groups].map(([use, phrases]) => `<section class="recall-group">
      <div class="recall-group-heading"><h2 class="sectionTitle">${esc(use)}</h2>
        ${phrases.length > 1 && phrases.length < cards.length ? btn('背这一组', 'recallUse:' + use) : ''}
      </div>
      <div class="phraseList">${phrases.map(phraseHTML).join('')}</div>
    </section>`).join('')}</div>`;
}

function startCategoryStudy(cards, bank, label = '') {
  const title = [bank.format?.label, bank.section?.label, label].filter(Boolean).join(' · ');
  startStudy(cards.map(phrase => phrase.id), {title, returnPage:'sentences'});
}

// Use reviewed examples only when the source sentence matches the corresponding construction.
const PATTERN_FRAMES = [
  [/^as (?:is|can be) seen (?:from|in) the chart[,，]\s*\S/i, 'As can be seen from the chart, [观察到的变化].',
    'As can be seen from the chart, more students cycled to campus in 2025 than in 2020.', '引出图表中的变化', 'chart', 'opening'],
  [/^i am writing to invite you to\s+\S/i, 'I am writing to invite you to [活动或动作].',
    'I am writing to invite you to join our campus book swap.', '说明来信目的并发出邀请', 'invitation', 'opening'],
  [/^one (?:possible|major|important) reason (?:for .+? )?is that\s+\S/i, 'One possible reason is that [原因从句].',
    'One possible reason is that online courses allow students to study at their own pace.', '解释原因', '', 'body'],
  [/^another (?:possible|major|important) reason (?:for .+? )?is that\s+\S/i, 'Another possible reason is that [原因从句].',
    'Another possible reason is that public transport has become more reliable.', '补充一个原因', '', 'body'],
  [/^i would appreciate it if you could\s+\S/i, 'I would appreciate it if you could [动词原形短语].',
    'I would appreciate it if you could confirm your attendance by Friday.', '礼貌地请求对方采取行动'],
  [/^i look forward to\s+\S/i, 'I look forward to [名词或动名词短语].',
    'I look forward to discussing the proposal with you.', '在书信中表达期待', '', 'closing'],
];

function patternText(...values) {
  return values.find(value => typeof value === 'string' && value.trim())?.trim() || '';
}

function patternDetails(phrase) {
  const study = phrase.study || {};
  const [, inferredFrame, generated, scenario, format, section] =
    PATTERN_FRAMES.find(([match]) => match.test(phrase.en.trim())) || [];
  const original = patternText(phrase.original, study.original);
  const example = patternText(phrase.transferExample, study.transferExample, phrase.example);
  const template = patternText(phrase.frame, phrase.template, study.frame, study.template);
  const hasSlots = /\[[^\]]+\]|\{[^}]+\}|…|\.{3}|_{2,}/.test(phrase.en);
  return {
    phrase,
    frame: template || (hasSlots ? phrase.en : inferredFrame) || '',
    original: original || (!hasSlots ? phrase.en : ''),
    example: example || generated || '',
    generatedExample: !example && Boolean(generated),
    use: patternText(study.use, phrase.use, scenario),
    source: patternText(phrase.origin, phrase.source),
    format: patternClassification(SENTENCE_FORMATS, study.format, phrase.format, phrase.topic, format),
    section: patternClassification(SENTENCE_SECTIONS, study.section, phrase.section, phrase.topic, section),
  };
}

function patternClassification(items, studyValue, value, topic, inferred) {
  const candidate = patternText(studyValue, value);
  const match = items.find(item => candidate ? [item.id, item.label].includes(candidate) : item.label === topic);
  return match?.id || candidate || inferred || '';
}

function patternLabel(items, value, missing) {
  return items.find(item => item.id === value)?.label || value || missing;
}

function patternOptions(items, values, selected, all, missing) {
  return `<option value="">${all}</option>${[...new Set(values)].map(value => {
    const key = value || 'unclassified';
    return `<option value="${esc(key)}" ${key === selected ? 'selected' : ''}>${esc(patternLabel(items, value, missing))}</option>`;
  }).join('')}`;
}

function getPatterns() {
  return data.phrases.filter(phrase => isWritingPattern(phrase) && isSentenceMaterial(phrase)).map(patternDetails);
}

function visiblePatterns(patterns) {
  const terms = normalizeSearch(ui.patternQuery).split(' ').filter(Boolean);
  return patterns.filter(card => {
    const {phrase, frame, original, example, use, source, format, section} = card;
    if (ui.patternFormat && (format || 'unclassified') !== ui.patternFormat) return false;
    if (ui.patternSection && (section || 'unclassified') !== ui.patternSection) return false;
    const text = [phrase.en, phrase.zh, phrase.topic, frame, original, example, use, source,
      patternLabel(SENTENCE_FORMATS, format, '题型待标注'), patternLabel(SENTENCE_SECTIONS, section, '段落待标注')]
      .map(normalizeSearch).join(' ');
    return terms.every(term => text.includes(term));
  });
}

function isPriorityPattern({phrase}, hasMarkedPriority) {
  return hasMarkedPriority ? phrase.study?.core === true
    : phrase.study?.core !== false && data.reviews[phrase.id]?.last !== 'known';
}

function renderPatternCard(card) {
  const {phrase, frame, original, example, generatedExample, use, source, format, section} = card;
  const favorite = data.favorites.includes(phrase.id);
  const level = STUDY_LEVEL_LABELS.get(data.reviews[phrase.id]?.last) || '未标记';
  const field = (label, value, english = false, note = '') => `<div><dt>${label}</dt><dd>
    <span${value && english ? ' lang="en"' : ''}>${esc(value || '暂无')}</span>
    ${note ? `<small>${note}</small>` : ''}</dd></div>`;
  return `<article class="phrase pattern-card">
    <div class="phrase-content">
      <div class="pattern-tags">
        <span class="tag">${esc(patternLabel(SENTENCE_FORMATS, format, '题型待标注'))}</span>
        <span class="tag">${esc(patternLabel(SENTENCE_SECTIONS, section, '段落待标注'))}</span>
        ${phrase.study?.core === true ? '<span class="tag orange">重点</span>' : ''}
      </div>
      <dl class="pattern-details">
        ${field('句型骨架', frame, true)}
        ${field('中文含义', phrase.zh)}
        ${field('原句', original, true)}
        ${field('迁移例句', example, true, generatedExample ? '本站补充示例' : '')}
        ${field('使用场景', use)}
        ${field('来源', source)}
      </dl>
    </div>
    <div class="actions phrase-actions">
      <span class="counter">熟练度 · ${level}</span>
      <button type="button" class="btn ghost" data-pattern-one="${esc(phrase.id)}">背这一句</button>
      <button type="button" class="fav ${favorite ? 'on' : ''}" data-fav="${esc(phrase.id)}"
        aria-label="收藏" aria-pressed="${favorite}">${favorite ? '★' : '☆'}</button>
    </div>
  </article>`;
}


/* Priority recall. Rank learning value independently of mastery and keep reversible hide events. */
function priorityRecallMap(snapshot) {
  const map = snapshot?.priorityRecall;
  return map && typeof map === 'object' && !Array.isArray(map) ?
    Object.fromEntries(Object.entries(map).filter(([id,v])=>id && typeof v?.hidden==='boolean' && Number.isFinite(v.updatedAt))) : {};
}
function mergePriorityRecall(first, second) {
  const result = new Map(Object.entries(priorityRecallMap(first)));
  for (const [id, value] of Object.entries(priorityRecallMap(second))) {
    const previous = result.get(id);
    if (!previous || value.updatedAt > previous.updatedAt || (value.updatedAt === previous.updatedAt && !value.hidden)) result.set(id,value);
  }
  return Object.fromEntries(result);
}
function priorityIsHidden(id) {
  return Object.hasOwn(data.priorityRecall || {},id) && data.priorityRecall[id]?.hidden===true;
}
function setPriorityHidden(id, hidden) {
  if ((!LIFE_WORD_BY_ID.has(id) && !data.phrases.some(p=>p.id===id && isSentenceMaterial(p))) || priorityIsHidden(id)===hidden) return false;
  const previous=priorityRecallMap(data)[id];
  data.priorityRecall={...priorityRecallMap(data),[id]:{...previous,hidden,updatedAt:Math.max(Date.now(),(previous?.updatedAt||0)+1)}};
  // A hide is practice state, not essay content. Do not overwrite another device's library update.
  save({practiceOnly:true});
  return true;
}
function priorityValue(card) {
  const {phrase,frame,use,section}=card;
  const text=(frame+' '+phrase.en).toLowerCase();
  const adaptable=/entails? far more than|not only[\s\S]*but also|only (?:by|through|when)[\s\S]*can|rather than|the more[\s\S]*the (?:more|less)|it is imperative|what[\s\S]*(?:highlights|underscores|significance)|a combination of|serve[s]? as a bridge|bridge the gap|an integral part|strike a balance|enables?[\s\S]*to|take the initiative|taking[\s\S]*into account|is far from|sole measure|provides?[\s\S]*with|while some[\s\S]*others|may undermine|as [\s\S]{1,45} may seem/.test(text);
  const common=/论证|原因|寓意|意义|必要|对比|建议|价值|结果|措施|总结|结论|转折|趋势|现象|影响/.test(use);
  const task=/邀请|通知|要求|回应|回复|介绍|感谢|安排|报名|申请|求助/.test(use);
  const core=phrase.study?.core===true;
  const score=(isWritingPattern(phrase)?50:18)+(frame?10:0)+(adaptable?23:0)+(common?9:0)+(task?7:0)+(['body','closing'].includes(section)?5:0)+(core?7:0);
  return {score,tier:score>=88?'必背':score>=70?'优先':'拓展',reason:adaptable?'可跨主题迁移':common?'核心写作功能':task?'常用应用文功能':core?'原有重点标记':'补充表达'};
}
function getPriorityCards() {
  const unique=new Map();
  for (const p of data.phrases) if (isSentenceMaterial(p) && (ui.priorityScope==='all'||isWritingPattern(p))) unique.set(p.id,p);
  return [...unique.values()].map(p=>{
    const card=patternDetails(p);return {...card,...priorityValue(card)};
  }).sort((a,b)=>b.score-a.score || String(a.phrase.id).localeCompare(String(b.phrase.id),'en')).map((c,i)=>({...c,rank:i+1}));
}
function priorityVisible(cards=getPriorityCards()) {
  const terms=normalizeSearch(ui.priorityQuery).split(' ').filter(Boolean);
  return cards.filter(({phrase,frame,use,example,source})=>{
    const hidden=priorityIsHidden(phrase.id);
    if (ui.priorityFilter==='pending'&&hidden || ui.priorityFilter==='hidden'&&!hidden) return false;
    const haystack=[phrase.en,phrase.zh,frame,use,example,source].map(normalizeSearch).join(' ');
    return terms.every(t=>haystack.includes(t));
  });
}
function renderPatternMode() {
  return '<div class="priority-mode seg" role="group" aria-label="句型学习方式">'+
    ['priority','category'].map((id,i)=>'<button type="button" data-action="priorityMode:'+id+'" class="'+(ui.patternMode===id?'on':'')+'" aria-pressed="'+(ui.patternMode===id)+'">'+['优先背诵','按题型分类'][i]+'</button>').join('')+'</div>';
}
function priorityButton(label,action,cls='',disabled=false) {
  return '<button type="button" class="btn '+esc(cls)+'" data-action="'+esc(action)+'"'+(disabled?' disabled':'')+'>'+esc(label)+'</button>';
}
function priorityUndoHTML() {
  return ui.priorityUndo?'<div class="priority-undo" role="status"><span>'+(ui.priorityUndo.hidden?'已隐藏，可随时恢复。':'已恢复到待背列表。')+'</span>'+priorityButton('撤销','priorityUndo','ghost')+'</div>':'';
}
function priorityPrompt(card) {return challengePrompt(card.phrase).text;}
function priorityBadge(card) {
  return '<span class="priority-badge '+(card.tier==='必背'?'essential':card.tier==='优先'?'important':'extra')+'">'+esc(card.tier)+'</span>';
}
function renderPriorityRow(card) {
  const {phrase,rank,use,reason}=card;
  const hidden=priorityIsHidden(phrase.id);
  return '<article class="priority-row"><button type="button" class="priority-row-open" data-action="priorityFocus:'+esc(phrase.id)+'">'+
    '<span class="priority-rank">#'+rank+'</span><span class="priority-row-copy"><span class="priority-card-meta">'+priorityBadge(card)+'<span>'+esc(use||reason)+'</span></span>'+
    '<strong>'+esc(priorityPrompt(card))+'</strong><small>'+esc(isWritingPattern(phrase)?'通用句型':'高分句')+(hidden?' · 已隐藏':' · '+reason)+'</small></span><span aria-hidden="true" class="priority-arrow">›</span></button>'+
    priorityButton(hidden?'恢复':'隐藏',(hidden?'priorityRestore:':'priorityHide:')+phrase.id,hidden?'soft':'ghost')+'</article>';
}
function renderPriorityFocus(card,cards) {
  const {phrase,rank,frame,example,use,source,original,reason}=card;
  const hidden=priorityIsHidden(phrase.id), queue=priorityVisible(cards);
  const index=queue.findIndex(item=>item.phrase.id===phrase.id);
  const field=(label,content)=>content?'<div class="priority-answer-field"><span>'+label+'</span><p lang="en">'+esc(content)+'</p></div>':'';
  return '<div class="priority-focus"><div class="priority-focus-top">'+priorityButton('‹ 返回列表','priorityBack','ghost')+
    '<span class="counter">排名 #'+rank+' / '+cards.length+' · 当前 '+(index+1)+'/'+queue.length+'</span></div>'+
    priorityUndoHTML()+'<article class="priority-focus-card"><div class="priority-card-meta">'+priorityBadge(card)+'<span>'+esc(use||reason)+'</span>'+(hidden?'<span>已隐藏</span>':'')+'</div>'+
    '<p class="priority-instruction">先看提示，在心里或口头主动回忆英文。</p><h1 class="priority-question" tabindex="-1">'+esc(priorityPrompt(card))+'</h1>'+
    (ui.priorityReveal?'<div class="priority-answer" id="priorityAnswer">'+field('句型骨架',frame)+field('原句',original||phrase.en)+field('迁移例句',example)+(source?'<p class="secondary">来源：'+esc(source)+'</p>':'')+'</div>':'<div class="priority-blank">先尝试回忆，不急着看答案。</div>')+
    '</article><div class="priority-focus-actions"><div class="priority-focus-main">'+priorityButton(ui.priorityReveal?'收起答案':'揭晓英文','priorityReveal',ui.priorityReveal?'soft':'primary')+
    priorityButton(hidden?'恢复到待背':'背会了 · 隐藏',(hidden?'priorityRestore:':'priorityHide:')+phrase.id,ui.priorityReveal?'primary':'soft')+
    '</div><div class="priority-focus-nav">'+priorityButton('‹ 上一句','priorityMove:-1','ghost',queue.length<2)+'<span class="secondary">不熟不必隐藏</span>'+
    priorityButton('下一句 ›','priorityMove:1','ghost',queue.length<2)+'</div></div></div>';
}
function renderPriorityPage() {
  const cards=getPriorityCards(), current=cards.find(c=>c.phrase.id===ui.priorityFocusId);
  if (current&&priorityVisible(cards).some(c=>c.phrase.id===current.phrase.id)) return renderPriorityFocus(current,cards);
  ui.priorityFocusId=null;ui.priorityReveal=false;
  const hidden=cards.filter(c=>priorityIsHidden(c.phrase.id)).length,pending=cards.length-hidden;
  const tab=(id,label,count)=>'<button type="button" data-action="priorityFilter:'+id+'" class="'+(ui.priorityFilter===id?'on':'')+'" aria-pressed="'+(ui.priorityFilter===id)+'">'+label+' <b>'+count+'</b></button>';
  const scope=(id,label)=>'<button type="button" data-action="priorityScope:'+id+'" class="'+(ui.priorityScope===id?'on':'')+'" aria-pressed="'+(ui.priorityScope===id)+'">'+label+'</button>';
  return '<div class="priority-page">'+layoutHeader('优先背诵','先背迁移价值最高的句型；背熟后隐藏，忘了随时恢复。')+renderPatternMode()+
    '<section class="priority-summary"><div class="priority-summary-top"><div><div class="priority-kicker">当前待背</div><div class="priority-number">'+pending+'<small> / '+cards.length+' 句</small></div></div>'+
    priorityButton('从最高优先开始','priorityStart','primary',!pending)+'</div><progress class="priority-progress" value="'+hidden+'" max="'+(cards.length||1)+'" aria-label="暂时隐藏进度"></progress>'+
    '<p class="secondary">已隐藏 '+hidden+' 句 · 隐藏不等于永久掌握，建议隔天主动抽查。</p></section>'+priorityUndoHTML()+
    '<div class="priority-controls"><div class="seg priority-scope" role="group" aria-label="背诵范围">'+scope('patterns','万能句型')+scope('all','全部好句')+'</div>'+
    '<div class="seg priority-filters" role="group" aria-label="隐藏状态">'+tab('pending','待背',pending)+tab('hidden','已隐藏',hidden)+tab('all','全部',cards.length)+'</div>'+
    '<input id="prioritySearch" class="search" type="search" placeholder="搜索中文、英文或句型" aria-label="搜索优先背诵" value="'+esc(ui.priorityQuery)+'"></div>'+
    '<div class="priority-list-heading"><span id="priorityCount" class="counter" role="status"></span><details><summary>排序依据</summary><p>按通用性、写作功能、完整句型骨架及原有重点标记排序。同级按固定顺序排列；隐藏不改变排名。仅作学习建议，不预测考试分数。</p></details></div><div id="priorityList"></div></div>';
}
function updatePriorityList() {
  const list=$('#priorityList');
  if(!list)return;
  const cards=getPriorityCards(),visible=priorityVisible(cards);
  $('#priorityCount').textContent=visible.length+' 句 · 优先级从高到低';
  list.innerHTML=visible.length?'<div class="priority-list">'+visible.map(renderPriorityRow).join('')+'</div>':
    '<div class="empty"><strong>'+(ui.priorityQuery?'没有匹配的句子':ui.priorityFilter==='hidden'?'还没有隐藏的句子':ui.priorityFilter==='pending'&&cards.length?'当前范围已全部隐藏':'暂无可背的句型')+'</strong><p>'+
    (ui.priorityQuery?'试试其他关键词。':ui.priorityFilter==='hidden'?'背熟后隐藏的句子会保留在这里。':ui.priorityFilter==='pending'&&cards.length?'切换到已隐藏，随时恢复忘记的句子。':'登录同步或导入学习资料后即可开始。')+'</p></div>';
  list.querySelectorAll('[data-action]').forEach(e=>e.onclick=()=>act(e.dataset.action));
}
function attachPrioritySearch() {
  const search=$('#prioritySearch');
  onSearchInput(search,()=>{ui.priorityQuery=search.value;updatePriorityList();});
}
function priorityFocus(id) {
  ui.priorityFocusId=id;ui.priorityReveal=false;draw();scrollTo(0,0);$('.priority-question')?.focus({preventScroll:true});
}
function handlePriorityAction(action) {
  const [command,...parts]=action.split(':'),value=parts.join(':');
  if(command==='priorityOpen'){
    ui.patternMode='priority';ui.priorityFocusId=null;ui.priorityFilter='pending';ui.priorityQuery='';ui.essay=null;return showPage('sprint');
  }
  if(command==='priorityMode'){
    ui.patternMode=value==='category'?'category':'priority';ui.priorityFocusId=null;ui.priorityReveal=false;return draw();
  }
  if(command==='priorityScope'||command==='priorityFilter'){
    if(command==='priorityScope')ui.priorityScope=value==='all'?'all':'patterns';
    else ui.priorityFilter=['pending','hidden','all'].includes(value)?value:'pending';
    ui.priorityFocusId=null;ui.priorityReveal=false;return draw();
  }
  if(command==='priorityStart'){
    ui.priorityFilter='pending';ui.priorityQuery='';const first=priorityVisible()[0];return first?priorityFocus(first.phrase.id):draw();
  }
  if(command==='priorityFocus')return priorityFocus(value);
  if(command==='priorityBack'){ui.priorityFocusId=null;ui.priorityReveal=false;draw();return scrollTo(0,0);}
  if(command==='priorityReveal'){ui.priorityReveal=!ui.priorityReveal;return draw();}
  if(command==='priorityMove'){
    const queue=priorityVisible(),i=queue.findIndex(c=>c.phrase.id===ui.priorityFocusId);
    if(i<0||queue.length<2)return;
    return priorityFocus(queue[(i+Number(value)+queue.length)%queue.length].phrase.id);
  }
  if(command==='priorityUndo'){
    const undo=ui.priorityUndo;if(!undo)return;
    setPriorityHidden(undo.id,!undo.hidden);ui.priorityUndo=null;return draw();
  }
  if(command==='priorityHide'||command==='priorityRestore'){
    const hidden=command==='priorityHide',before=priorityVisible(),i=before.findIndex(c=>c.phrase.id===value);
    if(!setPriorityHidden(value,hidden))return;
    ui.priorityUndo={id:value,hidden};
    if(ui.priorityFocusId===value){
      const next=priorityVisible().filter(c=>c.phrase.id!==value);
      ui.priorityFocusId=before.slice(i+1).find(c=>next.some(n=>n.phrase.id===c.phrase.id))?.phrase.id||next[0]?.phrase.id||null;
      ui.priorityReveal=false;draw();scrollTo(0,0);return;
    }
    const scroll=window.scrollY;draw();scrollTo(0,scroll);
  }
}



/* Sprint book: one bilingual sentence index. Existing priorityRecall entries are
   the sole persisted state: hidden=true learned; hidden=false explicitly queued.
   The optional sprintRank records hand-curated order, not a second mastery flag. */
function sprintSentenceKey(text) {
  return normalizeSearch(text).replace(/[“”]/g,'"').replace(/[.!?。]+$/,'').trim();
}
function getSprintCards() {
  const recall=priorityRecallMap(data), groups=new Map();
  for (const phrase of data.phrases) {
    if (!isSentenceMaterial(phrase) || !phrase.zh?.trim() ||
        /\[[^\]]+\]|\{[^}]+\}|…|\.{3}|_{2,}/.test(phrase.en)) continue;
    const key=sprintSentenceKey(phrase.en);
    if(!groups.has(key)) groups.set(key,[]);
    groups.get(key).push(phrase);
  }
  return [...groups.values()].map(phrases=>{
    const events=phrases.map(p=>recall[p.id]).filter(Boolean);
    // A duplicate is shown only once; latest explicit action wins.
    const latest=events.reduce((best,event)=>!best||event.updatedAt>best.updatedAt||
      (event.updatedAt===best.updatedAt&&!event.hidden)?event:best,null);
    const ranked=phrases.filter(p=>Number.isFinite(recall[p.id]?.sprintRank))
      .sort((a,b)=>recall[a.id].sprintRank-recall[b.id].sprintRank);
    const phrase=ranked[0]||phrases.find(p=>recall[p.id]?.hidden)||phrases[0];
    return {phrase,ids:phrases.map(p=>p.id),state:latest?(latest.hidden?'learned':'sprint'):'other',
      rank:ranked.length?recall[ranked[0].id].sprintRank:Infinity,
      updatedAt:latest?.updatedAt||0,score:priorityValue(patternDetails(phrase)).score};
  });
}
function sprintPageCards(page=ui.page, cards=getSprintCards()) {
  return cards.filter(card=>page==='patterns'||card.state===page)
    .sort((a,b)=>page==='learned'?b.updatedAt-a.updatedAt||a.rank-b.rank:
      a.rank-b.rank||b.score-a.score||String(a.phrase.id).localeCompare(String(b.phrase.id),'en'));
}
function renderSprintPage() {
  const page=ui.page, cards=getSprintCards(), selected=sprintPageCards(page,cards);
  const title=NAMES[page], pending=cards.filter(c=>c.state==='sprint').length, learned=cards.filter(c=>c.state==='learned').length;
  const desc=page==='sprint'?'考前精选，默认只看中文。点显示答案核对，背熟再移入已背诵。':page==='learned'?'中英对照复习；忘记的句子随时移回需要背诵。':'全部完整好句；可以按需加入背诵清单。';
  return `<section class="sprint-book">${layoutHeader(title,desc)}
    <div class="sprint-summary" aria-label="背诵数量">
      <button type="button" class="sprint-stat ${page==='sprint'?'current':''}" data-page="sprint">需要背诵 <b>${pending}</b></button>
      <button type="button" class="sprint-stat ${page==='learned'?'current':''}" data-page="learned">已背诵 <b>${learned}</b></button>
      <button type="button" class="sprint-stat ${page==='patterns'?'current':''}" data-page="patterns">全部好句 <b>${cards.length}</b></button>
    </div>
    <div class="sprint-toolbar"><input id="sprintSearch" class="search" type="search" placeholder="搜索中文或英文" aria-label="搜索好句" value="${esc(ui.sprintQueries[page]||'')}"><span id="sprintCount" class="counter" role="status"></span></div>
    ${page==='sprint'?`<div class="sprint-toolbar">${btn(ui.sprintRevealAll?'全部隐藏英文':'全部显示英文','sprint:toggleAll','ghost')}<span class="secondary">答案显隐不影响背诵进度</span></div>`:''}
    <div id="sprintList" class="sprint-list">${sprintRowsHTML(selected,page)}</div>
  </section>`;
}
function sprintRowsHTML(cards,page) {
  const terms=normalizeSearch(ui.sprintQueries[page]||'').split(' ').filter(Boolean);
  const rows=cards.map((card,i)=>({...card,displayRank:i+1})).filter(({phrase})=>
    terms.every(t=>normalizeSearch(phrase.en+' '+phrase.zh).includes(t)));
  if(!rows.length)return '<div class="sprint-empty">'+(terms.length?'没有找到匹配的句子。':page==='sprint'?'待背清单已空，可以去全部好句添加。':page==='learned'?'还没有已背诵的句子。':'暂无好句，请登录同步或导入资料。')+'</div>';
  return rows.map(({phrase,ids,state,displayRank})=>{
    const favorite=ids.some(id=>data.favorites.includes(id));
    const favoriteButton=`<button type="button" class="btn sprint-action ${favorite?'soft':'ghost'}" data-action="sprint:favorite:${esc(phrase.id)}" aria-pressed="${favorite}">${favorite?'★ 已收藏':'☆ 收藏'}</button>`;
    const action=(label,cmd,cls='')=>`<button type="button" class="btn sprint-action ${cls}" data-action="sprint:${cmd}:${esc(phrase.id)}">${label}</button>`;
    const actions=state==='learned'?action('重新背诵','queue','ghost'):state==='sprint'?
      action('已背会','learn','soft'):` ${action('加入待背','queue','ghost')}${action('已背会','learn','soft')}`;
    const status=page==='patterns'&&state!=='other'?`<span class="sprint-status ${state}">${state==='learned'?'已背诵':'需要背诵'}</span>`:'';
    const reveal=page!=='sprint'||ui.sprintRevealAll||ui.sprintRevealed.has(phrase.id);
    const answer=reveal?`<p class="sprint-en" lang="en">${esc(phrase.en)}</p>`:'';
    const revealButton=page==='sprint'&&!ui.sprintRevealAll?action(reveal?'隐藏英文':'显示英文','reveal','ghost'):'';
    return `<article class="sprint-row"><span class="sprint-number">${String(displayRank).padStart(2,'0')}</span>
      <div class="sprint-copy">${page==='sprint'?`<p class="sprint-zh recall-prompt">${esc(phrase.zh)}</p>${answer}`:`${answer}<p class="sprint-zh">${esc(phrase.zh)}</p>`}
        <div class="sprint-actions">${status}${revealButton}${favoriteButton}${actions}</div>
      </div></article>`;
  }).join('');
}
function updateSprintRows() {
  const list=$('#sprintList'), count=$('#sprintCount');
  if(!list||!count)return;
  const cards=sprintPageCards(ui.page);
  list.innerHTML=sprintRowsHTML(cards,ui.page);
  count.textContent=list.querySelectorAll('.sprint-row').length+' 句';
  list.querySelectorAll('[data-action]').forEach(b=>b.onclick=()=>act(b.dataset.action));
}
function attachSprintSearch() {
  const search=$('#sprintSearch');if(!search)return;
  onSearchInput(search,()=>{ui.sprintQueries[ui.page]=search.value;updateSprintRows();});
  $('#sprintCount').textContent=$('#sprintList').querySelectorAll('.sprint-row').length+' 句';
}
function handleSprintAction(action) {
  const [,cmd,...parts]=action.split(':'),id=parts.join(':');
  if(cmd==='toggleAll'){ui.sprintRevealAll=!ui.sprintRevealAll;ui.sprintRevealed.clear();return redrawAtScroll();}
  if(cmd==='reveal'){if(ui.sprintRevealed.has(id))ui.sprintRevealed.delete(id);else ui.sprintRevealed.add(id);return updateSprintRows();}
  if(cmd==='favorite'){
    const card=getSprintCards().find(c=>c.ids.includes(id));
    if(!card)return;
    const favorite=card.ids.some(id=>data.favorites.includes(id));
    data.favorites=favorite?data.favorites.filter(id=>!card.ids.includes(id)):[...data.favorites,card.phrase.id];
    save();updateSprintRows();toast(favorite?'已取消收藏':'已加入我的收藏');return;
  }
  if(!['queue','learn'].includes(cmd))return;
  ui.sprintRevealed.delete(id);
  const card=getSprintCards().find(c=>c.ids.includes(id));
  if(!card)return;
  const hidden=cmd==='learn', previous=priorityRecallMap(data);
  const updatedAt=Math.max(Date.now(),...card.ids.map(id=>(previous[id]?.updatedAt||0)+1));
  // Reuse the old hidden-state map and sync mechanism. Mark duplicate records
  // together so a previously mastered sentence cannot reappear through an alias.
  const next={...previous};
  for(const id of card.ids) next[id]={...previous[id],hidden,updatedAt};
  data.priorityRecall=next;
  save({practiceOnly:true});
  const scroll=window.scrollY;draw();scrollTo(0,scroll);
  toast(hidden?'已移入已背诵':'已加入需要背诵');
}


/* Framework recall: view state is local; mastery reuses merged cloud priorityRecall. */
function redrawAtScroll(){const y=window.scrollY;draw();scrollTo(0,y);}
function frameworkCards(){return FRAMEWORK_GROUPS.flatMap(g=>g.cards);}
function renderFramework(){
  const cards=frameworkCards(), learned=cards.filter(c=>priorityIsHidden(c.id)).length;
  const core=cards.filter(c=>c.tier==='必背'), coreDone=core.filter(c=>priorityIsHidden(c.id)).length;
  const chosen=FRAMEWORK_GROUPS.filter(g=>ui.frameworkGroup==='all'||ui.frameworkGroup===g.id);
  const filtered=c=>ui.frameworkFilter==='all'||(ui.frameworkFilter==='core'&&c.tier==='必背'&&!priorityIsHidden(c.id))||(ui.frameworkFilter==='pending'&&!priorityIsHidden(c.id))||(ui.frameworkFilter==='learned'&&priorityIsHidden(c.id));
  const tab=(label,id,current)=>`<button type="button" class="sprint-stat ${current?'current':''}" data-action="framework:${id}" aria-pressed="${current}">${esc(label)}</button>`;
  const groups=chosen.map(g=>{
    const items=g.cards.filter(filtered);
    if(!items.length)return '';
    return `<section class="framework-group"><h2 class="sectionTitle">${esc(g.title)}</h2><p class="secondary">${esc(g.guide)}</p><small class="secondary">真题对应：${esc(g.years)}</small><div class="sprint-list">${items.map(c=>{
      const reveal=ui.frameworkRevealAll||ui.frameworkRevealed.has(c.id);
      const done=priorityIsHidden(c.id);
      return `<article class="sprint-row framework-row"><span class="sprint-number">${c.tier==='必背'?'★':'○'}</span><div class="sprint-copy"><p class="sprint-zh recall-prompt">${esc(c.zh)}</p>${reveal?`<p class="sprint-en framework-answer" lang="en">${esc(c.en)}</p><p class="secondary framework-note">${esc(c.note)}</p>`:''}<div class="sprint-actions"><span class="sprint-status">${done?'已背诵':c.tier}</span>${!ui.frameworkRevealAll?btn(reveal?'隐藏英文':'显示英文','framework:reveal:'+c.id,'ghost'):''}${btn(done?'重新背诵':'已背会','framework:mark:'+c.id,'soft')}</div></div></article>`;
    }).join('')}</div></section>`;
  }).join('');
  const table=`<details class="framework-audit"><summary>2012—2026 英语一真题分类 · 15年 / 30题</summary><p class="secondary">题型按任务功能归类，回信可能同时包含介绍、建议等；备选类型不等于近15年已考。</p><div class="framework-table-wrap"><table class="framework-table"><thead><tr><th>年份</th><th>大作文</th><th>小作文</th></tr></thead><tbody>${FRAMEWORK_YEARS.map(r=>`<tr>${r.map(v=>`<td>${esc(v)}</td>`).join('')}</tr>`).join('')}</tbody></table></div><p class="secondary">核对资料：${FRAMEWORK_SOURCES.map(([label,url])=>`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)}</a>`).join(' · ')}</p></details>`;
  return `<section class="sprint-book framework-book">${layoutHeader('框架背诵','先记中文写作功能与全文顺序，再回忆英文。方括号为考场替换内容，不背整篇模板。')}
    <div class="framework-overview"><b>必背 ${coreDone}/${core.length}</b><span class="secondary">全部框架 ${learned}/${cards.length} 已掌握</span><progress max="${core.length}" value="${coreDone}" aria-label="必背进度"></progress><p class="secondary">大作文：描述→解读/论证→评论。小作文：目的→完成题干任务→针对性结尾。先背必背，低频备选只查漏补缺。</p></div>
    <div class="sprint-summary">${tab('必背待掌握','filter:core',ui.frameworkFilter==='core')}${tab('全部待背','filter:pending',ui.frameworkFilter==='pending')}${tab('已背诵','filter:learned',ui.frameworkFilter==='learned')}${tab('全部框架','filter:all',ui.frameworkFilter==='all')}</div>
    <div class="sprint-summary framework-tabs">${tab('全部题型','group:all',ui.frameworkGroup==='all')}${FRAMEWORK_GROUPS.map(g=>tab(g.title.split(' · ')[1],'group:'+g.id,ui.frameworkGroup===g.id)).join('')}</div>
    <div class="sprint-toolbar">${btn(ui.frameworkRevealAll?'全部隐藏英文':'全部显示英文','framework:all','ghost')}<span class="secondary">显隐独立，标记掌握才同步</span></div>
    ${groups||'<div class="sprint-empty">此分类已无待背内容，可切换筛选复习。</div>'}${table}</section>`;
}
function handleFrameworkAction(action){
  const [,cmd,id]=action.split(':');
  if(cmd==='filter'&&['core','pending','learned','all'].includes(id)){ui.frameworkFilter=id;ui.frameworkRevealAll=false;ui.frameworkRevealed.clear();}
  else if(cmd==='group'&&(id==='all'||FRAMEWORK_GROUPS.some(g=>g.id===id))){ui.frameworkGroup=id;ui.frameworkRevealAll=false;ui.frameworkRevealed.clear();}
  else if(cmd==='all'){ui.frameworkRevealAll=!ui.frameworkRevealAll;ui.frameworkRevealed.clear();}
  else if((cmd==='reveal'||cmd==='mark')&&frameworkCards().some(c=>c.id===id)){
    if(cmd==='reveal'){if(ui.frameworkRevealed.has(id))ui.frameworkRevealed.delete(id);else ui.frameworkRevealed.add(id);}
    else {const previous=priorityRecallMap(data)[id];const hidden=!priorityIsHidden(id);data.priorityRecall={...priorityRecallMap(data),[id]:{...previous,hidden,updatedAt:Math.max(Date.now(),(previous?.updatedAt||0)+1)}};ui.frameworkRevealed.delete(id);save({practiceOnly:true});toast(hidden?'框架已背会':'框架移回待背');}
  }else return;
  redrawAtScroll();
}

/* Life vocabulary: a public writing vocabulary bank, with private recall state in priorityRecall. */
function lifeVisible() {
  const terms=normalizeSearch(ui.lifeQuery).split(' ').filter(Boolean);
  return LIFE_WORDS.filter(word=>{
    const hidden=priorityIsHidden(word.id);
    if(ui.lifeFilter==='pending'&&hidden || ui.lifeFilter==='hidden'&&!hidden)return false;
    if(ui.lifeTopic&&word.topic!==ui.lifeTopic)return false;
    const haystack=[word.zh,word.en,word.collocation,word.topic].map(normalizeSearch).join(' ');
    return terms.every(term=>haystack.includes(term));
  });
}
function lifeUndoHTML(){
  const undo=ui.lifeUndo;
  return undo?'<div class="priority-undo" role="status"><span>'+(undo.hidden?'已隐藏，可随时恢复。':'已恢复到待背列表。')+'</span>'+priorityButton('撤销','lifeUndo','ghost')+'</div>':'';
}
function renderLifeRow(word){
  const hidden=priorityIsHidden(word.id),lookup=ui.lifeMode==='lookup';
  return '<article class="priority-row life-row"><button type="button" class="priority-row-open" data-action="lifeFocus:'+esc(word.id)+'">'+
    '<span class="priority-rank">#'+word.rank+'</span><span class="priority-row-copy"><span class="priority-card-meta">'+priorityBadge(word)+'<span>'+esc(word.topic)+(hidden?' · 已隐藏':'')+'</span></span>'+
    '<strong>'+esc(word.zh)+'</strong>'+(lookup?'<span class="life-word-en" lang="en">'+esc(word.en)+'</span><small lang="en">'+esc(word.collocation)+'</small>':'<small>点击回忆并查看答案</small>')+'</span><span class="priority-arrow" aria-hidden="true">›</span></button>'+
    priorityButton(hidden?'恢复':'隐藏',(hidden?'lifeRestore:':'lifeHide:')+word.id,hidden?'soft':'ghost')+'</article>';
}
function renderLifeFocus(word,queue){
  const hidden=priorityIsHidden(word.id),index=queue.findIndex(w=>w.id===word.id);
  return '<div class="priority-focus life-focus"><div class="priority-focus-top">'+priorityButton('‹ 返回词表','lifeBack','ghost')+
    '<span class="counter">排名 #'+word.rank+' / '+LIFE_WORDS.length+' · 当前 '+(index+1)+'/'+queue.length+'</span></div>'+lifeUndoHTML()+
    '<article class="priority-focus-card"><div class="priority-card-meta">'+priorityBadge(word)+'<span>'+esc(word.topic)+'</span>'+(hidden?'<span>已隐藏</span>':'')+'</div>'+
    '<p class="priority-instruction">先看中文，在心里拼写或尝试默写英文。</p><h1 class="priority-question" tabindex="-1">'+esc(word.zh)+'</h1>'+
    (ui.lifeReveal?'<div class="priority-answer"><div class="priority-answer-field"><span>英文表达</span><p lang="en">'+esc(word.en)+'</p></div>'+
      '<div class="priority-answer-field"><span>写作搭配</span><p lang="en">'+esc(word.collocation)+'</p></div></div>':'<div class="priority-blank">主动回忆后，再揭晓英文。</div>')+'</article>'+
    '<div class="priority-focus-actions"><div class="priority-focus-main">'+priorityButton(ui.lifeReveal?'收起答案':'揭晓英文','lifeReveal',ui.lifeReveal?'soft':'primary')+
    priorityButton(hidden?'恢复到待背':'背会了 · 隐藏',(hidden?'lifeRestore:':'lifeHide:')+word.id,ui.lifeReveal?'primary':'soft')+
    '</div><div class="priority-focus-nav">'+priorityButton('‹ 上一词','lifeMove:-1','ghost',index<=0)+'<span class="secondary">不熟不必隐藏</span>'+
    priorityButton('下一词 ›','lifeMove:1','ghost',index>=queue.length-1)+'</div></div></div>';
}
function renderLife(){
  const queue=lifeVisible(),current=queue.find(word=>word.id===ui.lifeFocusId);
  if(current)return renderLifeFocus(current,queue);
  ui.lifeFocusId=null;ui.lifeReveal=false;
  const total=LIFE_WORDS.length,hidden=LIFE_WORDS.filter(word=>priorityIsHidden(word.id)).length,pending=total-hidden;
  const tab=(id,label,count)=>'<button type="button" data-action="lifeFilter:'+id+'" class="'+(ui.lifeFilter===id?'on':'')+'" aria-pressed="'+(ui.lifeFilter===id)+'">'+label+' <b>'+count+'</b></button>';
  const mode=(id,label)=>'<button type="button" data-action="lifeMode:'+id+'" class="'+(ui.lifeMode===id?'on':'')+'" aria-pressed="'+(ui.lifeMode===id)+'">'+label+'</button>';
  const topics=['',...LIFE_TOPICS].map(topic=>'<option value="'+esc(topic)+'"'+(ui.lifeTopic===topic?' selected':'')+'>'+esc(topic||'全部主题')+'</option>').join('');
  return '<div class="priority-page life-page">'+layoutHeader('生活用词','解决作文中“知道中文，却写不出英文”的问题。')+
    '<div class="priority-mode seg" role="group" aria-label="生活用词学习方式">'+mode('recall','优先背诵')+mode('lookup','词汇查阅')+'</div>'+
    '<section class="priority-summary"><div class="priority-summary-top"><div><div class="priority-kicker">当前待背</div><div class="priority-number">'+pending+'<small> / '+total+' 词</small></div></div>'+
    priorityButton('从最高优先开始','lifeStart','primary',!LIFE_WORDS.some(w=>!priorityIsHidden(w.id)&&(!ui.lifeTopic||w.topic===ui.lifeTopic)))+
    '</div><progress class="priority-progress" value="'+hidden+'" max="'+total+'" aria-label="已隐藏词汇进度"></progress>'+
    '<p class="secondary">已隐藏 '+hidden+' 词 · 背熟后隐藏，忘了随时恢复。所有进度与账号同步。</p></section>'+lifeUndoHTML()+
    '<div class="priority-controls"><div class="seg priority-filters" role="group" aria-label="词汇隐藏状态">'+tab('pending','待背',pending)+tab('hidden','已隐藏',hidden)+tab('all','全部',total)+'</div>'+
    '<div class="life-search"><input id="lifeSearch" class="search" type="search" placeholder="搜索中文、英文或搭配" aria-label="搜索生活用词" value="'+esc(ui.lifeQuery)+'">'+
    '<select id="lifeTopic" class="select" aria-label="词汇主题">'+topics+'</select></div></div>'+
    '<div class="priority-list-heading"><span id="lifeCount" class="counter" role="status"></span><details><summary>排序依据</summary><p>根据作文实用性与原词表重点排序。各主题前五项必背、接着五项优先，其余拓展；同级交错排列，排名不随隐藏变化。不是考频统计或押题。</p></details></div><div id="lifeList"></div></div>';
}
function updateLifeList(){
  const list=$('#lifeList');if(!list)return;
  const visible=lifeVisible();
  $('#lifeCount').textContent=visible.length+' 词 · 优先级从高到低';
  list.innerHTML=visible.length?'<div class="priority-list">'+visible.map(renderLifeRow).join('')+'</div>':
    '<div class="empty"><strong>'+(ui.lifeQuery?'没有匹配的词汇':ui.lifeFilter==='hidden'?'当前没有隐藏词汇':'当前范围没有待背词汇')+'</strong><p>试试其他关键词、主题，或切换隐藏状态。</p></div>';
  list.querySelectorAll('[data-action]').forEach(e=>e.onclick=()=>act(e.dataset.action));
}
function attachLife(){
  const search=$('#lifeSearch'),topic=$('#lifeTopic');
  if(search)onSearchInput(search,()=>{ui.lifeQuery=search.value;updateLifeList()});
  if(topic)topic.onchange=()=>{ui.lifeTopic=topic.value;draw()};
}
function lifeFocus(id,reveal=ui.lifeMode==='lookup'){
  if(!LIFE_WORD_BY_ID.has(id))return;
  ui.lifeFocusId=id;ui.lifeReveal=reveal;draw();scrollTo(0,0);$('.priority-question')?.focus({preventScroll:true});
}
function handleLifeAction(action){
  const [command,...parts]=action.split(':'),value=parts.join(':');
  if(command==='lifeMode'){
    ui.lifeMode=value==='lookup'?'lookup':'recall';ui.lifeFilter=ui.lifeMode==='lookup'?'all':'pending';ui.lifeFocusId=null;ui.lifeReveal=false;return draw();
  }
  if(command==='lifeFilter'){
    ui.lifeFilter=['pending','hidden','all'].includes(value)?value:'pending';ui.lifeFocusId=null;return draw();
  }
  if(command==='lifeStart'){
    ui.lifeMode='recall';ui.lifeFilter='pending';ui.lifeQuery='';const first=lifeVisible()[0];return first?lifeFocus(first.id,false):draw();
  }
  if(command==='lifeFocus')return lifeFocus(value);
  if(command==='lifeBack'){ui.lifeFocusId=null;ui.lifeReveal=false;draw();return scrollTo(0,0)}
  if(command==='lifeReveal'){ui.lifeReveal=!ui.lifeReveal;return draw()}
  if(command==='lifeMove'){
    const queue=lifeVisible(),index=queue.findIndex(word=>word.id===ui.lifeFocusId),next=queue[index+Number(value)];
    if(index>=0&&next)return lifeFocus(next.id,ui.lifeMode==='lookup');
    return;
  }
  if(command==='lifeUndo'){
    const undo=ui.lifeUndo;if(!undo)return;
    setPriorityHidden(undo.id,!undo.hidden);ui.lifeUndo=null;return draw();
  }
  if(command==='lifeHide'||command==='lifeRestore'){
    const hidden=command==='lifeHide',before=lifeVisible(),index=before.findIndex(word=>word.id===value);
    if(!LIFE_WORD_BY_ID.has(value)||!setPriorityHidden(value,hidden))return;
    ui.lifeUndo={id:value,hidden};
    if(ui.lifeFocusId===value){
      const next=lifeVisible().filter(word=>word.id!==value);
      ui.lifeFocusId=before.slice(index+1).find(w=>next.some(n=>n.id===w.id))?.id||next[0]?.id||null;
      ui.lifeReveal=ui.lifeMode==='lookup';draw();return scrollTo(0,0);
    }
    const scroll=window.scrollY;draw();scrollTo(0,scroll);
  }
}

function renderPatterns() {
  if (ui.patternMode === 'priority') return renderPriorityPage();
  return `<div class="recall-bank patterns-page">
    ${layoutHeader('万能句型', '先记句型骨架，再把例句里的场景换成自己的题目。')}
    ${renderPatternMode()}
    <div class="toolbar pattern-filters">
      <input id="patternSearch" class="search" type="search" aria-label="搜索万能句型" placeholder="搜索中文或英文" value="${esc(ui.patternQuery)}">
      <select id="patternFormat" class="select" aria-label="写作题型"></select>
      <select id="patternSection" class="select" aria-label="段落位置"></select>
    </div>
    <div class="actions pattern-actions">
      <button type="button" class="btn primary" data-action="patternAll">背当前分类</button>
      <button type="button" class="btn" data-action="patternPriority">只背重点</button>
      <span id="patternCount" class="counter" role="status"></span>
    </div>
    <p id="patternPriorityHint" class="secondary"></p>
    <div id="patternResults"></div>
  </div>`;
}

function updatePatterns() {
  const patterns = getPatterns();
  const formats = patterns.map(card => card.format);
  const sections = patterns.map(card => card.section);
  const formatPicker = $('#patternFormat');
  const sectionPicker = $('#patternSection');
  if (ui.patternFormat && !formats.some(value => (value || 'unclassified') === ui.patternFormat)) ui.patternFormat = '';
  if (ui.patternSection && !sections.some(value => (value || 'unclassified') === ui.patternSection)) ui.patternSection = '';
  formatPicker.innerHTML = patternOptions(SENTENCE_FORMATS, formats, ui.patternFormat, '全部题型', '题型待标注');
  sectionPicker.innerHTML = patternOptions(SENTENCE_SECTIONS, sections, ui.patternSection, '全部段落', '段落待标注');
  const visible = visiblePatterns(patterns);
  const marked = patterns.some(({phrase}) => phrase.study?.core === true);
  $('[data-action="patternAll"]').disabled = !visible.length;
  $('[data-action="patternPriority"]').disabled = !visible.some(card => isPriorityPattern(card, marked));
  $('#patternCount').textContent = `${visible.length} / ${patterns.length} 句`;
  $('#patternPriorityHint').textContent = patterns.length && !marked ? '没有标注重点时，优先背尚未标为熟练的句子。' : '';
  $('#patternResults').innerHTML = !patterns.length
    ? empty('暂无万能句型', '登录同步或导入包含「通用句型」的学习资料后，即可在这里查看。')
    : visible.length ? `<div class="phraseList pattern-list">${visible.map(renderPatternCard).join('')}</div>`
      : '<div class="empty"><strong>暂无匹配的句型</strong><p>试试更短的关键词，或切换题型和段落。</p></div>';
}

function attachPatternFilters() {
  const search = $('#patternSearch');
  onSearchInput(search, () => {
    if (ui.patternQuery === search.value) return;
    ui.patternQuery = search.value;
    updatePatterns();
  });
  for (const key of ['patternFormat', 'patternSection']) {
    const picker = $('#' + key);
    picker.onchange = () => {
      ui[key] = picker.value;
      updatePatterns();
    };
  }
  $('#patternResults').onclick = event => {
    const button = event.target.closest('[data-pattern-one]');
    if (button) startPatternStudy('patternOne', button.dataset.patternOne);
  };
}

function startPatternStudy(action, id) {
  const patterns = getPatterns();
  let cards = visiblePatterns(patterns);
  const priority = action === 'patternPriority';
  if (priority) {
    const marked = patterns.some(({phrase}) => phrase.study?.core === true);
    cards = cards.filter(card => isPriorityPattern(card, marked));
  } else if (action === 'patternOne') {
    cards = cards.filter(({phrase}) => phrase.id === id);
  }
  const title = ['万能句型', ui.patternFormat && patternLabel(SENTENCE_FORMATS, ui.patternFormat, ''),
    ui.patternSection && patternLabel(SENTENCE_SECTIONS, ui.patternSection, ''), priority && '重点']
    .filter(Boolean).map(part => part === 'unclassified' ? '待标注' : part).join(' · ');
  startStudy(cards.map(({phrase}) => phrase.id), {title, returnPage:'patterns'});
}

function getPhraseResults({phraseQuery = ui.phraseQuery, phraseFilter = ui.phraseFilter, onlyFavorites = ui.onlyFavorites} = {}) {
  const query = normalizeSearch(phraseQuery);
  const favoriteIds = new Set(data.favorites);
  const favoriteMatches = phrase => !onlyFavorites || favoriteIds.has(phrase.id);
  const equivalentTerms = new Set();
  const groups = [];

  const includeBuiltins = ['all', 'expressions'].includes(phraseFilter);
  if (query || (includeBuiltins && onlyFavorites)) {
    for (const concept of writingConcepts) {
      const exactConcept = concept.terms.includes(query);
      const conceptMatches = query && concept.terms.some(term => term.includes(query));
      if (exactConcept) concept.terms.forEach(term => equivalentTerms.add(term));

      for (const group of concept.groups) {
        const exactGroup = group.terms.includes(query);
        if (exactConcept || exactGroup) {
          group.terms.forEach(term => equivalentTerms.add(term));
          group.phrases.forEach(p => equivalentTerms.add(normalizeSearch(p.en)));
        }
        if (!includeBuiltins) continue;
        const groupMatches = conceptMatches || (query && group.terms.some(term => term.includes(query)));
        const phrases = group.phrases.filter(p => favoriteMatches(p) &&
          (!query || groupMatches || [p.en, p.zh].some(text => normalizeSearch(text).includes(query))));
        if (phrases.length) groups.push({ label: group.label, phrases, rank:exactConcept || exactGroup ? 0 : 1 });
      }
    }
  }
  groups.sort((a, b) => a.rank - b.rank);

  const chineseEquivalents = [...equivalentTerms].filter(term => /\p{Script=Han}/u.test(term));
  const imported = [];
  for (const phrase of data.phrases) {
    if (!phrase?.en || !favoriteMatches(phrase)) continue;
    if (phraseFilter === 'sentences' && !isSentenceMaterial(phrase)) continue;
    if (phraseFilter === 'expressions' && isSentenceMaterial(phrase)) continue;
    if (!['all', 'sentences', 'expressions'].includes(phraseFilter) &&
        phraseFilter !== phrase.category && phraseFilter !== phrase.topic) continue;
    if (!query) {
      imported.push({ phrase, rank: 0 });
      continue;
    }
    const meanings = [phrase.en, phrase.zh, phrase.base].map(normalizeSearch);
    if (meanings.includes(query)) imported.push({ phrase, rank: 0 });
    else if (meanings.some(text => text.includes(query))) imported.push({ phrase, rank: 1 });
    else if (meanings.some(text => equivalentTerms.has(text) || chineseEquivalents.some(term => text.includes(term)))) {
      imported.push({ phrase, rank: 2 });
    }
    else if ([phrase.example, phrase.origin, phrase.topic, phrase.category].some(text => normalizeSearch(text).includes(query))) {
      imported.push({ phrase, rank: 3 });
    }
  }
  imported.sort((a, b) => a.rank - b.rank);
  return { groups, imported: imported.map(({ phrase }) => phrase) };
}

function renderPhrases() {
  return `
    <h1 class="pageTitle">替换表达</h1>
    <p class="sub">输入想表达的中文或要替换的英文，按语境挑词，直接复制到作文里。</p>
    <div class="toolbar expression-search" role="search" aria-label="查找写作表达">
      <input id="phraseSearch" class="search" type="search" aria-label="中文意思或英文表达"
        value="${esc(ui.phraseQuery)}" placeholder="例如：提高、缺乏、important" autocomplete="off" enterkeyhint="search">
      <select id="phraseFilter" class="select" aria-label="素材类型或主题">
        ${[['expressions','单词短语'],['all','全部素材'],['sentences','作文句子']].map(([value,label]) =>
          `<option value="${value}" ${ui.phraseFilter === value ? 'selected' : ''}>${label}</option>`).join('')}
        <optgroup label="我的素材">
          ${['高分句', '高级词组', '高级词汇', '科技', '图表描述', '小作文'].map(label =>
            `<option value="${label}" ${ui.phraseFilter === label ? 'selected' : ''}>${label}</option>`).join('')}
        </optgroup>
      </select>
      <button type="button" id="phraseFavorites" class="btn" aria-pressed="${ui.onlyFavorites}">只看收藏</button>
    </div>
    <div class="actions expression-suggestions" aria-label="常用查询">
      ${['提高', '减少', '促进', '重要', '导致', '解决', '占比', '缺乏', '实施', '显著'].map(query =>
        `<button type="button" class="btn soft" data-phrase-query="${query}">${query}</button>`).join('')}
    </div>
    <p class="counter expression-count" id="phraseCount" role="status"></p>
    <div id="phraseResults"></div>`;
}

function updatePhraseResults() {
  const { groups, imported } = getPhraseResults();
  const total = groups.reduce((count, group) => count + group.phrases.length, imported.length);
  const count = $('#phraseCount');
  const summary = `找到 ${total} 条表达`;
  if (count.textContent !== summary) count.textContent = summary;

  if (!total) {
    const message = ui.phraseQuery.trim() || ui.onlyFavorites
      ? '试试更短的关键词，或调整素材筛选。'
      : '可以从「提高」等常用查询开始，也可以导入自己的素材。';
    $('#phraseResults').innerHTML = `<div class="empty"><strong>暂无匹配的表达</strong><p>${message}</p>
      <button type="button" class="btn" data-phrase-import>导入素材</button></div>`;
    return;
  }

  $('#phraseResults').innerHTML = `
    ${groups.map(({ label, phrases }) => `<section class="expression-group">
      <h2 class="sectionTitle">${esc(label)}</h2><div class="phraseList">${phrases.map(phraseHTML).join('')}</div>
    </section>`).join('')}
    ${imported.length ? `<section class="expression-group">
      <h2 class="sectionTitle">我的素材</h2>
      <div class="phraseList">${imported.slice(0, ui.phraseLimit).map(phraseHTML).join('')}</div>
      ${imported.length > ui.phraseLimit ? '<button type="button" class="btn expression-more" data-phrase-more>显示更多素材</button>' : ''}
    </section>` : ''}`;
}

function onSearchInput(input, applyQuery) {
  let composing = false;
  // Replacing the input during composition dismisses the IME candidate list.
  input.addEventListener('compositionstart', () => { composing = true; });
  input.addEventListener('compositionend', () => {
    composing = false;
    applyQuery();
  });
  input.addEventListener('input', event => {
    if (!composing && !event.isComposing) applyQuery();
  });
}

function attachPhraseSearch() {
  const input = $('#phraseSearch');
  function applyQuery() {
    if (ui.phraseQuery === input.value) return;
    ui.phraseQuery = input.value;
    ui.phraseLimit = PHRASE_PAGE_SIZE;
    updatePhraseResults();
  }
  onSearchInput(input, applyQuery);
  $('#phraseFilter').onchange = event => {
    ui.phraseFilter = event.target.value;
    ui.phraseLimit = PHRASE_PAGE_SIZE;
    updatePhraseResults();
  };
  $('#phraseFavorites').onclick = event => {
    ui.onlyFavorites = !ui.onlyFavorites;
    event.currentTarget.setAttribute('aria-pressed', ui.onlyFavorites);
    ui.phraseLimit = PHRASE_PAGE_SIZE;
    updatePhraseResults();
  };
  document.querySelectorAll('[data-phrase-query]').forEach(button => {
    button.onclick = () => {
      input.value = button.dataset.phraseQuery;
      applyQuery();
    };
  });
}

function phraseHTML(phrase) {
  const isFavorite = data.favorites.includes(phrase.id);
  const practice = ui.page === 'sentences' && isSentenceMaterial(phrase);
  const last = practice && data.reviews[phrase.id]?.last;
  const actions = `<div class="actions phrase-actions">
    ${practice ? btn('背这句','recallOne:' + phrase.id,'ghost') : '<button type="button" class="btn" data-copy-phrase>复制</button>'}
    ${phrase.id ? `<button type="button" class="fav ${isFavorite ? 'on' : ''}" data-fav="${esc(phrase.id)}"
      aria-label="收藏" aria-pressed="${isFavorite}" title="收藏">${isFavorite ? '★' : '☆'}</button>` : ''}
  </div>`;
  return `<article class="phrase${practice ? ' recall-phrase' : ''}">
    <div class="phrase-content">
      ${practice && phrase.study?.core === true ? '<span class="recall-priority">优先背</span>' : ''}
      <b lang="en">${esc(phrase.en)}</b>
      ${phrase.zh ? `<p>${esc(phrase.zh)}</p>` : ''}
      ${phrase.example ? `<p class="phrase-example" lang="en">${esc(phrase.example)}</p>` : ''}
      ${practice && phrase.study?.note ? `<p class="recall-note">${esc(phrase.study.note)}</p>` : ''}
      ${phrase.origin ? `<small>${esc(phrase.origin)}${practice && phrase.study?.adaptation ? ` · ${esc(phrase.study.adaptation)}` : ''}</small>` : ''}
    </div>
    ${practice ? `<div class="recall-card-controls">
      <label class="recall-check">
        <input type="checkbox" data-recall-select="${esc(phrase.id)}" ${ui.studySelection.has(phrase.id) ? 'checked' : ''}>
        选入背诵
      </label>
      <label class="recall-level">
        熟练度
        <select class="select" data-recall-level="${esc(phrase.id)}">
          <option value="" disabled ${STUDY_LEVELS.some(level => level.id === last) ? '' : 'selected'}>未标记</option>
          ${STUDY_LEVELS.map(level => `<option value="${level.id}" ${level.id === last ? 'selected' : ''}>${level.label}</option>`).join('')}
        </select>
      </label>
      ${actions}
    </div>` : actions}
  </article>`;
}

async function copyPhrase(english) {
  try {
    await navigator.clipboard.writeText(english.textContent);
    toast('已复制英文表达');
  } catch {
    const range = document.createRange();
    range.selectNodeContents(english);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    toast('已选中英文表达，请手动复制');
  }
}

$('#app').addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  if (button.hasAttribute('data-copy-phrase')) {
    copyPhrase(button.closest('.phrase').querySelector('b'));
  } else if (button.hasAttribute('data-fav')) {
    const id = button.dataset.fav;
    const isFavorite = data.favorites.includes(id);
    data.favorites = isFavorite ? data.favorites.filter(value => value !== id) : [...data.favorites, id];
    save();
    if (ui.page === 'favorites' || ui.onlyFavorites) draw();
    else {
      button.classList.toggle('on', !isFavorite);
      button.setAttribute('aria-pressed', !isFavorite);
      button.textContent = isFavorite ? '☆' : '★';
    }
  } else if (button.hasAttribute('data-phrase-more')) {
    const firstNewPhrase = ui.phraseLimit;
    ui.phraseLimit += PHRASE_PAGE_SIZE;
    updatePhraseResults();
    $('#phraseResults .expression-group:last-child').querySelectorAll('[data-copy-phrase]')[firstNewPhrase]?.focus();
  } else if (button.hasAttribute('data-phrase-import')) {
    $('#importFile').click();
  }
});

$('#app').addEventListener('change', event => {
  const control = event.target;
  if (control.id === 'historyDate' && ui.page === 'history') {
    if (control.value && !control.validity.valid) return;
    historyDate = control.value;
    setHistoryFilter(historyDate ? 'date' : '0');
    $('#historyDate').focus({preventScroll:true});
    return;
  }
  if (ui.page !== 'sentences') return;
  if (control.id === 'recallFormatPicker') {
    handleRecallAction('recallFormat:' + control.value);
  } else if (control.matches('[data-recall-select]')) {
    const id = control.dataset.recallSelect;
    if (control.checked) ui.studySelection.add(id);
    else ui.studySelection.delete(id);
    draw();
    const replacement = document.querySelector(`[data-recall-select="${CSS.escape(id)}"]`) ||
      $('[data-action="recallToggleSelection"]');
    replacement?.focus({preventScroll:true});
  } else if (control.matches('[data-recall-level]')) {
    const phrase = data.phrases.find(item => item?.id === control.dataset.recallLevel && isSentenceMaterial(item));
    markStudyLevel(phrase, control.value);
  }
});

function renderFavorites() {
  const list = [...data.phrases, ...builtinPhrases].filter(p => data.favorites.includes(p?.id));
  return `
    <h1 class="pageTitle">我的收藏</h1>
    <div class="toolbar">
      ${btn('查找更多表达', 'toPhrases', 'primary')}
      ${list.some(isSentenceMaterial) ? btn('背诵收藏的好句', 'studyFavorites') : ''}
    </div>
    ${list.length ? `<div class="phraseList">${list.map(phraseHTML).join('')}</div>`
      : '<div class="empty"><strong>还没有收藏</strong><p>在表达旁点击星标即可收藏。</p></div>'}`;
}
function activeStudyCards(ids = ui.studyList) {
  const byId = new Map(data.phrases.filter(isSentenceMaterial).map(phrase => [phrase.id, phrase]));
  return Array.from(ids, id => byId.get(id)).filter(Boolean);
}

function markStudyLevel(phrase, id) {
  const level = STUDY_LEVELS.find(item => item.id === id);
  if (!phrase || !level) return false;
  recordReview(phrase.id, id);
  toast(`已标记为${level.label}`);
  return true;
}

function renderStudySummary(cards) {
  const remaining = cards.filter(phrase => ui.studyResults.get(phrase.id) !== 'known').length;
  return `<div class="recall-session recall-summary"><h1 class="pageTitle" id="study-summary" tabindex="-1">本轮完成</h1>
    <p class="sub">${esc(ui.studyTitle)} · 已练 ${cards.length} 句</p>
    <div class="recall-panel">
      <dl class="challenge-counts">
        ${STUDY_LEVELS.map(level => `<div><dt>${level.label}</dt><dd>${cards.filter(phrase => ui.studyResults.get(phrase.id) === level.id).length}</dd></div>`).join('')}
      </dl>
      <div class="actions">
        ${remaining ? btn(`重练未熟的 ${remaining} 句`, 'retryStudy', 'primary') : ''}
        ${btn(ui.studyReturn === 'home' ? '返回首页' : `返回${NAMES[ui.studyReturn]}`, 'endStudy')}
        ${btn('查看背诵记录', 'historyToday', 'ghost')}
      </div>
    </div></div>`;
}

function renderStudy() {
  const cards = activeStudyCards();
  const exit = btn('← 退出背诵', 'endStudy', 'ghost');
  if (!cards.length) return exit + '<p class="sub">这组暂时没有可背的句子。</p>';
  if (cards.every(phrase => ui.studyResults.has(phrase.id))) return renderStudySummary(cards);
  ui.studyIndex = Math.min(ui.studyIndex, cards.length - 1);
  const phrase = cards[ui.studyIndex];
  const last = STUDY_LEVELS.find(level => level.id === data.reviews[phrase.id]?.last);
  const frame = ui.studyReturn === 'patterns' ? patternDetails(phrase).frame : '';
  return `<div class="recall-session">${exit}
    <h1 class="pageTitle" tabindex="-1">${esc(ui.studyTitle)}</h1>
    <div class="recall-panel">
      <div class="panelTitle"><span class="secondary">${esc(phrase.origin)}</span><span class="counter">${ui.studyIndex + 1} / ${cards.length}</span></div>
      <progress class="recall-progress" aria-label="本轮标记进度" value="${ui.studyResults.size}" max="${cards.length}"></progress>
      <div class="studyCard">
        <p class="study-instruction">${esc(phrase.study?.use || '中译英')}</p>
        <p class="question" tabindex="-1">${esc(phrase.zh || '这句暂时没有中文提示。')}</p>
        ${ui.reveal ? `<div class="answer" lang="en" tabindex="-1">${esc(phrase.en)}</div>${frame && frame !== phrase.en ? `<p class="recall-note" lang="en">${esc(frame)}</p>` : ''}${phrase.study?.note ? `<p class="recall-note">${esc(phrase.study.note)}</p>` : ''}` : btn('查看英文答案','reveal','primary')}
      </div>
      ${ui.reveal ? `<div class="actions recall-grade" role="group" aria-label="标记当前句的熟练度">
        ${STUDY_LEVELS.map(level => `<button type="button" class="btn" data-action="mark:${level.id}"
          aria-pressed="${level.id === last?.id}">${level.label}</button>`).join('')}
      </div>` : ''}
      <details class="recall-typing" ${ui.typed ? 'open' : ''}>
        <summary>试着默写（可选）</summary>
        <div class="field"><textarea id="typing" aria-label="试着默写（可选）">${esc(ui.typed)}</textarea></div>
      </details>
      <div class="actions recall-navigation">${btn('← 上一句','prev')}${btn('下一句 →','next')}</div>
      ${last ? `<p class="secondary recall-last">上次标记为${last.label}</p>` : ''}
    </div></div>`;
}
function renderSettings(){return `${layoutHeader('账号与同步','只需要邮箱登录；网站自动连接云端，背诵记录自动保存。')}<div class="settingsGrid"><div class="panel"><div class="panelTitle"><h2>邮箱登录与自动同步</h2></div><p class="sub">${user?'已登录：'+esc(user.email||'当前账号'):'使用同一邮箱登录 iPad、iPhone 和 Mac，作文和背诵进度自动同步。'}</p><div class="notice" id="cloudSyncNotice" role="status">${esc(cloudNotice())}</div>${!user?`<div class="field"><label>邮箱（接收登录链接）</label><input id="supEmail" type="email" placeholder="your@email.com" autocomplete="email"/></div><div class="actions">${btn('发送邮箱登录链接','sendMagic','primary')}${btn('重新连接','connectCloud')}</div>`:`<div class="actions">${btn('立即同步','uploadCloud','primary')}${btn('从云端重新载入','downloadCloud')}${btn('退出登录','signOut')}</div>`}<p class="secondary">修改作文或标记背诵结果后会自动上传。不要同时在多台设备离线编辑同一份内容。</p></div><div class="panel"><div class="panelTitle"><h2>个人资料与备份</h2></div><p class="sub">即使云端正常，建议偶尔导出备份。</p><div class="actions">${btn('导入私人学习资料','import','soft')}${btn('导出完整备份','export')}${btn('导出历史恢复备份','exportRecovery','ghost')}</div><div class="notice warn">请勿把私人作文或 JSON 备份上传到公开 GitHub 仓库。</div></div></div>`}

function attach() {
  document.querySelectorAll('[data-page]').forEach(element => element.onclick = () => {
    ui.essay = null;
    showPage(element.dataset.page);
  });
  document.querySelectorAll('[data-action]').forEach(element => element.onclick = () => act(element.dataset.action));
  document.querySelectorAll('[data-essay]').forEach(element => element.onclick = () => {
    ui.essay = element.dataset.essay;
    ui.variant = 'final';
    ui.shown = {};
    ui.readMode = 'en';
    showPage('essays');
  });
  document.querySelectorAll('[data-variant]').forEach(element => element.onclick = () => {
    ui.variant = element.dataset.variant;
    ui.shown = {};
    draw();
  });
  document.querySelectorAll('[data-readmode]').forEach(element => element.onclick = () => {
    ui.readMode = element.dataset.readmode;
    draw();
  });
  document.querySelectorAll('[data-essayfilter]').forEach(element => element.onclick = () => {
    ui.essayFilter = element.dataset.essayfilter;
    draw();
  });
  const typing = $('#typing');
  if (typing) typing.oninput = event => {
    ui.typed = event.target.value;
    queueRoundTyping();
  };
  const challengeTyping = $('#challenge-typing');
  if (challengeTyping) challengeTyping.oninput = event => {
    ui.challenge.typed = event.target.value;
    queueRoundTyping();
  };
}

const STUDY_RETURN_PAGES = ['home', 'sentences', 'patterns', 'phrases', 'favorites'];
let roundTypingTimer;

function newestCheckpoint(first, second) {
  const a = first.practiceCheckpoint;
  const b = second.practiceCheckpoint;
  if (!Number.isFinite(a?.savedAt)) return Number.isFinite(b?.savedAt) ? b : undefined;
  return Number.isFinite(b?.savedAt) && b.savedAt >= a.savedAt ? b : a;
}

function activeRoundSnapshot() {
  if (ui.page === 'study') {
    const cards = activeStudyCards();
    const current = cards[ui.studyIndex];
    if (!current || cards.every(phrase => ui.studyResults.has(phrase.id))) return null;
    return {
      kind:'study', ids:cards.map(phrase => phrase.id), cursor:current.id,
      results:[...ui.studyResults], title:ui.studyTitle, returnPage:ui.studyReturn,
      typed:ui.typed, revealed:ui.reveal, prompt:[current.en, current.zh ?? ''],
    };
  }
  const round = ui.challenge;
  if (ui.page !== 'challenge' || !round || round.index >= round.phrases.length) return null;
  const current = round.phrases[round.index];
  return {
    kind:'challenge', ids:round.phrases.map(phrase => phrase.id), cursor:current.id,
    retry:round.retry.map(phrase => phrase.id), typed:round.typed, revealed:round.revealed,
    prompt:[current.en, current.zh ?? ''],
  };
}

function updateRoundCheckpoint() {
  clearTimeout(roundTypingTimer);
  roundTypingTimer = undefined;
  const round = activeRoundSnapshot();
  if (sameSnapshot(round, data.practiceCheckpoint?.round ?? null)) return false;
  data.practiceCheckpoint = {
    savedAt:Math.max(Date.now(), (data.practiceCheckpoint?.savedAt || 0) + 1), round,
  };
  return true;
}

function saveRoundCheckpoint() {
  if (updateRoundCheckpoint()) save({practiceOnly:true});
}

function queueRoundTyping() {
  clearTimeout(roundTypingTimer);
  roundTypingTimer = setTimeout(saveRoundCheckpoint, 350);
}

function flushRoundTyping() {
  if (roundTypingTimer) saveRoundCheckpoint();
}

function resumableRound() {
  const state = data.practiceCheckpoint?.round;
  if (!state || !Array.isArray(state.ids) || !['study', 'challenge'].includes(state.kind)) return null;
  const cards = activeStudyCards(new Set(state.ids));
  const ids = new Set(cards.map(phrase => phrase.id));
  const results = new Map();
  for (const pair of Array.isArray(state.results) ? state.results : []) {
    if (Array.isArray(pair) && ids.has(pair[0]) && STUDY_LEVEL_LABELS.has(pair[1])) results.set(pair[0], pair[1]);
  }
  const from = state.ids.indexOf(state.cursor);
  const target = state.ids.slice(Math.max(0, from)).find(id => ids.has(id));
  const index = state.kind === 'challenge' || ids.has(state.cursor)
    ? cards.findIndex(phrase => phrase.id === target)
    : cards.findIndex(phrase => !results.has(phrase.id));
  if (index < 0 || (state.kind === 'study' && cards.every(phrase => results.has(phrase.id)))) return null;
  const current = cards[index];
  const samePrompt = current.id === state.cursor && current.en === state.prompt?.[0] &&
    (current.zh ?? '') === state.prompt?.[1];
  return {
    kind:state.kind, cards, index, results,
    retry:cards.slice(0, index).filter(phrase => Array.isArray(state.retry) && state.retry.includes(phrase.id)),
    title:state.kind === 'challenge' ? '随机默写' : typeof state.title === 'string' && state.title || '好句背诵',
    returnPage:STUDY_RETURN_PAGES.includes(state.returnPage) ? state.returnPage : 'home',
    typed:samePrompt && typeof state.typed === 'string' ? state.typed : '',
    revealed:samePrompt && state.revealed === true,
  };
}

function renderRoundResume() {
  const round = resumableRound();
  if (!round) return '';
  const unit = round.kind === 'challenge' ? '题' : '句';
  return `<section class="resume-round" aria-labelledby="resume-round-heading">
    <div><h2 class="sectionTitle" id="resume-round-heading">继续上次背诵</h2>
      <p class="secondary">${esc(round.title)} · 已练 ${round.kind === 'challenge' ? round.index : round.results.size} / ${round.cards.length} ${unit}</p></div>
    ${btn(`继续第 ${round.index + 1} ${unit}`, 'resumeRound', 'primary')}
  </section>`;
}

function resumeRound() {
  const round = resumableRound();
  if (!round) return draw();
  if (round.kind === 'challenge') {
    ui.challenge = {phrases:round.cards, index:round.index, retry:round.retry, typed:round.typed, revealed:round.revealed};
    showPage('challenge');
  } else {
    ui.studyList = round.cards.map(phrase => phrase.id);
    ui.studyResults = round.results;
    ui.studyTitle = round.title;
    ui.studyReturn = round.returnPage;
    ui.studyIndex = round.index;
    ui.typed = round.typed;
    ui.reveal = round.revealed;
    showPage('study');
  }
  $('#app h1')?.focus({preventScroll:true});
}

function startStudy(ids, {title='好句背诵', returnPage='phrases'} = {}) {
  if (!ids.length) return toast('请先选择至少一句');
  ui.studyList = ids;
  ui.studyResults.clear();
  ui.studyIndex = 0;
  ui.studyTitle = title;
  ui.studyReturn = returnPage;
  ui.reveal = false;
  ui.typed = '';
  showPage('study');
  saveRoundCheckpoint();
  $('#app h1')?.focus({preventScroll:true});
}

function moveStudy(step) {
  const count = activeStudyCards().length;
  if (!count) return showPage(ui.studyReturn);
  ui.studyIndex = (ui.studyIndex + step + count) % count;
  ui.reveal = false;
  ui.typed = '';
  saveRoundCheckpoint();
  draw();
  scrollTo(0, 0);
  $('.recall-panel .question')?.focus({preventScroll:true});
}

function gradeStudy(level) {
  const cards = activeStudyCards();
  const phrase = cards[ui.studyIndex];
  if (!phrase || !STUDY_LEVEL_LABELS.has(level)) return;
  ui.studyResults.set(phrase.id, level);

  const ungraded = item => !ui.studyResults.has(item.id);
  const later = cards.findIndex((item, index) => index > ui.studyIndex && ungraded(item));
  const next = later === -1 ? cards.findIndex(ungraded) : later;
  if (next !== -1) ui.studyIndex = next;
  ui.reveal = false;
  ui.typed = '';
  updateRoundCheckpoint();
  markStudyLevel(phrase, level);
  draw();
  scrollTo(0, 0);
  $(next === -1 ? '#study-summary' : '.recall-panel .question')?.focus({preventScroll:true});
}

function retryStudy() {
  const pending = activeStudyCards().filter(phrase => ui.studyResults.has(phrase.id) && ui.studyResults.get(phrase.id) !== 'known');
  startStudy(pending.map(phrase => phrase.id), {title:'重练未熟句', returnPage:ui.studyReturn});
}

function clearStudySelection() {
  ui.studySelection.clear();
  ui.showStudySelection = false;
}

function handleRecallAction(action) {
  const [command, ...parts] = action.split(':');
  const value = parts.join(':');
  if (command === 'recallToggleSelection' || command === 'recallClearSelection') {
    if (command === 'recallClearSelection') clearStudySelection();
    else {
      ui.showStudySelection = !ui.showStudySelection;
      scrollTo(0, 0);
    }
    draw();
    const nextControl = $('[data-action="recallToggleSelection"]:not(:disabled)') || $('[data-action="recallSelectAll"]');
    nextControl?.focus({preventScroll:true});
    return;
  }
  if (command === 'recallStudySelection') {
    const selected = activeStudyCards(ui.studySelection);
    return startStudy(selected.map(phrase => phrase.id), {title:'背诵已选句子', returnPage:'sentences'});
  }
  if (command === 'recallKind' || command === 'recallFormat' || command === 'recallSection') {
    if (command === 'recallKind') {
      ui.sentenceKind = value;
      ui.sentenceSection = 'opening';
    }
    if (command === 'recallFormat') ui.sentenceFormat = value;
    if (command === 'recallSection') ui.sentenceSection = value;
    draw();
    const filter = command === 'recallFormat' ? $('#recallFormatPicker') : $(`[data-action="${CSS.escape(action)}"]`);
    filter?.focus({preventScroll:true});
    return;
  }
  const bank = getSentenceBank();
  if (command === 'recallSelectAll') {
    bank.cards.forEach(phrase => ui.studySelection.add(phrase.id));
    draw();
    $('[data-action="recallSelectAll"]')?.focus({preventScroll:true});
    return;
  }
  if (command === 'recallPriority') return startCategoryStudy(bank.cards.filter(p => p.study?.core === true), bank, '重点');
  if (command === 'recallUse') return startCategoryStudy(bank.groups.get(value) || [], bank, value);
  if (command === 'recallOne') {
    if (ui.showStudySelection) {
      const selected = activeStudyCards(ui.studySelection).filter(phrase => phrase.id === value);
      return startStudy(selected.map(phrase => phrase.id), {title:'背诵已选句子', returnPage:'sentences'});
    }
    return startCategoryStudy(bank.cards.filter(p => p.id === value), bank);
  }
  if (command === 'recallAll') startCategoryStudy(bank.cards, bank);
}
function act(action) {
  if (action.startsWith('framework:')) return handleFrameworkAction(action);
  if (action.startsWith('sprint:')) return handleSprintAction(action);
  if (action.startsWith('priority')) return handlePriorityAction(action);
  if (action.startsWith('life')) return handleLifeAction(action);
  if (action.startsWith('recall')) return handleRecallAction(action);
  if (action.startsWith('togglePara:')) {
    const index = Number(action.slice('togglePara:'.length));
    ui.shown[index] = !ui.shown[index];
    return draw();
  }
  if (action.startsWith('mark:')) return gradeStudy(action.slice(5));
  if (action.startsWith('historyFilter:')) {
    setHistoryFilter(action.slice('historyFilter:'.length));
    $(`[data-action="${CSS.escape(action)}"]`)?.focus({preventScroll:true});
    return;
  }
  switch (action) {
    case 'patternAll':
    case 'patternPriority': return startPatternStudy(action);
    case 'resumeRound': return resumeRound();
    case 'historyToday':
      historyFilter = '0';
      historyLimit = HISTORY_PAGE_SIZE;
      return showPage('history');
    case 'historyMore': historyLimit += HISTORY_PAGE_SIZE; return draw();
    case 'recordEssay': return recordEssayPractice();
    case 'randomChallenge': return startChallenge();
    case 'endChallenge': ui.essay = null; return showPage('home');
    case 'revealChallenge':
      if (!ui.challenge) return;
      ui.challenge.revealed = true;
      saveRoundCheckpoint();
      draw();
      return $('#challenge-answer')?.focus({preventScroll:true});
    case 'gradeChallenge:known': return gradeChallenge('known');
    case 'gradeChallenge:again': return gradeChallenge('again');
    case 'retryChallenge': return retryChallenge();
    case 'dailyStudy': return startDailyStudy();
    case 'retryStudy': return retryStudy();
    case 'sentenceMode': return showPage('sentences');
    case 'studyFavorites':
      return startStudy(data.phrases.filter(phrase => isSentenceMaterial(phrase) && data.favorites.includes(phrase.id)).map(phrase => phrase.id));
    case 'import': return $('#importFile').click();
    case 'exportRecovery': return exportRecoveryArchive();
    case 'export': return downloadJSON(data, 'essaybook-backup-' + new Date().toISOString().slice(0, 10) + '.json');
    case 'chooseEssay':
    case 'backEssays': ui.essay = null; return showPage('essays');
    case 'chatgpt': return window.open('https://chatgpt.com', '_blank', 'noopener');
    case 'toPhrases': return showPage('phrases');
    case 'compare':
      ui.comparison = !ui.comparison;
      draw();
      return $('[data-action="compare"]')?.focus({preventScroll:true});
    case 'compareChanges':
      ui.changesOnly = !ui.changesOnly;
      draw();
      return $('[data-action="compareChanges"]')?.focus({preventScroll:true});
    case 'showAll':
      paras(data.essays.find(essay => essay.id === ui.essay)?.[ui.variant]).forEach((_, index) => ui.shown[index] = true);
      return draw();
    case 'hideAll': ui.shown = {}; ui.readMode = 'cn'; return draw();
    case 'reveal':
      ui.reveal = true;
      saveRoundCheckpoint();
      draw();
      return $('.recall-panel .answer')?.focus({preventScroll:true});
    case 'prev': return moveStudy(-1);
    case 'next': return moveStudy(1);
    case 'endStudy': return showPage(ui.studyReturn);
    case 'addEssay': return editEssay(null);
    case 'editEssay': return editEssay(data.essays.find(essay => essay.id === ui.essay));
    case 'extractSentences': return extractSentences();
    case 'connectCloud': return initCloud();
    case 'sendMagic': return sendMagic();
    case 'signOut': return signOut();
    case 'uploadCloud': return cloudSave(true);
    case 'downloadCloud': return cloudLoad(true);
  }
}
function recordReview(id, last) {
  const old = Object.hasOwn(data.reviews, id) ? data.reviews[id] : { known: 0, again: 0 };
  const at = new Date().toISOString();
  data.practiceLog = datedPractice(data);
  addPractice(id, at, last);
  data.reviews = {...data.reviews, [id]:{...old, [last]:reviewCount(old?.[last]) + 1, last, at}};
  save({practiceOnly:true});
}

const CHALLENGE_LIMIT = 10;

function startChallenge() {
  if (initialCloudPending || (user && !synced)) {
    toast('正在检查云端资料，请稍后再试');
    return;
  }

  const candidates = new Map();
  for (const phrase of data.phrases) {
    if (isSentenceMaterial(phrase)) {
      candidates.set(phrase.id, phrase);
    }
  }
  const phrases = [...candidates.values()];
  if (!phrases.length) {
    ui.challenge = null;
    showPage('challenge');
    $('#challenge-title').focus({ preventScroll: true });
    return;
  }

  // Sample without replacement, leaving the library order intact.
  const size = Math.min(CHALLENGE_LIMIT, phrases.length);
  for (let i = 0; i < size; i++) {
    const j = i + Math.floor(Math.random() * (phrases.length - i));
    [phrases[i], phrases[j]] = [phrases[j], phrases[i]];
  }
  beginChallenge(phrases.slice(0, size));
}

function beginChallenge(phrases) {
  ui.challenge = { phrases, index: 0, retry: [], typed: '', revealed: false };
  showPage('challenge');
  saveRoundCheckpoint();
  $('#challenge-question')?.focus({ preventScroll: true });
}

function clearChallenge() {
  if (ui.page === 'challenge') ui.page = 'home';
  ui.challenge = null;
}

function closeActivePractice() {
  clearTimeout(roundTypingTimer);
  roundTypingTimer = undefined;
  clearChallenge();
  if (ui.page === 'study') ui.page = 'home';
}

function currentChallengePhrase(phrase) {
  return data.phrases.find(item => item?.id === phrase.id && item.en === phrase.en && item.zh === phrase.zh);
}

function challengePrompt(phrase) {
  const gloss = typeof phrase.zh === 'string' ? phrase.zh.trim() : '';
  const hint = gloss.replace(/^[（(\s]+|[）)\s]+$/g, '');
  if (hint && !['请补充中文提示', '待补充', '暂无', '无', '—', '-', 'N/A'].includes(hint) && /\p{Script=Han}/u.test(hint)) {
    return { type: '根据中文默写英文', text: gloss };
  }

  const english = phrase.en.trim();
  const words = [...english.matchAll(/[a-z]+(?:['’-][a-z]+)*/gi)];
  const word = words.reduce((longest, match) => !longest || match[0].length > longest[0].length ? match : longest, null);
  if (!word) return { type: '看词首提示，回忆英文', text: `${english.slice(0, 1)}…` };

  const [answer] = word;
  const blank = words.length === 1 && answer.length > 1 ? `${answer[0]}____` : '____';
  return { type: '补全英文空缺', text: english.slice(0, word.index) + blank + english.slice(word.index + answer.length) };
}

function renderChallenge() {
  const round = ui.challenge;
  const heading = `${btn('← 返回背诵首页', 'endChallenge', 'ghost')}<h1 class="pageTitle challenge-title" id="challenge-title" tabindex="-1">随机默写</h1>`;
  if (!round) {
    return `${heading}<div class="panel challenge-panel"><p class="sub">素材库暂时没有可以默写的作文句子。</p>${btn('打开素材库', 'toPhrases', 'primary')}</div>`;
  }

  const total = round.phrases.length;
  if (round.index === total) {
    const retry = round.retry.length;
    return `${heading}<section class="panel challenge-panel">
      <h2 class="sectionTitle" id="challenge-summary" tabindex="-1">本轮完成</h2>
      <dl class="challenge-counts">
        <div><dt>本轮题目</dt><dd>${total}</dd></div>
        <div><dt>已掌握</dt><dd>${total - retry}</dd></div>
        <div><dt>需要复习</dt><dd>${retry}</dd></div>
      </dl>
      <div class="actions">${retry ? btn('重练本轮不熟的表达', 'retryChallenge', 'primary') : ''}${btn('再随机抽一轮', 'randomChallenge', retry ? '' : 'primary')}</div>
    </section>`;
  }

  const phrase = currentChallengePhrase(round.phrases[round.index]);
  if (!phrase) {
    return `${heading}<div class="panel challenge-panel"><p class="sub">当前素材已更新，请重新抽题。</p>${btn('重新抽题', 'randomChallenge', 'primary')}</div>`;
  }

  const prompt = challengePrompt(phrase);
  return `${heading}<section class="panel challenge-panel" aria-labelledby="challenge-title">
    <div class="panelTitle"><span class="challenge-meta">${prompt.type}</span><span class="challenge-meta">第 ${round.index + 1} 题 / 共 ${total} 题</span></div>
    <p class="challenge-question" id="challenge-question" tabindex="-1">${esc(prompt.text)}</p>
    <div class="field">
      <label for="challenge-typing">你的英文答案</label>
      <textarea id="challenge-typing" lang="en" autocapitalize="none" autocomplete="off" spellcheck="false" ${round.revealed ? 'readonly' : ''}>${esc(round.typed)}</textarea>
    </div>
    ${round.revealed ? `<div class="challenge-answer">
      <h2 class="sectionTitle" id="challenge-answer" tabindex="-1">原英文答案</h2>
      <p lang="en">${esc(phrase.en)}</p>
    </div><div class="actions">${btn('还不熟', 'gradeChallenge:again')}${btn('记住了', 'gradeChallenge:known', 'primary')}</div>` : btn('查看英文答案', 'revealChallenge', 'primary')}
  </section>`;
}

function gradeChallenge(last) {
  const round = ui.challenge;
  if (!round?.revealed) return;
  const phrase = currentChallengePhrase(round.phrases[round.index]);
  if (!phrase) return draw();

  if (last === 'again') round.retry.push(phrase);
  round.index++;
  round.typed = '';
  round.revealed = false;
  updateRoundCheckpoint();
  recordReview(phrase.id, last);
  draw();
  ($('#challenge-question') || $('#challenge-summary') || $('#challenge-title')).focus({ preventScroll: true });
}

function retryChallenge() {
  if (!ui.challenge) return;
  const phrases = ui.challenge.retry.map(currentChallengePhrase).filter(Boolean);
  if (phrases.length) beginChallenge(phrases);
  else toast('本轮需要复习的素材已更新，请重新抽题');
}

function downloadJSON(obj,name){let blob=new Blob([JSON.stringify(obj,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;a.click();URL.revokeObjectURL(url)}
function dialog(title, body) {
  const host = $('#dialogHost');
  const opener = document.activeElement;
  host.innerHTML = `<div class="dialogShade"><div class="dialog" role="dialog" aria-modal="true" aria-labelledby="dialogTitle">
    <h2 id="dialogTitle">${esc(title)}</h2>${body}
    <div class="actions"><button type="button" class="btn ghost" data-close-dialog>关闭</button></div>
  </div></div>`;
  const panel = host.querySelector('.dialog');
  const close = () => {
    host.innerHTML = '';
    opener?.focus({preventScroll:true});
  };
  panel.querySelector('[data-close-dialog]').addEventListener('click', close);
  panel.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !event.isComposing) close();
  });
  return panel;
}

function editEssay(essay) {
  const variant = Object.hasOwn(ESSAY_VERSIONS, ui.variant) ? ui.variant : 'final';
  const panel = dialog(essay ? '修改作文版本' : '新增作文', `
    <div class="field"><label for="editTitle">标题</label><input id="editTitle" value="${esc(essay?.title || '')}"></div>
    <div class="essay-editor-meta">
      <div class="field"><label for="editYear">年份</label><input id="editYear" value="${esc(essay?.year || '')}" placeholder="2026"></div>
      <div class="field"><label for="editKind">作文类型</label><select class="select" id="editKind">
        ${['大作文','小作文'].map(kind => `<option ${essay?.kind === kind ? 'selected' : ''}>${kind}</option>`).join('')}
      </select></div>
    </div>
    <div class="field essay-editor-field">
      <label for="editBody">${essay ? ESSAY_VERSIONS[variant] : '作文原稿'}</label>
      <textarea id="editBody">${esc(essay?.[variant] || '')}</textarea>
    </div>
    <div class="actions essay-editor-tools">
      <button type="button" class="btn" id="openEditorLookup" aria-controls="editorLookup" aria-expanded="false">查替换表达</button>
      <span class="secondary">可先选中正文里的词</span>
    </div>
    <section id="editorLookup" class="editor-lookup" aria-label="查替换表达" hidden>
      <div class="toolbar">
        <input type="search" id="editorPhraseQuery" class="search" aria-label="中文或英文关键词"
          placeholder="例如：提高效率" maxlength="100" autocomplete="off" enterkeyhint="search">
        <button type="button" class="btn ghost" id="closeEditorLookup">收起</button>
      </div>
      <p class="counter" id="editorLookupStatus" role="status"></p>
      <ul class="editor-results" id="editorLookupResults"></ul>
    </section>
    <button type="button" class="btn primary" id="saveEssay">${essay ? '保存为当前版本' : '保存作文'}</button>`);
  panel.classList.add('essay-editor');
  const editor = $('#editBody');
  attachEditorLookup(editor);
  $('#saveEssay').onclick = () => {
    const title = $('#editTitle').value.trim();
    const body = editor.value.trim();
    const year = $('#editYear').value.trim();
    const kind = $('#editKind').value;
    if (!title || !body) return toast('标题和正文不能为空');
    if (essay) {
      const current = data.essays.find(item => item.id === essay.id);
      if (!current) return toast('找不到要修改的作文');
      Object.assign(current, {[variant]:body, title, year, kind});
    } else {
      data.essays.push({id:'essay-user-' + Date.now(), title, year, kind, topic:'自选',
        original:body, revised:'', final:body, finalReviewed:false, note:'个人新增作文'});
    }
    save();
    $('#dialogHost').innerHTML = '';
    toast('已保存');
    draw();
  };
  $('#editTitle').focus({preventScroll:true});
}

function attachEditorLookup(editor) {
  const panel = $('#editorLookup');
  const input = $('#editorPhraseQuery');
  const opener = $('#openEditorLookup');
  const results = $('#editorLookupResults');
  const status = $('#editorLookupStatus');
  let choices = [];
  let start = 0, end = 0;
  let openingWithPointer = false;

  const rememberSelection = () => {
    const {selectionStart, selectionEnd} = editor;
    const selected = editor.value.slice(selectionStart, selectionEnd);
    start = selectionStart;
    end = selectionEnd;
    if (!selected.trim()) { start = end; return; }
    start += selected.length - selected.trimStart().length;
    end -= selected.length - selected.trimEnd().length;
  };

  const setOpen = open => {
    panel.hidden = !open;
    opener.setAttribute('aria-expanded', String(open));
  };

  const search = () => {
    const query = input.value.trim();
    const entries = [];
    if (query) {
      const {groups, imported} = getPhraseResults({phraseQuery:query, phraseFilter:'expressions', onlyFavorites:false});
      for (const group of groups) {
        for (const phrase of group.phrases) entries.push({phrase, label:group.label});
      }
      for (const phrase of imported) entries.push({phrase, label:''});
    }
    const seen = new Set();
    choices = entries.filter(({phrase}) => {
      const key = normalizeSearch(phrase.en);
      if (!key || seen.has(key)) return false;
      seen.add(key);
      return true;
    }).slice(0, 12);
    status.textContent = !query ? '输入关键词，点结果即可插入。'
      : choices.length ? '选择要插入的英文表达' : '暂无匹配，试试更短的关键词。';
    results.innerHTML = choices.map(({phrase, label}, index) => `<li>
      <button type="button" class="editor-result" data-insert-expression="${index}" aria-label="插入 ${esc(phrase.en)}">
        <span><strong lang="en">${esc(phrase.en)}</strong>
          ${phrase.zh || label ? `<small>${esc([phrase.zh, label].filter(Boolean).join(' · '))}</small>` : ''}</span>
        <span class="editor-insert" aria-hidden="true">插入</span>
      </button></li>`).join('');
  };

  editor.addEventListener('select', () => { if (!openingWithPointer) rememberSelection(); });
  editor.addEventListener('input', rememberSelection);
  opener.addEventListener('pointerdown', () => {
    rememberSelection();
    openingWithPointer = true;
  });
  opener.addEventListener('pointercancel', () => { openingWithPointer = false; });
  opener.addEventListener('click', () => {
    if (!openingWithPointer) rememberSelection();
    openingWithPointer = false;
    const selected = editor.value.slice(start, end);
    input.value = selected.length <= input.maxLength && !selected.includes('\n') ? selected : '';
    setOpen(true);
    search();
    panel.scrollIntoView({block:'start'});
    input.focus({preventScroll:true});
  });
  $('#closeEditorLookup').onclick = () => {
    setOpen(false);
    opener.focus({preventScroll:true});
  };
  panel.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || event.isComposing) return;
    event.stopPropagation();
    setOpen(false);
    opener.focus({preventScroll:true});
  });
  onSearchInput(input, search);
  results.addEventListener('click', event => {
    const button = event.target.closest('[data-insert-expression]');
    if (!button) return;
    const {phrase} = choices[Number(button.dataset.insertExpression)];
    editor.setRangeText(phrase.en, start, end, 'end');
    setOpen(false);
    editor.focus();
    toast('已插入英文表达');
  });
}
function extractSentences(){const e=data.essays.find(x=>x.id===ui.essay);if(!e)return;let sentences=(e[ui.variant]||'').split(/(?<=[.!?])\s+/).map(s=>s.trim()).filter(s=>s.length>22).slice(0,35);dialog('提取句子到背诵库',`<p class="sub">选择想加入背诵库的句子。中文提示可以稍后自行填写。</p><div style="max-height:330px;overflow:auto">${sentences.map((s,i)=>`<label style="display:block;font-size:13px;line-height:1.8;padding:7px;border-bottom:1px solid #eee"><input type="checkbox" class="sentenceCheck" value="${i}"/> ${esc(s)}</label>`).join('')}</div><button class="btn primary" id="addSentences">加入所选句子</button>`);$('#addSentences').onclick=()=>{let ids=[...document.querySelectorAll('.sentenceCheck:checked')].map(e=>+e.value);for(let i of ids)data.phrases.unshift({id:'custom-'+Date.now()+'-'+i,en:sentences[i],zh:'（请补充中文提示）',example:'',category:'高分句',topic:e.topic,origin:e.year+' '+e.title,status:'待审核'});save();$('#dialogHost').innerHTML='';toast(`添加了 ${ids.length} 句`);draw()}}
$('#importFile').onchange=async e=>{let file=e.target.files[0];if(!file)return;try{let imported=JSON.parse(await file.text());if(!Array.isArray(imported.essays)||!Array.isArray(imported.phrases))throw Error('不是有效的EssayBook数据文件');if(data.essays.length&&!confirm('导入将合并已有内容（同ID的文章使用导入版本），继续吗？'))return;data.essays=[...data.essays.filter(x=>!imported.essays.some(y=>y.id===x.id)),...imported.essays];data.phrases=[...data.phrases.filter(x=>!imported.phrases.some(y=>y.id===x.id)),...imported.phrases];data.favorites=uniq([...(data.favorites||[]),...(imported.favorites||[])]);Object.assign(data, mergePractice(data, imported));data.priorityRecall=mergePriorityRecall(data,imported);const checkpoint=newestCheckpoint(data,imported);if(checkpoint)data.practiceCheckpoint=checkpoint;save();toast(`成功导入 ${imported.essays.length} 篇作文、${imported.phrases.length} 条素材`);draw()}catch(err){toast('导入失败：'+err.message)}finally{e.target.value=''}};
$('#openSettings').onclick=()=>showPage('settings');
async function getCloudUser() {
  const { data: result, error } = await db.auth.getUser();
  if (error?.code === 'bad_jwt' && /token (?:is )?expired/i.test(error.message)) {
    // The server can reject a token before the browser decides it needs renewing.
    const refreshed = await db.auth.refreshSession();
    if (refreshed.error?.name === 'AuthSessionMissingError' ||
        ['refresh_token_not_found', 'refresh_token_already_used', 'session_not_found', 'session_expired'].includes(refreshed.error?.code)) {
      throw new Error('登录会话已过期，请用原邮箱重新登录。');
    }
    if (refreshed.error) throw refreshed.error;
    return refreshed.data?.user ?? null;
  }
  if (error && error.name !== 'AuthSessionMissingError' && !error.message.includes('Auth session missing')) {
    throw error;
  }
  return result?.user ?? null;
}

async function initCloud(){
 if(!config.url||!config.key){toast('尚未配置公开连接密钥');return}
 if(!window.supabase){toast('云端SDK未加载，请检查网络并刷新');return}
 try{
  if(!db)db=window.supabase.createClient(config.url,config.key,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});
  user=await getCloudUser();
  if(user)await cloudLoad(false);
  db.auth.onAuthStateChange((event,session)=>{
   if(event==='SIGNED_IN'&&session?.user){
    const accountChanged=user?.id!==session.user.id;
    const practiceOpen=['study', 'challenge'].includes(ui.page);
    user=session.user;
    if(accountChanged){closeActivePractice();clearStudySelection();ui.priorityFocusId=null;ui.priorityUndo=null;ui.priorityReveal=false;ui.lifeFocusId=null;ui.lifeReveal=false;ui.lifeUndo=null;synced=false;cloudError='';if(practiceOpen)draw()}
    setTimeout(()=>cloudLoad(false),0)
   }
   if(event==='SIGNED_OUT'){closeActivePractice();clearStudySelection();ui.priorityFocusId=null;ui.priorityUndo=null;ui.priorityReveal=false;ui.lifeFocusId=null;ui.lifeReveal=false;ui.lifeUndo=null;user=null;synced=false;cloudError='';draw()}
  });
  draw();
 }catch(e){reportCloudError('连接失败',e)}
}
async function sendMagic(){
 const email=$('#supEmail')?.value.trim();if(!email)return toast('请输入登录邮箱');
 if(!db){await initCloud();if(!db)return}
 try{
  const {error}=await db.auth.signInWithOtp({email,options:{emailRedirectTo:'https://yuiyuh.github.io/essaybook/'}});
  if(error)throw error;
  cloudError='';
  refreshCloudStatus();
  toast('已发送登录邮件，请检查收件箱');
 }catch(e){
  if(e.code==='over_email_send_rate_limit'){
   reportCloudError('登录邮件发送受限', new Error('发送次数已达上限，请稍后再试。'));
  }else reportCloudError('发送失败',e);
 }
}
function cachedOwner() {
  try { return localStorage.getItem(LOCAL_OWNER); } catch { return null; }
}

function cacheOwner(owner) {
  try { localStorage.setItem(LOCAL_OWNER, owner); } catch { /* The snapshot can still be used locally. */ }
}

function cloudRow(owner) {
  return db.from('essaybook_data').select('payload,updated_at').eq('owner', owner).maybeSingle();
}

let cloudWrites = Promise.resolve();
function cloudSave(explicit = false) {
  if (!db || !user) {
    if (explicit) toast('请先邮箱登录');
    return;
  }
  const owner = user.id;
  cloudWrites = cloudWrites.then(() => writeCloudSnapshot(owner, explicit));
  return cloudWrites;
}

async function writeCloudSnapshot(owner, explicit) {
  try {
    if (user?.id !== owner) return;
    const previousOwner = cachedOwner();
    if (previousOwner && previousOwner !== owner) throw new Error('请先加载当前账号的云端资料');
    for (let attempt = 0; attempt < 3; attempt++) {
      const {data:remote, error:readError} = await cloudRow(owner);
      if (user?.id !== owner) return;
      if (readError) throw readError;
      const revision = localRevision;
      // A background practice save should also keep any essays edited on another device.
      const cloudData = Array.isArray(remote?.payload?.essays) ? remote.payload : null;
      const snapshot = {...(!contentDirty && !explicit && cloudData ? cloudData : data)};
      if (cloudData && (data.practiceLog || cloudData.practiceLog)) {
        Object.assign(snapshot, mergePractice(cloudData, data));
      }
      snapshot.priorityRecall = mergePriorityRecall(cloudData || {}, data);
       const checkpoint = newestCheckpoint(cloudData || {}, data);
      if (checkpoint) snapshot.practiceCheckpoint = checkpoint;
      const previousStamp = Date.parse(remote?.updated_at);
      const stamp = new Date(Math.max(Date.now(), Number.isFinite(previousStamp) ? previousStamp + 1 : 0)).toISOString();
      const table = db.from('essaybook_data');
      let write;
      if (remote) {
        // A second device may have saved after the read. Only replace the version we merged.
        const update = table.update({payload:snapshot, updated_at:stamp}).eq('owner', owner);
        write = remote.updated_at ? update.eq('updated_at', remote.updated_at) : update.is('updated_at', null);
      } else {
        write = table.upsert({owner, payload:snapshot, updated_at:stamp}, {onConflict:'owner', ignoreDuplicates:true});
      }
      const {data:saved, error:writeError} = await write.select('updated_at').maybeSingle();
      if (user?.id !== owner) return;
      if (writeError) throw writeError;
      if (!saved) continue;
      if (revision !== localRevision) return;
      const changed = !sameSnapshot(snapshot, data);
      if (changed || localCacheWarning) {
        const cached=await persistCloudCache(snapshot,null,()=>user?.id===owner&&revision===localRevision);
        if(cached===null||user?.id!==owner||revision!==localRevision)return;
        localCacheWarning=!cached;
        data=snapshot;
      }
      if(!localCacheWarning)cacheOwner(owner);
      localDirty = false;
      contentDirty = false;
      synced = true;
      cloudError = '';
      if (changed && ['home', 'history', 'patterns','sprint','learned','life','framework'].includes(ui.page)) draw();
      else refreshCloudStatus();
      if (explicit) toast(localCacheWarning?'✓ 云端同步成功；本机缓存不足，请保持联网':'✓ 云端同步成功');
      return;
    }
    throw new Error('另一台设备正在同步，请稍后重试');
  } catch (error) {
    if (user?.id === owner) reportCloudError('云端保存失败', error);
  }
}
async function cloudLoad(explicit=false){
 if(!db||!user)return;
 const owner = user.id;
 try{
  const {data:r,error}=await cloudRow(owner);
  if(user?.id!==owner)return;
  if(error)throw error;
  if(r?.payload&&Array.isArray(r.payload.essays)){
   const previousOwner = cachedOwner();
   if(localDirty&&!explicit&&(!previousOwner||previousOwner===owner)){
    if(previousOwner===owner)await cloudSave();
    else toast('本地有未同步修改，暂不覆盖');
    return;
   }
   const incoming = {...blank(),...r.payload};
   let uploadPractice = false;
   if (previousOwner === owner && data.practiceLog && !sameSnapshot(incoming.practiceLog, data.practiceLog)) {
    const merged = mergePractice(incoming, data);
    uploadPractice = !sameSnapshot(incoming.practiceLog, merged.practiceLog);
    Object.assign(incoming, merged);
   }
   if (previousOwner === owner) {
    const mergedPriority = mergePriorityRecall(incoming, data);
     if (!sameSnapshot(incoming.priorityRecall, mergedPriority)) {
      incoming.priorityRecall = mergedPriority;
      uploadPractice = true;
     }
     const checkpoint = newestCheckpoint(incoming, data);
    if (checkpoint && !sameSnapshot(checkpoint, incoming.practiceCheckpoint)) {
     incoming.practiceCheckpoint = checkpoint;
     uploadPractice = true;
    }
   }
   if (!sameSnapshot(data, incoming)) {
    const onlyPracticeChanged = previousOwner === owner &&
      (data.practiceLog || sameSnapshot(data.reviews, incoming.reviews)) &&
      sameSnapshot({...data, reviews:null, practiceLog:null, practiceCheckpoint:null, priorityRecall:null},
        {...incoming, reviews:null, practiceLog:null, practiceCheckpoint:null, priorityRecall:null});
    const revision=localRevision;
    const recovery=!onlyPracticeChanged&&!sameSnapshot(data,blank())?data:null;
    const cached=await persistCloudCache(incoming,recovery,()=>user?.id===owner&&revision===localRevision);
    if(cached===null||user?.id!==owner||revision!==localRevision)return;
    localCacheWarning=!cached;
    data=incoming;
   }else if(localCacheWarning){
    const revision=localRevision;
    const cached=await persistCloudCache(incoming,null,()=>user?.id===owner&&revision===localRevision);
    if(cached===null||user?.id!==owner||revision!==localRevision)return;
    localCacheWarning=!cached;
   }
   if(!localCacheWarning)cacheOwner(owner);
   localRevision++;
   localDirty=uploadPractice;contentDirty=false;synced=true;cloudError='';draw();
   if(uploadPractice)await cloudSave();
   if(explicit)toast(localCacheWarning?'✓ 已加载云端资料；本机缓存不足，请保持联网':'✓ 已加载云端资料');
  }else if(data.essays.length || data.practiceLog || data.practiceCheckpoint || Object.keys(priorityRecallMap(data)).length){await cloudSave(true)}
  else{synced=true;cloudError='';draw()}
 }catch(e){if(user?.id===owner)reportCloudError('同步失败',e)}
}
async function signOut(){ui.sprintRevealAll=false;ui.sprintRevealed.clear();ui.frameworkRevealAll=false;ui.frameworkRevealed.clear();if(db)await db.auth.signOut();closeActivePractice();clearStudySelection();ui.priorityFocusId=null;ui.priorityUndo=null;ui.priorityReveal=false;ui.lifeFocusId=null;ui.lifeReveal=false;ui.lifeUndo=null;user=null;synced=false;cloudError='';draw()}
if(initialCloudPending)window.addEventListener('load',async()=>{
 try{await initCloud()}finally{initialCloudPending=false}
});
document.addEventListener('visibilitychange',()=>{if(document.hidden)flushRoundTyping();else if(db&&user)cloudLoad(false)});
window.addEventListener('pagehide', flushRoundTyping);
window.addEventListener('online',()=>{if(db&&user&&localDirty)cloudSave()});
draw();

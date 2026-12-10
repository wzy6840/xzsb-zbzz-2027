/* 广西专升本 2027 · 装备制造大类 · 题库元数据（章节 / 科目 / 高频 / 易错 / 视频 / 来源）
 * 公共基础课：高等数学 150 + 英语 150
 * 专业基础综合课：机械制图 150 + 电工电子技术 150（合卷 300 分 / 150 分钟）
 */
window.STUDY_DATA = Object.assign(window.STUDY_DATA || {}, {
  meta: {
    estimatedQuestions: 1900,
    estimatedPerSubject: { "高等数学": 459, "英语": 778, "机械制图": 154, "电工电子技术": 499 },
    examName: "广西普通高等教育专升本",
    majorFrom: "装备制造大类相关高职专业",
    majorTo: "装备制造大类",
    totalScore: 600,
    publicCount: 2,
    publicScoreEach: 150,
    majorScore: 300,
    examDates: "2027年4月（以官方通知为准）",
    note: "装备制造大类公共基础课为高等数学+英语（各150分）；专业基础综合课为机械制图、电工电子技术两门合卷（各150分，共300分，考试150分钟）。",
    mathSyllabus: "单选10×5=50，填空4×5=20，计算7×8=56，应用2×12=24",
    principle: "紧扣 2027 装备制造大类考纲 · 机械制图重作图 · 电工电子重计算"
  },

  subjects: {
    public: [
      { id: "math", name: "高等数学", score: 150, time: "120 分钟", desc: "题型：单选50 + 填空20 + 计算56 + 应用24。极限/导数/积分为主干，应用题拉分。", tags: ["极限", "导数", "积分", "应用题"] },
      { id: "english", name: "英语", score: 150, time: "120 分钟", desc: "无听力。词汇语法、阅读理解、翻译与写作；衔接高职英语，强调职业场景表达。", tags: ["词汇", "时态", "从句", "阅读"] }
    ],
    major: [
      { id: "jz", name: "机械制图", score: 150, time: "合卷 150 分钟", desc: "国标基本规定、投影与三视图、基本体与表面交线、组合体与轴测图、机件表达方法、标准件与常用件、零件图与装配图。核心是作图题（占90分）。", tags: ["国标", "三视图", "剖视图", "零件图"] },
      { id: "dg", name: "电工电子技术", score: 150, time: "合卷 150 分钟", desc: "直流电路、正弦交流、三相电路、变压器与三相异步电动机及电气控制、常用元器件、放大电路、运放、功放、逻辑代数、组合与时序逻辑、安全用电与测量。", tags: ["直流电路", "三相", "电动机", "运放"] }
    ]
  },

  chapters: [
    {
      id: "ch-math", module: "public", subject: "高等数学", title: "高等数学", score: 150,
      children: [
        { id: "ch-math-1", title: "函数、极限与连续", tags: ["极限", "等价无穷小", "连续", "间断点"] },
        { id: "ch-math-2", title: "导数与微分", tags: ["求导法则", "复合函数", "隐函数", "微分"] },
        { id: "ch-math-3", title: "导数应用", tags: ["极值", "最值", "单调性", "切线法线"] },
        { id: "ch-math-4", title: "不定积分", tags: ["基本公式", "凑微分", "分部积分"] },
        { id: "ch-math-5", title: "定积分及其应用", tags: ["牛顿-莱布尼茨", "面积", "旋转体"] },
        { id: "ch-math-6", title: "常微分方程初步", tags: ["可分离变量", "一阶线性"] }
      ]
    },
    {
      id: "ch-en", module: "public", subject: "英语", title: "英语", score: 150,
      children: [
        { id: "ch-en-1", title: "词汇与固定搭配", tags: ["词义辨析", "介词搭配", "短语动词"] },
        { id: "ch-en-2", title: "时态、语态与主谓一致", tags: ["时态", "被动", "主谓一致"] },
        { id: "ch-en-3", title: "从句", tags: ["定语从句", "名词性从句", "状语从句"] },
        { id: "ch-en-4", title: "非谓语动词", tags: ["不定式", "动名词", "分词"] },
        { id: "ch-en-5", title: "阅读理解策略", tags: ["主旨", "细节", "推断", "词义猜测"] },
        { id: "ch-en-vocab", title: "高频词汇与综合专练", tags: ["词汇辨析", "动词短语", "固定搭配", "阅读填空"] }
      ]
    },
    {
      id: "ch-jz", module: "major", subject: "机械制图", title: "机械制图", score: 150,
      children: [
        { id: "ch-jz-1", title: "制图基本知识与技能", tags: ["图纸幅面", "比例", "图线", "尺寸注法"] },
        { id: "ch-jz-2", title: "投影法与三视图", tags: ["正投影", "三视图", "点线面投影", "长对正高平齐宽相等"] },
        { id: "ch-jz-3", title: "基本体与表面交线", tags: ["平面立体", "回转体", "截交线", "相贯线"] },
        { id: "ch-jz-4", title: "组合体与轴测图", tags: ["形体分析法", "尺寸标注", "正等轴测图"] },
        { id: "ch-jz-5", title: "机件的表达方法", tags: ["剖视图", "断面图", "局部视图", "简化画法"] },
        { id: "ch-jz-6", title: "标准件与常用件", tags: ["螺纹", "齿轮", "键销", "滚动轴承"] },
        { id: "ch-jz-7", title: "零件图与装配图", tags: ["零件图", "装配图", "表面粗糙度", "公差配合"] }
      ]
    },
    {
      id: "ch-dg", module: "major", subject: "电工电子技术", title: "电工电子技术", score: 150,
      children: [
        { id: "ch-dg-1", title: "直流电路", tags: ["欧姆定律", "基尔霍夫", "戴维南", "叠加"] },
        { id: "ch-dg-2", title: "正弦交流电路", tags: ["三要素", "相量", "阻抗", "功率因数"] },
        { id: "ch-dg-3", title: "三相正弦交流电路", tags: ["星形三角形", "线电压", "三相功率"] },
        { id: "ch-dg-4", title: "三相异步电动机及电气控制", tags: ["变压器", "转差率", "正反转", "自锁互锁"] },
        { id: "ch-dg-5", title: "电子电路常用元器件", tags: ["二极管", "稳压管", "整流", "三极管"] },
        { id: "ch-dg-6", title: "基本放大电路", tags: ["共射", "静态工作点", "放大倍数"] },
        { id: "ch-dg-7", title: "集成运算放大器", tags: ["虚短虚断", "比例运算", "加法减法", "负反馈"] },
        { id: "ch-dg-8", title: "功率放大电路", tags: ["OCL", "OTL", "交越失真"] },
        { id: "ch-dg-9", title: "逻辑代数", tags: ["数制转换", "逻辑门", "卡诺图", "化简"] },
        { id: "ch-dg-10", title: "组合逻辑电路", tags: ["编码器", "译码器", "组合分析设计"] },
        { id: "ch-dg-11", title: "时序逻辑电路", tags: ["触发器", "计数器", "时序分析"] },
        { id: "ch-dg-12", title: "安全用电与电工电子测量", tags: ["安全电压", "接地接零", "万用表", "测量"] }
      ]
    }
  ],

  highfreq: [
    { id: "hf-limit", module: "public", subject: "高等数学", chapter: "ch-math-1", title: "极限与连续", formula: "lim(x→0) sinx/x = 1；lim(1+1/x)^x = e", how: "等价无穷小、洛必达适用条件、间断点判断。", point: "极限与连续" },
    { id: "hf-deriv", module: "public", subject: "高等数学", chapter: "ch-math-2", title: "导数与微分", formula: "(uv)' = u'v + uv'；复合：外'×内'", how: "乘积/商/复合求导是计算大题基础。", point: "导数与微分" },
    { id: "hf-integ", module: "public", subject: "高等数学", chapter: "ch-math-4", title: "不定积分", formula: "∫u dv = uv − ∫v du", how: "凑微分、分部积分，公式表要熟。", point: "不定积分" },
    { id: "hf-en-tense", module: "public", subject: "英语", chapter: "ch-en-2", title: "时态与语态", formula: "现在完成：have/has + 过去分词；被动：be + 过去分词", how: "时间状语定时间，主语与动词关系定语态。", point: "时态与语态" },
    { id: "hf-en-clause", module: "public", subject: "英语", chapter: "ch-en-3", title: "三大从句", formula: "定语从句关系词：who/which/that/whose/where", how: "先判先行词，再看从句缺什么成分选关系词。", point: "从句" },
    { id: "hf-en-read", module: "public", subject: "英语", chapter: "ch-en-5", title: "阅读理解", formula: "题干定位 → 原文定位 → 同义替换", how: "细节题回原文找同义改写，主旨题看首末段与高频词。", point: "阅读理解策略" },
    { id: "hf-jz-view", module: "major", subject: "机械制图", chapter: "ch-jz-2", title: "三视图投影规律", formula: "长对正、高平齐、宽相等", how: "主俯长对正、主左高平齐、俯左宽相等；画图先定基准线。", point: "投影法与三视图" },
    { id: "hf-jz-section", module: "major", subject: "机械制图", chapter: "ch-jz-5", title: "剖视图", formula: "剖切面 → 移去前半 → 画剖面线", how: "全剖用于内部结构、半剖用于对称件、局部剖用波浪线分界。", point: "机件的表达方法" },
    { id: "hf-jz-thread", module: "major", subject: "机械制图", chapter: "ch-jz-6", title: "螺纹规定画法", formula: "M20×1.5：粗牙/细牙按螺距区分", how: "外螺纹大径粗实线、小径细实线且画入倒角；内螺纹相反。", point: "标准件与常用件" },
    { id: "hf-dg-kvl", module: "major", subject: "电工电子技术", chapter: "ch-dg-1", title: "基尔霍夫定律", formula: "KCL：∑I=0；KVL：∑U=0", how: "先标参考方向，列节点电流方程与回路电压方程。", point: "直流电路" },
    { id: "hf-dg-three", module: "major", subject: "电工电子技术", chapter: "ch-dg-3", title: "三相电路功率", formula: "P=√3·UL·IL·cosφ", how: "星形 Il=Ip、UL=√3Up；三角形 Il=√3Ip、UL=Up。", point: "三相正弦交流电路" },
    { id: "hf-dg-opamp", module: "major", subject: "电工电子技术", chapter: "ch-dg-7", title: "运放线性应用", formula: "反相：uo=−(Rf/R1)ui；同相：uo=(1+Rf/R1)ui", how: "先判线性区（有负反馈），再用虚短虚断列方程。", point: "集成运算放大器" }
  ],

  pitfalls: [
    { id: "p-jz-line", module: "major", title: "图线线型与用途用错", body: "粗实线画可见轮廓、细实线画尺寸线与剖面线、细虚线画不可见轮廓、细点画线画轴线与对称中心线。", fix: "画图前先列「这条线是什么线」再落笔；轴线用点画线，不能拿虚线代替。", point: "制图基本知识与技能" },
    { id: "p-jz-dim", module: "major", title: "尺寸注法漏项或方向错", body: "尺寸界线、尺寸线、箭头、数字四件套缺一不可；数字写在尺寸线上方且字头朝上，直径加φ、半径加R。", fix: "每个尺寸按「界线—尺寸线—箭头—数字」四步检查一遍。", point: "制图基本知识与技能" },
    { id: "p-jz-thread", module: "major", title: "螺纹画法内外不分", body: "外螺纹大径粗实线、小径细实线；内螺纹大径细实线、小径粗实线。剖面线都画到粗实线为止。", fix: "先判内/外螺纹，再定哪条线是粗实线；记「外大粗、内小粗」。", point: "标准件与常用件" },
    { id: "p-dg-kvl", module: "major", title: "回路绕行方向与电压正负", body: "参考方向约定后仍混乱标注升/降，方程整体差一符号。", fix: "固定顺时针绕行；与绕行同向取正，反向取负。", point: "直流电路" },
    { id: "p-dg-three", module: "major", title: "三相电路根号3混用", body: "星形接法 UL=√3·Up、Il=Ip；三角形接法 UL=Up、Il=√3·Ip。功率统一用 P=√3·UL·IL·cosφ。", fix: "先写接法，再套对应关系；功率公式只用线值避免混。", point: "三相正弦交流电路" },
    { id: "p-dg-opamp", module: "major", title: "运放虚短虚断用错符号", body: "反相放大输出与输入反相，易漏负号；未判断饱和就套线性公式。", fix: "先确认线性区（有负反馈），再写 uo=−(Rf/R1)ui 或 (1+Rf/R1)ui，检查 |uo|≤电源。", point: "集成运算放大器" },
    { id: "p-dg-trans", module: "major", title: "变压器变比方向反", body: "U1/U2=N1/N2=I2/I1；升压时 N2>N1、电流变小。", fix: "先判升压/降压，再定电压比与电流比方向。", point: "三相异步电动机及电气控制" },
    { id: "p-dg-safety", module: "major", title: "保护接地与保护接零混用", body: "保护接地用于中性点不接地系统，保护接零（TN）用于中性点接地系统；同一系统不能混用。", fix: "先看系统电源中性点是否接地，再选接地或接零。", point: "安全用电与电工电子测量" }
  ],

  videos: [
    { id: "v-math", title: "高等数学 · 极限与导数积分", desc: "专升本数学主干串讲：极限、导数应用、积分计算与面积体积。", subject: "高等数学", point: "极限与连续", url: "https://search.bilibili.com/all?keyword=%E4%B8%93%E5%8D%87%E6%9C%AC%20%E9%AB%98%E7%AD%89%E6%95%B0%E5%AD%A6%20%E6%9E%81%E9%99%90%20%E5%AF%BC%E6%95%B0%20%E7%A7%AF%E5%88%86" },
    { id: "v-english", title: "专升本英语 · 语法阅读写作", desc: "时态语态、三大从句、非谓语、阅读技巧与应用文模板。", subject: "英语", point: "时态与语态", url: "https://search.bilibili.com/all?keyword=%E4%B8%93%E5%8D%87%E6%9C%AC%20%E8%8B%B1%E8%AF%AD%20%E6%97%B6%E6%80%81%20%E4%BB%8E%E5%8F%A5%20%E9%9D%9E%E8%B0%93%E8%AF%AD" },
    { id: "v-jz", title: "机械制图 · 三视图与剖视图", desc: "投影规律、组合体三视图、剖视与断面、螺纹齿轮画法。", subject: "机械制图", point: "投影法与三视图", url: "https://search.bilibili.com/all?keyword=%E6%9C%BA%E6%A2%B0%E5%88%B6%E5%9B%BE%20%E4%B8%89%E8%A7%86%E5%9B%BE%20%E5%89%96%E8%A7%86%E5%9B%BE%20%E4%B8%93%E5%8D%87%E6%9C%AC" },
    { id: "v-dg", title: "电工电子 · 电路与电动机控制", desc: "直流/三相电路、变压器、电动机正反转与自锁互锁、运放。", subject: "电工电子技术", point: "三相异步电动机及电气控制", url: "https://search.bilibili.com/all?keyword=%E7%94%B5%E5%B7%A5%E7%94%B5%E5%AD%90%20%E4%B8%89%E7%9B%B8%E7%94%B5%E8%B7%AF%20%E7%94%B5%E5%8A%A8%E6%9C%BA%20%E6%AD%A3%E5%8F%8D%E8%BD%AC" }
  ],

  sources: [
    { type: "官方 · 考试大纲", title: "广西普通高等教育专升本考试大纲与说明（2027年版）", detail: "装备制造大类专业基础综合课：机械制图 + 电工电子技术合卷，满分300分，考试150分钟。", url: "https://www.gxeea.cn/view/content_1215_32169.htm" },
    { type: "官方 · 实施方案", title: "广西2027年普通高等教育专升本考试招生工作方案", detail: "公共基础课2门×150 + 专业基础综合课1门300 = 600分。", url: "https://www.gxeea.cn/view/content_1215_32369.htm" },
    { type: "大纲解读 · 题型结构", title: "2027年广西专升本装备制造大类考试大纲（内容与题型）", detail: "机械制图：单选10×3 + 填空15×2 + 作图3-5题90分；电工电子技术：单选20×3 + 填空10×2 + 分析2×15 + 计算2×20。", url: "https://zsb.xdf.cn/202611/15489540.html" },
    { type: "备考参考", title: "机械制图、电工电子技术两科合卷备考要点", detail: "机械制图重作图动手能力，电工电子重电路分析与计算。", url: "https://zsb.xdf.cn/202610/15425242.html" }
  ]
});

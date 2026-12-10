/* 考纲套卷 · 装备制造大类（2027 广西专升本）
 * 专业基础综合课：机械制图 150 + 电工电子技术 150，合卷 300 分 / 150 分钟
 * 题型结构（官方）：机械制图 单选10×3 + 填空15×2 + 作图3-5题90分；
 *                  电工电子技术 单选20×3 + 填空10×2 + 分析2×15 + 计算2×20
 * 说明：作图 / 分析 / 计算为主观题，交卷后对照参考答案自评（不自动判分）。
 */
window.STUDY_DATA = window.STUDY_DATA || {};

window.STUDY_DATA.EXAM_PLANS = {
  "math-full": {
    id: "math-full",
    title: "高等数学考纲卷",
    module: "public",
    subject: "高等数学",
    minutes: 120,
    totalScore: 150,
    note: "单选10×5 + 填空4×5 + 解答7×8 + 应用2×12 = 150分",
    sections: [
      { key: "single", type: "single", n: 10, each: 5, label: "单项选择题", target: 50 },
      { key: "fill", type: "fill", n: 4, each: 5, label: "填空题", target: 20 },
      { key: "calc", type: "calc", n: 7, each: 8, label: "解答题", target: 56 },
      { key: "apply", type: "apply", n: 2, each: 12, label: "应用题", target: 24 }
    ]
  },

  "english-full": {
    id: "english-full",
    title: "英语考纲卷",
    module: "public",
    subject: "英语",
    minutes: 120,
    totalScore: 150,
    note: "官方60题/150分：词汇语法20 + 阅读单选25(5篇×5) + 阅读填空5 + 英译汉8 + 汉译英1 + 写作1",
    sections: [
      { key: "vocab", type: "single", n: 20, each: 2, label: "词汇与语法", target: 40 },
      { key: "read", type: "reading", n: 5, each: 10, label: "阅读理解", target: 50, subEach: 2, subN: 5 },
      { key: "fill", type: "fill", n: 5, each: 2, label: "填空", target: 10 },
      { key: "trans", type: "translate", n: 8, each: 3, label: "英译汉选择", target: 24 },
      { key: "write1", type: "write", n: 1, each: 8, label: "汉译英", target: 8 },
      { key: "write2", type: "write", n: 1, each: 18, label: "应用文写作", target: 18 }
    ]
  },

  "major-combined": {
    id: "major-combined",
    title: "专业基础综合合卷",
    module: "major",
    minutes: 150,
    totalScore: 300,
    note: "机械制图 150 + 电工电子技术 150，合卷 150 分钟。机械制图：单选10×3 + 填空15×2 + 作图3×30；电工电子：单选20×3 + 填空10×2 + 分析2×15 + 计算2×20。作图/分析/计算为主观题，交卷后自评。",
    bySubject: true,
    sections: [
      {
        key: "jz",
        label: "机械制图",
        subject: "机械制图",
        target: 150,
        mix: [
          { type: "single", n: 10, each: 3 },
          { type: "fill", n: 15, each: 2 },
          { type: "apply", n: 3, each: 30 }
        ]
      },
      {
        key: "dg",
        label: "电工电子技术",
        subject: "电工电子技术",
        target: 150,
        mix: [
          { type: "single", n: 20, each: 3 },
          { type: "fill", n: 10, each: 2 },
          { type: "apply", n: 2, each: 15 },
          { type: "calc", n: 2, each: 20 }
        ]
      }
    ]
  },

  "jz-special": {
    id: "jz-special",
    title: "机械制图专项卷",
    module: "major",
    subject: "机械制图",
    minutes: 75,
    totalScore: 150,
    note: "单选10×3 + 填空15×2 + 作图3×30 = 150分（作图题为主观题，交卷后对照参考答案自评）",
    sections: [
      { key: "single", type: "single", n: 10, each: 3, label: "单项选择题", target: 30 },
      { key: "fill", type: "fill", n: 15, each: 2, label: "填空题", target: 30 },
      { key: "draw", type: "apply", n: 3, each: 30, label: "作图题", target: 90 }
    ]
  },

  "dg-special": {
    id: "dg-special",
    title: "电工电子专项卷",
    module: "major",
    subject: "电工电子技术",
    minutes: 75,
    totalScore: 150,
    note: "单选20×3 + 填空10×2 + 分析2×15 + 计算2×20 = 150分（分析/计算为主观题，交卷后对照参考答案自评）",
    sections: [
      { key: "single", type: "single", n: 20, each: 3, label: "单项选择题", target: 60 },
      { key: "fill", type: "fill", n: 10, each: 2, label: "填空题", target: 20 },
      { key: "analysis", type: "apply", n: 2, each: 15, label: "分析题", target: 30 },
      { key: "calc", type: "calc", n: 2, each: 20, label: "计算题", target: 40 }
    ]
  }
};

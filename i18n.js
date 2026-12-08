const WCG_LOCALES = ["zh-Hant", "zh-Hans", "en"];

const WCG_COPY = {
  "meta.title": ["WCG 金融學院", "WCG 金融学院", "WCG Academy"],
  "nav.menu": ["開啟選單", "打开选单", "Open menu"],
  "nav.about": ["關於WCG", "关于WCG", "About"],
  "nav.trading": ["交易", "交易", "Trading"],
  "nav.news": ["市場資訊", "市场资讯", "Markets"],
  "nav.press": ["公告", "公告", "Notices"],
  "nav.contact": ["聯絡我們", "联络我们", "Contact"],
  "nav.lang": ["語言", "语言", "Language"],
  "nav.register": ["立即註冊", "立即注册", "Register"],
  "hero.label": ["主視覺", "主视觉", "Introduction"],
  "hero.title1": ["掌握黃金升浪，", "掌握黄金升浪，", "Ride the gold move,"],
  "hero.title2": ["由實戰系統開始。", "由实战系统开始。", "with a working system."],
  "hero.body": [
    "拒絕紙上談兵與強迫推銷。由香港註冊交易員及全職操盤手親授，涵蓋零基礎入門、非農數據市實操、K 線結構解剖到進階風控診斷。線上與實體小班兼備，助你建立有紀律的交易流程。",
    "拒绝纸上谈兵与强迫推销。由香港注册交易员及全职操盘手亲授，涵盖零基础入门、非农数据市实操、K 线结构解剖到进阶风控诊断。线上与实体小班兼备，助你建立有纪律的交易流程。",
    "Practical classes from licensed Hong Kong traders. Start from the basics, practise news sessions and chart structure, then build a risk process you can repeat. Online and in-person groups.",
  ],
  "hero.free": ["免費工作坊", "免费工作坊", "Free workshops"],
  "hero.times": ["所有課程時間表", "课程时间表", "Timetable"],
  "hero.note": ["課堂以市場教育及技術交流為主 · 不構成投資建議", "课堂以市场教育及技术交流为主 · 不构成投资建议", "Classes are market education, not investment advice."],
  "focus.title": ["近期焦點課堂", "近期焦点课堂", "Coming up"],
  "focus.more": ["快速瀏覽", "快速浏览", "See times"],
  "focus.1": ["黃金入門體驗坊", "黄金入门体验坊", "Gold starter workshop"],
  "focus.1m": ["初階 · 90 分鐘 · 免費", "初阶 · 90 分钟 · 免费", "Starter · 90 min · Free"],
  "focus.2": ["數據市 30 分鐘 & 非農夜", "数据市 30 分钟 & 非农夜", "News session and nonfarm night"],
  "focus.2m": ["中階 · Zoom 直播 · 免費", "中阶 · Zoom 直播 · 免费", "Intermediate · Zoom · Free"],
  "focus.3": ["黃金交易策略實戰課程", "黄金交易策略实战课程", "Gold strategy clinic"],
  "focus.3m": ["進階 · TC Sir 主講", "进阶 · TC Sir 主讲", "Advanced · TC Sir"],
  "stats.label": ["重點數字", "重点数字", "Key figures"],
  "stats.1u": ["個", "个", ""],
  "stats.1": ["主題實戰工作坊", "主题实战工作坊", "Practical workshops"],
  "stats.2u": ["個", "个", ""],
  "stats.2": ["課程難度", "课程难度", "Levels"],
  "stats.3u": ["個", "个", ""],
  "stats.3": ["免費入場體驗", "免费入场体验", "Free sessions"],
  "stats.4u": ["號", "号", ""],
  "stats.4": ["香港黃金交易所行員", "香港黄金交易所行员", "HKGX member no."],
  "why.title": ["WCG 工作坊點樣幫你建立交易系統？", "WCG 工作坊怎样帮你建立交易系统？", "How the workshops build a trading process"],
  "why.lead": [
    "每個工作坊均按「情境 ➔ 判斷 ➔ 執行 ➔ 覆盤」四步設計，純粹技術拆解，配合即場圖表練習。",
    "每个工作坊均按「情境 ➔ 判断 ➔ 执行 ➔ 复盘」四步设计，纯粹技术拆解，配合现场图表练习。",
    "Each workshop follows four steps: scenario, decision, execution, review. Chart practice is included.",
  ],
  "why.1t": ["香港持牌行員・權威可靠", "香港持牌行员・权威可靠", "Licensed Hong Kong member"],
  "why.1b": [
    "WCG 文傳金業為香港黃金交易所 AA 類 012 號行員及海關貴金屬 A 類註冊商。",
    "WCG 文传金业为香港黄金交易所 AA 类 012 号行员及海关贵金属 A 类注册商。",
    "WCG is HKGX AA member no. 012 and a Hong Kong Customs Class A precious-metals dealer.",
  ],
  "why.2t": ["純粹技術分享・零強行銷", "纯粹技术分享・零强行销", "Technique, without a hard sell"],
  "why.2b": [
    "專注市場邏輯、進場條件與風險控制，不設強迫推銷、不派買賣號碼或承諾回報。",
    "专注市场逻辑、进场条件与风险控制，不设强迫推销、不派买卖号码或承诺回报。",
    "The class covers logic, entry conditions and risk. No scripted sales pitch and no promised returns.",
  ],
  "why.3t": ["小班互動實操", "小班互动实操", "Small-group practice"],
  "why.3b": [
    "每堂設即場 K 線判斷題、數據市 Checklist 推演或模擬盤落單練習。",
    "每堂设现场 K 线判断题、数据市 Checklist 推演或模拟盘落单练习。",
    "Each class includes a chart exercise, a news checklist, or a demo-order drill.",
  ],
  "why.4t": ["免費課堂重溫・實戰工具包", "免费课堂重温・实战工具包", "Replay and tools"],
  "why.4b": [
    "指定系統課程提供課堂錄影重溫，並附送速查卡、Checklist 及交易工具。",
    "指定系统课程提供课堂录影重温，并附送速查卡、Checklist 及交易工具。",
    "Selected courses include a replay, plus a cue card, checklist and worksheets.",
  ],
  "compare.title": ["點解選擇 WCG？一表睇清分別", "为何选择 WCG？一表看清分别", "Why WCG"],
  "compare.lead": [
    "將教學方式、實用程度、導師資歷及課後支援放在同一個比較框架。",
    "将教学方式、实用程度、导师资历及课后支援放在同一个比较框架。",
    "Compare teaching, practice, instructor background and follow-up in one table.",
  ],
  "compare.hint": ["向右滑動，比較其他選擇", "向右滑动，比较其他选择", "Swipe to compare"],
  "compare.r1": ["銷售氣氛", "销售气氛", "Sales tone"],
  "compare.r2": ["資訊實用度", "信息实用度", "Practical value"],
  "compare.r3": ["課後重溫與教材", "课后重温与教材", "Replay and notes"],
  "compare.r4": ["導師資歷", "导师资历", "Instructors"],
  "compare.r5": ["收費與價值", "收费与价值", "Price"],
  "compare.wcg": ["WCG 金融學院", "WCG 金融学院", "WCG Academy"],
  "compare.w1": ["零強迫銷售 · 純粹技術分享", "零强迫销售 · 纯粹技术分享", "No hard sell. Technique only."],
  "compare.w2": ["手把手實操：結構、ATR 止損及倉位計算", "手把手实操：结构、ATR 止损及仓位计算", "Hands-on structure, ATR stops and position size."],
  "compare.w3": ["指定課程重溫、速查卡及 Checklist", "指定课程重温、速查卡及 Checklist", "Replay, cue card and checklist on selected courses."],
  "compare.w4": ["註冊交易員及全職操盤手親授", "注册交易员及全职操盘手亲授", "Taught by licensed and full-time traders."],
  "compare.w5": ["6 大免費工作坊及 WCG 贊助進階班", "6 大免费工作坊及 WCG 赞助进阶班", "Six free workshops and sponsored advanced classes."],
  "compare.a": ["坊間一般財商講座", "坊间一般财商讲座", "Typical finance talk"],
  "compare.a1": ["講座後推銷高價課程", "讲座后推销高价课程", "A high-priced course pitch follows the talk."],
  "compare.a2": ["偏重理論，欠缺實盤執行", "偏重理论，欠缺实盘执行", "Theory-heavy, little live execution."],
  "compare.a3": ["一次性講座，缺乏重溫", "一次性讲座，缺乏重温", "One sitting, no replay."],
  "compare.a4": ["資歷及監管背景未必清晰", "资历及监管背景未必清晰", "Credentials are often unclear."],
  "compare.a5": ["課程費用可達 HK$10,000–50,000+", "课程费用可达 HK$10,000–50,000+", "Fees can reach HK$10,000–50,000+."],
  "compare.b": ["網上碎片化免費片 / 喊單群", "网上碎片化免费片 / 喊单群", "Clips and signal chats"],
  "compare.b1": ["以「跟單必賺」誘導入金", "以「跟单必赚」诱导入金", "“Follow and profit” is used to push deposits."],
  "compare.b2": ["指標零散，數據市容易失去方向", "指标零散，数据市容易失去方向", "Scattered signals, especially on news days."],
  "compare.b3": ["無系統講義及專業支援", "无系统讲义及专业支援", "No structured notes or support."],
  "compare.b4": ["匿名 KOL，缺乏機構背景", "匿名 KOL，缺乏机构背景", "Anonymous hosts, no firm behind them."],
  "compare.b5": ["表面免費，收費模式未必透明", "表面免费，收费模式未必透明", "Free on the surface, fees often unclear."],
  "ad.label": ["導師廣告欄", "导师广告栏", "Instructor banners"],
  "ad.dot": ["廣告", "广告", "Banner"],
  "advanced.title": ["實戰進階課程", "实战进阶课程", "Advanced courses"],
  "advanced.lead": ["系統化學習與專題訓練，按需要選擇適合自己的進階方向。", "系统化学习与专题训练，按需要选择适合自己的进阶方向。", "Structured courses for the next step you actually need."],
  "course.title": ["黃金交易系統新手班", "黄金交易系统新手班", "Gold trading foundation"],
  "course.level": ["初階", "初阶", "Starter"],
  "course.alt": ["黃金交易系統新手班", "黄金交易系统新手班", "Gold trading foundation"],
  "course.1": ["倉位管理、交易紀律、每日準備及盤後覆盤", "仓位管理、交易纪律、每日准备及盘后复盘", "Position size, discipline, daily prep and review"],
  "course.2": ["合約成本與美元、通脹、央行宏觀驅動", "合约成本与美元、通胀、央行宏观驱动", "Contract costs, the dollar, inflation and central banks"],
  "course.3": ["K 線市場結構、支持阻力與進出場計劃", "K 线市场结构、支持阻力与进出场计划", "Chart structure, levels and an entry-exit plan"],
  "course.meta": ["每週一堂 × 6 星期 (高清影片重溫)", "每周一堂 × 6 星期（高清影片重温）", "Weekly for 6 weeks, with HD replay"],
  "course.details": ["課程詳情", "课程详情", "Details"],
  "course.enroll": ["立即報名", "立即报名", "Enroll"],
  "course.closed": ["截止報名", "截止报名", "Closed"],
  "tutors.title": ["星級導師・實戰經驗分享", "星级导师・实战经验分享", "Instructors"],
  "tutors.lead": ["由市場分析、平台實操到全職交易策略，按專長帶領不同課程。", "由市场分析、平台实操到全职交易策略，按专长带领不同课程。", "Market analysis, platform practice and full-time trading, taught by specialty."],
  "tutor.leo": ["金融投資導師 · 圖表分析教育者", "金融投资导师 · 图表分析教育者", "Instructor · chart education"],
  "tutor.leo1": ["圖表結構", "图表结构", "Structure"],
  "tutor.leo2": ["交易風控", "交易风控", "Risk"],
  "tutor.wayno": ["WCG 黃金分析師 · 註冊交易員", "WCG 黄金分析师 · 注册交易员", "WCG analyst · licensed trader"],
  "tutor.wayno1": ["宏觀分析", "宏观分析", "Macro"],
  "tutor.wayno2": ["平台實操", "平台实操", "Platform"],
  "tutor.wayno3": ["市場展望", "市场展望", "Outlook"],
  "tutor.tc": ["特邀實戰導師 · 全職黃金及指數交易員", "特邀实战导师 · 全职黄金及指数交易员", "Guest instructor · full-time gold and index trader"],
  "tutor.tc1": ["日內交易", "日内交易", "Intraday"],
  "tutor.tc2": ["指標應用", "指标应用", "Indicators"],
  "tutor.tc3": ["實戰策略", "实战策略", "Strategy"],
  "benefits.title": ["報名學員專屬福利", "报名学员专属福利", "For enrolled students"],
  "benefits.lead": ["完成課程報名，解鎖教材、社群及指定活動禮遇。", "完成课程报名，解锁教材、社群及指定活动礼遇。", "Enroll to unlock notes, the study group and listed event benefits."],
  "benefit.1t": ["指定實體課出席禮", "指定实体课出席礼", "In-person attendance gift"],
  "benefit.1b": ["出席指定線下課程或見面會並完成問卷，可獲 999 足金金牌仔乙枚或超市現金禮券。", "出席指定线下课程或见面会并完成问卷，可获 999 足金金牌仔乙枚或超市现金礼券。", "Attend a listed in-person class or meetup and complete the form to receive a 999 gold piece or a supermarket voucher."],
  "benefit.2t": ["免費交易工具包", "免费交易工具包", "Free toolkit"],
  "benefit.2b": ["領取課堂速查卡、Excel 自動倉位風險計算表及《WCG 季度黃金市場報告》PDF。", "领取课堂速查卡、Excel 自动仓位风险计算表及《WCG 季度黄金市场报告》PDF。", "A cue card, an Excel position-size sheet, and the WCG quarterly gold report PDF."],
  "benefit.3t": ["WCG 財金共學群", "WCG 财金共学群", "WCG study group"],
  "benefit.3b": ["加入共學群接收黃金市場早報、關鍵支持阻力位拆解及課程優先留位資訊。", "加入共学群接收黄金市场早报、关键支持阻力位拆解及课程优先留位信息。", "Morning gold notes, key levels, and early notice of class places."],
  "benefit.4t": ["$0 門檻升級 WCG PLUS", "$0 门槛升级 WCG PLUS", "$0 upgrade to WCG PLUS"],
  "benefit.4b": ["學員專屬開戶優惠，豁免原需 US$10,000 的專業帳戶門檻，並享指定交易優惠。", "学员专属开户优惠，豁免原需 US$10,000 的专业账户门槛，并享指定交易优惠。", "A student account offer that waives the usual US$10,000 professional-account threshold, plus listed trading terms."],
  "schedule.title": ["WCG 黃金交易課堂一覽表", "WCG 黄金交易课堂一览表", "Gold class timetable"],
  "schedule.lead": ["揀好課程，即可透過對應官方報名表留位。課程日期及實際名額以最新公布為準。", "选好课程，即可透过对应官方报名表留位。课程日期及实际名额以最新公布为准。", "Choose a class and use its official form to reserve a place. Dates and seats follow the latest notice."],
  "schedule.all": ["全部課程", "全部课程", "All"],
  "schedule.free": ["免費工作坊", "免费工作坊", "Free"],
  "schedule.paid": ["收費課程", "收费课程", "Paid"],
  "schedule.h1": ["課程名稱", "课程名称", "Class"],
  "schedule.h2": ["日期", "日期", "Date"],
  "schedule.h3": ["時間", "时间", "Time"],
  "schedule.h4": ["形式", "形式", "Format"],
  "schedule.h5": ["主講導師", "主讲导师", "Instructor"],
  "schedule.h6": ["費用", "费用", "Fee"],
  "schedule.h7": ["報名", "报名", "Enroll"],
  "schedule.loading": ["正在載入課堂…", "正在载入课堂…", "Loading classes…"],
  "schedule.empty": ["暫時未有課堂", "暂时未有课堂", "No classes yet"],
  "schedule.none": ["這個分類暫時未有課堂", "这个分类暂时未有课堂", "Nothing in this filter"],
  "schedule.failed": ["課堂暫時未能載入", "课堂暂时未能载入", "Classes could not be loaded"],
  "schedule.freeFee": ["免費", "免费", "Free"],
  "schedule.online": ["線上", "线上", "Online"],
  "schedule.room": ["實體", "实体", "In person"],
  "stories.title": ["學員分享與課堂花絮", "学员分享与课堂花絮", "Student notes"],
  "stories.lead": ["從初次接觸平台到理解風控流程，記錄不同階段的學習體驗。", "从初次接触平台到理解风控流程，记录不同阶段的学习体验。", "Notes from first platform contact through to a risk process."],
  "story.1k": ["新手體驗", "新手体验", "First class"],
  "story.1": ["「以前睇完網上免費片都唔敢落單。參加平台實操坊後，開始理解模擬盤操作、止損設定同出手計劃表。」", "「以前看完网上免费片都不敢下单。参加平台实操坊后，开始理解模拟盘操作、止损设定和出手计划表。」", "“I used to watch free videos and still not place an order. After the platform workshop I understood the demo, the stop and the plan.”"],
  "story.2k": ["數據市學習", "数据市学习", "News sessions"],
  "story.2": ["「學識先制定情境，再等確認窗口，唔再只係見到市場郁就急住追價。」", "「学会先制定情境，再等确认窗口，不再只是见到市场动就急着追价。」", "“I now write the scenario and wait for confirmation, instead of chasing the first move.”"],
  "story.3k": ["付款課程體驗", "付费课程体验", "Paid course"],
  "story.3": ["「重新整理交易策略，學識根據市場走勢制定交易計劃。」", "「重新整理交易策略，学会根据市场走势制定交易计划。」", "“I rebuilt the strategy and now write the plan from the market structure.”"],
  "photo.1a": ["觀塘 The Wave 黃金展望會", "观塘 The Wave 黄金展望会", "Kwun Tong outlook session"],
  "photo.1s": ["觀塘 The Wave", "观塘 The Wave", "Kwun Tong"],
  "photo.1t": ["黃金展望會", "黄金展望会", "Outlook session"],
  "photo.2a": ["大螢幕 XAUUSD 圖表拆解", "大屏幕 XAUUSD 图表拆解", "XAUUSD chart on the main screen"],
  "photo.2s": ["大螢幕 XAUUSD", "大屏幕 XAUUSD", "Main screen"],
  "photo.2t": ["圖表拆解", "图表拆解", "Chart breakdown"],
  "photo.3a": ["九龍灣教學室 平台實操", "九龙湾教学室 平台实操", "Platform practice in Kowloon Bay"],
  "photo.3s": ["九龍灣教學室", "九龙湾教学室", "Kowloon Bay"],
  "photo.3t": ["平台實操", "平台实操", "Platform practice"],
  "platform.1": ["學識實戰技術，", "学识实战技术，", "Learn the process,"],
  "platform.2": ["更要頂級平台配合。", "更要顶级平台配合。", "then use a serious platform."],
  "platform.body": [
    "金融學院學員可了解 WCG PLUS 專業帳戶開戶優惠。WCG 文傳金業為香港黃金交易所（HKGX）12 號行員，及香港海關貴金屬 A 類註冊商。",
    "金融学院学员可了解 WCG PLUS 专业账户开户优惠。WCG 文传金业为香港黄金交易所（HKGX）12 号行员，及香港海关贵金属 A 类注册商。",
    "Academy students can review the WCG PLUS account offer. WCG is HKGX member no. 12 and a Hong Kong Customs Class A precious-metals dealer.",
  ],
  "platform.open": ["立即開戶", "立即开户", "Open account"],
  "platform.wa": ["立即 WhatsApp 查詢", "立即 WhatsApp 查询", "WhatsApp us"],
  "platform.note": ["優惠資格、交易成本、開戶安排及服務條款以官方最新公布為準。", "优惠资格、交易成本、开户安排及服务条款以官方最新公布为准。", "Eligibility, costs and account terms follow the latest official notice."],
  "feat.1t": ["點對點 極速存取", "点对点 极速存取", "Fast deposits and withdrawals"],
  "feat.1b": ["支援 轉數快 FPS 及多種方式，資金調動靈活。", "支援 转数快 FPS 及多种方式，资金调动灵活。", "FPS and other methods, so funds can move quickly."],
  "feat.2t": ["負餘額保護", "负余额保护", "Negative-balance protection"],
  "feat.2b": ["風險可控，最大損失僅限本金，安心交易。", "风险可控，最大损失仅限本金，安心交易。", "Losses are limited to the balance in the account."],
  "feat.3t": ["1:500 靈活槓桿", "1:500 灵活杠杆", "Leverage up to 1:500"],
  "feat.3b": ["按需自選槓桿，小資金撬動大行情。", "按需自选杠杆，小资金撬动大行情。", "Choose the leverage that fits the position."],
  "feat.4t": ["$0 佣金 + 極低點差", "$0 佣金 + 极低点差", "$0 commission, tight spread"],
  "feat.4b": ["真正 0 佣，平均點差 0.25，成本更低。", "真正 0 佣，平均点差 0.25，成本更低。", "No commission, with an average spread of 0.25."],
  "faq.title": ["常見問題", "常见问题", "Questions"],
  "faq.1q": ["1. 完全未接觸過黃金交易，應該報邊堂先？", "1. 完全未接触过黄金交易，应该先报哪一堂？", "1. New to gold. Which class first?"],
  "faq.1a": [
    "建議先免費報名《01 黃金入門體驗坊》及《03 交易平台實操坊》，無需任何經驗或開戶，先了解報價、點差與模擬盤落單，再按需要報讀《02 XAUUSD 六堂新手班》。",
    "建议先免费报名《01 黄金入门体验坊》及《03 交易平台实操坊》，无需任何经验或开户，先了解报价、点差与模拟盘下单，再按需要报读《02 XAUUSD 六堂新手班》。",
    "Start with the free starter workshop and the platform workshop. No account is required. Move on to the six-lesson XAUUSD course if you want the full system.",
  ],
  "faq.2q": ["2. 參加免費工作坊真係完全無推銷（Hard Sell）？", "2. 参加免费工作坊是否完全没有推销？", "2. Are the free workshops a sales pitch?"],
  "faq.2a": [
    "課堂以市場技術分享及風險教育為主，不設強迫推銷或代客操盤。學員可按個人需要自行決定是否參加其他課程或了解平台服務。",
    "课堂以市场技术分享及风险教育为主，不设强迫推销或代客操盘。学员可按个人需要自行决定是否参加其他课程或了解平台服务。",
    "The class is technique and risk education. There is no scripted pitch and no managed trading. Further courses or the platform are optional.",
  ],
  "faq.3q": ["3. 如果報名後臨時有事缺席，有冇免費課程重溫？", "3. 如果报名后临时缺席，有没有免费课程重温？", "3. What if I miss a class?"],
  "faq.3a": [
    "《XAUUSD 黃金交易新手班（六堂）》及指定線上工作坊提供課堂錄影重溫安排，實際適用課程及觀看期限以課程公布為準。",
    "《XAUUSD 黄金交易新手班（六堂）》及指定线上工作坊提供课堂录影重温安排，实际适用课程及观看期限以课程公布为准。",
    "The six-lesson XAUUSD course and listed online workshops include a replay. The exact courses and viewing window are in the course notice.",
  ],
  "faq.4q": ["4. 如何領取「$0 門檻升級 WCG PLUS 帳戶」學員優惠？", "4. 如何领取「$0 门槛升级 WCG PLUS 账户」学员优惠？", "4. How do I use the WCG PLUS student offer?"],
  "faq.4a": [
    "透過本頁專屬開戶連結完成手機註冊，系統按活動資格及條款處理相關優惠。開戶門檻、佣金、回贈及點差安排請以正式條款為準。",
    "透过本页专属开户链接完成手机注册，系统按活动资格及条款处理相关优惠。开户门槛、佣金、回赠及点差安排请以正式条款为准。",
    "Register through the account link on this page. Eligibility, commission, rebates and spreads follow the official terms.",
  ],
};

const WCG_SLUG = { "zh-Hant": "zh-hant", "zh-Hans": "zh-hans", en: "en" };
const WCG_INTL = { "zh-Hant": "zh-Hant-HK", "zh-Hans": "zh-Hans-HK", en: "en-HK" };

function wcgIndex(locale) {
  const index = WCG_LOCALES.indexOf(locale);
  return index === -1 ? 0 : index;
}

const WCG = {
  locale: "zh-Hant",
  get slug() {
    return WCG_SLUG[this.locale];
  },
  get intl() {
    return WCG_INTL[this.locale];
  },
  t(key) {
    const row = WCG_COPY[key];
    return row ? row[wcgIndex(this.locale)] : undefined;
  },
  apply(locale) {
    if (!WCG_LOCALES.includes(locale)) locale = "zh-Hant";
    this.locale = locale;
    document.documentElement.lang = locale;
    document.title = this.t("meta.title");
    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const value = this.t(node.dataset.i18n);
      if (value != null) node.textContent = value;
    });
    document.querySelectorAll("[data-i18n-aria]").forEach((node) => {
      const value = this.t(node.dataset.i18nAria);
      node.setAttribute("aria-label", value);
      if (node.tagName === "IMG") node.alt = value;
    });
    document.querySelectorAll("[data-site-path]").forEach((node) => {
      node.href = `https://wcghk.com/${this.slug}${node.dataset.sitePath}`;
    });
    document.querySelectorAll(".lang [data-lang]").forEach((button) => {
      const active = button.dataset.lang === locale;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    const next = new URL(location.href);
    next.searchParams.set("lang", locale);
    history.replaceState(null, "", next);
    try {
      localStorage.setItem("wcg-lang", locale);
    } catch (error) {
      /* ignore private-mode storage failures */
    }
    document.dispatchEvent(new CustomEvent("wcg:lang"));
  },
};

let storedLang = new URLSearchParams(location.search).get("lang");
try {
  storedLang = storedLang || localStorage.getItem("wcg-lang");
} catch (error) {
  /* ignore private-mode storage failures */
}
WCG.apply(WCG_LOCALES.includes(storedLang) ? storedLang : "zh-Hant");

document.querySelectorAll(".lang [data-lang]").forEach((button) => {
  button.addEventListener("click", () => WCG.apply(button.dataset.lang));
});

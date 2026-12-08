
(function(){
  "use strict";

  window.__JL_READY = true;

  var doc = document;
  function $(sel, ctx){ return (ctx || doc).querySelector(sel); }
  function $$(sel, ctx){ return Array.prototype.slice.call((ctx || doc).querySelectorAll(sel)); }

  /* ==========================================================
     廣東話（繁體口語）
     ========================================================== */
  var YUE = {
    _title: "林思成 Jason Lim — 攝影 · 程式 · AI",
    _desc: "林思成（Jason Lim）嘅個人主頁。2015 年出世，喺粵港澳大灣區生活。鍾意攝影、記錄生活、寫程式同用 AI 造嘢。",

    nav_about: "關於",
    nav_skills: "技能",
    nav_photo: "攝影",
    nav_code: "程式同 AI",
    nav_travel: "旅行",
    nav_life: "生活",
    nav_next: "將來",
    nav_contact: "搵我",
    nav_cta: "搵我傾",

    hero_kicker: "LAM SZE SHING · 個人主頁",
    hero_name: "林思成",
    hero_tag: "用鏡頭記錄，用程式理解，用 AI 延伸。",
    hero_lead: "2015 年出世，而家喺粵港澳大灣區生活同讀書。見到嘅嘢會記錄低，唔識嘅嘢會拆開研究，然後順手用 AI 造啲新嘢。",
    meta_loc_k: "座標",
    meta_loc_v: "粵港澳大灣區",
    meta_role_k: "身份",
    meta_role_v: "學生 · 自學緊",
    meta_time_k: "本地時間",
    meta_status_k: "現況",
    meta_status_v: "觀測 · 實驗 · 建造",
    hero_cta1: "睇吓我做緊咩",
    hero_cta2: "寫封信俾我",
    hero_credit: "自家 AI 渲染 · 黑洞",

    about_label: "關於",
    about_title: "一個由好奇心推動嘅人。",
    about_lead: "我唔係天才。但我會死磕落去，直到佢成立。",
    about_quote: "「換個角度，通常就係答案所在。」",
    about_p1: "我叫林思成，Jason Lim。日常就係幾樣嘢：一部相機、一個編輯器、幾個仲未玩透嘅 AI 工具，同一支唔太專業但好減壓嘅羽毛球拍。",
    about_p2: "寫程式出錯，或者新工具試唔到理想效果，我通常會死磕到底，換個角度搵新方法；真係卡死咗，就放低，去打場羽毛球或者出街行個圈，返嚟再搞。好多答案，都係離開螢幕之後先出現。",
    about_p3: "我鍾意靜靜地一個人鑽研新工具，沉浸喺自己嘅世界；但研究完，都想將發現分享出去。",
    stat1_k: "出世年份",
    stat2_v: "GBA",
    stat2_k: "生活城市帶",
    stat3_k: "手上嘅相機",
    stat4_v: "DE",
    stat4_k: "目標：德國",
    about_now: "最近喺度試 DSH，構思緊一個屬於自己嘅項目。",

    skills_label: "技能",
    skills_title: "我識啲咩，學緊啲咩。",
    skills_lead: "四條線，最後都會匯聚成同一件事：將想法變成睇得見嘅嘢。",
    skill1_t: "攝影",
    skill1_d: "街頭、日常、山海。唔追求完美構圖，只追求「我當時真係喺度」。",
    skill1_tags: "街拍 · 日常 · 風景",
    skill2_t: "記錄生活",
    skill2_d: "相簿咩都有，因為生活本身就係咁。見到咩，就記錄咩。",
    skill2_tags: "影像 · 筆記 · 碎片",
    skill3_t: "寫程式",
    skill3_d: "用 Python、C、HTML 寫嘢。做 3D 遊戲，有時都做 2D；最近玩緊黑洞渲染。",
    skill3_tags: "Python · C · HTML · WebGL",
    skill4_t: "AI 協作",
    skill4_d: "用 AI 做短片、做學習助手、輔助寫程式同做嘢。工具係手，想法先係人。",
    skill4_tags: "DSH · 即夢 · Antigravity · Grok Bot · Claude",
    skills_tools_label: "日常工具箱",

    photo_label: "攝影",
    photo_title: "用光，記錄我在場。",
    photo_lead: "我唔追求「好睇」，我追求「真實」。一張相嘅價值，在於佢令我想起嗰日嘅風、溫度同人。",
    photo_cap_no: "作品 001",
    photo_cap_title: "星夜與雪山",
    photo_cap_meta: "風景 · 夜",
    photo_platform_k: "平台",
    photo_platform_v: "視覺中國 500px",
    photo_platform_a: "小成攝影",
    photo_platform_note: "帳號「小成攝影」，作品持續更新。",
    photo_subj_label: "常拍題材",
    photo_subj: "街頭 · 天空 · 路人 · 紋理 · 山",
    photo_subj_note: "相簿好雜。因為生活本身就冇主題。",
    photo_gear_label: "器材",
    gear1_d: "隨身記錄。行到邊，影到邊。",
    gear2_d: "主力機。旅行同認真嘅時候。",
    gear3_d: "換個高度，睇同一個世界。",

    code_label: "程式同 AI",
    code_title: "一切由一個黑洞開始。",
    code_lead: "我想將喺 AI 裡面見到嘅黑洞，變成一個可以行入去嘅地方。於是開始寫 3D 遊戲。",
    code1_t: "3D 遊戲",
    code1_d: "用 AI 渲染場景，再用程式令佢動起來。黑洞、引力、光——先喺腦裡跑一次，再喺螢幕上跑一次。",
    code2_t: "AI 影片",
    code2_d: "用生成工具做短片：一句想法、一個鏡頭、一段氛圍。剪接係另一種寫作。",
    code3_t: "學習助手",
    code3_d: "將 AI 當成私人助教：解釋概念、檢查錯誤、陪我 debug。學得更快，亦問得更深。",
    code_learn_label: "正在學",
    learn1_s: "學習中",
    learn2_s: "學習中",
    learn3_s: "日常使用",
    code_note: "一句指令，一個下午。",

    travel_label: "旅行",
    travel_title: "近嘅自己行，遠嘅往高處去。",
    travel_short_t: "短途 · 一個人",
    travel_short_d: "大灣區內，即日來回。揹一個包，帶一部相機，行到邊算邊。一個人旅行嘅好處係：唔使解釋點解要喺同一個路口企二十分鐘。",
    travel_long_t: "長途 · 往高海拔",
    travel_long_d: "我更嚮往大自然，尤其係高海拔嘅地方。空氣稀薄、聲音很少、天很近——嗰度嘅相唔需要修圖。",
    travel_rail_label: "海拔偏好",
    rail1: "城市 · 0 m",
    rail2: "山嶺 · 1,000 m",
    rail3: "高原 · 3,000 m",
    rail4: "雪山 · 5,000 m+",
    travel_note: "去過嘅地方唔多，但想去嘅地方好多。",

    life_label: "生活",
    life_title: "離開螢幕之後。",
    life1_t: "羽毛球",
    life1_d: "純粹嘅放鬆。冇學過，新手水平，得閒就打。唔需要贏，只需要流一身汗，然後返屋企繼續寫。",
    life1_tag: "新手 · 放鬆 · 隨時開局",
    life2_t: "音樂",
    life2_d: "寫程式嘅背景、剪片嘅節奏、搭車時嘅安靜。音樂係我日常嘅底噪。",
    life2_tag: "日常 · 背景 · 靈感",

    next_label: "將來",
    next_title: "下一步，德國。",
    next_lead: "我想去德國讀自動化。唔係因為佢聽起來好勁，而係因為我想親手造啲會動嘅嘢。",
    next_quote: "「我想去一個會鼓勵人親手造嘢嘅地方。」",
    next1_k: "而家",
    next1_t: "打好基礎",
    next1_d: "Python、C、HTML，仲有將英文學好。同時不斷試新工具，睇吓佢哋可以帶我去幾遠。",
    next2_k: "接下來",
    next2_t: "搵出路",
    next2_d: "了解德國升學嘅要求同路徑，將成績、語言同作品集準備好，逐步收窄範圍。",
    next3_k: "目標",
    next3_t: "德國 · 自動化",
    next3_d: "喺德國讀自動化（Automation Engineering），將攝影嘅眼睛同工程嘅手，放喺同一個人身上。",

    contact_label: "搵我",
    contact_title: "有嘢想講，就寫封信俾我。",
    contact_lead: "歡迎傾攝影、AI、程式，或者德國升學嘅資訊。我通常會覆。",
    contact_note: "最快搵到我嘅方法係電郵。",
    contact_email_k: "電郵",
    contact_copy: "複製",
    contact_copied: "已複製",
    contact_ig_k: "Instagram",
    contact_px_k: "500px",
    contact_px_v: "小成攝影",

    footer_note: "以好奇心建造",
    footer_top: "返到頂部 ↑"
  };

  /* ==========================================================
     簡體中文
     ========================================================== */
  var ZH_HANS = {
    _title: "林思成 Jason Lim — 摄影 · 编程 · AI",
    _desc: "林思成（Jason Lim / LAM SZE SHING）的个人主页。2015 年出生，在粤港澳大湾区生活和学习。摄影、记录生活、编程开发与 AI 协作。",

    nav_about: "关于",
    nav_skills: "专长",
    nav_photo: "摄影",
    nav_code: "代码与 AI",
    nav_travel: "旅行",
    nav_life: "生活",
    nav_next: "未来",
    nav_contact: "联系",
    nav_cta: "联系我",

    hero_kicker: "LAM SZE SHING · 个人主页",
    hero_name: "林思成",
    hero_tag: "用镜头记录，用代码理解，用 AI 延伸。",
    hero_lead: "2015 年出生，现在在粤港澳大湾区生活和学习。把看见的记录下来，把不懂的拆开研究，再顺手用 AI 造点新东西。",
    meta_loc_k: "坐标",
    meta_loc_v: "粤港澳大湾区",
    meta_role_k: "身份",
    meta_role_v: "学生 · 自学中",
    meta_time_k: "本地时间",
    meta_status_k: "现状",
    meta_status_v: "观测 · 实验 · 建造",
    hero_cta1: "看看我在做什么",
    hero_cta2: "写信给我",
    hero_credit: "自制 AI 渲染 · 黑洞",

    about_label: "关于",
    about_title: "一个由好奇心驱动的人。",
    about_lead: "我不是天才。但我会一直做下去，直到它成立。",
    about_quote: "「换个角度，通常就是答案所在。」",
    about_p1: "我叫林思成，Jason Lim。日常由几样东西组成：一台相机、一个编辑器、几个还没玩透的 AI 工具，和一支不太专业但很解压的羽毛球拍。",
    about_p2: "写代码报错，或者新工具试不到理想效果时，我通常会死磕到底，换个角度找新方法；真的卡住了，就放下，去打场羽毛球或者出门走一圈，回来再弄。很多答案，是在离开屏幕之后才出现的。",
    about_p3: "我喜欢安静地一个人钻研新工具，沉浸在自己的世界；但研究完，也会想把发现分享出去。",
    stat1_k: "出生年份",
    stat2_v: "GBA",
    stat2_k: "生活的城市带",
    stat3_k: "手上的相机",
    stat4_v: "DE",
    stat4_k: "目标：德国",
    about_now: "最近在试 DSH，构思一个属于自己的项目。",

    skills_label: "专长",
    skills_title: "我会什么，正在学什么。",
    skills_lead: "四条线，最后都会汇聚成同一件事：把想法变成看得见的东西。",
    skill1_t: "摄影",
    skill1_d: "街头、日常、山海。不追求完美构图，只追求「我当时真的在场」。",
    skill1_tags: "街拍 · 日常 · 风景",
    skill2_t: "记录生活",
    skill2_d: "相册里什么都有，因为生活本身就是这样。见到什么，就记录什么。",
    skill2_tags: "影像 · 笔记 · 碎片",
    skill3_t: "编程开发",
    skill3_d: "用 Python、C、HTML 写东西。做 3D 游戏，有时也做 2D；最近在玩黑洞渲染。",
    skill3_tags: "Python · C · HTML · WebGL",
    skill4_t: "AI 协作",
    skill4_d: "用 AI 做短片、做学习助手、辅助写代码与处理事务。工具是手，想法才是人。",
    skill4_tags: "DSH · 即梦 · Antigravity · Grok Bot · Claude",
    skills_tools_label: "日常工具箱",

    photo_label: "摄影",
    photo_title: "用光，记录我在场。",
    photo_lead: "我不追求「好看」，我追求「真实」。一张照片的价值，在于它让我想起那天的风、气温和人。",
    photo_cap_no: "作品 001",
    photo_cap_title: "星夜与雪山",
    photo_cap_meta: "风景 · 夜",
    photo_platform_k: "平台",
    photo_platform_v: "视觉中国 500px",
    photo_platform_a: "小成摄影",
    photo_platform_note: "账号名称「小成摄影」，作品持续更新。",
    photo_subj_label: "常拍题材",
    photo_subj: "街头 · 天空 · 路人 · 纹理 · 山",
    photo_subj_note: "相册很杂。因为生活本身就没有主题。",
    photo_gear_label: "器材",
    gear1_d: "随身记录。走到哪里，拍到哪里。",
    gear2_d: "主力机。旅行与认真的时刻。",
    gear3_d: "换一个高度，看同一个世界。",

    code_label: "代码与 AI",
    code_title: "一切由一个黑洞开始。",
    code_lead: "我想把在 AI 里看见的黑洞，变成一个可以走进去的地方。于是我开始写 3D 游戏。",
    code1_t: "3D 游戏",
    code1_d: "用 AI 渲染场景，再用代码让它动起来。黑洞、引力、光——先在脑子里跑一次，再在屏幕上跑一次。",
    code2_t: "AI 影片",
    code2_d: "用生成工具做短片：一句想法、一个镜头、一段氛围。剪辑是另一种写作。",
    code3_t: "学习助手",
    code3_d: "把 AI 当成私人助教：解释概念、检查错误、陪我 debug。学得更快，也问得更深。",
    code_learn_label: "正在学",
    learn1_s: "学习中",
    learn2_s: "学习中",
    learn3_s: "日常使用",
    code_note: "一句指令，一个下午。",

    travel_label: "旅行",
    travel_title: "近的自己走，远的往高处去。",
    travel_short_t: "短途 · 一个人",
    travel_short_d: "大湾区里，当天来回。背一个包，带一台相机，走到哪里算哪里。一个人旅行的好处是：不用解释为什么要在同一个路口站二十分钟。",
    travel_long_t: "长途 · 往高海拔",
    travel_long_d: "我更向往大自然，尤其是高海拔的地方。空气稀薄、声音很少、天很近——那里的照片不需要修图。",
    travel_rail_label: "海拔偏好",
    rail1: "城市 · 0 m",
    rail2: "山岭 · 1,000 m",
    rail3: "高原 · 3,000 m",
    rail4: "雪山 · 5,000 m+",
    travel_note: "去过的地方不多，想去的地方很多。",

    life_label: "生活",
    life_title: "离开屏幕之后。",
    life1_t: "羽毛球",
    life1_d: "纯粹的放松。没学过，新手水平，有空就打。不需要赢，只需要流一身汗，然后回家继续写。",
    life1_tag: "新手 · 放松 · 随时开局",
    life2_t: "音乐",
    life2_d: "写代码的背景、剪辑的节奏、搭车时的安静。音乐是我日常的底噪。",
    life2_tag: "日常 · 背景 · 灵感",

    next_label: "未来",
    next_title: "下一步，德国。",
    next_lead: "我想去德国读自动化。不是因为它听起来很厉害，而是因为我想亲手造一些会动的东西。",
    next_quote: "「我想去一个会鼓励人亲手造东西的地方。」",
    next1_k: "现在",
    next1_t: "打好基础",
    next1_d: "Python、C、HTML，还有把英文学好。同时不断试新工具，看看它们能带我去多远。",
    next2_k: "接下来",
    next2_t: "找出路径",
    next2_d: "了解德国升学的要求与路径，把成绩、语言和作品集准备好，逐步收窄范围。",
    next3_k: "目标",
    next3_t: "德国 · 自动化",
    next3_d: "在德国读自动化（Automation Engineering），把摄影的眼睛和工程的手，放在同一个人身上。",

    contact_label: "联系",
    contact_title: "有话想说，就写信给我。",
    contact_lead: "欢迎聊摄影、AI、代码，或者德国升学的信息。我通常会回复。",
    contact_note: "最快找到我的方式是邮件。",
    contact_email_k: "邮箱",
    contact_copy: "复制",
    contact_copied: "已复制",
    contact_ig_k: "Instagram",
    contact_px_k: "500px",
    contact_px_v: "小成摄影",

    footer_note: "用好奇心建造",
    footer_top: "回到顶部 ↑"
  };

  var I18N = { yue: YUE, zhHans: ZH_HANS };

  /* ==========================================================
     English
     ========================================================== */
  I18N.en = {
    _title: "Jason Lim — Photography, Code & AI",
    _desc: "Personal site of Jason Lim (LAM SZE SHING / 林思成), a student born in 2015 and based in the Greater Bay Area. Photography, documenting, code and AI.",

    nav_about: "About",
    nav_skills: "Craft",
    nav_photo: "Photography",
    nav_code: "Code & AI",
    nav_travel: "Travel",
    nav_life: "Life",
    nav_next: "Next",
    nav_contact: "Contact",
    nav_cta: "Get in touch",

    hero_kicker: "LAM SZE SHING · PERSONAL SITE",
    hero_name: "Jason Lim",
    hero_tag: "I record with a lens, understand through code, and extend with AI.",
    hero_lead: "Born in 2015. Living and studying in the Greater Bay Area. I keep what I see, take apart what I don't understand, and build something new with AI.",
    meta_loc_k: "Based in",
    meta_loc_v: "Greater Bay Area",
    meta_role_k: "Role",
    meta_role_v: "Student · self-taught",
    meta_time_k: "Local time",
    meta_status_k: "Status",
    meta_status_v: "Observing · testing · building",
    hero_cta1: "See what I do",
    hero_cta2: "Write to me",
    hero_credit: "Self-made AI render · black hole",

    about_label: "About",
    about_title: "Curiosity is the engine.",
    about_lead: "I'm not a genius. I just keep going until it works.",
    about_quote: "A different angle is usually where the answer lives.",
    about_p1: "My name is Jason Lim, 林思成. My days are made of a few things: a camera, an editor, a handful of AI tools I haven't fully figured out, and a badminton racket that is not very good but very good for me.",
    about_p2: "When code breaks, or a new tool refuses to do what I imagined, I usually stay with it — hammering away, then trying a different angle. When I'm truly stuck, I put it down, play badminton or walk around the block, and come back. A lot of answers arrive after I leave the screen.",
    about_p3: "I like to disappear into a new tool on my own, deep in my own world. But once I've figured something out, I want to share it.",
    stat1_k: "Year born",
    stat2_v: "GBA",
    stat2_k: "Home region",
    stat3_k: "Cameras",
    stat4_v: "DE",
    stat4_k: "Destination",
    about_now: "Lately I'm testing DSH and sketching out a project of my own.",

    skills_label: "Craft",
    skills_title: "What I do, and what I'm learning.",
    skills_lead: "Four lines that keep converging into one thing: turning an idea into something you can see.",
    skill1_t: "Photography",
    skill1_d: "Streets, daily life, mountains and sea. Not perfect compositions — proof that I was there.",
    skill1_tags: "Street · Daily · Landscape",
    skill2_t: "Documenting",
    skill2_d: "My album has everything in it, because life does. If I see it, I record it.",
    skill2_tags: "Image · Note · Fragment",
    skill3_t: "Development",
    skill3_d: "I build with Python, C and HTML. 3D games, sometimes 2D; lately, rendering black holes.",
    skill3_tags: "Python · C · HTML · WebGL",
    skill4_t: "Working with AI",
    skill4_d: "AI for short films, for studying, for writing code and getting things done. Tools are hands; the idea is the human.",
    skill4_tags: "DSH · 即夢 · Antigravity · Grok Bot · Claude",
    skills_tools_label: "Daily toolkit",

    photo_label: "Photography",
    photo_title: "Light, as proof I was there.",
    photo_lead: "I don't chase \"beautiful\". I chase \"true\". A photograph is worth keeping when it brings back the wind, the temperature, the people.",
    photo_cap_no: "Work 001",
    photo_cap_title: "Stars and Snow",
    photo_cap_meta: "Landscape · night",
    photo_platform_k: "Platform",
    photo_platform_v: "Visual China 500px",
    photo_platform_a: "小成攝影",
    photo_platform_note: "The account is 小成攝影 — new work keeps coming.",
    photo_subj_label: "Usual subjects",
    photo_subj: "Street · Sky · Strangers · Texture · Mountains",
    photo_subj_note: "The album is messy. Life has no theme.",
    photo_gear_label: "Gear",
    gear1_d: "Always with me. Wherever I walk, I shoot.",
    gear2_d: "The main body. Travel, and anything serious.",
    gear3_d: "A different height, the same world.",

    code_label: "Code & AI",
    code_title: "It started with a black hole.",
    code_lead: "I wanted to turn a black hole I saw in AI into a place you could walk into. So I started building 3D games.",
    code1_t: "3D games",
    code1_d: "Render a scene with AI, then make it move with code. Black holes, gravity, light — first in my head, then on screen.",
    code2_t: "AI film",
    code2_d: "Short films made with generative tools. One idea, one shot, one atmosphere. Editing is another kind of writing.",
    code3_t: "Study assistant",
    code3_d: "AI as a private tutor: explaining concepts, checking mistakes, sitting with me through a debug. I learn faster, and ask deeper.",
    code_learn_label: "Currently learning",
    learn1_s: "Learning",
    learn2_s: "Learning",
    learn3_s: "Daily use",
    code_note: "One command, one afternoon.",

    travel_label: "Travel",
    travel_title: "Go alone when it's near; go high when it's far.",
    travel_short_t: "Short trips · Solo",
    travel_short_d: "Day trips inside the Greater Bay Area. One backpack, one camera, wherever the day goes. The advantage of travelling alone: nobody asks why you're standing at the same corner for twenty minutes.",
    travel_long_t: "Long trips · High ground",
    travel_long_d: "I'm drawn to wild places, especially at altitude. Thin air, few sounds, a sky that sits closer — photographs there don't need editing.",
    travel_rail_label: "Altitude preference",
    rail1: "City · 0 m",
    rail2: "Ridge · 1,000 m",
    rail3: "Plateau · 3,000 m",
    rail4: "Snow · 5,000 m+",
    travel_note: "I haven't been to many places yet. I want to go to a lot.",

    life_label: "Life",
    life_title: "After the screen goes dark.",
    life1_t: "Badminton",
    life1_d: "Pure decompression. Never trained, beginner level, play whenever I can. I don't need to win — just sweat, then go home and keep writing.",
    life1_tag: "Beginner · Relaxed · Any time",
    life2_t: "Music",
    life2_d: "A background for code, a rhythm for editing, quiet on the train. Music is the room tone of my days.",
    life2_tag: "Daily · Background · Inspiration",

    next_label: "Next",
    next_title: "Next stop, Germany.",
    next_lead: "I want to study automation in Germany. Not because it sounds impressive, but because I want to build things that move with my own hands.",
    next_quote: "I want to go somewhere that encourages people to build things with their own hands.",
    next1_k: "Now",
    next1_t: "Build the base",
    next1_d: "Python, C, HTML — and better English. Testing new tools to see how far they can take me.",
    next2_k: "Next",
    next2_t: "Find the route",
    next2_d: "Understanding the requirements and routes into German universities; preparing grades, language and a portfolio. Narrowing it down.",
    next3_k: "Goal",
    next3_t: "Germany · Automation",
    next3_d: "Study Automation Engineering in Germany — a photographer's eye and an engineer's hands on the same person.",

    contact_label: "Contact",
    contact_title: "If you have something to say, write to me.",
    contact_lead: "Happy to talk photography, AI, code, or studying in Germany. I usually reply.",
    contact_note: "Email is the fastest way to reach me.",
    contact_email_k: "Email",
    contact_copy: "Copy",
    contact_copied: "Copied",
    contact_ig_k: "Instagram",
    contact_px_k: "500px",
    contact_px_v: "小成攝影",

    footer_note: "Built with curiosity",
    footer_top: "Back to top ↑"
  };

  /* ==========================================================
     語言切換
     ========================================================== */
  var BASE = {};
  $$("[data-t]").forEach(function(el){
    var key = el.getAttribute("data-t");
    if(!(key in BASE)) BASE[key] = el.innerHTML;
  });
  BASE._title = doc.title;
  var metaDesc = doc.querySelector('meta[name="description"]');
  BASE._desc = metaDesc ? metaDesc.getAttribute("content") : "";

  var current = BASE;
  var LANG_ATTR = { zhHant: "zh-Hant", yue: "zh-Hant", zhHans: "zh-Hans", en: "en" };

  function renderTags(text){
    return String(text).split("·").map(function(part){
      return '<span class="tag">' + part.trim() + "</span>";
    }).join("");
  }

  function applyLang(next, persist){
    if(next !== "zhHant" && !I18N[next]) next = "zhHant";
    var dict = next === "zhHant" ? BASE : I18N[next];
    current = dict;

    doc.documentElement.lang = LANG_ATTR[next] || "zh-Hant";
    doc.documentElement.setAttribute("data-lang", next);

    $$("[data-t]").forEach(function(el){
      var key = el.getAttribute("data-t");
      var val = dict[key];
      if(val === undefined || val === null) val = BASE[key];
      if(val === undefined || val === null) return;
      if(el.classList.contains("tags")) el.innerHTML = renderTags(val);
      else el.innerHTML = val;
    });

    if(dict._title) doc.title = dict._title;
    if(dict._desc && metaDesc) metaDesc.setAttribute("content", dict._desc);

    $$("[data-lang]").forEach(function(btn){
      btn.setAttribute("aria-pressed", String(btn.getAttribute("data-lang") === next));
    });

    if(persist){
      try { localStorage.setItem("jl.lang", next); } catch(err){}
    }
  }

  doc.addEventListener("click", function(ev){
    var btn = ev.target.closest ? ev.target.closest("[data-lang]") : null;
    if(btn){
      applyLang(btn.getAttribute("data-lang"), true);
    }
  });

  /* ==========================================================
     時鐘（香港 / 大灣區時間）
     ========================================================== */
  var clock = $("#clock");
  var timeFmt = null;
  try {
    timeFmt = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Hong_Kong",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false
    });
  } catch(err){}

  function tick(){
    if(!clock) return;
    var now = new Date();
    if(timeFmt){
      clock.textContent = timeFmt.format(now);
    } else {
      var hh = String(now.getHours()).padStart(2, "0");
      var mm = String(now.getMinutes()).padStart(2, "0");
      clock.textContent = hh + ":" + mm;
    }
  }
  tick();
  setInterval(tick, 20000);

  /* 開場動畫保險：就算動畫被暫停，時間到都會移走 */
  var introEl = $(".intro");
  if(introEl){
    window.setTimeout(function(){
      introEl.style.display = "none";
    }, 2400);
  }

  /* ==========================================================
     進場動畫
     ========================================================== */
  var reduceMotion = false;
  try { reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch(err){}

  var revealEls = $$(".reveal");
  if(reduceMotion || !("IntersectionObserver" in window)){
    revealEls.forEach(function(el){ el.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if(entry.isIntersecting){
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    revealEls.forEach(function(el){ io.observe(el); });
  }

  /* ==========================================================
     導覽：背景、進度條、自動收起、當前章節
     ========================================================== */
  var nav = $("#nav");
  var bar = $("#progressBar");
  var heroInner = $(".hero-inner");
  var sectEls = $$("main section[id]");
  var navAnchors = $$(".nav-links a");
  var railAnchors = $$(".rail-nav a");
  var activeId = "";
  var lastY = 0;
  var navTimer = null;

  function sectionTop(el){
    return el.getBoundingClientRect().top + (window.pageYOffset || 0);
  }

  function updateActive(y){
    if(!sectEls.length) return;
    var probe = y + window.innerHeight * 0.38;
    var id = "";
    for(var i = 0; i < sectEls.length; i++){
      if(sectionTop(sectEls[i]) <= probe) id = sectEls[i].id;
    }
    if(id === activeId) return;
    activeId = id;
    navAnchors.forEach(function(a){
      a.classList.toggle("active", a.getAttribute("href") === "#" + id);
    });
    railAnchors.forEach(function(a){
      a.classList.toggle("active", a.getAttribute("href") === "#" + id);
    });
  }

  function updateHero(y){
    if(!heroInner || reduceMotion) return;
    var p = Math.min(1, y / (window.innerHeight * 0.85 || 1));
    heroInner.style.opacity = String(1 - p * 0.92);
    heroInner.style.transform = "translate3d(0," + (p * 46).toFixed(1) + "px,0)";
  }

  function onScroll(){
    var y = window.pageYOffset || doc.documentElement.scrollTop || 0;
    if(nav){
      nav.classList.toggle("scrolled", y > 20);
      if(y > 380 && y > lastY + 6){
        nav.classList.add("hide");
        window.clearTimeout(navTimer);
        navTimer = window.setTimeout(function(){
          nav.classList.remove("hide");
        }, 900);
      } else if(y < lastY - 6 || y < 120){
        nav.classList.remove("hide");
      }
    }
    if(bar){
      var max = doc.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = (max > 0 ? Math.min(100, (y / max) * 100) : 0) + "%";
    }
    updateActive(y);
    updateHero(y);
    lastY = y;
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();

  /* ==========================================================
     手機選單
     ========================================================== */
  var menu = $("#menu");
  var menuBtn = $("#menuBtn");
  var menuClose = $("#menuClose");
  var lastFocus = null;

  function openMenu(){
    if(!menu) return;
    lastFocus = doc.activeElement;
    if(nav) nav.classList.remove("hide");
    menu.classList.add("open");
    menu.setAttribute("aria-hidden", "false");
    if(menuBtn) menuBtn.setAttribute("aria-expanded", "true");
    doc.body.classList.add("lock");
    if(menuClose) menuClose.focus();
  }
  function closeMenu(){
    if(!menu || !menu.classList.contains("open")) return;
    menu.classList.remove("open");
    menu.setAttribute("aria-hidden", "true");
    if(menuBtn) menuBtn.setAttribute("aria-expanded", "false");
    doc.body.classList.remove("lock");
    if(lastFocus && lastFocus.focus) lastFocus.focus();
  }

  if(menuBtn) menuBtn.addEventListener("click", openMenu);
  if(menuClose) menuClose.addEventListener("click", closeMenu);
  doc.addEventListener("keydown", function(ev){
    if(ev.key === "Escape") closeMenu();
  });
  $$("#menu a").forEach(function(link){
    link.addEventListener("click", closeMenu);
  });

  /* ==========================================================
     作品放大
     ========================================================== */
  var photoFrame = $("#photoFrame");
  var lightbox = $("#lightbox");
  var lbImg = $("#lbImg");
  var lbCloseBtn = $(".lb-close");
  var lbLastFocus = null;

  function openLightbox(){
    if(!photoFrame || !lightbox) return;
    lbLastFocus = doc.activeElement;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    doc.body.classList.add("lock");
    if(lbCloseBtn) lbCloseBtn.focus();
  }

  function closeLightbox(){
    if(!lightbox || !lightbox.classList.contains("open")) return;
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    doc.body.classList.remove("lock");
    if(lbLastFocus && lbLastFocus.focus) lbLastFocus.focus();
  }

  if(photoFrame){
    photoFrame.addEventListener("click", openLightbox);
    photoFrame.addEventListener("keydown", function(ev){
      if(ev.key === "Enter" || ev.key === " " || ev.key === "Spacebar"){
        ev.preventDefault();
        openLightbox();
      }
    });
  }
  $$("[data-lb-close]").forEach(function(el){
    el.addEventListener("click", closeLightbox);
  });
  doc.addEventListener("keydown", function(ev){
    if(ev.key === "Escape") closeLightbox();
  });

  /* ==========================================================
     卡片光斑
     ========================================================== */
  var canHover = false;
  try { canHover = window.matchMedia("(hover: hover)").matches; } catch(err){}

  if(canHover){
    $$(".card").forEach(function(card){
      card.addEventListener("pointermove", function(ev){
        var rect = card.getBoundingClientRect();
        if(!rect.width || !rect.height) return;
        card.style.setProperty("--mx", ((ev.clientX - rect.left) / rect.width * 100) + "%");
        card.style.setProperty("--my", ((ev.clientY - rect.top) / rect.height * 100) + "%");
      });
    });
  }

  /* ==========================================================
     自訂游標（只限桌面）
     ========================================================== */
  if(canHover && !reduceMotion){
    var cursor = $("#cursor");
    if(cursor){
      var cDot = $(".cursor-dot", cursor);
      var cRing = $(".cursor-ring", cursor);
      var px = window.innerWidth / 2;
      var py = window.innerHeight / 2;
      var rxp = px;
      var ryp = py;
      var cRaf = null;

      doc.documentElement.classList.add("has-cursor");

      function cursorLoop(){
        rxp += (px - rxp) * 0.2;
        ryp += (py - ryp) * 0.2;
        if(cRing) cRing.style.transform = "translate(" + rxp + "px," + ryp + "px) translate(-50%,-50%)";
        if(Math.abs(px - rxp) > 0.2 || Math.abs(py - ryp) > 0.2){
          cRaf = window.requestAnimationFrame(cursorLoop);
        } else {
          cRaf = null;
        }
      }

      window.addEventListener("pointermove", function(ev){
        px = ev.clientX;
        py = ev.clientY;
        cursor.classList.add("is-on");
        if(cDot) cDot.style.transform = "translate(" + px + "px," + py + "px) translate(-50%,-50%)";
        if(!cRaf) cRaf = window.requestAnimationFrame(cursorLoop);
      }, { passive: true });

      doc.addEventListener("pointerover", function(ev){
        var t = ev.target;
        if(t && t.closest && t.closest('a,button,[role="button"]')) cursor.classList.add("is-hover");
      });
      doc.addEventListener("pointerout", function(ev){
        var t = ev.target;
        if(t && t.closest && t.closest('a,button,[role="button"]')) cursor.classList.remove("is-hover");
      });
      doc.addEventListener("mouseleave", function(){
        cursor.classList.remove("is-hover");
      });
    }
  }

  /* ==========================================================
     首頁視差（只係幾像素，唔會搶戲）
     ========================================================== */
  var heroBg = $("#heroBg");
  if(heroBg && canHover && !reduceMotion){
    var targetX = 0, targetY = 0, curX = 0, curY = 0, rafId = null;

    function parallaxLoop(){
      curX += (targetX - curX) * 0.055;
      curY += (targetY - curY) * 0.055;
      heroBg.style.transform = "translate3d(" + curX.toFixed(2) + "px," + curY.toFixed(2) + "px,0)";
      if(Math.abs(targetX - curX) > 0.08 || Math.abs(targetY - curY) > 0.08){
        rafId = window.requestAnimationFrame(parallaxLoop);
      } else {
        rafId = null;
      }
    }

    window.addEventListener("pointermove", function(ev){
      targetX = (ev.clientX / window.innerWidth - 0.5) * -18;
      targetY = (ev.clientY / window.innerHeight - 0.5) * -12;
      if(!rafId) rafId = window.requestAnimationFrame(parallaxLoop);
    }, { passive: true });
  }

  /* ==========================================================
     複製電郵
     ========================================================== */
  var EMAIL = "linsicheng0313@gmail.com";
  var toastEl = $("#toast");
  var toastTimer = null;

  function showToast(message){
    if(!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("show");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function(){
      toastEl.classList.remove("show");
    }, 1900);
  }

  function legacyCopy(){
    var area = doc.createElement("textarea");
    area.value = EMAIL;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.top = "-200px";
    area.style.opacity = "0";
    doc.body.appendChild(area);
    area.select();
    try { doc.execCommand("copy"); } catch(err){}
    doc.body.removeChild(area);
  }

  $$("[data-copy]").forEach(function(btn){
    btn.addEventListener("click", function(){
      var done = function(){
        showToast((current && current.contact_copied) || "已複製");
      };
      if(navigator.clipboard && navigator.clipboard.writeText){
        navigator.clipboard.writeText(EMAIL).then(done).catch(function(){
          legacyCopy();
          done();
        });
      } else {
        legacyCopy();
        done();
      }
    });
  });

  /* ==========================================================
     初始化語言
     ========================================================== */
  var initial = "zhHant";
  try {
    var stored = localStorage.getItem("jl.lang");
    if(stored) initial = stored;
  } catch(err){}
  try {
    var wanted = new URLSearchParams(window.location.search).get("lang");
    if(wanted && (wanted === "zhHant" || I18N[wanted])) initial = wanted;
  } catch(err){}
  applyLang(initial, false);
})();

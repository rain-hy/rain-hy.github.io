(() => {
  const stages = [
    {
      title: '阶段一 · 打底', duration: '6–8 周；按指标可能延长到 3 个月',
      focus: '词尾辅音、-ed/-s 是否丢音或多出元音；关键词突出、功能词弱读和基础节奏。单音先诊断，只练基线里最挡理解的两项。',
      expression: '只看 3 个关键词，说完 90 秒日常话题，交代经过和结果；听者能复述你预先写下的 3 个要点。',
      pronunciation: '本周目标在 10 个没练过的短句里至少 8 个做对，并在即兴录音里听到它开始出现。',
      metrics: [
        '最小对立组盲测 ≥ 85%；固定朗读材料 AI 转写错词率 ≤ 5%。',
        '朗读中 -ed/-s 与词尾辅音基本不丢、不加“呃”；20 个功能词弱读能自然用上。',
        '即兴 2 分钟连续说完，没有超过 3 秒的卡顿；中文填充词“那个”“就是”为零。'
      ]
    },
    {
      title: '阶段二 · 迁移到对话', duration: '再用 3–5 个月',
      focus: '讲故事、解释、接追问；把意群、句子重音、弱读带进自由表达；开始练闪音 t、连读同化和单词重音。',
      expression: '10 分钟不照稿对话，能举例、接住 2 个没预告的追问，卡词时能换说法。',
      pronunciation: '听者检查即兴片段里的 10 个目标位置，至少 8 个清楚，且没有因同一个发音问题反复要求重说。',
      metrics: [
        '即兴 AI 转写错词率 ≤ 8%；语速约 120–140 词/分钟；平均每口气 ≥ 6–8 个词。',
        '填充停顿 ≤ 4 次/分钟；母语者好懂评分 ≤ 3（1–9 制，1=非常好懂）。',
        '闪音 t 和常见连读在即兴里稳定出现；三句节奏句时长差 ≤ 20%；15 秒原声听写正确率 ≥ 85%。'
      ]
    },
    {
      title: '阶段三 · 讲清复杂意思', duration: '6–12 个月',
      focus: '比较方案、论证、反驳、改口；把自然节奏带到陌生话题；练语调（升降、降升调）与即兴自动化。',
      expression: '陌生话题准备 1 分钟，讲 3–5 分钟，包含主张、理由、例子和一个例外条件，再接 3 分钟质疑。',
      pronunciation: '让没听过原稿的人听 60 秒，能听出你想强调的重点；被标出的别扭停顿或重音不再集中在同一个老问题。',
      metrics: [
        '语速约 140–170 词/分钟；每口气 ≥ 10 个词；填充停顿 ≤ 2–3 次/分钟，并使用 well、I mean、you know 等英语填充词。',
        '母语者好懂 ≤ 2、口音程度 ≤ 4；由母语者判断能否按意图切换对比重音和降升调。',
        '不看字幕听正常语速美剧，听写正确率 > 90%；即兴讲 3 分钟故事或论证，母语者评价“自然、用词地道”，而非“语法正确但书面”。'
      ]
    },
    {
      title: '阶段四 · 精修', duration: '12 个月以上；不承诺到期达标',
      focus: '向 C2 表达和接近母语者的美音靠拢；练换语域、表达细微立场，以及快节奏和被打断时仍保有自然语流。按反馈滚动调整。',
      expression: '讨论陌生议题，并把同一内容讲给不同对象（同事／非专业听众）；请熟悉 CEFR 的老师按 C2 口语描述独立评估。',
      pronunciation: '两位独立听者盲听匿名即兴样本，分别评可懂度和自然度，再与目标美音样本对照。不只评一段背熟的稿，也不以“完全无口音”为硬门槛。',
      metrics: ['阶段四以陌生议题表达和独立听者评估为主；计划没有给出到期保证或“完全无口音”门槛。']
    }
  ];

  const week = [
    { day: '周一', focus: '定靶', time: '40 分钟', id: 'mon', items: ['20 分钟：听 15–25 秒带稿美音，标意群和重音，录 2 遍对比。', '20 分钟：90 秒即兴，把最挡理解的一项定为本周发音目标。'] },
    { day: '周二', focus: '练准', time: '40 分钟', id: 'tue', items: ['20 分钟：辨听目标音，练 5 个词、5 个短句。', '20 分钟：用新句子和工作场景口述，录音回听并重说一次。'] },
    { day: '周三', focus: '练顺', time: '40 分钟', id: 'wed', items: ['20 分钟：逐句模仿短音频的分组、重音、停顿。', '20 分钟：关掉原音，用自选内容保留同样的节奏，录两版对比。'] },
    { day: '周四', focus: '练接话', time: '40 分钟', id: 'thu', items: ['20 分钟：只看 3 个关键词讲近况或解释一件事。', '20 分钟：找人聊 10 分钟，让对方临时追问；余 10 分钟记一个卡点并重答。'] },
    { day: '周五', focus: '查迁移', time: '40 分钟', id: 'fri', items: ['20 分钟：10 个没练过的短句测目标特征，记对几个。', '20 分钟：换题录 90 秒，不看稿；回听目标有没有自然出现。'] },
    { day: '周六', focus: '真实任务', time: '45 分钟', id: 'sat', items: ['20 分钟：搭档或教练做一次汇报／解释／讨论，约好只纠两个本周目标。', '25 分钟：回听反馈、重录最难的 30 秒，换另一道题再讲一次。'] },
    { day: '周日', focus: '复盘', time: '30 分钟', id: 'sun', items: ['15 分钟：对比周一和周五录音，有外部反馈一起看。', '15 分钟：记数据，定下周两个目标，存好一段带稿音频。'] }
  ];

  const firstWeek = [
    ['周一（40 分钟）', '10 分钟录基线：读一段 30 秒带稿美音，再脱稿说 90 秒“今天工作上遇到什么、怎么处理、结果如何”。10 分钟回听，选一个发音目标、一个节奏目标（听不准就先用“不丢词尾”＋“说清每个意群最重要的词”）。20 分钟标意群、模仿两遍，原始录音保存不覆盖。'],
    ['周二（40 分钟）', '10 分钟辨听；10 分钟练 5 词＋5 句；15 分钟把关键词带进“我昨天做了什么”的口述；最后 5 分钟只重说最不清楚的那句。'],
    ['周三（40 分钟）', '20 分钟练同一段音频的停顿和重音；20 分钟讲“我平时怎么安排工作”，录一遍，听完挑一句重说，检查重点有没有更明显。'],
    ['周四（40 分钟）', '20 分钟练 90 秒“我最近解决了一个什么问题”，只记三个关键词；10 分钟对话，请对方追问“为什么这样做？”和“下次会改什么？”；10 分钟回听并重答卡住的地方。'],
    ['周五（40 分钟）', '20 分钟测 10 个新短句，打勾或标“不确定”；20 分钟做 90 秒新题“说一个你最近改掉的工作习惯”，只回听本周两项，不因一两处磕绊从头录。'],
    ['周六（45 分钟）', '20 分钟模拟工作对话；先不告诉听者你要表达哪三点，结束后让对方复述并指出最难懂的一句。余 25 分钟回听、重录，再换题复测。'],
    ['周日（30 分钟）', '15 分钟填三组复盘数据；15 分钟定下周目标和音频。']
  ];

  const topics = [
    {
      stage: '个体诊断', title: '1. /θ/ 与 /ð/（think, this）',
      check: 'think 发成 sink／fink，this 发成 zis／dis。录 “I think three things”，如果听到 /s/ 的嘶声就回头检查。',
      drill: '舌尖轻放在上下齿之间（露出一点）；吹气、不振动的是 /θ/，振动的是 /ð/。/ð/ 在日常语流里很轻很短，不要为了咬舌把 the 拖长。每天对比 10 组：sink/think、sank/thank、dare/there、day/they。',
      test: '录 “Those three thieves thought they’d thank their mother.”，用语音转写检查是否全对。'
    },
    {
      stage: '个体诊断', title: '2. /r/ 与 /l/，以及词尾 dark L',
      check: '计划提示的检查点：词首 /r/ 摩擦太重；词尾 /l/（feel, people, world）丢掉或发成“哦”，feel 听着像 fee-o；也可自测 n/l 是否混淆。',
      drill: '/r/ 舌尖不碰任何地方，微卷、唇略圆，不要摩擦；dark L 舌尖抵住上齿龈，同时舌后部抬起。练 feel, will, people, world, milk，每个词结尾停一秒，确认舌尖还在上齿龈。',
      test: '录 “The real world will feel a little cold.” 慢放检查每个 l 是否保留。'
    },
    {
      stage: '阶段一', title: '3. 元音 /æ/ /ɛ/ /ʌ/ /ɑ/ 与长短对',
      check: 'bad/bed 一样，cup/cop 一样，ship 像 sheep，full 像 fool。',
      drill: '/æ/ 嘴张大、嘴角拉开、下巴下去；/ɛ/ 半开；/ʌ/ 短促放松、口型小；/ɑ/ 嘴张大、舌低靠后（hot, stop）；/ɪ/ 不是短“衣”，更低更松。每天从 5 对开始：bad/bed/bud、cap/cup/cop、ship/sheep、full/fool、fit/feet。另将 /uː/-/ʊ/ 纳入长短对。',
      test: '把 20 个最小对立词随机打乱念一遍，让 AI 转写或请人听写；目标 ≥90% 才过关。'
    },
    {
      stage: '阶段一', title: '4. 词尾辅音、辅音群与 -ed/-s',
      check: '三种常见错法：丢尾音（worked→work、cats→cat）；加元音（good→goodə）；-ed 读错（walked→walk-ed）。',
      drill: '-ed 三类：清辅音后 /t/（walked, stopped），浊音后 /d/（played, called），t/d 后 /ɪd/（wanted, needed）；-s 同理 /s/ /z/ /ɪz/。句尾或辅音前的爆破音“成阻不爆破”——口型做好就停，不补“呃”。倒着拆读：texts → /s/ → /ts/ → /sts/ → texts。',
      test: '录 “She asked if he texted the kids last week.” 检查 asked 的 /skt/、texted 的 /ɪd/、kids 的 /dz/、last 的 /st/；不丢尾音，也不加多余元音。'
    },
    {
      stage: '个体诊断', title: '5. /v/ 与 /w/',
      check: 'very→wery，west→vest。',
      drill: '/v/ 上齿碰下唇；/w/ 撮圆唇、不碰牙。照镜子练 vine/wine、vest/west、very well。',
      test: '录 “We visited a very wet village.” 对照镜子检查每个 v 是否碰到下唇。'
    },
    {
      stage: '阶段一', title: '6. 弱读与 schwa /ə/',
      check: '功能词全读强式（to→“兔”，for→“佛”，and→“安德”）；如果句子里每个词时长差不多，就检查这个项目。',
      drill: '背熟 20 个高频弱读：a /ə/, the /ðə/, to /tə/, for /fər/, of /əv/, and /ən/, can /kən/, was /wəz/, at /ət/, from /frəm/, you /jə/, your /jər/, them /ðəm/, have /əv/, has /əz/, are /ər/, but /bət/, or /ər/, as /əz/, than /ðən/。can 强读 /kæn/ 与 can’t /kænt/ 的区别靠元音和重音；弱读 can 是听者区分肯定／否定的线索。',
      test: '录 “I can do it, but I can’t do it for you.” 两个 can 的元音要有区别；再录 “a cup of tea”，练习自然连读。'
    },
    {
      stage: '阶段二', title: '7. 闪音 t 与喉塞 t',
      check: 'water, better, little, a lot of 里的 t 发得过重或过清楚。美音里两个元音之间且后一音节不重读时，t 常是很快的轻 d（water≈wader，get it≈ge-dit）；button, mountain 的 t 常是喉塞。',
      drill: '舌尖快速轻弹上齿龈。先练 better, butter, matter, city, party，再跨词练 get it, put it on, what about, a lot of。后面是重读音节时不闪（attack, return 的 t 要送气）。',
      test: '录 “Put it on a little better water bottle.” 慢放检查两个元音间的 t；同时检查 attack 的 t 是否送气。'
    },
    {
      stage: '阶段二', title: '8. 连读、省音与同化',
      check: '词与词之间有停顿，把 “pick it up” 念成三个独立词。',
      drill: '① 辅音＋元音：pick it up→pi-ki-tup；② 元音＋元音加滑音：go on→go-won，I am→I-yam；③ 同化：did you→didja，would you→wouldja，don’t you→don-cha；④ 省音：next day→nex day，last night→las night。先用斜线标连读点，再练 “What are you up to?”（口语近似 “Whaddaya up ta?”）。',
      test: '取 15 秒正常语速美剧或播客，不看字幕听写再核对字幕；标出错误位置，并检查说的时候是否连上。'
    },
    {
      stage: '阶段二', title: '9. 单词重音',
      check: '重音放错音节（DEvelop、PHOtographer），或所有音节一样重。',
      drill: '重读有更长、更响、音高变化三个特征，“更长”最重要。用敲桌子法练 photographer = da-DAAA-da-da；注意词性转移：REcord/reCORD、PREsent/preSENT、PHOtograph/phoTOgraphy/photoGRAphic。',
      test: '录 “I need a photographer to photograph the photographic equipment.” 回听能否听出三个重音位置不同，且重读拍更长。'
    },
    {
      stage: '阶段一起练', title: '10. 句子重音与节奏',
      check: '每个词都重，或重音固定在句末。若 “I didn’t say she stole the money” 只有一种读法，练习对比重音。',
      drill: '固定拍子练三句，总时长应接近（多出的词被压缩）：CATS / CHASE / MICE → the CATS / will CHASE / the MICE → the CATS / will have CHASED / the MICE。再练 “I didn’t say SHE stole it”（是别人）／“I didn’t say she STOLE it”（是借的）。',
      test: '录三句节奏句并比较时长，三句相差 ≤20%。每周固定 5–10 分钟，从第一周开始练。'
    },
    {
      stage: '阶段三', title: '11. 语调升降',
      check: '语调平（像念课文），或每句末尾都上扬。',
      drill: '陈述／wh 问句末尾降（Where are you going? ↘）；是非问句升（Are you coming? ↗）；列举前升后降（apples ↗, bananas ↗, and pears ↘）。高阶降升调 ↘↗ 可表达保留、委婉（“Well, it’s not bad…”）。练习时可夸张模仿音高幅度。',
      test: '录 “You’re coming tonight.” 分别作陈述（↘）、惊讶反问（↗）、确认（↘↗），请他人判断意思；或用 Praat 等看音高曲线。'
    }
  ];

  const topicMaterials = {
    1: [
      { title: '/θ/ as in think', creator: 'Sounds American', sourcePage: 'https://www.youtube.com/watch?v=qC0l6GQZtM4', embed: 'https://www.youtube-nocookie.com/embed/qC0l6GQZtM4', fit: '真人美式发音教学，示范 think、thank、three 等 /θ/ 词项；不是“I think three things”整句原声。', timing: '未核实 15–25 秒片段，不标猜测时间。' },
      { title: '/ð/ as in this', creator: 'Sounds American', sourcePage: 'https://www.youtube.com/watch?v=EZb_EWVCUoE', embed: 'https://www.youtube-nocookie.com/embed/EZb_EWVCUoE', fit: '真人教学示范 this、there、mother、those 等 /ð/ 词项；不是整句练习原声。', timing: '未核实 15–25 秒片段，不标猜测时间。' }
    ],
    2: [
      { title: 'The Dark L · 词尾 dark L', creator: 'San Diego Voice and Accent', sourcePage: 'https://sandiegovoiceandaccent.com/american-english-consonants/advanced-english-pronunciation-practice-the-dark-l', video: 'https://www.youtube.com/watch?v=-Z7Hj5QQrBY&t=721s', embed: 'https://www.youtube-nocookie.com/embed/-Z7Hj5QQrBY?start=721&end=743', fit: '真人美式发音示范，22 秒片段重复练 careful、milk，适合 dark L；不是“The real world will feel a little cold”原声。', timing: '已核对约 12:01–12:23。' },
      { title: 'R and L Sounds – Comparison', creator: 'Rachel’s English', sourcePage: 'https://rachelsenglish.com/pronounce-r-l-sounds-comparison/', video: 'https://www.youtube.com/watch?v=iH-9lqrGbBU&t=184s', embed: 'https://www.youtube-nocookie.com/embed/iH-9lqrGbBU?start=184&end=207', fit: '真人美式 /r/–/l/ 对比；词中 feeling 与 feel 相关，但不能单独代替 dark L 示范。', timing: '已核对约 03:04–03:27。' }
    ],
    3: [
      { title: 'CUP [ʌ] vs. COP [ɑ]', creator: 'Rachel’s English', sourcePage: 'https://rachelsenglish.com/which-uh-vs-ah/', video: 'https://www.youtube.com/watch?v=82f3dLbdChg', embed: 'https://www.youtube-nocookie.com/embed/82f3dLbdChg?start=61', fit: '真人美音示范 cup/cop 对比；不覆盖 bad/bed/bud、ship/sheep 或 full/fool 等整组。', timing: '章节从 01:01 开始；未核实独立 15–25 秒片段。' },
      { title: 'The American English short vowel sounds /æ ɛ ɪ ɑ ʌ/', creator: 'Pronuncian / Seattle Learning Academy', sourcePage: 'https://pronuncian.com/podcasts/episode9', fit: '美国英语发音播客，覆盖多种短元音，页面有原声播放器和逐字稿；不包含全部长短元音对。', timing: '页面未提供已核实的短片时间码。' }
    ],
    4: [
      { title: 'ED ENDINGS (1/3)', creator: 'Rachel’s English', sourcePage: 'https://rachelsenglish.com/ed-endings-2020-1-3/', video: 'https://www.youtube.com/watch?v=gftHWQ6CLu8', embed: 'https://www.youtube-nocookie.com/embed/gftHWQ6CLu8', fit: '真人讲解 -ed 的 /t/、/d/、/ɪd/，并举 walked、played、wanted 等词；不是计划句全文原声。', timing: '未核实 15–25 秒片段。' },
      { title: 'Three difficult final clusters: -sks, -sts, -sps', creator: 'Rachel’s English', sourcePage: 'https://rachelsenglish.com/pronounce-three-difficult-clusters/', video: 'https://www.youtube.com/watch?v=VrTM7SqD2xA', embed: 'https://www.youtube-nocookie.com/embed/VrTM7SqD2xA', fit: '真人示范 tests、asks 等词尾辅音群；不包含 texts 的完整原声，也不讲 -ed 规则。', timing: '未核实片段时间码。' }
    ],
    5: [
      { title: 'How to Make the V Sound', creator: 'Rachel’s English', sourcePage: 'https://rachelsenglish.com/make-v-sound-lesson-excerpt/', video: 'https://www.youtube.com/watch?v=I0_Ab-wCNl4', embed: 'https://www.youtube-nocookie.com/embed/I0_Ab-wCNl4?start=43&end=61', fit: '约 17 秒真人美式示范，听到 very；片中另有学习者发音，不将学习者音当标准示范。', timing: '已核对约 00:43–01:01。' },
      { title: 'Mixing Up the V and W Sounds', creator: 'Rachel’s English', sourcePage: 'https://rachelsenglish.com/mixing-v-w-sounds-english/', video: 'https://www.youtube.com/watch?v=_C_uw2PaA2w', embed: 'https://www.youtube-nocookie.com/embed/_C_uw2PaA2w', fit: '真人美式 V/W 对比，出现 very、visit；不是“We visited a very wet village”整句原声。', timing: '未核实片段时间码。' }
    ],
    6: [
      { title: 'CAN Reductions in American English', creator: 'Rachel’s English', sourcePage: 'https://rachelsenglish.com/can-reductions-in-american-english/', fit: '真人讲解 can 的弱读，页面逐字稿含“I can do it”；没有完整“I can do it, but I can’t do it for you”原声。', timing: '页面未核实短片起止时间。' },
      { title: 'How to Pronounce the Schwa [ə]', creator: 'Rachel’s English', sourcePage: 'https://rachelsenglish.com/english-pronounce-schwa/', video: 'https://www.youtube.com/watch?v=2BmkUa4Mv60', embed: 'https://www.youtube-nocookie.com/embed/2BmkUa4Mv60', fit: '真人教学示范 /ə/ 的放松、快速和非重读特征；不是完整功能词清单原声。', timing: '未核实 15–25 秒片段。' }
    ],
    7: [
      { title: 'The Flap T! American English Pronunciation', creator: 'Rachel’s English', sourcePage: 'https://rachelsenglish.com/', video: 'https://www.youtube.com/watch?v=UMps1maxtVo', embed: 'https://www.youtube-nocookie.com/embed/UMps1maxtVo', fit: '真人美式教学，示范 flap T 及 city、matter 等词；不是计划练习句原声。', timing: '视频章节提示例词段，但未核实 15–25 秒精确区间。' },
      { title: 'The Glottal Stop T /ʔ/', creator: 'San Diego Voice and Accent', sourcePage: 'https://www.youtube.com/watch?v=-gXog9SVBvE', video: 'https://www.youtube.com/watch?v=-gXog9SVBvE&t=418s', embed: 'https://www.youtube-nocookie.com/embed/-gXog9SVBvE?start=418&end=438', fit: '真人美式发音讲解，20 秒选段含 button、hot dog、put this down；不是练习句原声。', timing: '已核对约 06:58–07:18。' }
    ],
    8: [
      { title: 'Connected speech: pick it up', creator: 'Rachel’s English', sourcePage: 'https://www.youtube.com/watch?v=8FzY7cgKOmI', video: 'https://www.youtube.com/watch?v=8FzY7cgKOmI&t=166s', embed: 'https://www.youtube-nocookie.com/embed/8FzY7cgKOmI?start=166&end=188', fit: '22 秒真人美式语流示范，含 pick it up、连读、同化讲解；不是“What are you up to”原声。', timing: '已核对约 02:46–03:08。' },
      { title: '自然语流补充：last night', creator: 'YouTube 发音分析视频', sourcePage: 'https://www.youtube.com/watch?v=BrfsJjk2o4I', video: 'https://www.youtube.com/watch?v=BrfsJjk2o4I&t=523s', embed: 'https://www.youtube-nocookie.com/embed/BrfsJjk2o4I?start=523&end=538', fit: '15 秒对白分析片段含 last night；仅作省音听辨补充，不代表已核实说话者口音身份。', timing: '已核对约 08:43–08:58。' }
    ],
    9: [
      { title: 'English Heteronyms', creator: 'Rachel’s English', sourcePage: 'https://www.youtube.com/watch?v=B3OPNW0DAqQ', embed: 'https://www.youtube-nocookie.com/embed/B3OPNW0DAqQ', fit: '真人美式示范 REcord/reCORD、PREsent/preSENT 的重音变化；未覆盖 photographer 词族。', timing: '未核实短片时间码。' }
    ],
    10: [
      { title: 'Changing Word Stress for Clarification', creator: 'Rachel’s English', sourcePage: 'https://www.youtube.com/watch?v=1rZWKjN9E8M', embed: 'https://www.youtube-nocookie.com/embed/1rZWKjN9E8M', fit: '真人美式示范改变句子重音如何澄清意思，可迁移到“I didn’t say SHE stole it”；不是该练习句原声。', timing: '未核实 15–25 秒片段。' },
      { title: 'Word Stress: Sentence Position', creator: 'Rachel’s English', sourcePage: 'https://www.youtube.com/watch?v=O57QgP_o7QA', embed: 'https://www.youtube-nocookie.com/embed/O57QgP_o7QA', fit: '句内与句末重音变化的真人教学补充；不含计划中的节奏句原声。', timing: '未核实片段时间码。' }
    ],
    11: [
      { title: 'Questions and Intonation: Up or Down?', creator: 'Rachel’s English', sourcePage: 'https://www.youtube.com/watch?v=Aoj4HZlLQBY', embed: 'https://www.youtube-nocookie.com/embed/Aoj4HZlLQBY', fit: '真人美式示范 wh 问句与一般疑问句的升降调差别；不是“You’re coming tonight”三种调型原声。', timing: '未核实短片时间码。' },
      { title: 'Fall-Rise Intonation', creator: 'English with Jennifer', sourcePage: 'https://www.youtube.com/watch?v=8NHa4cVHYBI', embed: 'https://www.youtube-nocookie.com/embed/8NHa4cVHYBI', fit: '真人英语教学补足降升调；不是同一句的降、升、降升三版。', timing: '章节可定位主题，但未核实 15–25 秒精确区间。' }
    ]
  };

  const methods = [
    ['韵律优先（prosody-first）', '每个词都对但像机器人／中式英语。', '周一、周三第二段；阶段一就开始。'],
    ['最小对立对（minimal pairs）', '高频混音：/æ/-/ɛ/、/iː/-/ɪ/、/θ/-/s/、/r/-/l/。', '周二第一段。'],
    ['跟读＋录音回听', '暴露丢词尾、弱读不到位等自己不易察觉的问题。', '每天取 1 句、5–10 秒；用原声与录音 A/B 对比。'],
    ['影子跟读（shadowing）', '适用于正常语速下容易打结的练习。', '阶段二起；先精听并标出重弱读、连读，再影跟。B1 不裸跟生材料。'],
    ['4/3/2 复述', '练 B1→C2 之间的卡顿与书面化。', '周四第一段、阶段二起每周 1 次：讲 4 分钟→压 3 分钟→再压 2 分钟。'],
    ['真人纠音', '补足 AI 对口腔紧张度、元音微偏和自然度判断的盲区。', '每两周 1 次“体检”；阶段二以后必须有真人评分。']
  ];

  const resources = [
    ['系统教材', 'Mastering the American Accent（Lisa Mojsin）', '音素口型图解与中文母语者常见纠错；阶段一–二。', 'https://www.barronseduc.com/world-languages'],
    ['韵律教材', 'American Accent Training（Ann Cook）', '语调、重弱读、连读；阶段一–三。', 'https://www.simonandschuster.com/books/American-Accent-Training-with-Online-Audio/Ann-Cook/Barrons-ESL-Proficiency/9781438065038'],
    ['公开视频／语境检索', 'Rachel’s English ＋ YouGlish', '查看口型与连读规则、查真实语境发音；全程。', 'https://rachelsenglish.com/'],
    ['AI 美音专项', 'BoldVoice', '教练课程与音素／语调反馈；阶段一–三。', 'https://www.boldvoice.com/'],
    ['AI 音素打分', 'ELSA Speak', '单音素反馈与场景对话；阶段一–二。', 'https://elsaspeak.com/en'],
    ['系统视频课', 'Rachel’s English Academy', '结构化课程与异步点评；阶段一–二。', 'https://rachelsenglish.com/academy/'],
    ['异步真人纠音', 'Speechling', '录短句并获取教练语音反馈；阶段一–二。', 'https://speechling.com/'],
    ['1 对 1 真人', 'italki／Preply', '寻找有美音、口音或发音教学背景的老师；阶段一做体检，阶段二–四可做主力。', 'https://www.italki.com/en/'],
    ['即点即聊', 'Cambly', '练开口与临场对话；计划提醒：不把自由聊天当系统纠音。', 'https://www.cambly.com/']
  ];

  const resourceLinks = [
    ['YouGlish', 'https://youglish.com/', '按词语检索真实语境视频；聚合入口，具体说话者须逐条辨认。'],
    ['Preply', 'https://preply.com/', '按口音与发音教学背景筛选一对一老师。'],
    ['Speech Accent Archive', 'https://accent.gmu.edu/', '真人同稿多口音朗读档案；主页说明档案翻新中，样本页当前可访问。']
  ];

  const rubric = [
    ['A · 固定朗读', '约 150 词标准文本（Speech Accent Archive 的 “Please Call Stella” 段＋一段自选新闻）；每阶段录同一段。'],
    ['B · 即兴口语', '随机抽题，准备 30 秒，说 2 分钟并录音；阶段评估换题。'],
    ['C · AI 转写准确率', '将 A、B 交给 Whisper 等转写，统计错词比例。观察机器能否听懂，不等于地道程度。'],
    ['D · 母语者评分', '2–3 位美国听者盲听 B，按 1–9 分别评好懂程度（1=非常好懂）与口音程度（1=无口音）。阶段二以后必须加入真人评分。'],
    ['E · 流利度', '从 B 记录语速（词/分钟）、填充停顿次数和平均每口气词数。']
  ];

  const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]);
  const renderTopicMaterials = (materials = []) => materials.length ? `
    <div class="mt-3 rounded-lg border border-[var(--border)] bg-[var(--background)] p-3 space-y-2">
      <p class="font-bold text-sm text-[var(--foreground)]">真人美音示范</p>
      ${materials.map((material) => `
        <article class="rounded-lg border border-[var(--border)] bg-[var(--card)] p-3 space-y-2">
          <div class="flex flex-wrap items-baseline justify-between gap-1"><p class="font-semibold text-sm">${escapeHTML(material.title)}</p><span class="text-xs text-[var(--muted-foreground)]">${escapeHTML(material.creator)}</span></div>
          <p class="text-sm text-[var(--muted-foreground)]">${escapeHTML(material.fit)}</p>
          <p class="text-xs text-[var(--muted-foreground)]">${escapeHTML(material.timing)}</p>
          ${material.embed ? `<details><summary class="cursor-pointer text-sm font-semibold text-[var(--primary)]">▶ 展开官方播放器试听</summary><div class="mt-2 aspect-video overflow-hidden rounded-lg border border-[var(--border)]"><iframe loading="lazy" class="h-full w-full" src="${escapeHTML(material.embed)}" title="${escapeHTML(material.title)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div></details>` : '<p class="text-xs text-[var(--muted-foreground)]">原页面含官方音频播放器；点击来源页试听。</p>'}
          <a class="inline-block text-xs font-semibold text-[var(--primary)] underline" href="${escapeHTML(material.sourcePage)}" target="_blank" rel="noopener noreferrer">打开 ${escapeHTML(material.creator)} 官方来源</a>
        </article>`).join('')}
      <p class="text-xs text-[var(--muted-foreground)]">这些是目标音或语流示范，不冒充训练句全文原声。网页只嵌入来源方播放器或链接，不下载重托管；YouTube 播放受其平台可用性影响。</p>
    </div>` : '';

  const methodGroup = (title, entries) => `
    <div class="rounded-xl border border-[var(--border)] bg-[var(--background)] p-4">
      <p class="text-xs font-semibold uppercase tracking-wide text-[var(--muted-foreground)]">${title}</p>
      <div class="mt-2 space-y-2">${entries.map((entry) => `
        <details class="rounded-lg border border-[var(--border)] bg-[var(--card)] px-3 py-2">
          <summary class="cursor-pointer font-semibold text-sm">${entry.title}</summary>
          <div class="mt-2 space-y-2 text-sm text-[var(--muted-foreground)]"><p><strong class="text-[var(--foreground)]">自查：</strong>${entry.check}</p><p><strong class="text-[var(--foreground)]">练法：</strong>${entry.drill}</p><p><strong class="text-[var(--foreground)]">自测：</strong>${entry.test}</p>${renderTopicMaterials(entry.materials)}</div>
        </details>`).join('')}</div>
    </div>`;

  const readJSON = (key, fallback) => {
    try { const value = localStorage.getItem(key); return value ? JSON.parse(value) : fallback; }
    catch (_) { return fallback; }
  };
  const WEEK_KEY = 'nos_huey_week_v1';
  const REVIEW_KEY = 'nos_huey_review_v1';
  const STAGE_KEY = 'nos_huey_stage_v1';
  let done = readJSON(WEEK_KEY, {});
  let review = readJSON(REVIEW_KEY, {});
  let selectedStage = Number(localStorage.getItem(STAGE_KEY) || 0);
  if (!Number.isInteger(selectedStage) || selectedStage < 0 || selectedStage >= stages.length) selectedStage = 0;

  function renderStages() {
    const tabs = document.getElementById('huey-stage-tabs');
    const content = document.getElementById('huey-stage-content');
    if (!tabs || !content) return;
    tabs.innerHTML = stages.map((stage, i) => `<button type="button" role="tab" aria-selected="${i === selectedStage}" onclick="selectHueyStage(${i})" class="px-3 py-3 rounded-xl border text-left transition ${i === selectedStage ? 'bg-[var(--primary)] text-[var(--primary-foreground)] border-[var(--primary)]' : 'bg-[var(--background)] border-[var(--border)] hover:border-[var(--primary)]'}"><span class="block text-sm font-bold">${stage.title}</span><span class="block mt-1 text-xs ${i === selectedStage ? 'opacity-80' : 'text-[var(--muted-foreground)]'}">${stage.duration}</span></button>`).join('');
    const stage = stages[selectedStage];
    content.innerHTML = `<div class="mt-3 p-4 sm:p-5 rounded-xl bg-[var(--background)] border border-[var(--border)] space-y-4"><div class="flex flex-col sm:flex-row sm:justify-between gap-2"><h4 class="text-base font-bold">${stage.title}</h4><span class="text-xs font-semibold text-[var(--muted-foreground)]">${stage.duration}</span></div><div class="grid grid-cols-1 md:grid-cols-3 gap-3"><div class="p-3 rounded-lg bg-[var(--card)] border border-[var(--border)]"><p class="text-xs font-bold text-[var(--muted-foreground)]">主攻</p><p class="text-sm mt-1">${stage.focus}</p></div><div class="p-3 rounded-lg bg-[var(--card)] border border-[var(--border)]"><p class="text-xs font-bold text-[var(--muted-foreground)]">表达过关</p><p class="text-sm mt-1">${stage.expression}</p></div><div class="p-3 rounded-lg bg-[var(--card)] border border-[var(--border)]"><p class="text-xs font-bold text-[var(--muted-foreground)]">发音过关</p><p class="text-sm mt-1">${stage.pronunciation}</p></div></div><div><p class="text-sm font-bold">本阶段硬指标</p><ul class="mt-1.5 list-disc pl-5 space-y-1 text-sm text-[var(--muted-foreground)]">${stage.metrics.map((metric) => `<li>${metric}</li>`).join('')}</ul></div><p class="text-xs text-[var(--muted-foreground)]">每阶段用不同题目，隔一周测两次；日历周期仅供排期，过关看指标。</p></div>`;
  }

  function renderWeek() {
    const grid = document.getElementById('huey-week-grid');
    if (!grid) return;
    const items = week.flatMap((day) => day.items.map((_, index) => `${day.id}-${index}`));
    const completed = items.filter((key) => done[key]).length;
    const count = document.getElementById('huey-week-count');
    if (count) count.textContent = `本周完成 ${completed} / ${items.length} 项`;
    grid.innerHTML = week.map((day) => `<article class="rounded-xl border border-[var(--border)] bg-[var(--background)] p-4"><div class="flex items-start justify-between gap-2"><div><h4 class="font-bold">${day.day} <span class="text-[var(--muted-foreground)]">· ${day.focus}</span></h4></div><span class="text-xs font-semibold whitespace-nowrap text-[var(--muted-foreground)]">${day.time}</span></div><div class="mt-3 space-y-2">${day.items.map((item, index) => { const key = `${day.id}-${index}`; return `<label class="flex items-start gap-2.5 text-sm leading-relaxed cursor-pointer"><input type="checkbox" data-huey-task="${key}" ${done[key] ? 'checked' : ''} class="mt-1 accent-[var(--primary)]"><span>${item}</span></label>`; }).join('')}</div></article>`).join('');
  }

  function renderFirstWeek() {
    const root = document.getElementById('huey-first-week');
    if (!root) return;
    root.innerHTML = firstWeek.map(([title, body], i) => `<details ${i === 0 ? 'open' : ''} class="rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3"><summary class="cursor-pointer font-bold text-sm">${title}</summary><p class="text-sm text-[var(--muted-foreground)] mt-2 leading-relaxed">${body}</p></details>`).join('');
  }

  function renderTopics() {
    const root = document.getElementById('huey-pronunciation-list');
    if (!root) return;
    const groups = [
      { title: '阶段一 · 打底（按顺序）', ids: [4, 6, 10, 3] },
      { title: '阶段二 · 对话迁移', ids: [7, 8, 9] },
      { title: '阶段三 · 语调进阶', ids: [11] },
      { title: '个体诊断 · 按自测决定是否纳入', ids: [1, 2, 5] }
    ];
    root.innerHTML = groups.map((group) => {
      const orderedTopics = group.ids.map((id) => {
        const topic = topics.find((item) => Number(item.title.match(/^\d+/)?.[0]) === id);
        return topic ? { ...topic, materials: topicMaterials[id] || [] } : null;
      }).filter(Boolean);
      return methodGroup(group.title, orderedTopics);
    }).join('');
  }

  function renderSimpleLists() {
    const methodRoot = document.getElementById('huey-methods');
    if (methodRoot) methodRoot.innerHTML = methods.map(([name, target, when]) => `<details class="rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3"><summary class="cursor-pointer font-bold text-sm">${name}</summary><div class="mt-2 space-y-1.5 text-sm text-[var(--muted-foreground)]"><p><strong class="text-[var(--foreground)]">解决：</strong>${target}</p><p><strong class="text-[var(--foreground)]">安排：</strong>${when}</p></div></details>`).join('');
    const resourceRoot = document.getElementById('huey-resources');
    if (resourceRoot) resourceRoot.innerHTML = resources.map(([type, name, use, url]) => `<div class="rounded-xl border border-[var(--border)] bg-[var(--background)] p-3"><p class="text-xs font-semibold text-[var(--muted-foreground)]">${type}</p><p class="font-bold text-sm mt-0.5">${name}</p><p class="text-sm text-[var(--muted-foreground)] mt-1">${use}</p><a class="inline-block mt-2 text-xs font-semibold text-[var(--primary)] underline" href="${url}" target="_blank" rel="noopener noreferrer">打开官网 / 书目页</a></div>`).join('') + `<div class="rounded-xl border border-[var(--border)] bg-[var(--background)] p-3"><p class="font-semibold text-sm">其他计划资源</p><div class="mt-2 flex flex-wrap gap-x-3 gap-y-1">${resourceLinks.map(([name, url, note]) => `<a class="text-xs font-semibold text-[var(--primary)] underline" href="${url}" target="_blank" rel="noopener noreferrer" title="${note}">${name} 官方入口</a>`).join('')}</div><p class="mt-2 text-xs text-[var(--muted-foreground)]">链接只指向官网；实际试听、注册及课程访问条件以各平台页面为准。本页不列未核实价格。</p></div>`;
    const rubricRoot = document.getElementById('huey-rubric');
    if (rubricRoot) rubricRoot.innerHTML = rubric.map(([title, body]) => `<div class="rounded-xl border border-[var(--border)] bg-[var(--background)] p-4"><h4 class="font-bold text-sm">${title}</h4><p class="mt-1 text-sm text-[var(--muted-foreground)]">${body}</p></div>`).join('');
  }

  function saveReview() {
    review = {
      time: document.getElementById('huey-review-time')?.value || '',
      transfer: document.getElementById('huey-review-transfer')?.value || '',
      listener: document.getElementById('huey-review-listener')?.value || ''
    };
    localStorage.setItem(REVIEW_KEY, JSON.stringify(review));
  }

  window.selectHueyStage = (index) => {
    if (!Number.isInteger(index) || index < 0 || index >= stages.length) return;
    selectedStage = index;
    localStorage.setItem(STAGE_KEY, String(index));
    renderStages();
  };

  window.resetHueyWeek = () => {
    if (!window.confirm('要清除本地保存的 Huey 本周打卡和周复盘吗？')) return;
    done = {};
    review = {};
    localStorage.removeItem(WEEK_KEY);
    localStorage.removeItem(REVIEW_KEY);
    renderWeek();
    ['huey-review-time', 'huey-review-transfer', 'huey-review-listener'].forEach((id) => { const field = document.getElementById(id); if (field) field.value = ''; });
  };

  const weekGrid = document.getElementById('huey-week-grid');
  if (weekGrid) weekGrid.addEventListener('change', (event) => {
    const checkbox = event.target.closest('[data-huey-task]');
    if (!checkbox) return;
    done[checkbox.dataset.hueyTask] = checkbox.checked;
    localStorage.setItem(WEEK_KEY, JSON.stringify(done));
    const items = week.flatMap((day) => day.items.map((_, index) => `${day.id}-${index}`));
    const count = document.getElementById('huey-week-count');
    if (count) count.textContent = `本周完成 ${items.filter((key) => done[key]).length} / ${items.length} 项`;
  });

  ['huey-review-time', 'huey-review-transfer', 'huey-review-listener'].forEach((id) => {
    const field = document.getElementById(id);
    if (!field) return;
    const key = id.replace('huey-review-', '');
    field.value = review[key] || '';
    field.addEventListener('input', saveReview);
  });

  renderStages();
  renderWeek();
  renderFirstWeek();
  renderTopics();
  renderSimpleLists();
})();

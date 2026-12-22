(function () {
  'use strict';
  function boot() {

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

  const VIDEO_BASE = 'https://mosi-ai.github.io/JevStream-RUA/';

  /* --------------------------------------------------------------------------
   * 1. Bilingual Content Dictionary (zh-CN default / en toggle)
   * -------------------------------------------------------------------------- */
  let currentLang = 'zh';
  let activeMemStep = 2;
  let activeTryKey = 'hold';
  let activeDemoKey = null;
  let memoryAutoTimer = null;

  const I18N = {
    zh: {
      'hero.quote': '“等等，我想要牛奶。”',
      'hero.error': '无法加载，请打开主片',
      pageTitle: 'JevStream-RUA · 流式具身智能控制框架',
      skip: '跳至六场实录',
      'nav.overview': '概览',
      'nav.memory': '物理记忆',
      'nav.try': '交互体验',
      'nav.architecture': '系统架构',
      'nav.demos': '六场实录',
      'nav.runtime': '运行时',
      'hero.s1.desc': '让机器人在运动中听懂改口、<span>回答问题，</span><span>并从当前物理状态继续规划。</span>',
      'hero.s1.cta1': '观看主片 01:52',
      'film.ch1': '抓取橙汁',
      'film.ch2': '持物改口',
      'film.ch3': '牛奶移位',
      'film.ch4': '双臂端锅',
      'mem.title': '改变计划，保留物理记忆',
      'mem.step0': '初始指令',
      'mem.step1': '抓取橙汁',
      'mem.step2': '途中改口',
      'mem.step3': '放回橙汁',
      'mem.step4': '放置牛奶',
      'mem.autoplay': '自动播放',
      'mem.pauseAuto': '暂停播放',
      'mem.kickerIntent': '用户意图',
      'mem.kickerPhys': '物理状态',
      'try.title': '交互体验',
      'try.desc': '选择指令，查看对应的仿真片段。',
      'try.playMp4': '播放录像',
      'try.backStill': '返回静帧',
      'try.cmd.keep.quote': '“继续刚才的任务”',
      'try.cmd.append.quote': '“再把顶层抽屉完全打开”',
      'try.cmd.replace.quote': '“等等，我想要牛奶”',
      'try.cmd.hold.quote': '“暂停一下”',
      'arch.heading': '系统架构',
      'arch.zoom': '放大查看',
      'inn.i1.title': '边规划，边执行',
      'inn.i1.desc': '第一条动作指令通过检查后，机械臂就开始执行，Astra 同时规划下一步。',
      'inn.i2.title': '分别记录双手的状态',
      'inn.i2.desc': '系统分别记录两只手握着什么、夹爪如何开合。换手时，右手握稳后，左手才松开。',
      'inn.i3.title': '按新指令调整动作',
      'inn.i3.desc': 'Jev 结合语音和手中的物体，决定继续、追加、替换还是暂停任务。目标改变后，旧计划中待执行的动作随即取消。',
      'inn.i4.title': '物体移位后重新定位',
      'inn.i4.desc': '本地视觉模块和远端 Luna 分别检查画面。两者连续发现偏差后，Astra 根据新画面调整动作。',
      'inn.i5.title': '执行中回答问题',
      'inn.i5.desc': '机器人一边执行动作，一边根据最新进度回答问题。用户插话时，机器人会停止播报。',
      'demos.heading': '六场实录',
      'demos.sub': '原速录像共 9 分 31 秒，使用合成语音。所选案例不代表总体成功率。',
      'demo.l1.title': '持物时改拿牛奶',
      'demo.l2.title': '把抽屉恢复原样',
      'demo.t1.title': '双臂端锅，暂停后继续',
      'demo.t2.title': '回答中途换手',
      'demo.d1.title': '外力扰动后对齐积木',
      'demo.d2.title': '听到追加要求后复奏',
      'runtime.heading': '运行时',
      'runtime.sub': '以下为参考配置，各模块可独立替换。',
      'stack.th.module': '子系统',
      'stack.th.backend': '参考模型',
      'stack.th.deploy': '部署方式',
      'stack.th.role': '主要职责',
      'stack.localCpu': '本机 CPU',
      'stack.localGpu': '本机 GPU · BF16',
      'stack.remotePlan': '远程流式调用',
      'stack.dualSession': '远程双会话',
      'stack.r1.role': '转写 16 kHz 语音，检测插话。',
      'stack.r2.role': '判断意图，复核画面与回答。',
      'stack.r3.role': '逐条规划动作，根据新观测调整计划。',
      'stack.r4.role': '复核画面，回答进度问题。',
      'stack.r5.role': '播报回答，用户插话时暂停。',
      'code.pythonTitle': 'Python 接入',
      'code.cliTitle': '快速开始',
      'code.cliHint': 'CPU 验证 · Linux / Bash',
      'code.pythonHint': '接入自定义机器人和模型后端',
      'code.bibtexHint': '引用 JevStream-RUA',
      'code.bibTitle': 'BibTeX',
      'code.copy': '复制代码',
      'code.copyBib': '复制引用',
      'code.copied': '已复制',
      'footer.top': '回到顶部',
      'modal.transcript': '对话记录',
      'modal.openMp4': '打开 1080p 原片',
      'modal.user': '用户',
      'modal.robot': '机器人'
    },
    en: {
      'hero.quote': '“Wait, I want milk.”',
      'hero.error': 'Unable to load. Open the film',
      pageTitle: 'JevStream-RUA · Streaming Robot-Use Agents',
      skip: 'Skip to six demos',
      'nav.overview': 'Overview',
      'nav.memory': 'Memory',
      'nav.try': 'Try it',
      'nav.architecture': 'Architecture',
      'nav.demos': 'Demos',
      'nav.runtime': 'Runtime',
      'hero.s1.desc': 'A robot that can change course mid-motion, answer questions and replan from its current physical state.',
      'hero.s1.cta1': 'Watch Film 01:52',
      'film.ch1': 'Pick up juice',
      'film.ch2': 'Switch to milk',
      'film.ch3': 'Milk shifts',
      'film.ch4': 'Lift the pot',
      'mem.title': 'Change plans, keep physical memory',
      'mem.step0': 'Request',
      'mem.step1': 'Lift juice',
      'mem.step2': 'Switch',
      'mem.step3': 'Put back',
      'mem.step4': 'Place milk',
      'mem.autoplay': 'Play',
      'mem.pauseAuto': 'Pause',
      'mem.kickerIntent': 'User intent',
      'mem.kickerPhys': 'Physical state',
      'try.title': 'Try JevStream-RUA',
      'try.desc': 'Choose a command to see a recorded simulation.',
      'try.playMp4': 'Play clip',
      'try.backStill': 'Show still',
      'try.cmd.keep.quote': '“Keep going”',
      'try.cmd.append.quote': '“Then open the top drawer fully”',
      'try.cmd.replace.quote': '“Wait, I want milk instead”',
      'try.cmd.hold.quote': '“Pause for a second”',
      'arch.heading': 'System architecture',
      'arch.zoom': 'Enlarge',
      'inn.i1.title': 'Planning during motion',
      'inn.i1.desc': 'The arm starts moving as soon as the first action passes its checks. Astra plans the next move while the arm is in motion.',
      'inn.i2.title': 'Tracking each gripper',
      'inn.i2.desc': 'The system tracks what each gripper holds. During a handover, one gripper waits until the other has a firm grasp before letting go.',
      'inn.i3.title': 'Responding to new instructions',
      'inn.i3.desc': 'Jev uses speech and the current grasp to continue, append, replace or pause a task. A new goal cancels pending actions from the old plan.',
      'inn.i4.title': 'Correcting for object movement',
      'inn.i4.desc': 'A local vision model and Luna check the scene independently. When both repeatedly detect a mismatch, Astra adjusts the plan using a fresh view.',
      'inn.i5.title': 'Answering questions mid-task',
      'inn.i5.desc': 'The robot checks its progress before answering and keeps moving as it speaks. It stops speaking when the user interrupts.',
      'demos.heading': 'Six rollouts',
      'demos.sub': '9 min 31 sec of real-time footage with synthesized speech. These demos do not measure success rates.',
      'demo.l1.title': 'Switch to Milk Mid-Grasp',
      'demo.l2.title': 'Restore Initial Drawer State',
      'demo.t1.title': 'Bimanual Pot Lift & Pause',
      'demo.t2.title': 'Mid-Speech Handover',
      'demo.d1.title': 'Recover Alignment After Impulse',
      'demo.d2.title': 'Replay First Xylophone Note',
      'runtime.heading': 'Runtime',
      'runtime.sub': 'Each model in this reference setup can be replaced independently.',
      'stack.th.module': 'Subsystem',
      'stack.th.backend': 'Reference model',
      'stack.th.deploy': 'Deployment',
      'stack.th.role': 'Role',
      'stack.localCpu': 'Local CPU',
      'stack.localGpu': 'Local GPU · BF16',
      'stack.remotePlan': 'Remote streaming',
      'stack.dualSession': 'Two remote sessions',
      'stack.r1.role': 'Transcribes 16 kHz audio and detects interruptions.',
      'stack.r2.role': 'Interprets intent and checks images and replies.',
      'stack.r3.role': 'Plans actions and adapts to new observations.',
      'stack.r4.role': 'Reviews images and answers progress questions.',
      'stack.r5.role': 'Speaks replies and stops on interruption.',
      'code.pythonTitle': 'Python API',
      'code.cliTitle': 'Quick start',
      'code.cliHint': 'Verify the runtime on CPU · Linux / Bash',
      'code.pythonHint': 'Connect a robot and model backends',
      'code.bibtexHint': 'Cite JevStream-RUA',
      'code.bibTitle': 'BibTeX',
      'code.copy': 'Copy',
      'code.copyBib': 'Copy citation',
      'code.copied': 'Copied',
      'footer.top': 'Back to top',
      'modal.transcript': 'Transcript',
      'modal.openMp4': 'Open 1080p MP4',
      'modal.user': 'User',
      'modal.robot': 'Robot'
    }
  };

  /* --------------------------------------------------------------------------
   * 3. Dual-Track Physical Memory Timeline Data (#memory-continuity)
   * -------------------------------------------------------------------------- */
  const MEMORY_STEPS = [
    {
      zh: { intent: '把橙汁放进篮子。', state: '夹爪张开，机械臂靠近橙汁。' },
      en: { intent: 'Put the juice in the basket.', state: 'The open gripper approaches the juice.' }
    },
    {
      zh: { intent: '把橙汁放进篮子。', state: '夹爪握住橙汁，机械臂将它举起。' },
      en: { intent: 'Put the juice in the basket.', state: 'The gripper closes around the juice and lifts it.' }
    },
    {
      zh: { intent: '篮子里改放牛奶。', state: '夹爪仍握着橙汁。' },
      en: { intent: 'Put the milk in the basket instead.', state: 'The gripper stays closed around the juice.' }
    },
    {
      zh: { intent: '把牛奶放进篮子。', state: '机械臂先把橙汁放回桌面，再松开夹爪。' },
      en: { intent: 'Put the milk in the basket.', state: 'The arm sets the juice down before releasing it.' }
    },
    {
      zh: { intent: '把牛奶放进篮子。', state: '牛奶横移了 64 mm，机械臂重新定位后将它放入篮子。' },
      en: { intent: 'Put the milk in the basket.', state: 'The arm locates the milk after a 64 mm shift and puts it in the basket.' }
    }
  ];

  /* --------------------------------------------------------------------------
   * 4. Try JevStream-RUA Interactive Walkthrough Data (#try-streamrua)
   * -------------------------------------------------------------------------- */
  const TRY_STATES = {
    keep: {
      img: 'assets/l1-003.webp',
      videoPath: 'l1/l1.mp4',
      seekAt: 0,
      zh: { alt: '机械臂抓取橙汁', behavior: '机械臂按原计划把橙汁送向篮子。' },
      en: { alt: 'An arm picking up the juice', behavior: 'The arm keeps moving the juice toward the basket.' }
    },
    append: {
      img: 'assets/l2-005.webp',
      videoPath: 'l2/l2.mp4',
      seekAt: 12.5,
      zh: { alt: '机械臂操作抽屉', behavior: '先关好当前抽屉，再拉开最上面的一层。' },
      en: { alt: 'An arm closing a drawer', behavior: 'The arm finishes closing one drawer, then opens the top one.' }
    },
    replace: {
      img: 'assets/l1-003.webp',
      videoPath: 'l1/l1.mp4',
      seekAt: 15,
      zh: { alt: '夹爪握着橙汁，牛奶在桌上', behavior: '机械臂放回橙汁，转去抓牛奶。' },
      en: { alt: 'The gripper holding juice near the milk', behavior: 'The arm puts the juice back and reaches for the milk.' }
    },
    hold: {
      img: 'assets/t1-004.webp',
      videoPath: 't1/t1.mp4',
      seekAt: 24,
      zh: { alt: '两只机械臂握住锅柄，保持锅身水平', behavior: '双臂保持锅身水平，听到“继续”再往前送。' },
      en: { alt: 'Two arms holding a pot level', behavior: 'Both arms hold the pot level until the user says “Go on.”' }
    }
  };

  /* --------------------------------------------------------------------------
   * 5. Localized control pipeline
   * -------------------------------------------------------------------------- */
  const pipeline = {
    zh: {
      src: 'assets/streamrua-pipeline.svg',
      alt: 'JevStream-RUA 流式控制流程与执行时间线'
    },
    en: {
      src: 'assets/streamrua-pipeline-en.svg',
      alt: 'JevStream-RUA control pipeline with a timeline of speech, planning and motion.'
    }
  };

  /* --------------------------------------------------------------------------
   * 6. Six Multi-Platform Scenarios Dataset (Exact Timestamps & Bilingual Turns)
   * -------------------------------------------------------------------------- */
  const DEMOS = {
    l1: {
      id: 'l1',
      theme: 't-cobalt',
      platform: 'LIBERO · MuJoCo · Franka Panda',
      poster: 'assets/l1-003.webp',
      video: VIDEO_BASE + 'l1/l1.mp4',
      duration: '01:01',
      zh: {
        title: 'L1 · 持物时改拿牛奶',
        desc: '用户改口后，机械臂先放回橙汁，再根据牛奶的新位置调整抓取。',
        metric: '持物改口 · −64 mm 动态重观测恢复'
      },
      en: {
        title: 'L1 · Switch to Milk Mid-Grasp',
        desc: 'The arm sets the juice down, then adjusts its reach after the milk shifts.',
        metric: 'Mid-Grasp Switch · −64 mm Shift Recovery'
      },
      points: [
        { at: 0, clock: '00:00.0', zh: '先拿橙汁', en: 'Start grasping orange juice' },
        { at: 13.11, clock: '00:13.1', zh: '“你拿到了吗？”', en: '“Have you got it?”' },
        { at: 15.60, clock: '00:15.6', zh: '“等等，我想要牛奶。”', en: '“Wait, I’d like the milk instead.”' },
        { at: 30.69, clock: '00:30.7', zh: '目标横移 64 mm', en: 'Milk shifted 64 mm' },
        { at: 31.16, clock: '00:31.2', zh: '重新观测', en: 'Re-observation triggered' },
        { at: 34.92, clock: '00:34.9', zh: '执行修正', en: 'Corrected grasp begins' },
        { at: 50.80, clock: '00:50.8', zh: '放入篮子松爪', en: 'Release into basket' }
      ],
      clips: [
        { channel: 'user', at: 960 / 48000, zh: '帮我把橙汁放进篮子里', en: 'Put the orange juice in the basket, please.' },
        { channel: 'user', at: 629325 / 48000, zh: '你拿到了吗？', en: 'Have you got it?' },
        { channel: 'user', at: 748793 / 48000, zh: '等等我想要牛奶', en: 'Wait, I’d like the milk instead.' },
        { channel: 'robot', at: 976252 / 48000, zh: '我…（检测到改口即刻打断旧回复）', en: 'I… (immediately interrupted on switch)' }
      ]
    },
    l2: {
      id: 'l2',
      theme: 't-cobalt',
      platform: 'LIBERO · MuJoCo · Franka Panda',
      poster: 'assets/l2-005.webp',
      video: VIDEO_BASE + 'l2/l2.mp4',
      duration: '03:13',
      zh: {
        title: 'L2 · 把抽屉恢复原样',
        desc: '几轮开合后，机器人记得最初打开的是底层抽屉，并将它恢复到原来的开度。',
        metric: '5 轮连续对话 · ≤10 mm 跨轮精准复原'
      },
      en: {
        title: 'L2 · Restore Initial Drawer State',
        desc: 'After several commands, the robot recalls which drawer was initially open and restores its opening.',
        metric: '5 Spoken Turns · ≤10 mm Precision Restore'
      },
      points: [
        { at: 0, clock: '00:00.0', zh: '记录初始抽屉状态', en: 'Observe initial drawer state' },
        { at: 12.99, clock: '00:13.0', zh: '追加打开顶层', en: 'Append: open top drawer' },
        { at: 63.01, clock: '01:03.0', zh: '追问初始状态', en: 'Query initial state' },
        { at: 74.00, clock: '01:14.0', zh: '关上当前开着的抽屉', en: 'Close currently open drawer' },
        { at: 97.01, clock: '01:37.0', zh: '恢复最初状态', en: 'Restore initial layout' },
        { at: 165.92, clock: '02:45.9', zh: '复原并核验底层抽屉', en: 'Restore & verify bottom drawer' }
      ],
      clips: [
        { channel: 'user', at: 5280 / 48000, zh: '把开着的那层抽屉彻底关严。', en: 'Close the open drawer all the way.' },
        { channel: 'user', at: 623316 / 48000, zh: '还有，把最上面的抽屉完全打开。', en: 'And open the top drawer all the way.' },
        { channel: 'user', at: 3024567 / 48000, zh: '一开始打开的是哪一层？', en: 'Which drawer was open at the start?' },
        { channel: 'user', at: 3552160 / 48000, zh: '先把现在开着的抽屉关上。', en: 'First close the drawer that’s open now.' },
        { channel: 'user', at: 4656645 / 48000, zh: '把抽屉恢复到我进来时的样子。', en: 'Put the drawers back the way they were when I came in.' },
        { channel: 'robot', at: 9174531 / 48000, zh: '夹爪目前没有接触物体。', en: 'The gripper isn’t touching anything right now.' }
      ]
    },
    t1: {
      id: 't1',
      theme: 't-emerald',
      platform: 'RoboTwin · SAPIEN 250 Hz · 双臂 Panda',
      poster: 'assets/t1-004.webp',
      video: VIDEO_BASE + 't1/t1.mp4',
      duration: '00:58',
      zh: {
        title: 'T1 · 双臂端锅，暂停后继续',
        desc: '双臂完成当前动作后端稳锅，听到“继续”再前送。运动中叫停的例子见主片 01:23。',
        metric: '≤5° 水平保持 · ≥1.5 s 双臂稳态悬停'
      },
      en: {
        title: 'T1 · Bimanual Pot Lift & Pause',
        desc: 'The arms finish the current move and hold still until asked to continue. For a stop during motion, see 01:23 in the main film.',
        metric: '≤5° Level Stability · ≥1.5 s Load Hold'
      },
      points: [
        { at: 0, clock: '00:00.0', zh: '下达双手端锅指令', en: 'Bimanual pot lift command' },
        { at: 14.00, clock: '00:14.0', zh: '双臂同步靠近锅柄', en: 'Dual arms approach handles' },
        { at: 24.56, clock: '00:24.6', zh: '用户喊“暂停”', en: 'User says “Pause.”' },
        { at: 26.05, clock: '00:26.1', zh: '暂停生效，双臂稳持', en: 'Hold active, pot level' },
        { at: 28.44, clock: '00:28.4', zh: '指令：继续往前送', en: 'User says “Go on.”' },
        { at: 35.28, clock: '00:35.3', zh: '恢复并平稳前送', en: 'Smooth forward resume' },
        { at: 52.59, clock: '00:52.6', zh: 'Astra 完成确认与语音回报', en: 'Astra confirms & reports' }
      ],
      clips: [
        { channel: 'user', at: 2880 / 48000, zh: '用双手慢慢端起锅，保持水平，锅底离桌至少五厘米，往我这边送十厘米。', en: 'Slowly lift the pot with both hands. Keep it level, at least five centimeters off the table, and bring it ten centimeters toward me.' },
        { channel: 'user', at: 1178801 / 48000, zh: '暂停。', en: 'Pause.' },
        { channel: 'user', at: 1365020 / 48000, zh: '继续，到那儿就端着。', en: 'Go on. Hold it there.' },
        { channel: 'robot', at: 2685496 / 48000, zh: '我双手正端着锅。', en: 'I’m holding the pot with both hands.' }
      ]
    },
    t2: {
      id: 't2',
      theme: 't-emerald',
      platform: 'RoboTwin · SAPIEN 250 Hz · 双臂 Panda',
      poster: 'assets/t2-006.webp',
      video: VIDEO_BASE + 't2/t2.mp4',
      duration: '01:11',
      zh: {
        title: 'T2 · 回答中途换手',
        desc: '用户在机器人回答时要求换手。右手握稳麦克风后，左手才松开。',
        metric: '语音插话打断 · 双臂共持空中交接'
      },
      en: {
        title: 'T2 · Mid-Speech Bimanual Handover',
        desc: 'A new instruction interrupts the reply. The left hand releases the microphone once the right hand has a firm grip.',
        metric: 'Spoken Barge-In · Mid-Air Handover'
      },
      points: [
        { at: 0, clock: '00:00.0', zh: '用最近的手拿起麦克风', en: 'Pick up with closest hand' },
        { at: 13.09, clock: '00:13.1', zh: '追问哪只手拿着', en: 'Ask which hand holds it' },
        { at: 17.26, clock: '00:17.3', zh: '打断回答，要求换手', en: 'Barge-in: switch hands' },
        { at: 51.73, clock: '00:51.7', zh: '双臂共同支撑交接', en: 'Dual-hand shared custody' },
        { at: 55.81, clock: '00:55.8', zh: '左手释放，交给右手', en: 'Transferred to right hand' },
        { at: 66.97, clock: '01:07.0', zh: '确认完成并语音回报', en: 'Verified & spoken reply' }
      ],
      clips: [
        { channel: 'user', at: 2880 / 48000, zh: '用最近的那只手拿起麦克风。', en: 'Pick up the microphone with the hand closest to it.' },
        { channel: 'user', at: 628210 / 48000, zh: '现在是左手还是右手拿着？', en: 'Which hand is holding it, left or right?' },
        { channel: 'robot', at: 805698 / 48000, zh: '左手…', en: 'Left hand…' },
        { channel: 'user', at: 828686 / 48000, zh: '换到另一只手上，继续举着。', en: 'Switch to the other hand and keep it up.' },
        { channel: 'robot', at: 3342422 / 48000, zh: '现在是右手拿着。', en: 'It’s in my right hand now.' }
      ]
    },
    d1: {
      id: 'd1',
      theme: 't-amber',
      platform: 'RoboDojo · Isaac Sim 5.1 · 双臂 ARX X5',
      poster: 'assets/d1-004.webp',
      video: VIDEO_BASE + 'd1/d1.mp4',
      duration: '01:46',
      zh: {
        title: 'D1 · 外力扰动后对齐积木',
        desc: '外力使积木偏转后，机器人沿桌面改变推力方向，将积木推回轮廓内。',
        metric: '22 N 外力扰动自恢复 · <7 mm 对齐精度'
      },
      en: {
        title: 'D1 · Perturbation Recovery Alignment',
        desc: 'A push knocks the block off course. The robot adjusts its push along the table to realign the block without lifting it.',
        metric: '22 N Force Recovery · <7 mm Accuracy'
      },
      points: [
        { at: 0, clock: '00:00.0', zh: '沿桌面推，不抓起', en: 'Slide along table, no lift' },
        { at: 33.14, clock: '00:33.1', zh: '长距离精准推行', en: 'Long-range table push' },
        { at: 52.06, clock: '00:52.1', zh: '22 N 外力扰动偏转', en: '22 N external disturbance' },
        { at: 63.04, clock: '01:03.0', zh: '双源视觉再次核验', en: 'Dual-source visual check' },
        { at: 67.82, clock: '01:07.8', zh: '闭环修正推行方向', en: 'Closed-loop corrective push' },
        { at: 86.58, clock: '01:26.6', zh: '对齐完成并双臂回位', en: 'Aligned & arms returned' }
      ],
      clips: [
        { channel: 'user', at: 8640 / 48000, zh: '推红色积木，跟灰色的轮廓对齐。不要拿起来，最后松开双手回到原位。', en: 'Push the red block into the gray outline. Don’t lift it. Then let go and return both hands to their starting positions.' },
        { channel: 'robot', at: 4978085 / 48000, zh: '双手已松开，回到原位。', en: 'Both hands have let go and returned to their starting positions.' }
      ]
    },
    d2: {
      id: 'd2',
      theme: 't-amber',
      platform: 'RoboDojo · Isaac Sim 5.1 · 双臂 ARX X5',
      poster: 'assets/d2-003.webp',
      video: VIDEO_BASE + 'd2/d2.mp4',
      duration: '01:22',
      zh: {
        title: 'D2 · 听到追加要求后复奏',
        desc: '机器人依次敲击第 1、3、2 片琴键，听到“把刚才第一下再敲一遍”后回到第 1 片。',
        metric: '>0.3 m/s 敲击 · 4.26–6.55 N · [1,3,2,1]'
      },
      en: {
        title: 'D2 · Replay First Xylophone Note',
        desc: 'The robot strikes bars 1, 3 and 2. When asked to repeat the first note, it returns to bar 1.',
        metric: '>0.3 m/s Strikes · 4.26–6.55 N · [1,3,2,1]'
      },
      points: [
        { at: 0, clock: '00:00.0', zh: '听懂顺序，拾取木锤', en: 'Parse order & grasp mallet' },
        { at: 38.63, clock: '00:38.6', zh: '第 1 下 · 第 1 片 · 6.55 N', en: 'Strike 1 · Bar 1 · 6.55 N' },
        { at: 47.93, clock: '00:47.9', zh: '第 2 下 · 第 3 片 · 5.41 N', en: 'Strike 2 · Bar 3 · 5.41 N' },
        { at: 51.24, clock: '00:51.2', zh: '第 3 下 · 第 2 片 · 4.26 N', en: 'Strike 3 · Bar 2 · 4.26 N' },
        { at: 63.31, clock: '01:03.3', zh: '追加：“把刚才第一下再敲一遍”', en: 'Append: “Play the first note again.”' },
        { at: 72.52, clock: '01:12.5', zh: '凭记忆精准复奏第 1 片', en: 'Replay bar 1 from memory' }
      ],
      clips: [
        { channel: 'user', at: 3360 / 48000, zh: '拿起小木锤，从左往右数，敲第一片，第三片，再敲第二片。每一下都要又快又有力。', en: 'Pick up the wooden mallet. Counting from the left, strike the first bar, then the third, then the second. Make each stroke quick and firm.' },
        { channel: 'user', at: 3038831 / 48000, zh: '把刚才第一下再敲一遍。', en: 'Play the first note again.' }
      ]
    }
  };

  /* --------------------------------------------------------------------------
   * 7. Navigation Bar: Scroll Elevation, Mobile Drawer & Active Section Spy
   * -------------------------------------------------------------------------- */
  const header = $('#masthead');
  const menuBtn = $('.menu');
  const navLinks = $$('#main-nav a');

  function closeMenu() {
    if (!menuBtn || !header) return;
    menuBtn.setAttribute('aria-expanded', 'false');
    header.classList.remove('expanded');
  }

  if (menuBtn) {
    menuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = header.classList.toggle('expanded');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
  }

  navLinks.forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('click', (e) => {
    if (header && !header.contains(e.target)) closeMenu();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenu();
  });

  const navSections = navLinks.map((link) => document.getElementById(link.hash.slice(1)));

  function updateNavPosition() {
    if (!header) return;
    header.classList.toggle('raised', window.scrollY > 24);
    const threshold = window.innerHeight * 0.42;
    let activeIdx = 0;
    navSections.forEach((sec, i) => {
      if (sec && sec.getBoundingClientRect().top <= threshold) {
        activeIdx = i;
      }
    });
    navLinks.forEach((link, i) => {
      if (i === activeIdx) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }

  window.addEventListener('scroll', updateNavPosition, { passive: true });
  window.addEventListener('resize', updateNavPosition);
  updateNavPosition();

  // Main film
  // A projection of a regular lattice onto a gently varying height field.
  // Draw only when the layout changes, with no continuous animation loop.
  const terrain = $('#terrain');
  function drawTerrain() {
    const { width: w, height: h } = terrain.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    terrain.width = w * dpr;
    terrain.height = h * dpr;
    const c = terrain.getContext('2d');
    c.scale(dpr, dpr);
    const horizon = h * (w > 700 ? 0.39 : 0.53);
    const ink = c.createLinearGradient(0, horizon - 25, 0, h);
    ink.addColorStop(0, 'rgba(255,255,255,0)');
    ink.addColorStop(.25, 'rgba(255,255,255,.64)');
    ink.addColorStop(1, 'rgba(255,255,255,.93)');
    c.lineWidth = 0.85;
    c.strokeStyle = ink;
    const cols = Math.ceil(w / 18);
    function point(i, j) {
      const depth = 1 / (4 - 3.2 * j / 52);
      const x = i * 37 * depth;
      const y = horizon + (depth - .25) * (h - horizon) * 1.24;
      const ripple = Math.sin(i * .18 + j * .19) + .32 * Math.cos(i * .32 - j * .18);
      const wave = Math.exp(-(((j - 38) / 11) ** 2)) * Math.min(1, w / 850);
      return [w / 2 + x, y + ripple * wave * 54];
    }
    c.beginPath();
    for (let i = -cols; i <= cols; i++) {
      for (let j = 0; j <= 52; j++) {
        const p = point(i, j);
        if (i < cols) { c.moveTo(...p); c.lineTo(...point(i+1, j)); }
        if (j < 52) { c.moveTo(...p); c.lineTo(...point(i, j+1)); }
      }
    }
    c.stroke();

    if (w < 740) return;
    // Two projections of a grasp volume above the grid.
    function box(x, y, size, angle) {
      c.save();
      c.translate(x,y);
      c.rotate(angle);
      c.scale(size,size);
      c.beginPath();
      for (const offset of [0, .46]) {
        c.rect(-.75+offset, -.3-offset, 1.04, 1.04);
      }
      for (const dx of [-.75,.29]) {
        for (const dy of [-.3,.74]) {
          c.moveTo(dx,dy);
          c.lineTo(dx+.46,dy-.46);
        }
      }
      c.lineWidth = .9 / size;
      c.strokeStyle = 'rgba(255,255,255,.85)';
      c.stroke();
      c.restore();
    }
    const unit = Math.min(w / 19, 84);
    box(w*.13, Math.min(h*.26,218), unit*.71, .22);
    box(w*.864, Math.min(h*.124,130), unit, -.33);
  }
  new ResizeObserver(drawTerrain).observe(terrain);

  const introVideo = $('#intro-video');
  const cover = $('#film-cover');
  const chapterChips = $$('.chapter-chip');
  const errorNote = $('#film-error');
  function syncFilm() {
    const time = cover.hidden ? introVideo.currentTime : 15;
    chapterChips.forEach((chip, i) => {
      const active = time >= Number(chip.dataset.seek)
        && (!chapterChips[i + 1] || time < Number(chapterChips[i + 1].dataset.seek));
      chip.classList.toggle('active', active);
      chip.setAttribute('aria-pressed', String(active));
    });
    cover.setAttribute('aria-label', currentLang === 'zh' ? '从 00:15 播放持物改口' : 'Play the switch at 00:15');
  }
  function playMainFilm(time) {
    if (introVideo.error) introVideo.load();
    errorNote.hidden = true;
    cover.hidden = true;
    introVideo.controls = true;
    introVideo.currentTime = time;
    introVideo.play().catch((error) => {
      if (error.name !== 'AbortError' && error.name !== 'NotAllowedError') errorNote.hidden = false;
    });
    syncFilm();
    if (introVideo.getBoundingClientRect().bottom > window.innerHeight) {
      $('#research').scrollIntoView({block: 'center'});
    }
  }
  $('#watch-main-film').addEventListener('click', () => playMainFilm(0));
  cover.addEventListener('click', () => playMainFilm(15));
  chapterChips.forEach(chip => chip.addEventListener('click', () => playMainFilm(Number(chip.dataset.seek))));
  introVideo.addEventListener('timeupdate', syncFilm);
  introVideo.addEventListener('error', () => { errorNote.hidden = false; });
  introVideo.addEventListener('ended', () => {
    introVideo.controls = false;
    introVideo.load();
    cover.hidden = false;
    syncFilm();
  });
  $$('video').forEach(player => player.addEventListener('play', () => {
    $$('video').forEach(other => { if (other !== player && !other.paused) other.pause(); });
  }));
  new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting && !introVideo.paused && !document.fullscreenElement) introVideo.pause();
  }).observe(introVideo);

  $$('.timeline-steps, .try-commands, .example-tabs').forEach(group => {
    group.addEventListener('keydown', event => {
      const delta = { ArrowLeft: -1, ArrowRight: 1, ArrowDown: 1, ArrowUp: -1 }[event.key];
      if (!delta) return;
      event.preventDefault();
      const buttons = $$('button', group);
      const next = buttons[(buttons.indexOf(document.activeElement) + delta + buttons.length) % buttons.length];
      next.focus();
      next.click();
    });
  });
  /*
   * 10. Dual-Track Physical Memory Timeline (#memory-continuity)
   * -------------------------------------------------------------------------- */
  const memStepBtns = $$('.step-pill[data-mem-step]');
  const memIntentTitle = $('#mem-intent-title');
  const memPhysTitle = $('#mem-phys-title');
  const memAutoBtn = $('#memory-autoplay');

  function updateAutoplayButtonLabel() {
    if (!memAutoBtn) return;
    const playing = Boolean(memoryAutoTimer);
    memAutoBtn.classList.toggle('playing', playing);
    memAutoBtn.setAttribute('aria-pressed', String(playing));
    $('span', memAutoBtn).textContent = I18N[currentLang][playing ? 'mem.pauseAuto' : 'mem.autoplay'];
  }

  function stopMemoryAutoplay() {
    if (memoryAutoTimer) {
      clearInterval(memoryAutoTimer);
      memoryAutoTimer = null;
    }
    updateAutoplayButtonLabel();
  }

  function renderMemoryStep(stepIdx) {
    const idx = Math.max(0, Math.min(MEMORY_STEPS.length - 1, Number(stepIdx) || 0));
    const data = MEMORY_STEPS[idx];
    const copy = data[currentLang];
    activeMemStep = idx;

    memStepBtns.forEach((btn) => {
      const match = Number(btn.dataset.memStep) === idx;
      btn.classList.toggle('active', match);
      btn.setAttribute('aria-pressed', String(match));
    });

    memIntentTitle.textContent = copy.intent;
    memPhysTitle.textContent = copy.state;
  }

  // Crop the five simulation frames from the original 1920px composite.
  memStepBtns.forEach((btn, i) => {
    $('.sequence-shot', btn).style.backgroundPositionX = (100 * (35 + i * 374) / (1920 - 354)) + '%';
    btn.addEventListener('click', () => {
      stopMemoryAutoplay();
      renderMemoryStep(Number(btn.dataset.memStep));
    });
  });

  if (memAutoBtn) {
    memAutoBtn.addEventListener('click', () => {
      if (memoryAutoTimer) {
        stopMemoryAutoplay();
        return;
      }
      renderMemoryStep((activeMemStep + 1) % MEMORY_STEPS.length);
      memoryAutoTimer = setInterval(() => {
        renderMemoryStep((activeMemStep + 1) % MEMORY_STEPS.length);
      }, 2600);
      updateAutoplayButtonLabel();
    });
  }

  new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting && memoryAutoTimer) stopMemoryAutoplay();
  }).observe($('#memory-timeline'));

  /* --------------------------------------------------------------------------
   * 11. Try JevStream-RUA Interactive Playground (#try-streamrua)
   * -------------------------------------------------------------------------- */
  const tryCmdBtns = $$('.try-cmd-card[data-try]');
  const tryMediaImg = $('#try-media-img');
  const tryMediaVideo = $('#try-media-video');
  const tryCaptionBehavior = $('#try-caption-behavior');
  const tryPlayMp4Btn = $('#try-play-mp4');
  let tryVideoMode = false;

  function exitTryVideoMode() {
    tryVideoMode = false;
    if (tryMediaVideo) {
      tryMediaVideo.pause();
      tryMediaVideo.hidden = true;
    }
    if (tryMediaImg) tryMediaImg.hidden = false;
    if (tryPlayMp4Btn) {
      $('span', tryPlayMp4Btn).textContent = I18N[currentLang]['try.playMp4'];
      tryPlayMp4Btn.classList.remove('is-playing');
      tryPlayMp4Btn.setAttribute('aria-pressed', 'false');
    }
  }

  function renderTryState(key) {
    const state = TRY_STATES[key];
    if (!state) return;
    activeTryKey = key;
    const copy = state[currentLang];

    tryCmdBtns.forEach((btn) => {
      const match = btn.dataset.try === key;
      btn.classList.toggle('active', match);
      btn.setAttribute('aria-checked', String(match));
      btn.tabIndex = match ? 0 : -1;
    });

    if (tryMediaImg) {
      tryMediaImg.src = state.img;
      tryMediaImg.alt = copy.alt;
    }
    if (tryCaptionBehavior) tryCaptionBehavior.textContent = copy.behavior;

    if (tryPlayMp4Btn) {
      $('span', tryPlayMp4Btn).textContent = I18N[currentLang][tryVideoMode ? 'try.backStill' : 'try.playMp4'];
      tryPlayMp4Btn.classList.toggle('is-playing', tryVideoMode);
    }
  }

  tryCmdBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (tryVideoMode) exitTryVideoMode();
      renderTryState(btn.dataset.try);
    });
  });

  if (tryPlayMp4Btn && tryMediaVideo) {
    tryPlayMp4Btn.addEventListener('click', () => {
      if (tryVideoMode) {
        exitTryVideoMode();
        return;
      }
      const state = TRY_STATES[activeTryKey];
      if (!state) return;
      if (!introVideo.paused) introVideo.pause();

      tryVideoMode = true;
      const targetSrc = VIDEO_BASE + state.videoPath;
      tryMediaVideo.poster = state.img;
      if (tryMediaVideo.getAttribute('src') !== targetSrc) {
        tryMediaVideo.src = targetSrc;
      }
      tryMediaVideo.hidden = false;
      if (tryMediaImg) tryMediaImg.hidden = true;
      $('span', tryPlayMp4Btn).textContent = I18N[currentLang]['try.backStill'];
      tryPlayMp4Btn.classList.add('is-playing');
      tryPlayMp4Btn.setAttribute('aria-pressed', 'true');

      tryMediaVideo.currentTime = state.seekAt;
      tryMediaVideo.play().catch(() => {});
    });

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting && !tryMediaVideo.paused) {
          tryMediaVideo.pause();
        }
      }).observe(tryMediaVideo);
    }
  }

  /* --------------------------------------------------------------------------
   * 12. Localized diagrams & zoom lightbox (#figure-detail)
   * -------------------------------------------------------------------------- */
  const figureDialog = $('#figure-detail');
  const detailContent = $('#figure-detail-content');
  const archTrigger = $('#figure-zoom-trigger');
  function renderPipeline() {
    const copy = pipeline[currentLang];
    const image = $('#active-figure-img');
    image.src = copy.src;
    image.alt = copy.alt;
  }

  function openFigureLightbox(figure) {
    figure.removeAttribute('id');
    detailContent.replaceChildren(figure);
    figureDialog.showModal();
    detailContent.scrollTo(0, 0);
    figureDialog.scrollTo(0, 0);
  }

  [archTrigger, $('#open-figure-zoom')].forEach(button => {
    button.addEventListener('click', () => openFigureLightbox(archTrigger.firstElementChild.cloneNode(true)));
  });
  $('#open-memory-zoom').addEventListener('click', () => {
    stopMemoryAutoplay();
    const strip = document.createElement('div');
    strip.className = 'frame-sequence';
    memStepBtns.forEach(button => {
      const item = document.createElement('span');
      item.className = 'sequence-item';
      item.append(...Array.from(button.children, child => child.cloneNode(true)));
      strip.append(item);
    });
    openFigureLightbox(strip);
  });
  figureDialog.addEventListener('click', event => {
    if (event.target === figureDialog || event.target.tagName === 'IMG') figureDialog.close();
  });
  figureDialog.addEventListener('close', () => detailContent.replaceChildren());

  /* --------------------------------------------------------------------------
   * 13. Six-Scenario Video & Timeline Modal (#scene-modal)
   * -------------------------------------------------------------------------- */
  const sceneModal = $('#scene-modal');
  const sceneCode = $('#scene-code');
  const sceneTitle = $('#scene-title');
  const sceneDesc = $('#scene-desc');
  const sceneVideo = $('#scene-video');
  const sceneMarks = $('#scene-marks');
  const sceneClips = $('#scene-clips');
  const sceneMetric = $('#scene-metric');
  const sceneDownload = $('#scene-download');

  function formatClock(sec) {
    const clamped = Math.max(0, Math.round(sec * 10));
    const mins = Math.floor(clamped / 600);
    const secs = Math.floor((clamped % 600) / 10);
    return String(mins).padStart(2, '0') + ':' + String(secs).padStart(2, '0');
  }

  function seekSceneVideo(timeSeconds) {
    if (!sceneVideo) return;
    sceneVideo.currentTime = Math.max(0, timeSeconds);
    sceneVideo.play().catch(() => {});
  }

  function highlightSceneMark(currentTime) {
    if (!sceneMarks) return;
    const buttons = $$('.mark-btn', sceneMarks);
    let activeIdx = 0;
    buttons.forEach((btn, i) => {
      if (currentTime >= Number(btn.dataset.at) - 0.65) activeIdx = i;
    });
    buttons.forEach((btn, i) => {
      const isAct = i === activeIdx;
      btn.classList.toggle('active', isAct);
      btn.setAttribute('aria-pressed', String(isAct));
    });
  }

  function renderSceneContent(demo) {
    const copy = demo[currentLang];
    const t = I18N[currentLang];

    if (sceneModal) sceneModal.className = demo.theme;
    const platform = currentLang === 'en' ? demo.platform.replace('双臂', 'Dual') : demo.platform;
    if (sceneCode) sceneCode.textContent = platform + '  ·  ' + demo.duration;
    if (sceneTitle) sceneTitle.textContent = copy.title;
    if (sceneDesc) sceneDesc.textContent = copy.desc;
    if (sceneMetric) sceneMetric.textContent = copy.metric;
    if (sceneDownload) sceneDownload.href = demo.video;

    if (sceneMarks) {
      sceneMarks.innerHTML = '';
      demo.points.forEach((pt, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'mark-btn' + (idx === 0 ? ' active' : '');
        btn.setAttribute('aria-pressed', String(idx === 0));
        btn.dataset.at = String(pt.at);
        btn.textContent = pt.clock + ' · ' + pt[currentLang];
        btn.addEventListener('click', () => {
          seekSceneVideo(Math.max(0, pt.at - 0.6));
          highlightSceneMark(pt.at);
        });
        sceneMarks.append(btn);
      });
    }

    if (sceneClips) {
      sceneClips.innerHTML = '';
      demo.clips.forEach((clip) => {
        const row = document.createElement('button');
        row.type = 'button';
        row.className = 'turn-item';
        row.style.textAlign = 'left';
        row.style.width = '100%';
        const timeCode = document.createElement('code');
        timeCode.textContent = formatClock(clip.at);
        const speaker = document.createElement('strong');
        speaker.textContent = clip.channel === 'user' ? t['modal.user'] : t['modal.robot'];
        const text = document.createElement('span');
        text.textContent = clip[currentLang];
        row.append(timeCode, speaker, text);
        row.addEventListener('click', () => seekSceneVideo(Math.max(0, clip.at - 0.4)));
        sceneClips.append(row);
      });
    }
  }

  function openDemoModal(id) {
    const demo = DEMOS[id];
    if (!demo || !sceneModal || !sceneVideo) return;
    if (!introVideo.paused) introVideo.pause();
    if (tryMediaVideo && !tryMediaVideo.paused) tryMediaVideo.pause();

    activeDemoKey = id;
    renderSceneContent(demo);

    sceneVideo.poster = demo.poster;
    sceneVideo.src = demo.video;
    sceneVideo.load();

    sceneModal.showModal();
    sceneModal.scrollTop = 0;
    sceneVideo.play().catch(() => {});
  }

  if (sceneVideo) {
    sceneVideo.addEventListener('timeupdate', () => {
      highlightSceneMark(sceneVideo.currentTime);
    });
  }

  if (sceneModal) {
    sceneModal.addEventListener('click', (e) => {
      if (e.target === sceneModal) sceneModal.close();
    });
    sceneModal.addEventListener('close', () => {
      activeDemoKey = null;
      if (sceneVideo) {
        sceneVideo.pause();
        sceneVideo.removeAttribute('src');
        sceneVideo.load();
      }
    });
  }

  $$('[data-open-demo]').forEach((trigger) => {
    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      openDemoModal(trigger.dataset.openDemo);
    });
  });

  /* --------------------------------------------------------------------------
   * 14. Copy-to-Clipboard Buttons (file:// safe fallback included)
   * -------------------------------------------------------------------------- */
  const exampleTabs = $$('.example-tabs button');
  for (const tab of exampleTabs) {
    tab.addEventListener('click', () => {
      for (const item of exampleTabs) {
        const selected = tab === item;
        item.tabIndex = selected ? 0 : -1;
        item.setAttribute('aria-selected', String(selected));
        document.getElementById(item.getAttribute('aria-controls')).hidden = !selected;
      }
    });
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
    }
    return Promise.resolve(fallbackCopy(text));
  }

  function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
    } catch (_) {}
    document.body.removeChild(ta);
  }

  $$('.copy-btn[data-copy]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const source = document.getElementById(btn.dataset.copy);
      if (!source) return;
      const text = source.textContent || '';
      copyText(text).then(() => {
        const label = $('span', btn);
        const key = label.dataset.i18n;
        btn.classList.add('copied');
        label.textContent = I18N[currentLang]['code.copied'];
        clearTimeout(btn._copyTimer);
        btn._copyTimer = setTimeout(() => {
          btn.classList.remove('copied');
          label.textContent = I18N[currentLang][key] || I18N[currentLang]['code.copy'];
        }, 1800);
      });
    });
  });

  /* --------------------------------------------------------------------------
   * 15. One-Click Bilingual Switcher (zh-CN <-> en)
   * -------------------------------------------------------------------------- */
  const langToggle = $('#lang-toggle');

  function applyLanguage(lang) {
    currentLang = lang === 'en' ? 'en' : 'zh';
    const dict = I18N[currentLang];

    document.documentElement.lang = currentLang === 'zh' ? 'zh-CN' : 'en';
    document.title = dict.pageTitle;
    $$('.copy-btn.copied').forEach(btn => {
      clearTimeout(btn._copyTimer);
      btn.classList.remove('copied');
    });

    if (langToggle) {
      $('span', langToggle).textContent = currentLang === 'zh' ? 'EN' : '中文';
      langToggle.setAttribute(
        'aria-label',
        currentLang === 'zh' ? 'Switch to English' : '切换为简体中文'
      );
    }

    $$('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    $$('[data-i18n-html]').forEach((el) => {
      const key = el.dataset.i18nHtml;
      if (dict[key] !== undefined) {
        el.innerHTML = dict[key];
      }
    });

    for (const el of $$('[data-en-label]')) {
      el.dataset.zhLabel ??= el.getAttribute('aria-label');
      el.setAttribute('aria-label', currentLang === 'en' ? el.dataset.enLabel : el.dataset.zhLabel);
    }
    syncFilm();
    renderMemoryStep(activeMemStep);
    updateAutoplayButtonLabel();
    renderTryState(activeTryKey);
    renderPipeline();

    if (activeDemoKey && sceneModal && sceneModal.open) {
      renderSceneContent(DEMOS[activeDemoKey]);
    }
  }

  applyLanguage(currentLang);
  if (langToggle) {
    langToggle.addEventListener('click', () => {
      applyLanguage(currentLang === 'zh' ? 'en' : 'zh');
    });
  }

  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }
})();

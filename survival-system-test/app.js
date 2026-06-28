const TAGS = ["DDL", "ATM", "MIC", "BAT", "LAG", "SIL", "COL", "RUN"];

const questions = [
  { title: "周日晚，你突然发现作业还有一半没写，你的第一反应是？", options: [
    ["“问题不大。”然后十点半开始封神。", { DDL: 2 }],
    ["先去群里问一句：“你们都写完了？”", { ATM: 2 }],
    ["“谁懂啊，又活到周日晚了。”边骂边翻书。", { MIC: 1, RUN: 1 }],
    ["先把最简单的写了，能交多少算多少。", { BAT: 2 }]
  ]},
  { title: "同桌突然掏出一本你没见过的资料，你会？", options: [
    ["表面：“你还买这个啊。”内心：链接呢？", { ATM: 2 }],
    ["没说话，但晚上默默搜同款。", { SIL: 2 }],
    ["“不是，你们到底背着我学了多少？”", { MIC: 2 }],
    ["先收藏，等我哪天重新做人再说。", { COL: 2 }]
  ]},
  { title: "老师说：“这题考试很可能考。”你会？", options: [
    ["立刻精神，感觉系统被强制唤醒。", { DDL: 1, ATM: 1 }],
    ["当场记下，回去偷偷补。", { SIL: 2 }],
    ["“好好好，又多一个必考。”嘴上崩，手上写。", { MIC: 1, RUN: 1 }],
    ["加进待办清单，和另外99个待办住在一起。", { COL: 2 }]
  ]},
  { title: "月考成绩出来，比预期低，你最像哪种？", options: [
    ["当场还好，晚上开始反复回放。", { LAG: 2 }],
    ["立刻问：“年级排名出来了吗？”", { ATM: 2 }],
    ["“我真服了。”然后开始翻错题。", { MIC: 2 }],
    ["不太说话，默默把卷子收起来。", { SIL: 2 }]
  ]},
  { title: "放学回家，你最常见的学习开局是？", options: [
    ["先躺一下，躺着躺着就到九点了。", { DDL: 1, BAT: 1 }],
    ["先看群里有没有人在学。", { ATM: 2 }],
    ["先骂一句“今天怎么还有作业”，然后开写。", { RUN: 2 }],
    ["先打开收藏夹，寻找人生重启教程。", { COL: 2 }]
  ]},
  { title: "晚自习最后20分钟，你的状态是？", options: [
    ["突然想起还有个东西没写，手速起飞。", { DDL: 2 }],
    ["发现别人还在写，你也不好意思收拾书包。", { ATM: 2 }],
    ["嘴上说“我脑子已经下班了”，但还在撑。", { BAT: 1, RUN: 1 }],
    ["看起来在发呆，其实在想回家补哪一科。", { LAG: 1, SIL: 1 }]
  ]},
  { title: "朋友问：“你复习了吗？”你会选哪句？", options: [
    ["“没啊。”但手已经开始翻书了。", { DDL: 1, MIC: 1 }],
    ["“你复习了？你什么时候复习的？”", { ATM: 2 }],
    ["“别问，问就是还活着。”", { BAT: 2 }],
    ["“我存了好多资料，理论上复习了。”", { COL: 2 }]
  ]},
  { title: "你最容易被哪种瞬间击中？", options: [
    ["发现明天就要交。", { DDL: 2 }],
    ["发现全班突然安静。", { ATM: 2 }],
    ["晚上洗完澡，突然想起自己还有人生。", { LAG: 2 }],
    ["看到别人说“我也没学”，但他考得很好。", { MIC: 1, ATM: 1 }]
  ]},
  { title: "你的错题本更像？", options: [
    ["考前突然被请出来救命的老祖宗。", { DDL: 2 }],
    ["看到别人整理，我也想整理。", { ATM: 2 }],
    ["整理过，收藏过，感动过，然后没有然后。", { COL: 2 }],
    ["不漂亮，但会慢慢补一点。", { BAT: 1, RUN: 1 }]
  ]},
  { title: "如果今天特别累，你会？", options: [
    ["先摆到最后一刻，再突然开始抢救。", { DDL: 1, LAG: 1 }],
    ["看同桌学不学，同桌学我就硬撑一下。", { ATM: 2 }],
    ["做点不用动脑的，至少别断线。", { BAT: 2 }],
    ["一边说“我不行了”，一边继续磨。", { RUN: 2 }]
  ]},
  { title: "你和“计划”的关系更像？", options: [
    ["考前计划：今晚创造奇迹。", { DDL: 2 }],
    ["别人的计划：看起来很有用，我也要抄一份。", { ATM: 1, COL: 1 }],
    ["我的计划：非常完整；我的执行：暂未上线。", { COL: 2 }],
    ["不写大计划，今天能做完一件就算赢。", { BAT: 1, SIL: 1 }]
  ]},
  { title: "你最真实的破防方式是？", options: [
    ["当场输出：“这合理吗？”", { MIC: 2 }],
    ["表面没事，回家越想越难受。", { LAG: 2 }],
    ["不太说，自己憋着慢慢消化。", { SIL: 2 }],
    ["“算了算了”，然后继续硬撑。", { RUN: 1, BAT: 1 }]
  ]},
  { title: "高中生群聊里，最像你的一句话是？", options: [
    ["“还有时间。”", { DDL: 2 }],
    ["“谁又偷偷学了？”", { ATM: 2 }],
    ["“我再不学真寄了。”", { LAG: 2 }],
    ["“先存着，下次一定。”", { COL: 2 }]
  ]},
  { title: "周六早上，你本来想学习，结果……", options: [
    ["先睡醒再说，醒来已经下午。", { BAT: 1, DDL: 1 }],
    ["看到朋友圈有人在图书馆，你突然坐起来。", { ATM: 2 }],
    ["前半天没动，晚上突然良心发现。", { LAG: 2 }],
    ["先找学习方法视频，看完觉得自己已经努力过。", { COL: 2 }]
  ]},
  { title: "你最像哪种系统提示？", options: [
    ["检测到DDL，性能模式已开启。", { DDL: 2 }],
    ["检测到同桌学习，防御性内卷已启动。", { ATM: 2 }],
    ["电量不足，但仍在后台运行。", { BAT: 2 }],
    ["检测到压力，已切换静音更新。", { SIL: 2 }]
  ]},
  { title: "你最希望别人理解你哪一点？", options: [
    ["我不是拖延，我只是不到最后不出手。", { DDL: 2 }],
    ["我不是卷，我只是看不得别人偷偷进化。", { ATM: 2 }],
    ["我不是摆烂，我是真的电量低。", { BAT: 2 }],
    ["我不是没努力，我只是不喜欢让人看见。", { SIL: 2 }]
  ]}
].map((q) => ({ ...q, options: q.options.map(([text, score]) => ({ text, score })) }));

const results = {
  DDL: {
    version: "V01", name: "人形DDL", oneLine: "平时安静如鸡，截止前强得离谱。",
    desc: "你不是没有能力，你只是启动条件比较苛刻。任务刚发下来时，你通常很淡定，甚至会产生一种危险的错觉：“时间还早。”但随着DDL逼近，你的学习系统会突然进入性能模式，反应速度、专注力、求生欲一起拉满。别人是日常稳定输出，你是最后一晚极限压榨CPU。你确实能在短时间内爆发，但也经常把自己熬成一片废墟。",
    typical: "提前三天你还在已读不回，截止前两小时突然像被学习夺舍，写完后只剩一句：“刚刚那个人是谁？”",
    strength: "临场爆发力强，关键时刻不容易彻底掉链子。",
    risk: "太依赖最后期限，平时积累不足，容易考前暴冲、考后报废。",
    advice: "给自己设置“小DDL”。不要等大限将至才启动，可以提前制造一点温和压力。",
    geo: "像突发性暴雨，平时云淡风轻，临近截止突然倾盆而下。",
    color: "#ff5b3f", state: "紧急启动", danger: 86
  },
  ATM: {
    version: "V02", name: "氛围组卷王", oneLine: "不是你爱卷，是有人偷偷学习被你发现了。",
    desc: "你对学习氛围特别敏感。班里一安静、同桌一翻书、朋友一说“我没怎么学”，你立刻进入警戒状态。你的动力很大一部分来自环境：别人动，你就坐不住；别人卷，你就感觉自己被抛下。你不是天生热爱学习，而是很擅长被气氛带动。只要身边有靠谱参照物，你很容易进入状态；但如果周围都摆，你也容易松下来。",
    typical: "你本来没想学，但只要看到同桌翻书、朋友刷题、班里突然安静，你就会立刻怀疑全世界都在偷偷进化。",
    strength: "环境适应力强，容易被正向氛围带动，适合结伴学习。",
    risk: "太容易被别人节奏影响，容易比较、焦虑、失去自己的进度感。",
    advice: "选择一个稳定参照物，不要把全班每个人都当成你的预警系统。",
    geo: "像季风，风向一变，状态也跟着变。",
    color: "#42c967", state: "防御性内卷", danger: 72
  },
  MIC: {
    version: "V03", name: "开麦爆发户", oneLine: "我崩溃有声音，我努力也有声音。",
    desc: "你的压力不太会安静发生。题太多、时间太紧、老师一催、排名一变，你的第一反应往往是输出一轮：“这合理吗？”“我真的服了。”“这次寄了。”但神奇的是，你不是只会喊，你喊完大概率会开始动。你的情绪释放和行动启动是绑定的，吐槽像点火，发疯像热身。你看起来很吵，但能量也是真的大。",
    typical: "你崩溃的时候很有存在感，骂题、骂作业、骂命运，但骂完之后往往会顺手把题写了。",
    strength: "情绪释放快，行动启动快，容易把压力转成短期爆发。",
    risk: "容易把发疯当努力，把焦虑当进度。",
    advice: "允许自己吐槽，但吐槽后必须接一个具体动作：改两道错题、背一页书、写一段答案。",
    geo: "像带雷声的暴雨，动静很大，但雨也真下。",
    color: "#ff8a1c", state: "音量过载", danger: 80
  },
  BAT: {
    version: "V04", name: "低电量续命师", oneLine: "电量5%，但系统拒绝关机。",
    desc: "你不是不努力，你是真的经常没电。早上困，中午累，晚上只想躺，但你又很难真的彻底放弃。你会用一种很低速的方式维持运转：写一点，背一点，补一点，哪怕效率不高，也尽量不断线。你不靠热血，也不靠激情，更多时候靠惯性、责任感和“不能真摆”的底线活着。你的努力不显眼，但很顽强。",
    typical: "你每天都像电量不足的手机，亮度最低、反应很慢，但奇怪的是，一天下来该交的东西居然也没全空着。",
    strength: "低状态下仍能维持基本运转，不容易彻底断线。",
    risk: "容易长期疲惫，把低电量当成常态。",
    advice: "状态差时不要硬刚压轴题。先做机械性任务，比如订正、背诵、整理。",
    geo: "像干旱区植被，长得慢，但生命力很顽强。",
    color: "#6f8fa8", state: "后台运行", danger: 48
  },
  LAG: {
    version: "V05", name: "后劲选手", oneLine: "白天淡定，晚上复盘到破防。",
    desc: "你不是当场反应很大的人。白天老师说的话、成绩的小波动、同桌的进度，你可能当时觉得“还好”。但等到晚上安静下来，后劲开始上来：越想越不对，越想越焦虑，越想越觉得自己必须补救一下。你常常不是被现场点燃，而是被延迟回放击中。你的行动力来得晚，但来的时候很真实。",
    typical: "白天你觉得没什么，晚上躺下后越想越不对，最后突然坐起来开始补救人生。",
    strength: "有反思能力，独处时容易进入深度复盘。",
    risk: "容易把问题都留到晚上处理，影响睡眠和第二天状态。",
    advice: "白天被刺激到时，立刻写下一个小动作，不要把所有情绪留给夜晚。",
    geo: "像昼夜温差，白天看着还行，晚上突然冷到清醒。",
    color: "#4c50a8", state: "延迟回放", danger: 68
  },
  SIL: {
    version: "V06", name: "静音重启人", oneLine: "我不发朋友圈，我直接改进度。",
    desc: "你不太喜欢把自己的压力、目标和努力摊开给别人看。你被刺激到的时候，可能只是安静一点，表面没什么变化，但心里已经开始重启系统。你会偷偷补错题、偷偷整理笔记、偷偷调整节奏。别人以为你没动静，过一阵才发现你已经走出去一截。你不需要观众，也不太需要口号，你更习惯在安静处把自己修好。",
    typical: "你很少宣布自己要改变，但别人一段时间后会发现，你已经默默把错题补了、笔记改了、进度赶上来了。",
    strength: "独立性强，行动不依赖外界评价，适合长期暗中积累。",
    risk: "太习惯自己扛，压力过载时别人也看不出来。",
    advice: "不用什么都说，但至少把一个具体困难告诉一个靠谱的人。",
    geo: "像地下暗河，表面没动静，其实一直在流。",
    color: "#95ef63", state: "静音更新", danger: 54
  },
  COL: {
    version: "V07", name: "计划收藏家", oneLine: "我的收藏夹已经替我考上了。",
    desc: "你很擅长为未来的自己做准备。你会收藏学习方法、保存经验贴、整理资料、制定计划，甚至能把“从明天开始”的人生安排得非常完整。但问题是，开始执行往往是另一回事。你不是没有目标，也不是不想变好，而是容易在准备阶段获得一种“我已经在努力了”的错觉。你的收藏夹很满，行动条却加载缓慢。",
    typical: "你的收藏夹里有一整套逆袭人生，但真正执行的时候，常常停在“明天开始”。",
    strength: "信息敏感，规划意识强，知道自己想变好。",
    risk: "容易用准备代替行动，用收藏缓解焦虑。",
    advice: "每收藏一份资料，必须立刻完成一个3分钟动作，比如打开、读一段、做一题。",
    geo: "像沉积盆地，东西越堆越多，但要成岩还差一点压力和时间。",
    color: "#f0c567", state: "加载缓慢", danger: 62
  },
  RUN: {
    version: "V08", name: "骂骂咧咧长跑人", oneLine: "我恨学习，但我更恨不学。",
    desc: "你不是热血选手，也不爱把学习包装得很励志。你经常嫌弃、吐槽、叹气，觉得题烦、作业多、生活难。但你有一个很强的能力：不管多嫌弃，你最后还是会往前走。你不是靠激情跑完全程，而是靠“骂归骂，跑归跑”的现实感撑住。你的节奏不一定快，但很耐磨。别人可能一阵燃尽，你反而能一路骂到终点。",
    typical: "你一路嫌弃学习、吐槽作业、怀疑人生，但最后居然还是跑到了终点，甚至下次还会继续跑。",
    strength: "续航能力强，抗枯燥能力不错，会用吐槽释放压力。",
    risk: "容易长期处在烦躁状态，把学习体验变得过于痛苦。",
    advice: "吐槽可以，但也要给自己一点正反馈。别让努力永远像受刑。",
    geo: "像稳定径流，不轰轰烈烈，但能一直往前流。",
    color: "#ffd342", state: "耐久长跑", danger: 58
  }
};

const ipDesigns = {
  DDL: { ipName: "倒计时熬夜王", motif: "火焰书桌 + 02:00 倒计时", bubble: "刚刚那个人是谁？", scene: "deadline", shirt: "#20242d", pants: "#20242d", accessory: "clock", geoIcon: "rain" },
  ATM: { ipName: "同桌雷达员", motif: "教室群像 + 同桌在学警报", bubble: "同桌在学！", scene: "radar", shirt: "#2d5f3d", pants: "#22352b", accessory: "radar", geoIcon: "wind" },
  MIC: { ipName: "开麦爆题手", motif: "举拳开麦 + 试卷飞散", bubble: "这题谁出的啊！！", scene: "shout", shirt: "#1e1e1e", pants: "#33221c", accessory: "mic", geoIcon: "storm" },
  BAT: { ipName: "5%续命员", motif: "夜窗月亮 + 低电量提示", bubble: "5% 电量不足 正在续命...", scene: "battery", shirt: "#233a5a", pants: "#1b2738", accessory: "battery", geoIcon: "cactus" },
  LAG: { ipName: "深夜回放机", motif: "00:47 夜灯 + 趴桌复盘", bubble: "越想越不对...", scene: "night", shirt: "#29224d", pants: "#1a1834", accessory: "moon", geoIcon: "moon" },
  SIL: { ipName: "静音更新者", motif: "后台更新屏 + 暗中刷题", bubble: "系统更新中...", scene: "silent", shirt: "#1f2524", pants: "#171d1b", accessory: "update", geoIcon: "cave" },
  COL: { ipName: "收藏夹管理员", motif: "便签墙 + 明天开始计划", bubble: "明天开始！", scene: "folder", shirt: "#d6a430", pants: "#5c4b2a", accessory: "folder", geoIcon: "strata" },
  RUN: { ipName: "吐槽长跑员", motif: "操场跑道 + 终点还有5km", bubble: "累死了 但不能停！", scene: "run", shirt: "#9d302d", pants: "#30251f", accessory: "run", geoIcon: "river" }
};

const tips = [
  "请选择真实的你，不是理想中的你。",
  "别装，系统看得出来。",
  "如果四个都像你，选最常发生的那个。"
];

let current = 0;
let answers = Array(questions.length).fill(null);
let lastResultKey = null;
let lastMixed = false;

const $ = (id) => document.getElementById(id);
const screens = ["home", "quiz", "loading", "result"].reduce((acc, id) => ({ ...acc, [id]: $(id) }), {});

function createIpAvatar(key) {
  const design = ipDesigns[key];
  const r = results[key];
  const avatar = document.createElement("div");
  avatar.className = `ip-avatar ip-${design.accessory} pose-${design.scene}`;
  avatar.style.setProperty("--shirt", design.shirt);
  avatar.style.setProperty("--pants", design.pants);
  avatar.style.setProperty("--hair", "#14100f");
  avatar.style.setProperty("--accent-ip", r.color);
  avatar.setAttribute("aria-label", `${r.name} IP：${design.ipName}`);
  avatar.innerHTML = `
    <div class="ip-hair"></div>
    <div class="ip-bang b1"></div>
    <div class="ip-bang b2"></div>
    <div class="ip-bang b3"></div>
    <div class="ip-head"></div>
    <div class="ip-cheek left"></div>
    <div class="ip-cheek right"></div>
    <div class="ip-eye left"></div>
    <div class="ip-eye right"></div>
    <div class="ip-mouth"></div>
    <div class="ip-arm left"></div>
    <div class="ip-arm right"></div>
    <div class="ip-body"></div>
    <div class="ip-leg left"></div>
    <div class="ip-leg right"></div>
    <div class="ip-item"></div>
  `;
  return avatar;
}

function createIpScene(key) {
  const design = ipDesigns[key];
  const r = results[key];
  const scene = document.createElement("div");
  scene.className = `ip-scene scene-${design.scene}`;
  scene.style.setProperty("--scene-color", r.color);
  scene.innerHTML = `
    <div class="scene-bg">
      <div class="scene-prop prop-a"></div>
      <div class="scene-prop prop-b"></div>
      <div class="scene-prop prop-c"></div>
      <div class="scene-bubble">${design.bubble}</div>
      <div class="scene-desk"><span></span></div>
    </div>
    <div class="scene-avatar-slot"></div>
    <div class="scene-caption">
      <strong>${design.ipName}</strong>
      <span>${design.motif}</span>
    </div>
  `;
  scene.querySelector(".scene-avatar-slot").appendChild(createIpAvatar(key));
  return scene;
}

function renderHomeIps() {
  const board = $("boardCharacters");
  board.innerHTML = "";
  ["DDL", "ATM", "BAT", "COL", "RUN"].forEach((key) => {
    board.appendChild(createIpAvatar(key));
  });
}

function showScreen(id) {
  Object.values(screens).forEach((el) => el.classList.remove("active"));
  screens[id].classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderQuestion() {
  const q = questions[current];
  $("questionIndex").textContent = `第 ${current + 1} / ${questions.length} 题`;
  $("progressPercent").textContent = `${Math.round(((current + 1) / questions.length) * 100)}%`;
  $("progressFill").style.width = `${((current + 1) / questions.length) * 100}%`;
  $("questionTitle").textContent = q.title;
  $("randomTip").textContent = tips[current % tips.length];
  $("backBtn").disabled = current === 0;
  $("nextBtn").textContent = current === questions.length - 1 ? "生成我的生存报告" : "下一题";
  $("nextBtn").disabled = answers[current] === null;

  $("options").innerHTML = "";
  q.options.forEach((opt, index) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    if (answers[current] === index) btn.classList.add("selected");
    btn.innerHTML = `<span>${String.fromCharCode(65 + index)}</span>${opt.text}`;
    btn.addEventListener("click", () => selectOption(index));
    $("options").appendChild(btn);
  });
}

function selectOption(index) {
  answers[current] = index;
  renderQuestion();
  window.setTimeout(() => {
    if (current < questions.length - 1) {
      current += 1;
      renderQuestion();
    }
  }, 260);
}

function buildScores() {
  const scores = Object.fromEntries(TAGS.map((tag) => [tag, 0]));
  const recent = Object.fromEntries(TAGS.map((tag) => [tag, 0]));
  answers.forEach((answer, qIndex) => {
    if (answer === null) return;
    const score = questions[qIndex].options[answer].score;
    Object.entries(score).forEach(([tag, value]) => {
      scores[tag] += value;
      if (qIndex >= questions.length - 5) recent[tag] += value;
    });
  });
  return { scores, recent };
}

function pickResult() {
  const { scores, recent } = buildScores();
  let topScore = Math.max(...Object.values(scores));
  let tied = TAGS.filter((tag) => scores[tag] === topScore);
  let mixed = false;

  const prefer = (a, b) => {
    if (tied.includes(a) && tied.includes(b)) tied = tied.filter((tag) => tag !== b);
  };
  prefer("DDL", "LAG");
  prefer("ATM", "RUN");
  prefer("BAT", "SIL");

  if (tied.length > 1 && tied.includes("COL")) {
    const bestOtherRecent = Math.max(...tied.filter((tag) => tag !== "COL").map((tag) => recent[tag]));
    if (recent.COL <= bestOtherRecent) tied = tied.filter((tag) => tag !== "COL");
  }

  if (tied.length > 1) {
    const recentMax = Math.max(...tied.map((tag) => recent[tag]));
    tied = tied.filter((tag) => recent[tag] === recentMax);
  }

  if (tied.length > 1) {
    mixed = true;
    tied = [tied[Math.floor(Math.random() * tied.length)]];
  }

  return { key: tied[0], mixed, scores };
}

function showLoadingThenResult() {
  showScreen("loading");
  const lines = [
    "读取作业残留、错题缓存与电量状态",
    "扫描群聊焦虑源与收藏夹积灰程度",
    "匹配地理彩蛋与校园生存标签"
  ];
  let i = 0;
  $("loadingLine").textContent = lines[0];
  const timer = setInterval(() => {
    i = (i + 1) % lines.length;
    $("loadingLine").textContent = lines[i];
  }, 760);
  setTimeout(() => {
    clearInterval(timer);
    const picked = pickResult();
    lastResultKey = picked.key;
    lastMixed = picked.mixed;
    renderResult(picked.key, picked.mixed);
    showScreen("result");
  }, 3100);
}

function renderResult(key, mixed) {
  const r = results[key];
  const design = ipDesigns[key];
  document.documentElement.style.setProperty("--danger", r.color);
  $("resultName").textContent = r.name;
  $("resultVersion").textContent = `${r.version} / ${key}`;
  $("resultAvatar").innerHTML = "";
  $("resultAvatar").appendChild(createIpScene(key));
  $("resultAvatar").setAttribute("aria-label", `${r.name} IP：${design.ipName}`);
  $("oneLine").textContent = r.oneLine;
  $("desc").textContent = r.desc;
  $("typical").textContent = r.typical;
  $("strength").textContent = r.strength;
  $("risk").textContent = r.risk;
  $("advice").textContent = r.advice;
  $("geo").textContent = r.geo;
  $("geoIcon").className = `geo-icon geo-${design.geoIcon}`;
  $("runState").textContent = r.state;
  $("dangerBar").style.setProperty("--danger-level", `${r.danger}%`);
  $("systemCard").style.borderColor = r.color;
  $("mixedNote").classList.toggle("hidden", !mixed);
}

function drawPixelBlock(ctx, x, y, w, h, color, stroke = "#17220f", sw = 10) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, w, h);
  ctx.lineWidth = sw;
  ctx.strokeStyle = stroke;
  ctx.strokeRect(x, y, w, h);
}

function drawIpAccessory(ctx, type, x, y, s, accent) {
  ctx.fillStyle = accent;
  ctx.strokeStyle = "#17220f";
  ctx.lineWidth = 4 * s;
  const bx = x + 82 * s;
  const by = y + 48 * s;
  ctx.fillRect(bx, by, 38 * s, 38 * s);
  ctx.strokeRect(bx, by, 38 * s, 38 * s);
  ctx.fillStyle = "#17220f";
  if (type === "clock") {
    ctx.fillRect(bx + 17 * s, by + 7 * s, 5 * s, 18 * s);
    ctx.fillRect(bx + 17 * s, by + 20 * s, 13 * s, 5 * s);
  } else if (type === "radar") {
    ctx.save();
    ctx.translate(bx + 20 * s, by + 20 * s);
    ctx.rotate(-0.65);
    ctx.fillRect(-3 * s, -15 * s, 6 * s, 30 * s);
    ctx.restore();
    ctx.strokeRect(bx + 13 * s, by + 13 * s, 12 * s, 12 * s);
  } else if (type === "mic") {
    ctx.fillRect(bx + 13 * s, by + 7 * s, 12 * s, 22 * s);
    ctx.fillRect(bx + 8 * s, by + 28 * s, 25 * s, 5 * s);
  } else if (type === "battery") {
    ctx.strokeRect(bx + 6 * s, by + 12 * s, 23 * s, 15 * s);
    ctx.fillRect(bx + 30 * s, by + 17 * s, 5 * s, 8 * s);
  } else if (type === "moon") {
    ctx.fillStyle = "#fff8d7";
    ctx.fillRect(bx + 9 * s, by + 9 * s, 20 * s, 20 * s);
    ctx.fillStyle = accent;
    ctx.fillRect(bx + 17 * s, by + 5 * s, 20 * s, 27 * s);
  } else if (type === "update") {
    ctx.fillRect(bx + 8 * s, by + 16 * s, 24 * s, 7 * s);
    ctx.save();
    ctx.translate(bx + 29 * s, by + 14 * s);
    ctx.rotate(0.78);
    ctx.fillRect(0, 0, 13 * s, 13 * s);
    ctx.restore();
  } else if (type === "folder") {
    ctx.fillRect(bx - 2 * s, by - 10 * s, 22 * s, 13 * s);
    ctx.fillRect(bx + 8 * s, by + 18 * s, 27 * s, 5 * s);
  } else {
    ctx.save();
    ctx.translate(bx + 19 * s, by + 20 * s);
    ctx.rotate(-0.25);
    ctx.fillRect(-16 * s, -4 * s, 32 * s, 9 * s);
    ctx.fillRect(10 * s, 2 * s, 18 * s, 7 * s);
    ctx.restore();
  }
}

function drawIpAvatar(ctx, key, x, y, s = 2.4) {
  const design = ipDesigns[key];
  const r = results[key];
  ctx.fillStyle = "rgba(0,0,0,.24)";
  ctx.fillRect(x + 20 * s, y + 158 * s, 82 * s, 16 * s);

  ctx.fillStyle = "#14100f";
  ctx.fillRect(x + 17 * s, y + 13 * s, 84 * s, 42 * s);
  ctx.strokeStyle = "#17220f";
  ctx.lineWidth = 4 * s;
  ctx.strokeRect(x + 17 * s, y + 13 * s, 84 * s, 42 * s);
  ctx.fillRect(x + 9 * s, y + 31 * s, 18 * s, 28 * s);
  ctx.fillRect(x + 91 * s, y + 31 * s, 18 * s, 28 * s);
  ctx.fillRect(x + 45 * s, y + 4 * s, 30 * s, 18 * s);
  ctx.fillRect(x + 30 * s, y + 47 * s, 17 * s, 20 * s);
  ctx.fillRect(x + 50 * s, y + 47 * s, 17 * s, 25 * s);
  ctx.fillRect(x + 70 * s, y + 47 * s, 17 * s, 20 * s);

  ctx.fillStyle = "#f2bc82";
  ctx.fillRect(x + 27 * s, y + 32 * s, 64 * s, 58 * s);
  ctx.strokeRect(x + 27 * s, y + 32 * s, 64 * s, 58 * s);
  ctx.fillStyle = "#111827";
  if (design.scene === "battery") {
    ctx.fillRect(x + 42 * s, y + 66 * s, 10 * s, 5 * s);
    ctx.fillRect(x + 66 * s, y + 66 * s, 10 * s, 5 * s);
  } else {
    ctx.fillRect(x + 42 * s, y + 62 * s, 10 * s, 12 * s);
    ctx.fillRect(x + 66 * s, y + 62 * s, 10 * s, 12 * s);
    ctx.fillStyle = "#eaf6ff";
    ctx.fillRect(x + 43 * s, y + 63 * s, 3 * s, 4 * s);
    ctx.fillRect(x + 67 * s, y + 63 * s, 3 * s, 4 * s);
  }
  ctx.fillStyle = "rgba(255,92,92,.55)";
  ctx.fillRect(x + 37 * s, y + 77 * s, 9 * s, 5 * s);
  ctx.fillRect(x + 72 * s, y + 77 * s, 9 * s, 5 * s);
  ctx.fillStyle = "#17220f";
  if (design.scene === "shout") {
    ctx.fillStyle = "#f05a4f";
    ctx.fillRect(x + 49 * s, y + 78 * s, 20 * s, 16 * s);
    ctx.strokeRect(x + 49 * s, y + 78 * s, 20 * s, 16 * s);
  } else {
    ctx.fillRect(x + 51 * s, y + 80 * s, 17 * s, 5 * s);
  }

  ctx.fillStyle = "#f2bc82";
  const leftArm = { x: 6, y: 99, rot: 0 };
  const rightArm = { x: 88, y: 99, rot: 0 };
  if (design.scene === "shout") { leftArm.x = 1; leftArm.y = 73; leftArm.rot = -0.62; rightArm.x = 92; rightArm.y = 73; rightArm.rot = 0.62; }
  if (design.scene === "run") { leftArm.rot = 0.48; rightArm.rot = -0.58; }
  [leftArm, rightArm].forEach((arm) => {
    ctx.save();
    ctx.translate(x + arm.x * s, y + arm.y * s);
    ctx.rotate(arm.rot);
    ctx.fillRect(0, 0, 24 * s, 48 * s);
    ctx.strokeRect(0, 0, 24 * s, 48 * s);
    ctx.restore();
  });

  ctx.fillStyle = design.shirt;
  ctx.fillRect(x + 23 * s, y + 91 * s, 72 * s, 52 * s);
  ctx.strokeRect(x + 23 * s, y + 91 * s, 72 * s, 52 * s);
  ctx.fillStyle = "rgba(255,255,255,.45)";
  ctx.fillRect(x + 39 * s, y + 105 * s, 40 * s, 8 * s);

  ctx.fillStyle = design.pants;
  const legRot = design.scene === "run" ? [0.42, -0.42] : [0, 0];
  [[30, legRot[0]], [60, legRot[1]]].forEach(([lx, rot]) => {
    ctx.save();
    ctx.translate(x + lx * s, y + 139 * s);
    ctx.rotate(rot);
    ctx.fillRect(0, 0, 28 * s, 34 * s);
    ctx.strokeRect(0, 0, 28 * s, 34 * s);
    ctx.restore();
  });
  drawIpAccessory(ctx, design.accessory, x, y, s, r.color);
}

function drawGeoIcon(ctx, type, x, y, s = 1) {
  const line = "#17220f";
  ctx.lineWidth = 4 * s;
  ctx.strokeStyle = line;
  if (type === "rain" || type === "storm") {
    ctx.fillStyle = "#d9e6e8";
    ctx.fillRect(x + 8 * s, y + 22 * s, 48 * s, 24 * s);
    ctx.strokeRect(x + 8 * s, y + 22 * s, 48 * s, 24 * s);
    ctx.fillRect(x + 30 * s, y + 10 * s, 32 * s, 24 * s);
    ctx.strokeRect(x + 30 * s, y + 10 * s, 32 * s, 24 * s);
    if (type === "storm") {
      ctx.fillStyle = "#ffd342";
      ctx.beginPath();
      ctx.moveTo(x + 34 * s, y + 48 * s);
      ctx.lineTo(x + 54 * s, y + 48 * s);
      ctx.lineTo(x + 43 * s, y + 66 * s);
      ctx.lineTo(x + 58 * s, y + 66 * s);
      ctx.lineTo(x + 28 * s, y + 92 * s);
      ctx.lineTo(x + 38 * s, y + 68 * s);
      ctx.lineTo(x + 24 * s, y + 68 * s);
      ctx.closePath();
      ctx.fill();
    } else {
      ctx.fillStyle = "#3d9bff";
      [14, 34, 54].forEach((dx) => ctx.fillRect(x + dx * s, y + 55 * s, 7 * s, 18 * s));
    }
  } else if (type === "wind") {
    ctx.fillStyle = line;
    ctx.fillRect(x + 5 * s, y + 22 * s, 55 * s, 8 * s);
    ctx.fillRect(x + 18 * s, y + 42 * s, 46 * s, 8 * s);
    ctx.fillRect(x + 2 * s, y + 62 * s, 50 * s, 8 * s);
    ctx.strokeRect(x + 52 * s, y + 13 * s, 20 * s, 20 * s);
  } else if (type === "cactus") {
    ctx.fillStyle = "#50944e";
    ctx.fillRect(x + 34 * s, y + 12 * s, 20 * s, 58 * s);
    ctx.strokeRect(x + 34 * s, y + 12 * s, 20 * s, 58 * s);
    ctx.strokeRect(x + 14 * s, y + 34 * s, 22 * s, 18 * s);
    ctx.strokeRect(x + 52 * s, y + 42 * s, 18 * s, 18 * s);
  } else if (type === "moon") {
    ctx.fillStyle = "#fff1a8";
    ctx.fillRect(x + 34 * s, y + 10 * s, 38 * s, 38 * s);
    ctx.strokeRect(x + 34 * s, y + 10 * s, 38 * s, 38 * s);
    ctx.fillStyle = "#fff8d7";
    ctx.fillRect(x + 52 * s, y + 4 * s, 34 * s, 48 * s);
    ctx.fillStyle = "#5167b8";
    ctx.fillRect(x + 10 * s, y + 58 * s, 50 * s, 18 * s);
  } else if (type === "cave") {
    ctx.fillStyle = "#1b1b1b";
    ctx.fillRect(x + 8 * s, y + 28 * s, 62 * s, 44 * s);
    ctx.strokeRect(x + 8 * s, y + 28 * s, 62 * s, 44 * s);
    ctx.fillStyle = "#0b0b0b";
    ctx.fillRect(x + 26 * s, y + 42 * s, 28 * s, 30 * s);
  } else if (type === "strata") {
    ctx.fillStyle = "#8b6a3d";
    ctx.fillRect(x + 12 * s, y + 28 * s, 56 * s, 38 * s);
    ctx.strokeRect(x + 12 * s, y + 28 * s, 56 * s, 38 * s);
    ctx.fillStyle = "#c79a53";
    ctx.fillRect(x + 12 * s, y + 40 * s, 56 * s, 8 * s);
    ctx.fillRect(x + 12 * s, y + 56 * s, 56 * s, 8 * s);
  } else {
    ctx.fillStyle = "#7a8e53";
    ctx.fillRect(x + 6 * s, y + 12 * s, 64 * s, 52 * s);
    ctx.strokeRect(x + 6 * s, y + 12 * s, 64 * s, 52 * s);
    ctx.fillStyle = "#6db8ff";
    ctx.save();
    ctx.translate(x + 40 * s, y + 12 * s);
    ctx.rotate(0.62);
    ctx.fillRect(0, 0, 22 * s, 70 * s);
    ctx.restore();
  }
}

function drawPosterIpScene(ctx, key, x, y, w, h) {
  const design = ipDesigns[key];
  const r = results[key];
  drawPixelBlock(ctx, x, y, w, h, "#10160f", "#17220f", 8);

  const sceneGrad = ctx.createLinearGradient(x, y, x + w, y + h);
  sceneGrad.addColorStop(0, r.color);
  sceneGrad.addColorStop(.55, "#151515");
  sceneGrad.addColorStop(1, "#372415");
  ctx.fillStyle = sceneGrad;
  ctx.fillRect(x + 8, y + 8, w - 16, h - 16);

  if (design.scene === "battery") {
    ctx.fillStyle = "#10223d";
    ctx.fillRect(x + 8, y + 8, w - 16, h - 16);
    ctx.fillStyle = "#ffe06d";
    ctx.fillRect(x + w - 76, y + 28, 42, 42);
    ctx.fillStyle = "#10223d";
    ctx.fillRect(x + w - 58, y + 32, 42, 48);
  } else if (design.scene === "run") {
    ctx.fillStyle = "#78bef2";
    ctx.fillRect(x + 8, y + 8, w - 16, h * .34);
    ctx.fillStyle = "#59a956";
    ctx.fillRect(x + 8, y + h * .34, w - 16, h * .2);
    ctx.fillStyle = "#b8584f";
    ctx.fillRect(x + 8, y + h * .54, w - 16, h * .42 - 8);
  } else if (design.scene === "night") {
    ctx.fillStyle = "#171738";
    ctx.fillRect(x + 8, y + 8, w - 16, h - 16);
    ctx.fillStyle = "#e6b6ff";
    ctx.fillRect(x + 28, y + 30, 58, 34);
  } else if (design.scene === "silent") {
    ctx.fillStyle = "#10261e";
    ctx.fillRect(x + 8, y + 8, w - 16, h - 16);
  }

  ctx.strokeStyle = "rgba(255,255,255,.16)";
  ctx.lineWidth = 2;
  for (let gx = x + 20; gx < x + w; gx += 46) ctx.strokeRect(gx, y + 12, 1, h - 24);
  for (let gy = y + 20; gy < y + h; gy += 46) ctx.strokeRect(x + 12, gy, w - 24, 1);

  ctx.fillStyle = "#7a4b2a";
  ctx.fillRect(x + 8, y + h - 68, w - 16, 60);
  ctx.strokeStyle = "#17220f";
  ctx.lineWidth = 6;
  ctx.strokeRect(x + 8, y + h - 68, w - 16, 60);
  ctx.fillStyle = "#b57438";
  ctx.fillRect(x + 28, y + h - 118, w - 56, 36);
  ctx.strokeRect(x + 28, y + h - 118, w - 56, 36);

  if (design.scene === "deadline") {
    drawPixelBlock(ctx, x + 34, y + 32, 122, 82, "#121212", "#17220f", 5);
    ctx.fillStyle = "#ff5b3f";
    ctx.font = "900 22px sans-serif";
    ctx.fillText("倒计时", x + 50, y + 66);
    ctx.font = "900 27px sans-serif";
    ctx.fillText("02:00", x + 52, y + 98);
    ctx.fillStyle = "#ff5b3f";
    ctx.fillRect(x + w - 105, y + h - 210, 42, 142);
    ctx.fillStyle = "#ffb000";
    ctx.fillRect(x + w - 84, y + h - 168, 50, 102);
    drawPixelBlock(ctx, x + 54, y + h - 168, 78, 78, "#f4cf68", "#17220f", 5);
    drawPixelBlock(ctx, x + 74, y + h - 206, 68, 42, "#fff8d7", "#17220f", 5);
  } else if (design.scene === "radar") {
    ["#2d5f3d", "#244d3a", "#2d5f3d"].forEach((c, i) => {
      drawPixelBlock(ctx, x + 40 + i * 112, y + h - 180 + (i % 2) * 20, 54, 86, c, "#17220f", 5);
    });
    drawPixelBlock(ctx, x + w - 150, y + 42, 116, 64, "#fff8d7", "#17220f", 5);
    ctx.fillStyle = "#17220f";
    ctx.font = "900 24px sans-serif";
    ctx.fillText("同桌在学!", x + w - 132, y + 82);
  } else if (design.scene === "shout") {
    ctx.fillStyle = "#fff8d7";
    [[44, 154, -0.2], [w - 112, 150, 0.25], [w - 176, h - 188, -0.08]].forEach(([px, py, rot]) => {
      ctx.save();
      ctx.translate(x + px, y + py);
      ctx.rotate(rot);
      ctx.fillRect(0, 0, 58, 72);
      ctx.strokeRect(0, 0, 58, 72);
      ctx.restore();
    });
    drawPixelBlock(ctx, x + 58, y + 42, w - 116, 76, "#fff8d7", "#17220f", 5);
    ctx.fillStyle = "#17220f";
    ctx.font = "900 30px sans-serif";
    ctx.fillText("这题谁出的啊!!", x + 94, y + 92);
  } else if (design.scene === "folder") {
    ["#ffe0a3", "#b8ecff", "#ffc3c3"].forEach((c, i) => {
      drawPixelBlock(ctx, x + 36 + i * 78, y + 42 + (i % 2) * 30, 58, 74, c, "#17220f", 5);
    });
    drawPixelBlock(ctx, x + 36, y + h - 210, 160, 86, "#ffe0a3", "#17220f", 5);
    ctx.fillStyle = "#17220f";
    ctx.font = "900 22px sans-serif";
    wrapText(ctx, "明天开始 逆袭计划", x + 54, y + h - 178, 124, 28);
  } else if (design.scene === "run") {
    drawPixelBlock(ctx, x + 40, y + 120, 94, 76, "#fff8d7", "#17220f", 5);
    ctx.fillStyle = "#17220f";
    ctx.font = "900 26px sans-serif";
    ctx.fillText("终点", x + 62, y + 152);
    ctx.fillText("5km", x + 66, y + 184);
  } else if (design.scene === "silent") {
    drawPixelBlock(ctx, x + w - 192, y + 58, 154, 116, "#0b160f", "#17220f", 5);
    ctx.fillStyle = "#95ef63";
    ctx.font = "900 22px sans-serif";
    ctx.fillText("系统更新中", x + w - 174, y + 102);
    ctx.fillText("进度+30%", x + w - 174, y + 136);
  } else if (design.scene === "battery") {
    drawPixelBlock(ctx, x + 36, y + 32, 146, 76, "#0e1015", "#17220f", 5);
    ctx.fillStyle = "#ff5b3f";
    ctx.fillRect(x + 54, y + 54, 28, 30);
    ctx.fillStyle = "#fff8d7";
    ctx.font = "900 30px sans-serif";
    ctx.fillText("5%", x + 104, y + 82);
  } else if (design.scene === "night") {
    drawPixelBlock(ctx, x + 36, y + 38, 118, 62, "#1b1531", "#17220f", 5);
    ctx.fillStyle = "#e6b6ff";
    ctx.font = "900 30px sans-serif";
    ctx.fillText("00:47", x + 54, y + 80);
  }

  drawPixelBlock(ctx, x + w - 248, y + 28, 210, 88, "#fff8d7", "#17220f", 6);
  ctx.fillStyle = "#17220f";
  ctx.font = "900 26px sans-serif";
  wrapText(ctx, design.bubble, x + w - 226, y + 65, 168, 32);

  const avatarScale = Math.min(2.35, (h - 108) / 172);
  drawIpAvatar(ctx, key, x + Math.round(w / 2) - 59 * avatarScale, y + h - 58 - 172 * avatarScale, avatarScale);
  drawPixelBlock(ctx, x + 22, y + h - 58, w - 44, 42, "rgba(255,248,215,.94)", "#17220f", 4);
  ctx.fillStyle = "#17220f";
  ctx.font = "900 28px sans-serif";
  ctx.fillText(design.ipName, x + 42, y + h - 28);
  ctx.font = "800 22px sans-serif";
  ctx.fillText(design.motif, x + Math.min(w - 370, 300), y + h - 29);
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const chars = Array.from(text);
  let line = "";
  let lines = [];
  chars.forEach((char) => {
    const test = line + char;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = char;
    } else {
      line = test;
    }
  });
  if (line) lines.push(line);
  lines.forEach((item, index) => ctx.fillText(item, x, y + index * lineHeight));
  return y + lines.length * lineHeight;
}

function generatePoster() {
  if (!lastResultKey) return;
  const r = results[lastResultKey];
  const canvas = $("posterCanvas");
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.imageSmoothingEnabled = false;

  ctx.fillStyle = "#7fc7ff";
  ctx.fillRect(0, 0, 1080, 1920);
  ctx.fillStyle = "#42a947";
  ctx.fillRect(0, 1220, 1080, 430);
  ctx.fillStyle = "#8f5a2e";
  ctx.fillRect(0, 1650, 1080, 270);
  for (let x = 0; x < 1080; x += 72) {
    for (let y = 0; y < 1920; y += 72) {
      ctx.strokeStyle = "rgba(255,255,255,.2)";
      ctx.strokeRect(x, y, 72, 72);
    }
  }

  drawPixelBlock(ctx, 70, 90, 940, 1680, "#fff8d7", "#17220f", 12);
  drawPixelBlock(ctx, 110, 130, 860, 140, r.color, "#17220f", 10);
  ctx.fillStyle = "#17220f";
  ctx.font = "900 52px sans-serif";
  ctx.fillText("高中生生存系统检测报告", 145, 220);

  ctx.font = "900 44px sans-serif";
  ctx.fillText("你的生存系统是", 135, 380);
  ctx.font = "900 96px sans-serif";
  wrapText(ctx, `${r.version}｜${r.name}`, 135, 500, 810, 112);
  drawPosterIpScene(ctx, lastResultKey, 135, 650, 810, 500);
  ctx.font = "900 42px sans-serif";
  wrapText(ctx, r.oneLine, 135, 1230, 810, 56);

  drawPixelBlock(ctx, 135, 1330, 810, 150, "#10160f", r.color, 8);
  ctx.fillStyle = "#95ef63";
  ctx.font = "900 38px sans-serif";
  ctx.fillText(`运行状态：${r.state}`, 175, 1390);
  ctx.fillText(`危险指数：${r.danger}%`, 175, 1445);
  ctx.fillStyle = r.color;
  ctx.fillRect(480, 1417, Math.round(390 * r.danger / 100), 28);
  ctx.strokeStyle = "#95ef63";
  ctx.lineWidth = 6;
  ctx.strokeRect(480, 1417, 390, 28);

  ctx.fillStyle = "#17220f";
  ctx.font = "900 36px sans-serif";
  ctx.fillText("生存建议", 135, 1538);
  ctx.font = "700 28px sans-serif";
  wrapText(ctx, r.advice, 135, 1582, 520, 38);
  ctx.font = "900 30px sans-serif";
  ctx.fillText("地理彩蛋", 135, 1694);
  drawGeoIcon(ctx, ipDesigns[lastResultKey].geoIcon, 610, 1660, 1.05);
  ctx.font = "700 24px sans-serif";
  wrapText(ctx, r.geo, 135, 1730, 520, 34);

  drawPixelBlock(ctx, 700, 1534, 200, 200, "#ffffff", "#17220f", 8);
  ctx.fillStyle = "#17220f";
  for (let y = 0; y < 7; y += 1) {
    for (let x = 0; x < 7; x += 1) {
      if ((x * y + x + y) % 3 !== 0) ctx.fillRect(724 + x * 24, 1558 + y * 24, 17, 17);
    }
  }
  ctx.font = "800 24px sans-serif";
  wrapText(ctx, "扫码位置 / 可替换为小程序码", 690, 1762, 230, 32);
  ctx.font = "700 24px sans-serif";
  wrapText(ctx, "本结果仅供娱乐。如有雷同，说明大家都挺不容易。", 135, 1820, 810, 40);
}

function resetTest() {
  current = 0;
  answers = Array(questions.length).fill(null);
  lastResultKey = null;
  lastMixed = false;
  renderQuestion();
  showScreen("home");
}

$("startBtn").addEventListener("click", () => {
  current = 0;
  answers = Array(questions.length).fill(null);
  renderQuestion();
  showScreen("quiz");
});
$("backBtn").addEventListener("click", () => {
  if (current > 0) {
    current -= 1;
    renderQuestion();
  }
});
$("nextBtn").addEventListener("click", () => {
  if (answers[current] === null) return;
  if (current === questions.length - 1) showLoadingThenResult();
  else {
    current += 1;
    renderQuestion();
  }
});
$("retryBtn").addEventListener("click", resetTest);
$("posterBtn").addEventListener("click", () => {
  generatePoster();
  $("posterModal").classList.remove("hidden");
});
$("closePoster").addEventListener("click", () => $("posterModal").classList.add("hidden"));
$("downloadPoster").addEventListener("click", () => {
  const link = document.createElement("a");
  link.download = "高中生生存系统检测报告.png";
  link.href = $("posterCanvas").toDataURL("image/png");
  link.click();
});

renderQuestion();
renderHomeIps();

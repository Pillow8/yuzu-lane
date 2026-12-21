// Occupation, housing expenses and family remain sourced from the V6 atlas.
// Fictional ages, local addresses, memories and voices belong to this neighborhood.
const bios = [
  [
    "青年 · 慢热",
    "北站合租屋",
    "夜景摄影",
    "柚子",
    "强光",
    "小林替我留过最早一班车。",
    "我把分拣条码贴在相册背面。",
    "第一张夜景是灯泡坏了那天，月光把巷子照得像白天。",
  ],
  [
    "青年 · 爱动手",
    "柚灯里 16 号",
    "套色印刷",
    "旧画报",
    "浪费纸张",
    "和陈路交换旧书。",
    "纸边也够印一小枚月亮。",
    "我爸的旧字模，还留在厂里第二个抽屉。",
  ],
  [
    "壮年 · 爽快",
    "市集东楼",
    "做果酱",
    "柚子",
    "食物浪费",
    "安宁教我家孩子画画。",
    "你挑大的，磕伤的小果我留着熬酱。",
    "摊租涨了，隔壁把半张桌子借给我放锅。",
  ],
  [
    "壮年 · 克制",
    "白沙岸 8 号",
    "听唱片",
    "黑胶唱片",
    "喧哗",
    "陪韩梅坐车去过门诊。",
    "这里听得见电车的第二声铃。",
    "有了临水的客厅，才发现最想念的是合租时大家挤在沙发上听歌。",
  ],
  [
    "青年 · 细心",
    "南街公寓",
    "烘焙",
    "桂花",
    "焦味",
    "跟陆岚一起试过柚皮糖。",
    "今天的豆子带点杏干味。",
    "第一间小店只有一台手磨机，伴侣踩着单车替我送了整个冬天。",
  ],
  [
    "壮年 · 好奇",
    "学校院落",
    "水彩",
    "旧画报",
    "催促",
    "陈路为班里留着靠窗的桌子。",
    "看见没？路灯投下的影子是紫的。",
    "搬家那天，孩子们送了我一张画满近路的地图。",
  ],
  [
    "壮年 · 寡言",
    "共居院",
    "地图",
    "旧画报",
    "折书角",
    "同韩梅一起收集老地名。",
    "这页用一片叶子夹着就好。",
    "老厂的地名差点消失。我把它写进每一本借阅卡。",
  ],
  [
    "中年 · 利落",
    "西巷单身楼",
    "织补",
    "豆乳面包",
    "积水",
    "闻青总在我交班前回来。",
    "早班的人都认得这条路。",
    "最初接班时我给每一把扫帚系了不同颜色的线。",
  ],
  [
    "青年 · 热心",
    "井巷 27 号",
    "修车",
    "豆乳面包",
    "爆胎",
    "跟闻青交换夜宵。",
    "车铃响一下是借过，两下是早安。",
    "房东不让把车推上楼，楼下修车师傅腾了个角落给我。",
  ],
  [
    "退休 · 健谈",
    "柚灯里 12 号",
    "养花",
    "桂花",
    "闷热",
    "常和沙曼交换薄荷枝。",
    "先在阴凉处养上两天，再晒太阳。",
    "那株薄荷从老家一路搭火车过来，比孙子还大两岁。",
  ],
];
const patterns = ["柚枝", "蓝电车", "暮色桥"],
  zones = A.places.map((p) => p.name);
function zone(x = state.x, z = state.z) {
  let best = Infinity,
    index = 0;
  A.places.forEach((p, i) => {
    for (let [a, b, c, d] of p.box) {
      let t = max(a - x, x - c, 0) ** 2 + max(b + z, -z - d, 0) ** 2;
      if (t < best) {
        best = t;
        index = i;
      }
    }
  });
  return index;
}
function family() {
  return {
    day: 1,
    visitedStalls: {},
    plots4: {},
    roomId: 0,
    weather: 0,
    mail: [],
    plots: [0, 0, 0],
    watered: 0,
    harvest: 0,
    visits: [],
    decor: 0,
    curtain: false,
    light: true,
    volume: [45, 18, 55],
    mute: false,
    memories: residents.map(() => ({
      days: [],
      sent: [],
      gifts: [],
      done: false,
      asked: false,
      last: "",
      visits: 0,
    })),
    photos: [],
  };
}
const who = (i) => residents[i].name;
function panel(title, intro, items = []) {
  sheet(
    title,
    '<div class="prose">' +
      intro +
      '</div><div class="tiles">' +
      items
        .map(([n], i) => '<button data-option="' + i + '">' + n + "</button>")
        .join("") +
      "</div>",
  );
  paper.querySelectorAll("[data-option]").forEach(
    (el, i) =>
      (el.onclick = () => {
        exit();
        items[i][1]();
        save();
      }),
  );
  paper.scrollTop = 0;
}
function logDay() {
  state.day++;
  if(!state.holdSeason) state.season=[0,2,3,1][Math.floor((state.day-1)/7)%4];
  nightPost();settle5();
  state.mail.forEach((l) => {
    if (!l.reply && l.due <= state.day) {
      l.reply = true;
      state.memories[l.i].sent.push(l.card);
      tell(who(l.i) + " 回信了 · B 查看", 6);
    }
  });
  state.plots = state.plots.map((x) =>
    x > 0 && (state.watered || state.weather === 1) ? min(3, x + 1) : x,
  );
  state.watered = 0;
  save();
}
function tickClock(dt) {
  state.time += dt;
  while (state.time >= 24) {
    state.time -= 24;
    logDay();
  }
}
const wish = [
  "柚子",
  "旧画报",
  "柚子",
  "黑胶唱片",
  "桂花",
  "旧画报",
  "旧画报",
  "豆乳面包",
  "豆乳面包",
  "桂花",
];
// 动森式鲜活人味对话库：懂时间、懂天气、懂穿搭、懂全城新鲜事 + 偶遇街坊小暖心赠礼！
const warmChatter = [
  [
    "刚下夜班脑子还有点飘，吹吹巷口这阵微风，整个人才落回地上。",
    "昨晚拿旧镜头拍了白沙河对岸那座微笑大柚子摩天轮，光晕落在水里像碎金子！",
    "你最近去过城郊湿地绿洲吗？听说大象踩踩背雨天会甩一地晶莹水花，真想蹲一张抓拍。",
    "小林刚才骑车路过，顺手往我车筐里塞了个热豆乳面包，这小子嘴上不说其实最细心。",
  ],
  [
    "刚才调油墨调到一半差点沾到衣袖，还好反应快！手艺人最怕浪费好纸和好心情。",
    "前几天给白沙海底世界印了一批鲸鲨纪念明信片，深蓝配暖金，拿在手里可治愈了。",
    "要是逛累了就回 16 号坐坐，窗台那盆花昨天又冒了新芽。",
    "听说织云穿搭工坊新上了好多配色，回头我也想去挑件耐脏又好看的蓝围裙。",
  ],
  [
    "哎呀来得正好！我刚熬完一锅蜂蜜柚子酱，满屋子都是甜滋滋的果香，你闻见没？",
    "昨天带孩子坐了趟绿洲观光巴士，小家伙在长颈鹿天空栈道上开心得都不肯下梯子！",
    "万语街晚上七点以后最热闹，要是肚子咕咕叫了，随时来摊子上找我蹭口热乎的！",
    "咱们南岸那座发光摩天轮一转起来，连我收摊的脚步都跟着轻快了不少呢。",
  ],
  [
    "傍晚坐在白沙岸听黑胶，偶尔还能听见对岸垂钓栈桥传来轻脆的水花声，很安心。",
    "这阵子大家都在聊地下那座 40 米鲸鲨巨幕厅，前天我独自去坐了一小时，烦心事全散了。",
    "人啊，房子大了反倒容易想念老街坊。所以没事我总爱绕回这边走走，顺便听听电车铃。",
    "每逢第四天晚上的柚子河灯节，整条白沙河都亮得像一条流动的银河。",
  ],
  [
    "今天的耶加雪菲烘得刚刚好，带着一点点桂花和甜杏味儿，要不要一会儿顺路来闻闻？",
    "刚才在河边看到两把红白阳伞茶座，坐着吹风发呆简直像在度假一样！",
    "我常把烘焙失败的小曲奇留着，周末乘观光车去湿地绿洲看水豚一家发呆，可解压了。",
    "早班的街坊们都很拼，所以我每天尽量提前十分钟亮起窗灯，让大家远远就能看见暖光。",
  ],
  [
    "你抬头看今天的云没有？圆滚滚的像孩子们画本上抹出来的奶油！",
    "班里小朋友昨天把「白沙滨水游园广场」的旋转木马和摩天轮画了满满一黑板呢！",
    "其实慢慢走才会发现好多藏在角落的小惊喜——听说全城还躲着 12 只小柚子精灵哦。",
    "放学后我最爱去松庭图书馆靠窗的位子涂两笔水彩，陈路总悄悄把最亮那盏灯留给我。",
  ],
  [
    "……嗯，今天风向不错。翻旧地图的时候，我把新开的城郊绿洲半岛也用彩笔补画上去了。",
    "其实我不算高冷，只是话少。你每次路过愿意跟我打声招呼，我心里都很高兴。",
    "白沙水族馆的珊瑚缸最近越来越热闹了，看到大家把钓到的活鱼捐进去，挺暖的。",
    "看书累了就抬头看看远处的绿树，眼睛舒服，心也会跟着静下来。",
  ],
  [
    "刚把站台这截路扫干净，看着亮堂堂的地砖，心里就跟熨过一样舒坦！",
    "下完雨最怕积水溅鞋，还好这阵子路面排水顺多了，雨滴落进水洼里一圈圈的倒挺好看。",
    "大清早路过中央街心公园，总能瞧见绿洲观光大巴准点停在那儿，干干净净的真精神！",
    "忙归忙，千万别饿着肚子赶路，兜里常备点豆乳面包或者苹果，心里才踏实。",
  ],
  [
    "叮铃铃！嘿，今天精神头不错呀！刚给街坊调完车闸，顺手擦得锃亮！",
    "昨天送完最后一单，我跑去坐了一圈柚灯摩天轮，升到 25 米高吹晚风，全城灯火尽收眼底！",
    "城东城西新修的砖石隧道口真气派，骑车从旁边经过感觉像钻进了动画电影里。",
    "听说西北风车牧场的小猪猪皮跑起来特别欢，下回休班我一定要带根脆胡萝卜去逗它！",
  ],
  [
    "哎哟孩子，过来歇歇脚呀！我看你走得欢，出门带件小外套或者伞没有呀？",
    "我阳台那盆老薄荷又窜了一截，等天晴了剪两枝送你插在 16 号书桌的小瓶子里。",
    "昨天老姐妹拉我去海底隧道看绿海龟从头顶游过去，哎哟，活了这么大岁数还是头回见！",
    "年轻人别老急着赶路，去河畔长椅坐着发发呆、看看云，日子才过得出甜味儿呢。",
  ],
];
const neighborSmallGift = ["柚子茶", "旧画报", "柚子", "桂花", "南风咖啡", "旧画报", "桂花", "豆乳面包", "豆乳面包", "柚子"];

function warmGreeting(i) {
  const hr = state.time, rain = state.weather === 1, rainbow = state.weather === 2;
  const cf = state.outfit?.custom ? state.outfit : null;
  if (rain) {
    return [
      "下起雨啦，还好你撑着伞！巷子里雨滴敲在石板上的声音其实挺好听的。",
      "今天这雨下得绵绵的，屋檐下能躲雨，慢点走别滑着鞋底呀。",
      "雨天空气里都是潮润润的草木香，逛累了随时找家暖灯小店喝杯热的吧。",
      "你看白沙河面落满小雨圈，雨天撑着小柚子伞散步别有一番味道呢！",
    ][i % 4];
  }
  if (rainbow) return "快抬头看！雨刚停，白沙河上挂着好大一道双彩虹，今天一定会有好运气！";
  if (cf && cf.hat && cf.hat !== "none" && ((state.day + i) % 3 === 0)) {
    const hatPraise = {
      yuzu: "呀，你头顶这只软萌小柚子头套也太可爱了吧，走在街上回头率满分！",
      bunny: "噗嗤，今天戴了垂耳兔发箍呀？走起路来耳朵一晃一晃的真灵动！",
      straw: "宽檐草帽配今天的阳光太绝了，看着就像要去海边或者湿地绿洲野餐呢！",
      crown: "哇，迷你星光小皇冠！今天你是柚灯里最闪亮的小主角啦！",
      beret: "画家贝雷帽配你这身配色很有文艺范儿，像刚从旧书屋走出来一样。",
      cap: "鸭舌帽一戴整个人精神利落，今天打算去哪儿探险呀？",
    }[cf.hat];
    if (hatPraise) return hatPraise;
  }
  if (hr >= 5 && hr < 9) return ["早安呀！清晨的空气还带着露水味儿，今天打算先去哪儿逛逛？", "起得真早！街角面包房刚出第一炉，香气都飘到这边来了。"][i % 2];
  if (hr >= 17 && hr < 20) return ["黄昏的晚霞把云都染成蜜桃粉了，这会儿去坐摩天轮看日落肯定美翻了！", "夕阳正好，忙了一天不妨去白沙河边吹吹晚风，听听街头吉他手弹唱吧。"][i % 2];
  if (hr >= 21 || hr < 5) return ["夜深了，街灯暖黄黄的真温柔。别逛太晚，早点回 16 号泡杯热茶歇着哦。", "这么晚还在外面散步呀？抬头看看晴夜星空，说不定还能撞见流星许个愿呢。"][i % 2];
  return "";
}

function chat(n) {
  fx("chat");
  let i = n.id,
    b = bios[i],
    m = state.memories[i],
    same = m.days.includes(state.day);
  n.until = elapsed + 6;
  if (!same) m.days.push(state.day);
  const ambient = warmGreeting(i);
  let line =
    m.days.length === 1 && !m.last
      ? (ambient ? ambient + " " : "") + looks[i][5]
      : m.done
        ? (ambient || "上回你捎来的" + wish[i] + "，真是帮了我大忙！") + " " + b[6]
        : m.sent.length
          ? "你寄的「" + m.sent.at(-1) + "」我一直摆在桌角舍不得收。" + (ambient || b[7])
          : m.gifts.length
            ? (ambient ? ambient + " " : "") + "还记得你上次送我的" + m.gifts.at(-1) + "，每次看到都心里暖暖的。"
            : ambient || (m.days.length > 1 ? b[7] : b[6]);
  if (
    m.last &&
    m.days.length === 1 &&
    !m.done &&
    !m.gifts.length &&
    same &&
    m.ties &&
    !ambient
  )
    line = b[5];
  if (i === 4 && m.visits >= 2) line = "还是老样子南风咖啡？我早就记着你的杯子啦。" + line;
  if(m.news)line=m.news+"　"+line; if (m.proposal) line = m.proposal + "　" + line;
  m.last = clock();
  let opts = [
    [
      "💬 聊聊近况与新鲜事",
      () => {
        m.ties = true;
        m.chatIdx = ((m.chatIdx || 0) + 1);
        const storiesPool = warmChatter[i] || [];
        const pickStory = storiesPool[m.chatIdx % storiesPool.length] || b[5];
        let bonusHtml = "";
        // 熟络街坊每日首次闲聊有机会塞一份热乎小礼物，拉满社区人情味！
        if (m.giftDay !== state.day && (m.days.length >= 1)) {
          m.giftDay = state.day;
          const gift = neighborSmallGift[i];
          mark(gift);
          fx("card");
          pose("wave");
          bonusHtml = `<p class="stamp">🎁 ${who(i)}顺手往你手里塞了一份「${gift}」：“别客气，拿着路上解解馋或送人吧！”</p>`;
        }
        panel(
          who(i) + " · 街坊闲话",
          "「" +
            pickStory +
            "」<p style='opacity:.82'>“" +
            [
              "巷尾的墙拆了，回家近了些。可清早的手推车声也近了，倒也挺有生活气。",
              "印刷间租约快到期了，我们几家正商量一起续下来，把老字模留住。",
              "孩子放学的时候，正是摊子上最忙也最热闹的时候。",
              "搬进河边以后，还是习惯散步走到桥头听电车经过。",
              "看见河那边的小屋了吗？绕两步路反而能多看一会儿水波。",
              "学校离得近，平时带孩子们画画，下课就顺路去河湾走走。",
              "阅读会最近改在午后，刚好错开院里练琴的清脆琴声。",
              "同一个站台，有人等车上班，有人收工回家，碰个照面就踏实。",
              "取完货还要送，最开心的就是认熟每条小巷和门牌后的笑脸。",
              "走到门诊时我总歇两次，幸好沿河的新长椅和绿树越来越多啦。",
            ][i] +
            "”</p>" +
            bonusHtml,
          [["再聊一句别的", () => chat(n)]],
        );
      },
    ],
    ["🎁 送个小礼物", () => bag(i)],
  ];
  if (!m.done) {
    if (!m.asked)
      opts.push([
        "🤝 听听有什么能帮忙的",
        () => {
          m.asked = true;
          panel(
            who(i),
            "「" +
              requestLines[i] +
              "路上要是见到" +
              wish[i] +
              "，能帮我带一份吗？不着急，顺路就行。」<br>已记在 J 手账里。",
          );
        },
      ]);
    else if (state.item[wish[i]])
      opts.push([
        "✨ 捎来" + wish[i],
        () => {
          mark(wish[i], -1);
          m.done = true;
          state.wallet[state.id] += 18;
          mark("街坊印记");
          pose("wave");
          panel("一枚手刻印记", "「太谢谢你了，跑腿费 18 C 一定收好！" + b[7] + "」");
        },
      ]);
    else line += " 对了，顺路要是碰见" + wish[i] + "，还麻烦帮我捎一份呀。";
  }
  panel(who(i) + " · " + residents[i].job, "「" + line + "」", opts);
}
function diary(i = state.id) {
  let p = residents[i],
    v = p.versions[state.mask],
    b = bios[i],
    m = state.memories[i],
    q = npc.find((n) => n.id === i).o.position,
    nowLabel = window.journey(i, state.mask, state.time * 60).label,
    homeName = doors.find((t) => t.id === v.home)?.name || b[1];
  const pills =
    '<div class="meta-pills">' +
    `<span class="pill warm">${p.job}</span>` +
    `<span class="pill">${b[0]}</span>` +
    `<span class="pill mint">住在 ${homeName}</span>` +
    `<span class="pill">此刻 · ${nowLabel}</span>` +
    "</div>";
  const quote =
    '<div class="lead">「' +
    (m.ties ? b[5] : b[6]) +
    "」</div>";
  const rows = [
    ["平日作息", p.routine],
    ["生活偏爱", `爱${b[2]}、喜欢${b[3]}，不太喜欢${b[4]}`],
    [
      "最近相逢",
      i === state.id
        ? "正是此刻漫步的你自己"
        : zones[zone(q.x, q.z)] + " · " + (m.last ? "上次相见在 " + m.last : "还没打过招呼，路过时不妨挥挥手"),
    ],
  ];
  if (m.asked) rows.push(["小小托付", (m.done ? "已替 ta 捎来 " : "盼你顺路带一份 ") + wish[i]]);
  if (m.gifts.length) rows.push(["收过心意", m.gifts.join("、")]);
  if (m.sent.length) rows.push(["往来书信", `已互寄明信片 ${m.sent.length} 次`]);
  const noteCard =
    '<div class="note-card">' +
    rows.map(([k, val]) => `<div class="note-row"><b>${k}</b><span>${val}</span></div>`).join("") +
    "</div>";
  const memoryStamp =
    m.done || m.sent.length || m.days.length > 1
      ? `<div class="stamp"><b>街坊私藏记忆</b><br>${b[7]}</div>`
      : "";
  panel(
    "街坊手账 · " + p.name,
    pills + quote + noteCard + memoryStamp,
    [
      ...residents.map((a, j) => [a.name + " · " + a.job, () => diary(j)]),
      ["随身袋与回信", () => bag()],
      [
        "标记此刻位置 · " + nowLabel,
        () => pin(p.name, q.x, q.z),
      ],
      ...(i === state.id ? [] : [["换成" + p.name + "漫游", () => choose(i)]]),
    ],
  );
}
function post() {
  let cards = patterns.filter((s) => state.item[s + "明信片"]);
  panel(
    "巷口邮筒",
    cards.length
      ? "挑一张卡片，再选收件人。"
      : "去 16 号左边的印刷桌做一张卡片。",
    cards.map((s) => [
      s,
      () =>
        panel(
          "寄出「" + s + "」",
          "明天早晨打开随身袋看回信。",
          residents.flatMap((a, i) =>
            i === state.id
              ? []
              : [
                  [
                    a.name,
                    () => {
                      mark(s + "明信片", -1);
                      state.mail.push({ i, card: s, due: state.day + 1 });
                      pose("wave");
                      tell("寄给了" + a.name + " · 明天见");
                    },
                  ],
                ],
          ),
        ),
    ]),
  );
}
function printCard() {
  panel(
    "窗边小印坊",
    "把今天印在纸上。",
    patterns.map((s, j) => [
      illustration(j) + s,
      () => {
        fx("card");
        mark(s + "明信片");
        pose("work");
        tell("印好了 · 带去门东边的红邮筒");
      },
    ]),
  );
}
const goods = [
  "豆乳面包",
  "南风咖啡",
  "桂花",
  "柚子",
  "旧画报",
  "黑胶唱片",
  "汤面",
  "花种",
  "船坞套餐",
  "葱油饼",
  "手冲咖啡",
  "香橙饭盒","柚子茶","香皂袋","木梳","皂片","两岸之间",
];
function bag(i = -1) {
  let opts = goods
    .filter((g) => state.item[g])
    .map((g) => [
      g + " × " + state.item[g],
      () => {
        if (i >= 0) {
          mark(g, -1);
          state.memories[i].gifts.push(g);
          pose("wave");
          tell(
            who(i) +
              (bios[i][3] === g
                ? " 笑了起来，正是最喜欢的" + g
                : " 收下了" + g),
          );
        } else if ([0, 1, 3, 6, 8, 9, 10, 11, 12].includes(goods.indexOf(g))) {
          mark(g, -1);
          mark("好味道");
          state.hearts[state.id].food=0;pose("sip",3);
          tell("慢慢享用了一份" + g);
        } else if (g === "花种") tell("到果园花床播种");
        else if(goods.indexOf(g)>12)tell(g==="两岸之间"?"回家按 I 阅读。":"可以把它作为一件小礼物。");
        else if (!state.inRoom || state.roomId)
          tell("回 16 号可以陈列这件物品");
        else {
          state.decor = goods.indexOf(g);
          tell("换好了桌面陈列");
        }
      },
    ]);
  const heldItems = Object.entries(state.item).filter(([k, v]) => v);
  const bagPills = heldItems.length
    ? '<div class="meta-pills">' +
      heldItems.map(([k, v]) => `<span class="pill warm">${k} × ${v}</span>`).join("") +
      "</div>"
    : '<div class="lead">口袋轻轻的，装着今日的风声与闲暇。</div>';
  const notesHtml = Object.entries(state.plots4)
    .map(
      ([idx, q]) =>
        '<p class="stamp"><b>' +
        serials[idx][0] +
        "</b><br>" +
        (q.reply || "等明天清晨，再去街角看看街坊的回音。") +
        "</p>",
    )
    .join("");
  const mailHtml = state.mail.length
    ? "<h3>往来邮册</h3>" +
      state.mail
        .slice()
        .reverse()
        .map(
          (l) =>
            '<p class="stamp">' +
            illustration(patterns.indexOf(l.card)) +
            "<b>" +
            l.card +
            " · " +
            who(l.i) +
            "</b><br>" +
            (l.reply
              ? [
                  "纸上的叶子，我拿来做了书签。",
                  "这辆小车让我想起每天赶的早班。",
                  "那天桥上的光，真的和你印的一样。",
                ][patterns.indexOf(l.card)] +
                " " +
                bios[l.i][7]
              : "正在寄送途中 · 第 " + l.due + " 天拆信") +
            "</p>",
        )
        .join("")
    : "";
  panel(
    i < 0 ? "随身袋 · 第 " + state.day + " 天" : "挑一份心意送给" + who(i),
    i >= 0
      ? '<div class="lead">从口袋里挑一件合心意的小物，递到 ' + who(i) + " 手里吧。</div>"
      : bagPills +
          `<p class="sub-note">点选食物可慢慢享用，旧画报与黑胶可回 16 号陈列。已留影 ${state.photos.length} 张。</p>` +
          notesHtml +
          mailHtml,
    opts,
  );
}

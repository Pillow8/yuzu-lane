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
function chat(n) {
  fx("chat");
  let i = n.id,
    b = bios[i],
    m = state.memories[i],
    same = m.days.includes(state.day);
  n.until = elapsed + 6;
  if (!same) m.days.push(state.day);
  let line =
    m.days.length === 1 && !m.last
      ? looks[i][5]
      : m.done
        ? "上回你捎来的" + wish[i] + "，帮了我大忙。" + b[6]
        : m.sent.length
          ? "你寄的「" + m.sent.at(-1) + "」还在桌上。" + b[7]
          : m.gifts.length
            ? "还记得你送的" + m.gifts.at(-1) + "。" + b[6]
            : m.days.length > 1
              ? b[7]
              : state.weather === 1
                ? "屋檐下还有位置。" + b[6]
                : state.time > 18
                  ? "这么晚了，慢慢走啊。" + b[6]
                  : b[6];
  if (
    m.last &&
    m.days.length === 1 &&
    !m.done &&
    !m.gifts.length &&
    same &&
    m.ties
  )
    line = b[5];
  if (i === 4 && m.visits >= 2) line = "还是南风咖啡？我记得你的杯子。" + line;
  if(m.news)line=m.news+"　"+line; if (m.proposal) line = m.proposal + "　" + line;
  m.last = clock();
  let opts = [
    [
      "聊聊近况",
      () => {
        m.ties = true;
        panel(
          who(i),
          "「" +
            b[5] +
            "」<br>" +
            [
              "巷尾的墙拆了，回家近了些。可清早的手推车声也近了。",
              "印刷间租约要到期了。我们在商量能不能几家一起续。",
              "孩子放学的时候，正是摊子上最忙的时候。",
              "搬进河边以后，还是要走到桥头去坐车。",
              "看见河那边的小屋了吗？从家里绕过来得过两条街。",
              "学校离得近，去看医生就要过桥了。",
              "阅读会最近改在午后，错开了院里练琴的时间。",
              "同一个站台，有人等车上班，有人收工回家。",
              "取完货还要送。最怕遇上没写门牌的小路。",
              "走到门诊时我总歇两次，幸好沿河的凳子多。",
            ][i],
        );
      },
    ],
    ["送个小礼物", () => bag(i)],
  ];
  if (!m.done) {
    if (!m.asked)
      opts.push([
        "听听有什么能帮忙的",
        () => {
          m.asked = true;
          panel(
            who(i),
            "「" +
              requestLines[i] +
              "路上要是见到" +
              wish[i] +
              "，能帮我带一份吗？不急。」<br>已记在 J 手账里。",
          );
        },
      ]);
    else if (state.item[wish[i]])
      opts.push([
        "捎来" + wish[i],
        () => {
          mark(wish[i], -1);
          m.done = true;
          state.wallet[state.id] += 18;
          mark("街坊印记");
          pose("wave");
          panel("一枚手刻印记", "「谢谢，跑腿的 18 C 收好。" + b[7] + "」");
        },
      ]);
    else line += " 还想托你带一份" + wish[i] + "。";
  }
  panel(who(i) + " · " + residents[i].job, "「" + line + "」", opts);
}
function diary(i = state.id) {
  let p = residents[i],
    v = p.versions[state.mask],
    b = bios[i],
    m = state.memories[i],
    q = npc.find((n) => n.id === i).o.position;
  panel(
    "街坊手账 · " + p.name,
    "<b>" +
      p.job +
      "　" +
      b[0] +
      "</b><br>" +
      (doors.find((t) => t.id === v.home)?.name || b[1]) +
      " · " +
      p.family +
      " · " +
      v.area +
      " ㎡ · 月租 " +
      v.rent +
      " C<br>此刻 · " +
      window.journey(i, state.mask, state.time * 60).label +
      " · " +
      p.routine +
      "<br>爱好" +
      b[2] +
      "，喜欢" +
      b[3] +
      "，不喜欢" +
      b[4] +
      "。<br>" +
      (m.ties ? b[5] : "聊聊近况，听听街坊的故事。") +
      "<br>" +
      (i === state.id
        ? "你在这里"
        : zones[zone(q.x, q.z)] +
          " · " +
          (m.last ? "上次相见 " + m.last : "还没打过招呼")) +
      (m.asked
        ? "<br>" + (m.done ? "已帮忙捎来" : "想请你带来") + " · " + wish[i]
        : "") +
      (m.gifts.length ? "<br>收过 " + m.gifts.join("、") : "") +
      (m.sent.length ? "<br>已回信 " + m.sent.length + " 次" : "") +
      (m.done || m.sent.length || m.days.length > 1
        ? "<p>" + b[7] + "</p>"
        : ""),
    [
      ...residents.map((a, j) => [a.name + " · " + a.job, () => diary(j)]),
      ["随身袋与回信", () => bag()],
      [
        "标记当前位置 · " +
          window.journey(i, state.mask, state.time * 60).label,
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
  panel(
    i < 0 ? "随身袋 · 第 " + state.day + " 天" : "赠给" + who(i),
    i >= 0
      ? "选一份礼物送出去。"
      : (Object.entries(state.item)
          .filter(([k, v]) => v)
          .map(([k, v]) => k + " × " + v)
          .join("　") || "口袋轻轻的。") +
          "<p>点商品享用，或在自己家中陈列。已拍照 " +
          state.photos.length +
          " 次。</p>" +
          Object.entries(state.plots4)
            .map(
              ([i, q]) =>
                '<p class="stamp">' +
                serials[i][0] +
                " · " +
                (q.reply || "明天再来看") +
                "</p>",
            )
            .join("") +
          "<b>邮册</b>" +
          state.mail
            .slice()
            .reverse()
            .map(
              (l) =>
                '<p class="stamp">' +
                illustration(patterns.indexOf(l.card)) +
                l.card +
                " · " +
                who(l.i) +
                "<br>" +
                (l.reply
                  ? [
                      "纸上的叶子，我拿来做了书签。",
                      "这辆小车让我想起每天赶的早班。",
                      "那天桥上的光，真的和你印的一样。",
                    ][patterns.indexOf(l.card)] + bios[l.i][7]
                  : "投递中 · 第 " + l.due + " 天回信") +
                "</p>",
            )
            .join(""),
    opts,
  );
}

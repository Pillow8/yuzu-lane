// No global quest counter. Each decision ripens overnight and is pinned to its street.
const serials = [
  [
    "半页灯火",
    6,
    "隔壁要早睡，夜读的人却只有下班后才有空。旧书屋最后这份租约，怎么续？",
    ["合开早读桌", "移到巷口自取"],
    [
      "早上六时我来开门。书桌多了一张，夜里倒能早点把灯关了。",
      "自取篮钉好了。风大的夜里，麻烦最后一个读者盖好盖子。",
    ],
    "木刻书签",
  ],
  [
    "旧轨最后一班",
    0,
    "师傅的织机不再接单了，徒弟想把声音留下来。有人说，还不如把位置让给孩子。",
    ["保留一架织机", "办一回小画展"],
    [
      "师傅把旧飞轮擦亮了，星期日会给孩子们演示。",
      "我们把空画夹挂上了，第一张是小孩画的北坡。",
    ],
    "旧纱锭",
  ],
  [
    "檐下那滴雨",
    8,
    "补伞台的篷布漏了。修好能留给送货的人等雨，也可以替共用花床存水。地方只够一种。",
    ["搭一把公用伞", "接雨水给花床"],
    [
      "我回来再晚也有个地方坐着把鞋擦干了。",
      "接水桶已经满了。早上我会顺手浇花，不用特意起早啦。",
    ],
    "蓝布徽章",
  ],
];
function neighbourPlot(i) {
  let [name, n, text, choices, letters, gift] = serials[i],
    q = state.plots4[i];
  if (!q)
    return panel(
      name,
      `<div class="meta-pills"><span class="pill warm">${who(n)} 的来信</span></div><div class="lead">${text}</div>`,
      choices.map((v, k) => [
        v,
        () => {
          state.plots4[i] = { k, day: state.day, by: state.id };
          state.memories[n].proposal = v;
          tell("约定好了 · 明早来看「" + v + "」");
        },
      ]),
    );
  if (!q.reply)
    return panel(name, '<div class="lead">已经约好「' + choices[q.k] + "」。等明天清晨天亮，再来听听回音吧。</div>");
  if (!q.thanks)
    return panel(name, `<div class="stamp"><b>${who(n)} 留下的字条</b><br>${letters[q.k]}</div>`, [
      [
        "把这一天夹进手账",
        () => {
          mark(gift);
          q.thanks = true;
          state.memories[n].visits++;
          tell("收下了一份纪念 · " + gift);
        },
      ],
    ]);
  panel(
    name,
    `<div class="stamp">${letters[q.k]}<p class="sub-note">第 ${q.day} 天，和 ${who(q.by)} 一起做出的决定。</p></div>`,
  );
}
function nightPost() {
  serials.forEach(([name, n, text, choices, letters], i) => {
    let q = state.plots4[i];
    if (q && q.day < state.day && !q.reply) {
      q.reply = letters[q.k];
      state.memories[n].proposal = q.reply;
      if (i === 2 && q.k === 1) state.watered = 1;
    }
  });
  if (state.plots4[2]?.reply && state.plots4[2].k === 1) state.watered = 1;
}
const results4 = [];
function marks4() {
  for (let [i, num] of [40, 37, 16].entries())
    for (let k of [0, 1]) {
      let b = stock.find((b) => b.num === num);
      let [x, z] =
        i === 2 ? [-147, -50] : [b.dx + (i === 0 ? 4 : 6), b.dz + 0.41];
      let a = group(outside, x, terrain(x, z), z);
      if (i === 0) {
        if (!k) {
          box(a, wood, 0, 0.76, 0, 2.16, 0.17, 0.96);
          for (let t of [-1, 1]) cyl(a, bark, t * 0.79, 0.39, 0, 0.17, 0.8);
          basket(a, 0, 0.88, 0, cream, 1);
        } else {
          basket(a, 0, 0.04, 0, teal, 1);
          basket(a, 1.16, 0.04, 0, red, 1);
        }
      } else if (i === 1) {
        if (!k) {
          ring(a, teal, 0, 1.01, 0, 0.95, 0.111);
          for (let j = 0; j < 8; j++)
            rod(
              a,
              wood,
              [0, 1, 0],
              [0.95 * sin(j * 0.79), 1 + 0.95 * cos(j * 0.79), 0],
              0.09,
            );
          box(a, wood, 0, 0.18, 0, 2.31, 0.34, 0.83);
        } else
          for (let j = -1; j <= 1; j++) {
            cyl(a, bark, j * 1.19, 0.71, 0, 0.14, 1.44);
            flat(a, cream, j * 1.19, 1.46, 0, 1.11, 1.27, 0.1);
            ball(
              a,
              [yolk, teal, rose][j + 1],
              j * 1.19,
              1.46,
              0.084,
              0.83,
              0.83,
              0.08,
            );
          }
      } else if (k) {
        cyl(a, blue, 0, 0.57, 0, 0.86, 1.17);
        cyl(a, sea, 0, 1.17, 0, 0.8, 0.09, 1, "water");
      } else {
        cyl(a, wood, 0, 1.23, 0, 0.11, 2.54);
        cyl(a, red, 0, 2.44, 0, 3.2, 0.66, 0.08, "felt", 10);
      }
      kiln(a);
      a.visible = false;
      results4.push({ a, i, k });
    }
}
function incidents() {
  for (let { a, i, k } of results4) {
    let q = state.plots4[i];
    a.visible = !!q?.reply && q.k === k;
  }
}
// Small time windows in the existing schedules, ending before the next commute.
const pauses = [
  [12, -117, -124, "work"],
  [18, -117, -124, "talk"],
  [18, 134, -40, "shop"],
  [13, 143, 35, "idle"],
  [12, -118, -124, "talk"],
  [16, -43, -110, "wave"],
  [10, 35, -114, "talk"],
  [18, 133, -40, "talk"],
  [16, -42, -110, "talk"],
  [10, 36, -114, "idle"],
];
function breakTime(i, t) {
  const [h, x, z, m] = pauses[i];
  if (t < h || t > h + 0.62) return null;
  return { x, y: -z + (state.rain ? 1.44 : 0), custom: m };
}

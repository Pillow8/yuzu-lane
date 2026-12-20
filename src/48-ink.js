function illustration(k) {
  const art = [
    '<path d="M9 69Q66 16 113 18" stroke="#764b37" fill="none" stroke-width="4"/><g fill="#347965"><ellipse cx="76" cy="22" rx="22" ry="8" transform="rotate(17 76 22)"/><ellipse cx="30" cy="34" rx="8" ry="20" transform="rotate(-25 30 34)"/></g><g fill="#ffa823"><circle cx="56" cy="49" r="16"/><circle cx="91" cy="41" r="13"/></g><path d="M47 47l4 -6M83 41l3 -5" stroke="#fff7d2" stroke-width="4"/>',
    '<path d="M10 68h100M69 13L56 6 45 13" fill="none" stroke="#37556b" stroke-width="3"/><rect x="14" y="14" width="92" height="48" rx="12" fill="#277a91"/><path d="M18 37h84" stroke="#f6a12a" stroke-width="5"/><path d="M23 27h76" stroke="#ffecce" stroke-dasharray="11 5" stroke-width="11"/><g fill="#364057"><circle cx="33" cy="62" r="6"/><circle cx="87" cy="62" r="6"/></g><circle cx="65" cy="49" r="6" fill="#f6c143"/>',
    '<circle cx="79" cy="29" r="18" fill="#ef794f"/><path d="M0 54Q53 25 120 53V77H0" fill="#68a6a1"/><path d="M0 58Q60 3 120 56" fill="none" stroke="#8b513d" stroke-width="7"/><path d="M16 64h25M54 55h38M62 68h18" stroke="#ffdda6" stroke-width="3"/>',
  ];
  return (
    '<svg viewBox="0 0 120 76" aria-hidden="true" class="ink">' +
    art[k] +
    "</svg>"
  );
}
const requestLines = [
  "夜班总有人困得直点头，剥开果皮的香味能让全车人醒过来。",
  "想找张旧广告试着重套一层蓝。",
  "小朋友说我熬的酱不如外婆酸。今天再试一次。",
  "唱头修好了，想找点老声音试试。",
  "明天给第一杯拿铁撒一点花香。",
  "美术课要拼贴一条大家放学回家的路。",
  "我在找工厂改造之前的街景。",
  "交班的时候还没有铺子开门。",
  "接单太早，错过了早餐。",
  "给老伴留一罐秋天的味道。",
];
function littlePress() {
  let k = (state.day + 1) % 3,
    g = patterns[k] + "明信片";
  if (state.time < 8 || state.time >= 20) return tell("展室 8 至 20 点开门");
  panel(
    "旧厂展室 · 今日征印",
    illustration(k) +
      "<b>" +
      g +
      "　·　稿酬 16 C</b><p>从 16 号印一张带来。每天收一张，留给明天逛展的街坊。</p>",
    [
      [
        state.contributed === state.day ? "今日已收录" : "留下我的版画",
        () => {
          if (state.contributed === state.day) return tell("明天再来看看");
          if (!state.item[g]) return tell("需要一张" + g);
          mark(g, -1);
          state.contributed = state.day;
          state.wallet[state.id] += 16;
          mark("展室收录");
          fx("card");
          tell("已收入街坊小展 · +16 C");
        },
      ],
    ],
  );
}

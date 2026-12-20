// Same polyline vertices as Blender live.py. One repeatable weekday, local time.
window.mod = (a, b) => ((a % b) + b) % b
window.clock = (m) =>
  [Math.floor(mod(m, 1440) / 60), Math.floor(mod(m, 60)), Math.floor(mod(m * 60, 60))]
    .map((x) => String(x).padStart(2, "0"))
    .join(":")
window.journey = (i, mask, t) => {
  let q = atlas.people[i],
    d = diary.days[i],
    v = q.versions[mask]
  for (let j of [0, 2]) {
    let a = j ? v.servicePath : v.path,
      minutes = mod(t - d[j], 1440),
      end = mod(d[j + 1] - d[j], 1440),
      back = minutes >= end
    let r = (back ? minutes - end : minutes) * 60 * q.speed
    for (let k = 1; k < a.length; k++) {
      let m = back ? a.length - k : k - 1,
        [x, y] = a[m],
        [u, w] = a[m + (back ? -1 : 1)],
        l = Math.hypot(u - x, w - y)
      if (r < l)
        return {
          x: x + ((u - x) * r) / l,
          y: y + ((w - y) * r) / l,
          yaw: Math.atan2(w - y, u - x),
          moving: true,
          service: j,
          label: back ? "步行回家" : "步行 · " + d[4 + j / 2],
        }
      r -= l
    }
    if (!back) return { x: a.at(-1)[0], y: a.at(-1)[1], service: j, label: d[4 + j / 2] }
  }
  let [x, y] = v.path[0]
  return { x, y, label: t < 300 || t > 1370 ? "在家休息" : d[t < 1020 ? 6 : 7] }
}

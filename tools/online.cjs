const fs = require("node:fs"),
  path = require("node:path"),
  esbuild = require("esbuild");
process.chdir(path.join(__dirname, ".."));
require("node:child_process").execFileSync("python3", ["tools/windows-player.py", "--check"], {
  stdio: "inherit",
});
const read = (file) => fs.readFileSync(file, "utf8");
const src = fs
  .readdirSync("src")
  .filter((f) => f.endsWith(".js"))
  .sort()
  .map((f) => read("src/" + f))
  .join("");
function bundle(contents) {
  return esbuild.buildSync({
    stdin: { contents, resolveDir: path.resolve("logs"), sourcefile: "scene.js" },
    bundle: true,
    write: false,
    minify: true,
  }).outputFiles[0].text;
}
const desktop = read("dist/lane.js"),
  play = read("Play.html");
if (desktop !== bundle(src) || !play.includes(desktop))
  throw Error("源码与桌面包不匹配，请重新执行 ./tools/build.sh 和 python3 tools/windows-player.py");
const touch = "const touchLane=matchMedia('(pointer:coarse)').matches||navigator.maxTouchPoints>0;\n";
const core = bundle(
  touch + src.replace("quality: 1,", "quality: touchLane?0:1,") + "\n" + read("online/touch.js"),
);
if (/<\/script/i.test(core)) throw Error("触控脚本包含不可内联的 script 结束标签");
const page = play
  .replace(desktop, () => core)
  .replace("</style>", () => read("online/touch.css") + "</style>")
  .replace("initial-scale=1", "initial-scale=1,viewport-fit=cover");
if (process.argv.includes("--check")) {
  if (read("online/index.html") !== page) throw Error("触控版已过期，请运行 node tools/online.cjs");
} else {
  fs.writeFileSync("online/index.html", page);
}

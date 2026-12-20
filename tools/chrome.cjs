// Default to the installed Mac browser. CI can supply its own Chromium binary.
module.exports = {
  executablePath: process.env.COZY_CHROME || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  args: [
    "--disable-background-networking",
    ...(process.env.COZY_SINGLE_PROCESS === "1" ? ["--single-process", "--in-process-gpu"] : []),
  ],
};

const display = document.getElementById("display");
const startBtn = document.getElementById("startBtn");
const lapBtn = document.getElementById("lapBtn");
const resetBtn = document.getElementById("resetBtn");
const lapList = document.getElementById("laps");

let elapsed = 0;      // 停止までに蓄積した経過ミリ秒
let startedAt = null; // 計測中なら開始時刻(performance.now())
let rafId = null;
let lastLapTotal = 0;

function currentTime() {
  return startedAt === null ? elapsed : elapsed + (performance.now() - startedAt);
}

function format(ms) {
  const totalCs = Math.floor(ms / 10);
  const cs = totalCs % 100;
  const totalSec = Math.floor(totalCs / 100);
  const sec = totalSec % 60;
  const min = Math.floor(totalSec / 60);
  const pad = (n) => String(n).padStart(2, "0");
  return { main: `${pad(min)}:${pad(sec)}`, cs: pad(cs) };
}

function render() {
  const { main, cs } = format(currentTime());
  display.innerHTML = `${main}<span class="ms">.${cs}</span>`;
}

function tick() {
  render();
  rafId = requestAnimationFrame(tick);
}

function isRunning() {
  return startedAt !== null;
}

function start() {
  startedAt = performance.now();
  startBtn.textContent = "ストップ";
  startBtn.classList.add("running");
  lapBtn.disabled = false;
  tick();
}

function stop() {
  elapsed = currentTime();
  startedAt = null;
  cancelAnimationFrame(rafId);
  rafId = null;
  startBtn.textContent = "スタート";
  startBtn.classList.remove("running");
  lapBtn.disabled = true;
  render();
}

function toggle() {
  isRunning() ? stop() : start();
}

function reset() {
  if (isRunning()) {
    cancelAnimationFrame(rafId);
    rafId = null;
    startedAt = null;
    startBtn.textContent = "スタート";
    startBtn.classList.remove("running");
  }
  elapsed = 0;
  lastLapTotal = 0;
  lapBtn.disabled = true;
  lapList.innerHTML = "";
  render();
}

function addLap() {
  const total = currentTime();
  const split = total - lastLapTotal;
  lastLapTotal = total;

  const t = format(total);
  const s = format(split);
  const li = document.createElement("li");
  li.innerHTML =
    `<span class="index">ラップ ${lapList.children.length + 1}</span>` +
    `<span>+${s.main}.${s.cs}</span>` +
    `<span>${t.main}.${t.cs}</span>`;
  lapList.prepend(li);
}

startBtn.addEventListener("click", toggle);
lapBtn.addEventListener("click", addLap);
resetBtn.addEventListener("click", reset);

document.addEventListener("keydown", (e) => {
  if (e.code === "Space") {
    e.preventDefault();
    toggle();
  } else if (e.key === "l" || e.key === "L") {
    if (isRunning()) addLap();
  } else if (e.key === "r" || e.key === "R") {
    reset();
  }
});

render();

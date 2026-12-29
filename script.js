const mainMenu = document.getElementById("mainMenu");
const levelSelectScreen = document.getElementById("levelSelectScreen");
const settingsPanel = document.getElementById("settingsPanel");
const gameContainer = document.getElementById("gameContainer");

const playBtn = document.getElementById("playBtn");
const levelSelectBtn = document.getElementById("levelSelectBtn");
const settingsBtn = document.getElementById("settingsBtn");
const mainMenuFromL1Btn = document.getElementById("mainMenuFromL1Btn");
const mainMenuFromL2Btn = document.getElementById("mainMenuFromL2Btn");
const backToMenuFromLevels = document.getElementById("backToMenuFromLevels");
const closeSettingsBtn = document.getElementById("closeSettingsBtn");
const gridToggle = document.getElementById("gridToggle");
const levelButtons = document.querySelectorAll(".level-btn");
const backToLevelsBtn = document.getElementById("backToLevelsBtn");
const resistanceSlider = document.getElementById("resistanceSlider");
const sliderReadout = document.getElementById("sliderReadout");
const meterVoltageValue = document.getElementById("meterVoltageValue");
const targetVoltageValue = document.getElementById("targetVoltageValue");
const voltageStatus = document.getElementById("voltageStatus");
const voltageMeterFill = document.getElementById("voltageMeterFill");
const timerValue = document.getElementById("timerValue");
const scoreValue = document.getElementById("scoreValue");
const holdProgressValue = document.getElementById("holdProgressValue");
const levelSuccessScreen = document.getElementById("levelSuccessScreen");
const levelFailScreen = document.getElementById("levelFailScreen");
const finalScoreValue = document.getElementById("finalScoreValue");
const successLevelsBtn = document.getElementById("successLevelsBtn");
const successRetryBtn = document.getElementById("successRetryBtn");
const failRetryBtn = document.getElementById("failRetryBtn");
const failLevelsBtn = document.getElementById("failLevelsBtn");

const level2Container = document.getElementById("level2Container");
const level2Canvas = document.getElementById("level2Canvas");
const l2Ctx = level2Canvas.getContext("2d");
const backToLevelsFromL2Btn = document.getElementById("backToLevelsFromL2Btn");
const motorASpeedValue = document.getElementById("motorASpeedValue");
const motorBSpeedValue = document.getElementById("motorBSpeedValue");
const motorASlider = document.getElementById("motorASlider");
const motorBSlider = document.getElementById("motorBSlider");
const motorASliderReadout = document.getElementById("motorASliderReadout");
const motorBSliderReadout = document.getElementById("motorBSliderReadout");
const motorAStatus = document.getElementById("motorAStatus");
const motorBStatus = document.getElementById("motorBStatus");
const syncPercentValue = document.getElementById("syncPercentValue");
const syncStatusMessage = document.getElementById("syncStatusMessage");
const syncMeterFill = document.getElementById("syncMeterFill");
const tempAValue = document.getElementById("tempAValue");
const tempBValue = document.getElementById("tempBValue");
const tempAMeterFill = document.getElementById("tempAMeterFill");
const tempBMeterFill = document.getElementById("tempBMeterFill");
const overheatWarning = document.getElementById("overheatWarning");
const fanToggleBtn = document.getElementById("fanToggleBtn");

const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const voltageEl = document.getElementById("voltageValue");
const resistanceEl = document.getElementById("resistanceValue");

const state = {
  resistance: 0.5, // 0.0 to 1.0
  rotorAngle: 0,
  isDragging: false,
  showGrid: true,
  targetVoltage: 8.0,
  voltageTolerance: 0.4,
  levelActive: false,
  timeLeft: 20.0,
  holdTime: 0.0,
  requiredHoldTime: 3.0,
  score: 0,
  lastFrameTime: performance.now(),
  motorASpeedPct: 50,
  motorBSpeedPct: 50,
  motorAAngle: 0,
  motorBAngle: 0,
  motorATemp: 30,
  motorBTemp: 30,
  safeTempLimit: 80,
  fanOn: false,
  knob: {
    x: 240,
    y: 260,
    radius: 68
  },
  dynamo: {
    x: 560,
    y: 260,
    radius: 78
  }
};

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function getCanvasCoords(event) {
  const rect = canvas.getBoundingClientRect();
  const scaleX = canvas.width / rect.width;
  const scaleY = canvas.height / rect.height;
  const clientX = event.touches ? event.touches[0].clientX : event.clientX;
  const clientY = event.touches ? event.touches[0].clientY : event.clientY;
  return {
    x: (clientX - rect.left) * scaleX,
    y: (clientY - rect.top) * scaleY
  };
}

function updateResistanceFromPointer(pos) {
  const dx = pos.x - state.knob.x;
  const dy = pos.y - state.knob.y;
  let angle = Math.atan2(dy, dx);

  // Map angle from [-0.75 * PI, 0.75 * PI] (top-centered 270 deg sweep)
  const minAngle = -Math.PI * 0.75;
  const maxAngle = Math.PI * 0.75;
  angle = clamp(angle, minAngle, maxAngle);
  state.resistance = (angle - minAngle) / (maxAngle - minAngle);
}

function onPointerDown(event) {
  const pos = getCanvasCoords(event);
  const dx = pos.x - state.knob.x;
  const dy = pos.y - state.knob.y;
  if (Math.hypot(dx, dy) <= state.knob.radius + 16) {
    state.isDragging = true;
    updateResistanceFromPointer(pos);
  }
}

function onPointerMove(event) {
  if (!state.isDragging) return;
  const pos = getCanvasCoords(event);
  updateResistanceFromPointer(pos);
}

function onPointerUp() {
  state.isDragging = false;
}

canvas.addEventListener("mousedown", onPointerDown);
window.addEventListener("mousemove", onPointerMove);
window.addEventListener("mouseup", onPointerUp);

canvas.addEventListener("touchstart", (e) => {
  e.preventDefault();
  onPointerDown(e);
}, { passive: false });
window.addEventListener("touchmove", (e) => {
  if (state.isDragging) {
    e.preventDefault();
    onPointerMove(e);
  }
}, { passive: false });
window.addEventListener("touchend", onPointerUp);

window.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") {
    state.resistance = clamp(state.resistance - 0.03, 0, 1);
  } else if (event.key === "ArrowRight") {
    state.resistance = clamp(state.resistance + 0.03, 0, 1);
  }
});

function drawGrid() {
  ctx.strokeStyle = "rgba(48, 54, 61, 0.45)";
  ctx.lineWidth = 1;
  const step = 40;

  for (let x = 0; x <= canvas.width; x += step) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, canvas.height);
    ctx.stroke();
  }
  for (let y = 0; y <= canvas.height; y += step) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(canvas.width, y);
    ctx.stroke();
  }
}

function drawWire() {
  const { knob, dynamo } = state;
  const power = 1 - state.resistance;

  ctx.save();
  ctx.beginPath();
  ctx.moveTo(knob.x + knob.radius, knob.y);
  ctx.bezierCurveTo(
    knob.x + 170, knob.y - 60,
    dynamo.x - 170, dynamo.y + 60,
    dynamo.x - dynamo.radius, dynamo.y
  );
  ctx.strokeStyle = "#30363d";
  ctx.lineWidth = 8;
  ctx.stroke();

  ctx.strokeStyle = `rgba(63, 185, 80, ${0.25 + power * 0.75})`;
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.restore();
}

function drawPotentiometer() {
  const { x, y, radius } = state.knob;
  const minAngle = -Math.PI * 0.75 - Math.PI / 2;
  const maxAngle = Math.PI * 0.75 - Math.PI / 2;
  const currentAngle = minAngle + state.resistance * (maxAngle - minAngle);

  // Outer arc track
  ctx.beginPath();
  ctx.arc(x, y, radius + 16, minAngle, maxAngle);
  ctx.strokeStyle = "#30363d";
  ctx.lineWidth = 6;
  ctx.lineCap = "round";
  ctx.stroke();

  // Active arc
  ctx.beginPath();
  ctx.arc(x, y, radius + 16, minAngle, currentAngle);
  ctx.strokeStyle = "#58a6ff";
  ctx.lineWidth = 6;
  ctx.lineCap = "round";
  ctx.stroke();

  // Knob body
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fillStyle = "#21262d";
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = state.isDragging ? "#58a6ff" : "#484f58";
  ctx.stroke();

  // Pointer indicator
  const pointerLen = radius - 14;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(
    x + Math.cos(currentAngle) * pointerLen,
    y + Math.sin(currentAngle) * pointerLen
  );
  ctx.strokeStyle = "#f0f6fc";
  ctx.lineWidth = 4;
  ctx.lineCap = "round";
  ctx.stroke();

  // Label
  ctx.fillStyle = "#8b949e";
  ctx.font = "600 14px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("TURBINE", x, y + radius + 44);
}

function drawDynamo() {
  const { x, y, radius } = state.dynamo;
  const power = 1 - state.resistance;

  // Glow
  const glow = ctx.createRadialGradient(x, y, 10, x, y, radius + 28);
  glow.addColorStop(0, `rgba(63, 185, 80, ${0.15 + power * 0.45})`);
  glow.addColorStop(1, "rgba(63, 185, 80, 0)");
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(x, y, radius + 28, 0, Math.PI * 2);
  ctx.fill();

  // Housing
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fillStyle = "#21262d";
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = "#3fb950";
  ctx.stroke();

  // Spinning rotor blades
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(state.rotorAngle);
  for (let i = 0; i < 4; i++) {
    ctx.rotate(Math.PI / 2);
    ctx.fillStyle = "#58a6ff";
    ctx.fillRect(-6, -radius + 14, 12, radius - 24);
  }
  ctx.restore();

  // Center hub
  ctx.beginPath();
  ctx.arc(x, y, 14, 0, Math.PI * 2);
  ctx.fillStyle = "#f0f6fc";
  ctx.fill();

  // Label
  ctx.fillStyle = "#8b949e";
  ctx.font = "600 14px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("MOTOR", x, y + radius + 44);
}

function updateHUD() {
  const voltage = (1 - state.resistance) * 12;
  const resistancePct = Math.round(state.resistance * 100);
  const voltagePct = clamp((voltage / 12) * 100, 0, 100);

  voltageEl.textContent = `${voltage.toFixed(1)} V`;
  resistanceEl.textContent = `${resistancePct} %`;
  if (resistanceSlider) {
    resistanceSlider.value = resistancePct;
  }
  if (sliderReadout) {
    sliderReadout.textContent = `${resistancePct}%`;
  }
  if (meterVoltageValue) {
    meterVoltageValue.textContent = `${voltage.toFixed(1)} V`;
  }
  if (targetVoltageValue) {
    targetVoltageValue.textContent = `${state.targetVoltage.toFixed(1)} V`;
  }
  if (voltageMeterFill) {
    voltageMeterFill.style.width = `${voltagePct}%`;
  }
  if (voltageStatus) {
    voltageStatus.classList.remove("status-low", "status-correct", "status-high");
    if (voltage < state.targetVoltage - state.voltageTolerance) {
      voltageStatus.textContent = "Low";
      voltageStatus.classList.add("status-low");
    } else if (voltage > state.targetVoltage + state.voltageTolerance) {
      voltageStatus.textContent = "High";
      voltageStatus.classList.add("status-high");
    } else {
      voltageStatus.textContent = "Correct";
      voltageStatus.classList.add("status-correct");
    }
  }
  if (timerValue) {
    timerValue.textContent = `${Math.max(0, state.timeLeft).toFixed(1)} s`;
  }
  if (scoreValue) {
    scoreValue.textContent = `${state.score}`;
  }
  if (holdProgressValue) {
    holdProgressValue.textContent = `${state.holdTime.toFixed(1)} / ${state.requiredHoldTime.toFixed(1)} s`;
  }
}

function unlockLevel2() {
  const level2Btn = document.querySelector('.level-btn[data-level="2"]');
  if (!level2Btn) return;
  level2Btn.disabled = false;
  level2Btn.classList.remove("locked");
  const statusEl = level2Btn.querySelector(".level-status");
  if (statusEl) {
    statusEl.textContent = "Play";
    statusEl.classList.add("unlocked");
  }
}

function startLevel1() {
  state.resistance = 0.5;
  state.timeLeft = 20.0;
  state.holdTime = 0.0;
  state.score = 0;
  state.levelActive = true;
  state.lastFrameTime = performance.now();
  showScreen(gameContainer);
  updateHUD();
}

function updateLevel2SyncMeter() {
  const diff = Math.abs(state.motorASpeedPct - state.motorBSpeedPct);
  const syncPct = Math.max(0, 100 - diff);
  const isSynced = diff <= 5;

  syncPercentValue.textContent = `${syncPct}%`;
  syncMeterFill.style.width = `${syncPct}%`;
  syncMeterFill.style.backgroundColor = isSynced ? "#3fb950" : "#58a6ff";

  if (isSynced) {
    syncStatusMessage.textContent = "Motors well synchronized!";
    syncStatusMessage.classList.add("synced");
  } else {
    syncStatusMessage.textContent = "Adjust speeds to sync";
    syncStatusMessage.classList.remove("synced");
  }
}

function startLevel2() {
  state.levelActive = false;
  state.motorASpeedPct = 50;
  state.motorBSpeedPct = 50;
  state.motorATemp = 30;
  state.motorBTemp = 30;
  state.fanOn = false;
  fanToggleBtn.textContent = "Fan: OFF";
  fanToggleBtn.classList.remove("active");
  motorASlider.value = 50;
  motorBSlider.value = 50;
  motorASliderReadout.textContent = "50%";
  motorBSliderReadout.textContent = "50%";
  overheatWarning.classList.add("hidden");
  updateLevel2SyncMeter();
  showScreen(level2Container);
}

function drawLevel2Motor(x, y, radius, angle, label, speedRpm, color) {
  l2Ctx.beginPath();
  l2Ctx.arc(x, y, radius, 0, Math.PI * 2);
  l2Ctx.fillStyle = "#21262d";
  l2Ctx.fill();
  l2Ctx.lineWidth = 4;
  l2Ctx.strokeStyle = color;
  l2Ctx.stroke();

  l2Ctx.save();
  l2Ctx.translate(x, y);
  l2Ctx.rotate(angle);
  for (let i = 0; i < 4; i++) {
    l2Ctx.rotate(Math.PI / 2);
    l2Ctx.fillStyle = color;
    l2Ctx.fillRect(-5, -radius + 12, 10, radius - 20);
  }
  l2Ctx.restore();

  l2Ctx.beginPath();
  l2Ctx.arc(x, y, 12, 0, Math.PI * 2);
  l2Ctx.fillStyle = "#f0f6fc";
  l2Ctx.fill();

  l2Ctx.fillStyle = "#e6edf3";
  l2Ctx.font = "700 15px system-ui, sans-serif";
  l2Ctx.textAlign = "center";
  l2Ctx.fillText(label, x, y + radius + 28);

  l2Ctx.fillStyle = color;
  l2Ctx.font = "600 14px system-ui, sans-serif";
  l2Ctx.fillText(`${speedRpm} RPM`, x, y + radius + 48);
}

function renderLevel2(dt) {
  const speedA = Math.round(200 + (state.motorASpeedPct / 100) * 1000);
  const speedB = Math.round(200 + (state.motorBSpeedPct / 100) * 1000);

  state.motorAAngle += (speedA / 600) * dt * 3;
  state.motorBAngle += (speedB / 600) * dt * 3;

  motorASpeedValue.textContent = `${speedA} RPM`;
  motorBSpeedValue.textContent = `${speedB} RPM`;
  motorAStatus.textContent = `${speedA} RPM`;
  motorBStatus.textContent = `${speedB} RPM`;

  // Update motor temperatures gradually while running
  const cooling = state.fanOn ? 8 : 0;
  const heatRateA = (state.motorASpeedPct > 0 ? (state.motorASpeedPct / 100) * 6 : -4) - cooling;
  const heatRateB = (state.motorBSpeedPct > 0 ? (state.motorBSpeedPct / 100) * 6 : -4) - cooling;
  state.motorATemp = clamp(state.motorATemp + heatRateA * dt, 25, 100);
  state.motorBTemp = clamp(state.motorBTemp + heatRateB * dt, 25, 100);

  const tempARounded = Math.round(state.motorATemp);
  const tempBRounded = Math.round(state.motorBTemp);
  tempAValue.textContent = `${tempARounded}°C`;
  tempBValue.textContent = `${tempBRounded}°C`;
  tempAMeterFill.style.width = `${tempARounded}%`;
  tempBMeterFill.style.width = `${tempBRounded}%`;
  tempAMeterFill.style.backgroundColor = state.motorATemp > state.safeTempLimit ? "#f85149" : "#3fb950";
  tempBMeterFill.style.backgroundColor = state.motorBTemp > state.safeTempLimit ? "#f85149" : "#58a6ff";

  const aOver = state.motorATemp > state.safeTempLimit;
  const bOver = state.motorBTemp > state.safeTempLimit;
  if (aOver || bOver) {
    if (aOver && bOver) {
      overheatWarning.textContent = "WARNING: Motor A and Motor B overheating!";
    } else if (aOver) {
      overheatWarning.textContent = "WARNING: Motor A overheating!";
    } else {
      overheatWarning.textContent = "WARNING: Motor B overheating!";
    }
    overheatWarning.classList.remove("hidden");
  } else {
    overheatWarning.classList.add("hidden");
  }

  l2Ctx.clearRect(0, 0, level2Canvas.width, level2Canvas.height);

  // Connecting wires from left source to Motor A and Motor B
  l2Ctx.strokeStyle = "#30363d";
  l2Ctx.lineWidth = 6;
  l2Ctx.beginPath();
  l2Ctx.moveTo(140, 250);
  l2Ctx.lineTo(360, 150);
  l2Ctx.moveTo(140, 250);
  l2Ctx.lineTo(360, 350);
  l2Ctx.stroke();

  // Power source node
  l2Ctx.beginPath();
  l2Ctx.arc(140, 250, 44, 0, Math.PI * 2);
  l2Ctx.fillStyle = "#21262d";
  l2Ctx.fill();
  l2Ctx.lineWidth = 3;
  l2Ctx.strokeStyle = "#58a6ff";
  l2Ctx.stroke();
  l2Ctx.fillStyle = "#8b949e";
  l2Ctx.font = "600 13px system-ui, sans-serif";
  l2Ctx.textAlign = "center";
  l2Ctx.fillText("TURBINE", 140, 315);

  drawLevel2Motor(460, 150, 62, state.motorAAngle, "MOTOR A", speedA, "#3fb950");
  drawLevel2Motor(460, 350, 62, state.motorBAngle, "MOTOR B", speedB, "#58a6ff");
}

function gameLoop(now = performance.now()) {
  const dt = Math.min((now - state.lastFrameTime) / 1000, 0.1);
  state.lastFrameTime = now;

  const power = 1 - state.resistance;
  state.rotorAngle += 0.015 + power * 0.14;

  if (state.levelActive) {
    state.timeLeft -= dt;
    const voltage = (1 - state.resistance) * 12;
    const isCorrect =
      voltage >= state.targetVoltage - state.voltageTolerance &&
      voltage <= state.targetVoltage + state.voltageTolerance;

    if (isCorrect) {
      state.holdTime += dt;
      if (state.holdTime >= state.requiredHoldTime) {
        state.levelActive = false;
        state.score = 100 + Math.round(Math.max(0, state.timeLeft) * 10);
        finalScoreValue.textContent = `${state.score}`;
        unlockLevel2();
        showScreen(levelSuccessScreen);
      }
    } else {
      state.holdTime = Math.max(0, state.holdTime - dt * 0.5);
    }

    if (state.levelActive && state.timeLeft <= 0) {
      state.timeLeft = 0;
      state.levelActive = false;
      showScreen(levelFailScreen);
    }
  }

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  if (state.showGrid) {
    drawGrid();
  }
  drawWire();
  drawPotentiometer();
  drawDynamo();
  updateHUD();

  if (!level2Container.classList.contains("hidden")) {
    renderLevel2(dt);
  }

  requestAnimationFrame(gameLoop);
}

function showScreen(screenToShow) {
  [
    mainMenu,
    levelSelectScreen,
    settingsPanel,
    gameContainer,
    level2Container,
    levelSuccessScreen,
    levelFailScreen
  ].forEach((el) => {
    el.classList.add("hidden");
  });
  screenToShow.classList.remove("hidden");
}

playBtn.addEventListener("click", () => {
  startLevel1();
});

levelSelectBtn.addEventListener("click", () => {
  showScreen(levelSelectScreen);
});

mainMenuFromL1Btn.addEventListener("click", () => {
  state.levelActive = false;
  showScreen(mainMenu);
});

mainMenuFromL2Btn.addEventListener("click", () => {
  showScreen(mainMenu);
});

settingsBtn.addEventListener("click", () => {
  showScreen(settingsPanel);
});

backToMenuFromLevels.addEventListener("click", () => {
  showScreen(mainMenu);
});

closeSettingsBtn.addEventListener("click", () => {
  showScreen(mainMenu);
});

gridToggle.addEventListener("change", (event) => {
  state.showGrid = event.target.checked;
});

levelButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    if (btn.disabled || btn.classList.contains("locked")) return;
    if (btn.dataset.level === "2") {
      startLevel2();
    } else {
      startLevel1();
    }
  });
});

backToLevelsFromL2Btn.addEventListener("click", () => {
  showScreen(levelSelectScreen);
});

fanToggleBtn.addEventListener("click", () => {
  state.fanOn = !state.fanOn;
  fanToggleBtn.textContent = state.fanOn ? "Fan: ON" : "Fan: OFF";
  fanToggleBtn.classList.toggle("active", state.fanOn);
});

motorASlider.addEventListener("input", (event) => {
  const val = Number(event.target.value);
  state.motorASpeedPct = clamp(val, 0, 100);
  motorASliderReadout.textContent = `${val}%`;
  updateLevel2SyncMeter();
});

motorBSlider.addEventListener("input", (event) => {
  const val = Number(event.target.value);
  state.motorBSpeedPct = clamp(val, 0, 100);
  motorBSliderReadout.textContent = `${val}%`;
  updateLevel2SyncMeter();
});

backToLevelsBtn.addEventListener("click", () => {
  state.levelActive = false;
  showScreen(levelSelectScreen);
});

successLevelsBtn.addEventListener("click", () => {
  showScreen(levelSelectScreen);
});

successRetryBtn.addEventListener("click", () => {
  startLevel1();
});

failRetryBtn.addEventListener("click", () => {
  startLevel1();
});

failLevelsBtn.addEventListener("click", () => {
  showScreen(levelSelectScreen);
});

resistanceSlider.addEventListener("input", (event) => {
  state.resistance = clamp(Number(event.target.value) / 100, 0, 1);
  updateHUD();
});

requestAnimationFrame(gameLoop);

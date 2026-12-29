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
const l2TimerValue = document.getElementById("l2TimerValue");
const l2ScoreValue = document.getElementById("l2ScoreValue");
const l2HoldProgressValue = document.getElementById("l2HoldProgressValue");
const level2SuccessScreen = document.getElementById("level2SuccessScreen");
const level2FailScreen = document.getElementById("level2FailScreen");
const l2FinalScoreValue = document.getElementById("l2FinalScoreValue");
const l2SuccessLevelsBtn = document.getElementById("l2SuccessLevelsBtn");
const l2SuccessRetryBtn = document.getElementById("l2SuccessRetryBtn");
const l2FailRetryBtn = document.getElementById("l2FailRetryBtn");
const l2FailLevelsBtn = document.getElementById("l2FailLevelsBtn");

const level3Container = document.getElementById("level3Container");
const level3Canvas = document.getElementById("level3Canvas");
const l3Ctx = level3Canvas.getContext("2d");
const mainMenuFromL3Btn = document.getElementById("mainMenuFromL3Btn");
const backToLevelsFromL3Btn = document.getElementById("backToLevelsFromL3Btn");
const l3VoltageValue = document.getElementById("l3VoltageValue");
const l3Slider = document.getElementById("l3Slider");
const l3SliderReadout = document.getElementById("l3SliderReadout");
const l3MeterVoltageValue = document.getElementById("l3MeterVoltageValue");
const l3MeterFill = document.getElementById("l3MeterFill");
const fogDensityValue = document.getElementById("fogDensityValue");
const fogMeterFill = document.getElementById("fogMeterFill");
const fogClearBtn = document.getElementById("fogClearBtn");
const l3VoltageWarning = document.getElementById("l3VoltageWarning");
const l3StabilityValue = document.getElementById("l3StabilityValue");
const l3StabilityMeterFill = document.getElementById("l3StabilityMeterFill");
const l3StabilityWarning = document.getElementById("l3StabilityWarning");
const l3TimerValue = document.getElementById("l3TimerValue");
const l3ScoreValue = document.getElementById("l3ScoreValue");
const l3HoldProgressValue = document.getElementById("l3HoldProgressValue");
const level3SuccessScreen = document.getElementById("level3SuccessScreen");
const level3FailScreen = document.getElementById("level3FailScreen");
const l3FinalScoreValue = document.getElementById("l3FinalScoreValue");
const l3SuccessLevelsBtn = document.getElementById("l3SuccessLevelsBtn");
const l3SuccessRetryBtn = document.getElementById("l3SuccessRetryBtn");
const l3FailRetryBtn = document.getElementById("l3FailRetryBtn");
const l3FailLevelsBtn = document.getElementById("l3FailLevelsBtn");

const level4Container = document.getElementById("level4Container");
const level4Canvas = document.getElementById("level4Canvas");
const l4Ctx = level4Canvas.getContext("2d");
const mainMenuFromL4Btn = document.getElementById("mainMenuFromL4Btn");
const backToLevelsFromL4Btn = document.getElementById("backToLevelsFromL4Btn");
const l4RotationValue = document.getElementById("l4RotationValue");
const l4VoltageValue = document.getElementById("l4VoltageValue");
const l4Slider = document.getElementById("l4Slider");
const l4SliderReadout = document.getElementById("l4SliderReadout");
const l4TorqueValue = document.getElementById("l4TorqueValue");
const l4TorqueMeterFill = document.getElementById("l4TorqueMeterFill");
const l4TorqueWarning = document.getElementById("l4TorqueWarning");
const l4FlywheelSpeedValue = document.getElementById("l4FlywheelSpeedValue");
const l4FlywheelStatus = document.getElementById("l4FlywheelStatus");
const l4FlywheelMeterFill = document.getElementById("l4FlywheelMeterFill");
const l4EmergencyStopBtn = document.getElementById("l4EmergencyStopBtn");
const l4RecoveryPanel = document.getElementById("l4RecoveryPanel");
const l4ResumeBtn = document.getElementById("l4ResumeBtn");
const l4RetryBtn = document.getElementById("l4RetryBtn");
const l4TimerValue = document.getElementById("l4TimerValue");
const l4ScoreValue = document.getElementById("l4ScoreValue");
const l4HoldProgressValue = document.getElementById("l4HoldProgressValue");
const level4SuccessScreen = document.getElementById("level4SuccessScreen");
const level4FailScreen = document.getElementById("level4FailScreen");
const l4FinalScoreValue = document.getElementById("l4FinalScoreValue");
const l4SuccessLevelsBtn = document.getElementById("l4SuccessLevelsBtn");
const l4SuccessRetryBtn = document.getElementById("l4SuccessRetryBtn");
const l4FailRetryBtn = document.getElementById("l4FailRetryBtn");
const l4FailLevelsBtn = document.getElementById("l4FailLevelsBtn");

const level5Container = document.getElementById("level5Container");
const level5Canvas = document.getElementById("level5Canvas");
const l5Ctx = level5Canvas.getContext("2d");
const mainMenuFromL5Btn = document.getElementById("mainMenuFromL5Btn");
const backToLevelsFromL5Btn = document.getElementById("backToLevelsFromL5Btn");
const l5VoltageValue = document.getElementById("l5VoltageValue");
const l5GridStatusValue = document.getElementById("l5GridStatusValue");
const l5Slider = document.getElementById("l5Slider");
const l5SliderReadout = document.getElementById("l5SliderReadout");
const l5GridLoadValue = document.getElementById("l5GridLoadValue");
const l5RestorationValue = document.getElementById("l5RestorationValue");
const l5RestorationMeterFill = document.getElementById("l5RestorationMeterFill");
const l5EnergyValue = document.getElementById("l5EnergyValue");
const l5EnergyMeterFill = document.getElementById("l5EnergyMeterFill");
const l5SpecialBtn = document.getElementById("l5SpecialBtn");
const l5LowEnergyWarning = document.getElementById("l5LowEnergyWarning");
const l5SyncSlider = document.getElementById("l5SyncSlider");
const l5SyncSliderReadout = document.getElementById("l5SyncSliderReadout");
const l5Task1Status = document.getElementById("l5Task1Status");
const l5Task2Status = document.getElementById("l5Task2Status");
const l5Task3Status = document.getElementById("l5Task3Status");
const level5SuccessScreen = document.getElementById("level5SuccessScreen");
const l5SuccessLevelsBtn = document.getElementById("l5SuccessLevelsBtn");
const l5SuccessMenuBtn = document.getElementById("l5SuccessMenuBtn");
const l5FinalScoreValue = document.getElementById("l5FinalScoreValue");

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
  level2Active: false,
  l2TimeLeft: 25.0,
  l2HoldTime: 0.0,
  l2RequiredHoldTime: 4.0,
  l2Score: 0,
  l3Resistance: 0.5,
  l3RotorAngle: 0,
  fogOffset: 0,
  fogPhase: 0,
  fogClearTimer: 0,
  fogClearFactor: 1.0,
  l3FluctuationOffset: 0,
  l3FluctuationTimer: 3.5,
  l3Stability: 100,
  level3Active: false,
  l3TimeLeft: 30.0,
  l3HoldTime: 0.0,
  l3RequiredHoldTime: 5.0,
  l3Score: 0,
  l4Resistance: 0.2,
  l4RotorAngle: 0,
  l4CurrentTorque: 67,
  l4Stopped: false,
  level4Active: false,
  l4TimeLeft: 30.0,
  l4HoldTime: 0.0,
  l4RequiredHoldTime: 4.0,
  l4Score: 0,
  l5OutputPct: 50,
  l5SyncPct: 40,
  l5StabilityPct: 50,
  l5Active: false,
  l5RotorAngle: 0,
  l5RestorationPct: 0,
  l5EnergyPct: 100,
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

function unlockLevel3() {
  const level3Btn = document.querySelector('.level-btn[data-level="3"]');
  if (!level3Btn) return;
  level3Btn.disabled = false;
  level3Btn.classList.remove("locked");
  const statusEl = level3Btn.querySelector(".level-status");
  if (statusEl) {
    statusEl.textContent = "Play";
    statusEl.classList.add("unlocked");
  }
}

function startLevel2() {
  state.levelActive = false;
  state.level2Active = true;
  state.l2TimeLeft = 25.0;
  state.l2HoldTime = 0.0;
  state.l2Score = 0;
  state.motorASpeedPct = 70;
  state.motorBSpeedPct = 30;
  state.motorATemp = 30;
  state.motorBTemp = 30;
  state.fanOn = false;
  fanToggleBtn.textContent = "Fan: OFF";
  fanToggleBtn.classList.remove("active");
  motorASlider.value = 70;
  motorBSlider.value = 30;
  motorASliderReadout.textContent = "70%";
  motorBSliderReadout.textContent = "30%";
  overheatWarning.classList.add("hidden");
  l2TimerValue.textContent = "25.0 s";
  l2ScoreValue.textContent = "0";
  l2HoldProgressValue.textContent = "0.0 / 4.0 s";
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

  if (state.level2Active) {
    state.l2TimeLeft -= dt;
    const isSynced = Math.abs(state.motorASpeedPct - state.motorBSpeedPct) <= 5;
    const tempsSafe = !aOver && !bOver;

    if (isSynced && tempsSafe) {
      state.l2HoldTime += dt;
      if (state.l2HoldTime >= state.l2RequiredHoldTime) {
        state.level2Active = false;
        state.l2Score = 150 + Math.round(Math.max(0, state.l2TimeLeft) * 10);
        l2ScoreValue.textContent = `${state.l2Score}`;
        l2FinalScoreValue.textContent = `${state.l2Score}`;
        unlockLevel3();
        showScreen(level2SuccessScreen);
      }
    } else {
      state.l2HoldTime = Math.max(0, state.l2HoldTime - dt * 0.5);
    }

    if (state.level2Active && state.l2TimeLeft <= 0) {
      state.l2TimeLeft = 0;
      state.level2Active = false;
      showScreen(level2FailScreen);
    }

    l2TimerValue.textContent = `${Math.max(0, state.l2TimeLeft).toFixed(1)} s`;
    l2HoldProgressValue.textContent = `${state.l2HoldTime.toFixed(1)} / ${state.l2RequiredHoldTime.toFixed(1)} s`;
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

function unlockLevel4() {
  const level4Btn = document.querySelector('.level-btn[data-level="4"]');
  if (!level4Btn) return;
  level4Btn.disabled = false;
  level4Btn.classList.remove("locked");
  const statusEl = level4Btn.querySelector(".level-status");
  if (statusEl) {
    statusEl.textContent = "Play";
    statusEl.classList.add("unlocked");
  }
}

function startLevel3() {
  state.levelActive = false;
  state.level2Active = false;
  state.level3Active = true;
  state.l3TimeLeft = 30.0;
  state.l3HoldTime = 0.0;
  state.l3Score = 0;
  state.l3Resistance = 0.5;
  state.fogClearTimer = 0;
  state.fogClearFactor = 1.0;
  state.l3FluctuationOffset = 0;
  state.l3FluctuationTimer = 3.5;
  state.l3Stability = 100;
  l3VoltageWarning.classList.add("hidden");
  l3StabilityWarning.classList.add("hidden");
  l3TimerValue.textContent = "30.0 s";
  l3ScoreValue.textContent = "0";
  l3HoldProgressValue.textContent = "0.0 / 5.0 s";
  l3Slider.value = 50;
  l3SliderReadout.textContent = "50%";
  showScreen(level3Container);
}

function renderLevel3(dt) {
  state.l3FluctuationTimer -= dt;
  if (state.l3FluctuationTimer <= 0) {
    const dir = Math.random() < 0.5 ? -1 : 1;
    state.l3FluctuationOffset = dir * (1.2 + Math.random() * 0.8);
    state.l3FluctuationTimer = 4.0 + Math.random() * 2.5;
  }

  const power = 1 - state.l3Resistance;
  const voltage = clamp(power * 12 + state.l3FluctuationOffset, 0, 12);
  const voltagePct = clamp((voltage / 12) * 100, 0, 100);

  if (Math.abs(state.l3FluctuationOffset) > 0.3 && Math.abs(voltage - 6.0) > 0.6) {
    l3VoltageWarning.classList.remove("hidden");
  } else {
    l3VoltageWarning.classList.add("hidden");
  }

  const inTargetRange = Math.abs(voltage - 6.0) <= 0.6;
  if (inTargetRange) {
    state.l3Stability = clamp(state.l3Stability + 12 * dt, 0, 100);
  } else {
    state.l3Stability = clamp(state.l3Stability - 10 * dt, 0, 100);
  }
  const stabilityRounded = Math.round(state.l3Stability);
  l3StabilityValue.textContent = `${stabilityRounded}%`;
  l3StabilityMeterFill.style.width = `${stabilityRounded}%`;
  l3StabilityMeterFill.style.backgroundColor = stabilityRounded < 35 ? "#f85149" : "#3fb950";
  if (stabilityRounded < 35) {
    l3StabilityWarning.classList.remove("hidden");
  } else {
    l3StabilityWarning.classList.add("hidden");
  }

  if (state.level3Active) {
    state.l3TimeLeft -= dt;
    const fogOk = fogDensityPct <= 60;
    const stabilityOk = state.l3Stability >= 60;

    if (inTargetRange && fogOk && stabilityOk) {
      state.l3HoldTime += dt;
      if (state.l3HoldTime >= state.l3RequiredHoldTime) {
        state.level3Active = false;
        state.l3Score = 200 + Math.round(Math.max(0, state.l3TimeLeft) * 10);
        l3ScoreValue.textContent = `${state.l3Score}`;
        l3FinalScoreValue.textContent = `${state.l3Score}`;
        unlockLevel4();
        showScreen(level3SuccessScreen);
      }
    } else {
      state.l3HoldTime = Math.max(0, state.l3HoldTime - dt * 0.4);
    }

    if (state.level3Active && (state.l3TimeLeft <= 0 || state.l3Stability <= 0)) {
      state.l3TimeLeft = Math.max(0, state.l3TimeLeft);
      state.level3Active = false;
      showScreen(level3FailScreen);
    }

    l3TimerValue.textContent = `${Math.max(0, state.l3TimeLeft).toFixed(1)} s`;
    l3HoldProgressValue.textContent = `${state.l3HoldTime.toFixed(1)} / ${state.l3RequiredHoldTime.toFixed(1)} s`;
  }

  state.l3RotorAngle += (0.015 + power * 0.14) * (dt * 60);
  state.fogOffset = (state.fogOffset + dt * 35) % 800;
  state.fogPhase += dt * 0.45;

  if (state.fogClearTimer > 0) {
    state.fogClearTimer = Math.max(0, state.fogClearTimer - dt);
    state.fogClearFactor = Math.max(0.15, state.fogClearFactor - dt * 0.6);
  } else {
    state.fogClearFactor = Math.min(1.0, state.fogClearFactor + dt * 0.3);
  }

  const baseFogPct = 52.5 + Math.sin(state.fogPhase) * 32.5;
  const fogDensityPct = Math.round(baseFogPct * state.fogClearFactor);
  const fogAlpha = (fogDensityPct / 100) * 0.45;

  l3VoltageValue.textContent = `${voltage.toFixed(1)} V`;
  l3MeterVoltageValue.textContent = `${voltage.toFixed(1)} V`;
  l3MeterFill.style.width = `${voltagePct}%`;
  fogDensityValue.textContent = `${fogDensityPct}%`;
  fogMeterFill.style.width = `${fogDensityPct}%`;

  // Dark background
  l3Ctx.fillStyle = "#07090d";
  l3Ctx.fillRect(0, 0, level3Canvas.width, level3Canvas.height);

  // Connecting wire
  l3Ctx.strokeStyle = "#21262d";
  l3Ctx.lineWidth = 6;
  l3Ctx.beginPath();
  l3Ctx.moveTo(260, 250);
  l3Ctx.lineTo(540, 250);
  l3Ctx.stroke();

  // Turbine
  l3Ctx.beginPath();
  l3Ctx.arc(200, 250, 64, 0, Math.PI * 2);
  l3Ctx.fillStyle = "#161b22";
  l3Ctx.fill();
  l3Ctx.lineWidth = 3;
  l3Ctx.strokeStyle = "#58a6ff";
  l3Ctx.stroke();

  l3Ctx.save();
  l3Ctx.translate(200, 250);
  l3Ctx.rotate(state.l3RotorAngle);
  for (let i = 0; i < 4; i++) {
    l3Ctx.rotate(Math.PI / 2);
    l3Ctx.fillStyle = "#58a6ff";
    l3Ctx.fillRect(-5, -52, 10, 42);
  }
  l3Ctx.restore();

  l3Ctx.fillStyle = "#8b949e";
  l3Ctx.font = "600 14px system-ui, sans-serif";
  l3Ctx.textAlign = "center";
  l3Ctx.fillText("FOGGY TURBINE", 200, 342);

  // Motor
  l3Ctx.beginPath();
  l3Ctx.arc(600, 250, 64, 0, Math.PI * 2);
  l3Ctx.fillStyle = "#161b22";
  l3Ctx.fill();
  l3Ctx.lineWidth = 3;
  l3Ctx.strokeStyle = "#3fb950";
  l3Ctx.stroke();
  l3Ctx.fillStyle = "#8b949e";
  l3Ctx.fillText("MOTOR", 600, 342);

  // Animated drifting fog layers
  for (let i = 0; i < 3; i++) {
    const x = ((state.fogOffset + i * 300) % 1000) - 100;
    const fogGrad = l3Ctx.createRadialGradient(x, 220 + i * 40, 20, x, 220 + i * 40, 240);
    fogGrad.addColorStop(0, `rgba(180, 200, 220, ${fogAlpha.toFixed(2)})`);
    fogGrad.addColorStop(1, "rgba(180, 200, 220, 0)");
    l3Ctx.fillStyle = fogGrad;
    l3Ctx.fillRect(0, 0, level3Canvas.width, level3Canvas.height);
  }
}

function unlockLevel5() {
  const level5Btn = document.querySelector('.level-btn[data-level="5"]');
  if (!level5Btn) return;
  level5Btn.disabled = false;
  level5Btn.classList.remove("locked");
  const statusEl = level5Btn.querySelector(".level-status");
  if (statusEl) {
    statusEl.textContent = "Play";
    statusEl.classList.add("unlocked");
  }
}

function startLevel4() {
  state.levelActive = false;
  state.level2Active = false;
  state.level3Active = false;
  state.level4Active = true;
  state.l4TimeLeft = 30.0;
  state.l4HoldTime = 0.0;
  state.l4Score = 0;
  state.l4Resistance = 0.2;
  state.l4CurrentTorque = 67;
  state.l4Stopped = false;
  l4RecoveryPanel.classList.add("hidden");
  l4TimerValue.textContent = "30.0 s";
  l4ScoreValue.textContent = "0";
  l4HoldProgressValue.textContent = "0.0 / 4.0 s";
  l4Slider.value = 20;
  l4SliderReadout.textContent = "20%";
  showScreen(level4Container);
}

function renderLevel4(dt) {
  const control = state.l4Resistance;
  // Reverse rotation when control < 0.6, forward when > 0.6
  const spinSpeed = state.l4Stopped ? 0 : (control - 0.6) * 0.22;
  state.l4RotorAngle += spinSpeed * (dt * 60);

  const voltage = (control - 0.6) * 15;
  const isReverse = spinSpeed < 0;
  l4RotationValue.textContent = isReverse ? "REVERSE" : "FORWARD";
  l4VoltageValue.textContent = `${voltage.toFixed(1)} V`;

  const targetTorque = control < 0.6 ? ((0.6 - control) / 0.6) * 100 : 0;
  state.l4CurrentTorque += (targetTorque - state.l4CurrentTorque) * Math.min(1, dt * 6);
  const reverseTorquePct = Math.round(state.l4CurrentTorque);
  l4TorqueValue.textContent = `${reverseTorquePct}%`;
  l4TorqueMeterFill.style.width = `${reverseTorquePct}%`;
  l4TorqueMeterFill.style.backgroundColor = reverseTorquePct >= 60 ? "#f85149" : "#d29922";
  if (reverseTorquePct >= 60) {
    l4TorqueWarning.classList.remove("hidden");
  } else {
    l4TorqueWarning.classList.add("hidden");
  }

  const flywheelRpm = Math.round(control * 1200);
  const flywheelPct = clamp((flywheelRpm / 1200) * 100, 0, 100);
  const flywheelSafe = flywheelRpm >= 600 && flywheelRpm <= 1020;

  l4FlywheelSpeedValue.textContent = `${flywheelRpm} RPM`;
  l4FlywheelMeterFill.style.width = `${flywheelPct}%`;
  l4FlywheelMeterFill.style.backgroundColor = flywheelSafe ? "#3fb950" : "#f85149";
  l4FlywheelStatus.classList.remove("status-correct", "status-high");
  if (flywheelSafe) {
    l4FlywheelStatus.textContent = "Inside Safe Range";
    l4FlywheelStatus.classList.add("status-correct");
  } else {
    l4FlywheelStatus.textContent = "Outside Safe Range";
    l4FlywheelStatus.classList.add("status-high");
  }

  if (state.level4Active && !state.l4Stopped) {
    state.l4TimeLeft -= dt;
    const torqueOk = reverseTorquePct < 20;

    if (torqueOk && flywheelSafe) {
      state.l4HoldTime += dt;
      if (state.l4HoldTime >= state.l4RequiredHoldTime) {
        state.level4Active = false;
        state.l4Score = 250 + Math.round(Math.max(0, state.l4TimeLeft) * 10);
        l4ScoreValue.textContent = `${state.l4Score}`;
        l4FinalScoreValue.textContent = `${state.l4Score}`;
        unlockLevel5();
        showScreen(level4SuccessScreen);
      }
    } else {
      state.l4HoldTime = Math.max(0, state.l4HoldTime - dt * 0.4);
    }

    if (state.level4Active && state.l4TimeLeft <= 0) {
      state.l4TimeLeft = 0;
      state.level4Active = false;
      showScreen(level4FailScreen);
    }

    l4TimerValue.textContent = `${Math.max(0, state.l4TimeLeft).toFixed(1)} s`;
    l4HoldProgressValue.textContent = `${state.l4HoldTime.toFixed(1)} / ${state.l4RequiredHoldTime.toFixed(1)} s`;
  }

  l4Ctx.clearRect(0, 0, level4Canvas.width, level4Canvas.height);

  // Reverse rotation indicator ring
  l4Ctx.beginPath();
  l4Ctx.arc(400, 250, 108, Math.PI * 0.2, Math.PI * 1.6);
  l4Ctx.strokeStyle = isReverse ? "#f85149" : "#3fb950";
  l4Ctx.lineWidth = 5;
  l4Ctx.stroke();

  // Turbine housing
  l4Ctx.beginPath();
  l4Ctx.arc(400, 250, 82, 0, Math.PI * 2);
  l4Ctx.fillStyle = "#21262d";
  l4Ctx.fill();
  l4Ctx.lineWidth = 4;
  l4Ctx.strokeStyle = isReverse ? "#f85149" : "#3fb950";
  l4Ctx.stroke();

  // Rotor blades
  l4Ctx.save();
  l4Ctx.translate(400, 250);
  l4Ctx.rotate(state.l4RotorAngle);
  for (let i = 0; i < 4; i++) {
    l4Ctx.rotate(Math.PI / 2);
    l4Ctx.fillStyle = isReverse ? "#f85149" : "#58a6ff";
    l4Ctx.fillRect(-7, -68, 14, 54);
  }
  l4Ctx.restore();

  l4Ctx.beginPath();
  l4Ctx.arc(400, 250, 14, 0, Math.PI * 2);
  l4Ctx.fillStyle = "#f0f6fc";
  l4Ctx.fill();

  l4Ctx.fillStyle = isReverse ? "#f85149" : "#3fb950";
  l4Ctx.font = "700 15px system-ui, sans-serif";
  l4Ctx.textAlign = "center";
  l4Ctx.fillText(isReverse ? "BACKSPIN (REVERSE)" : "NORMAL ROTATION", 400, 390);
}

function startLevel5() {
  state.levelActive = false;
  state.level2Active = false;
  state.level3Active = false;
  state.level4Active = false;
  state.l5Active = true;
  state.l5OutputPct = 50;
  state.l5SyncPct = 40;
  state.l5StabilityPct = 50;
  state.l5RestorationPct = 0;
  state.l5EnergyPct = 100;
  l5Slider.value = 50;
  l5SliderReadout.textContent = "50%";
  l5SyncSlider.value = 40;
  l5SyncSliderReadout.textContent = "40%";
  l5RestorationValue.textContent = "0%";
  l5RestorationMeterFill.style.width = "0%";
  l5EnergyValue.textContent = "100%";
  l5EnergyMeterFill.style.width = "100%";
  l5LowEnergyWarning.classList.add("hidden");
  l5SpecialBtn.disabled = false;
  showScreen(level5Container);
}

function renderLevel5(dt) {
  const power = state.l5OutputPct / 100;
  const voltage = power * 12;
  state.l5RotorAngle += (0.02 + power * 0.16) * (dt * 60);

  l5VoltageValue.textContent = `${voltage.toFixed(1)} V`;
  l5GridLoadValue.textContent = `${state.l5OutputPct}%`;
  l5GridStatusValue.textContent = state.l5OutputPct >= 75 ? "ONLINE" : "STANDBY";

  const voltageOk = Math.abs(voltage - 9.0) <= 0.8;
  const syncOk = Math.abs(state.l5SyncPct - 75) <= 5;

  if (voltageOk && syncOk) {
    state.l5StabilityPct = clamp(state.l5StabilityPct + 15 * dt, 0, 100);
  } else {
    state.l5StabilityPct = clamp(state.l5StabilityPct - 8 * dt, 0, 100);
  }
  const stabilityRounded = Math.round(state.l5StabilityPct);
  const stabilityOk = stabilityRounded >= 80;

  l5Task1Status.textContent = voltageOk ? "Done" : "Pending";
  l5Task2Status.textContent = syncOk ? "Done" : "Pending";
  l5Task3Status.textContent = `${stabilityRounded}%`;

  if (state.l5Active && voltageOk && syncOk && stabilityOk) {
    state.l5RestorationPct = clamp(state.l5RestorationPct + 35 * dt, 0, 100);
    if (state.l5RestorationPct >= 100) {
      state.l5Active = false;
      const finalScore = 500 + Math.round(state.l5EnergyPct * 5);
      l5FinalScoreValue.textContent = `${finalScore}`;
      showScreen(level5SuccessScreen);
    }
  }
  const restRounded = Math.round(state.l5RestorationPct);
  l5RestorationValue.textContent = `${restRounded}%`;
  l5RestorationMeterFill.style.width = `${restRounded}%`;
  l5RestorationMeterFill.style.backgroundColor = restRounded >= 100 ? "#3fb950" : "#58a6ff";

  const energyRounded = Math.round(state.l5EnergyPct);
  l5EnergyValue.textContent = `${energyRounded}%`;
  l5EnergyMeterFill.style.width = `${energyRounded}%`;
  l5SpecialBtn.disabled = state.l5EnergyPct <= 0;
  if (energyRounded <= 25) {
    l5LowEnergyWarning.classList.remove("hidden");
  } else {
    l5LowEnergyWarning.classList.add("hidden");
  }

  // Distinct power station background
  l5Ctx.fillStyle = "#09111a";
  l5Ctx.fillRect(0, 0, level5Canvas.width, level5Canvas.height);

  // Power bus conduits
  l5Ctx.strokeStyle = `rgba(88, 166, 255, ${0.25 + power * 0.75})`;
  l5Ctx.lineWidth = 6;
  l5Ctx.beginPath();
  l5Ctx.moveTo(280, 250);
  l5Ctx.lineTo(540, 160);
  l5Ctx.moveTo(280, 250);
  l5Ctx.lineTo(540, 250);
  l5Ctx.moveTo(280, 250);
  l5Ctx.lineTo(540, 340);
  l5Ctx.stroke();

  // Main Turbine
  l5Ctx.beginPath();
  l5Ctx.arc(220, 250, 74, 0, Math.PI * 2);
  l5Ctx.fillStyle = "#161b22";
  l5Ctx.fill();
  l5Ctx.lineWidth = 4;
  l5Ctx.strokeStyle = "#58a6ff";
  l5Ctx.stroke();

  l5Ctx.save();
  l5Ctx.translate(220, 250);
  l5Ctx.rotate(state.l5RotorAngle);
  for (let i = 0; i < 6; i++) {
    l5Ctx.rotate(Math.PI / 3);
    l5Ctx.fillStyle = "#3fb950";
    l5Ctx.fillRect(-5, -60, 10, 48);
  }
  l5Ctx.restore();

  l5Ctx.fillStyle = "#e6edf3";
  l5Ctx.font = "700 14px system-ui, sans-serif";
  l5Ctx.textAlign = "center";
  l5Ctx.fillText("MAIN TURBINE", 220, 354);

  // Power Station Grid Nodes
  [160, 250, 340].forEach((ny, idx) => {
    l5Ctx.beginPath();
    l5Ctx.arc(580, ny, 28, 0, Math.PI * 2);
    l5Ctx.fillStyle = "#161b22";
    l5Ctx.fill();
    l5Ctx.lineWidth = 3;
    l5Ctx.strokeStyle = power >= 0.75 ? "#3fb950" : "#58a6ff";
    l5Ctx.stroke();
    l5Ctx.fillStyle = "#8b949e";
    l5Ctx.font = "600 12px system-ui, sans-serif";
    l5Ctx.fillText(`GRID ${idx + 1}`, 645, ny + 4);
  });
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
  if (!level3Container.classList.contains("hidden")) {
    renderLevel3(dt);
  }
  if (!level4Container.classList.contains("hidden")) {
    renderLevel4(dt);
  }
  if (!level5Container.classList.contains("hidden")) {
    renderLevel5(dt);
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
    level3Container,
    level4Container,
    level5Container,
    level5SuccessScreen,
    level4SuccessScreen,
    level4FailScreen,
    level3SuccessScreen,
    level3FailScreen,
    level2SuccessScreen,
    level2FailScreen,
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
  state.level2Active = false;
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
    } else if (btn.dataset.level === "3") {
      startLevel3();
    } else if (btn.dataset.level === "4") {
      startLevel4();
    } else if (btn.dataset.level === "5") {
      startLevel5();
    } else {
      startLevel1();
    }
  });
});

backToLevelsFromL2Btn.addEventListener("click", () => {
  state.level2Active = false;
  showScreen(levelSelectScreen);
});

l2SuccessLevelsBtn.addEventListener("click", () => {
  showScreen(levelSelectScreen);
});

l2SuccessRetryBtn.addEventListener("click", () => {
  startLevel2();
});

l2FailRetryBtn.addEventListener("click", () => {
  startLevel2();
});

l2FailLevelsBtn.addEventListener("click", () => {
  showScreen(levelSelectScreen);
});

mainMenuFromL3Btn.addEventListener("click", () => {
  state.level3Active = false;
  showScreen(mainMenu);
});

backToLevelsFromL3Btn.addEventListener("click", () => {
  state.level3Active = false;
  showScreen(levelSelectScreen);
});

l3SuccessLevelsBtn.addEventListener("click", () => {
  showScreen(levelSelectScreen);
});

l3SuccessRetryBtn.addEventListener("click", () => {
  startLevel3();
});

l3FailRetryBtn.addEventListener("click", () => {
  startLevel3();
});

l3FailLevelsBtn.addEventListener("click", () => {
  showScreen(levelSelectScreen);
});

mainMenuFromL4Btn.addEventListener("click", () => {
  state.level4Active = false;
  showScreen(mainMenu);
});

backToLevelsFromL4Btn.addEventListener("click", () => {
  state.level4Active = false;
  showScreen(levelSelectScreen);
});

l4SuccessLevelsBtn.addEventListener("click", () => {
  showScreen(levelSelectScreen);
});

l4SuccessRetryBtn.addEventListener("click", () => {
  startLevel4();
});

l4FailRetryBtn.addEventListener("click", () => {
  startLevel4();
});

l4FailLevelsBtn.addEventListener("click", () => {
  showScreen(levelSelectScreen);
});

mainMenuFromL5Btn.addEventListener("click", () => {
  state.l5Active = false;
  showScreen(mainMenu);
});

backToLevelsFromL5Btn.addEventListener("click", () => {
  state.l5Active = false;
  showScreen(levelSelectScreen);
});

l5SyncSlider.addEventListener("input", (event) => {
  const val = Number(event.target.value);
  state.l5SyncPct = clamp(val, 0, 100);
  l5SyncSliderReadout.textContent = `${val}%`;
});

l5SuccessLevelsBtn.addEventListener("click", () => {
  showScreen(levelSelectScreen);
});

l5SuccessMenuBtn.addEventListener("click", () => {
  showScreen(mainMenu);
});

l5Slider.addEventListener("input", (event) => {
  const val = Number(event.target.value);
  state.l5OutputPct = clamp(val, 0, 100);
  l5SliderReadout.textContent = `${val}%`;
});

l5SpecialBtn.addEventListener("click", () => {
  if (state.l5EnergyPct <= 0) return;
  state.l5EnergyPct = Math.max(0, state.l5EnergyPct - 15);
  state.l5RestorationPct = Math.min(100, state.l5RestorationPct + 15);
});

l4Slider.addEventListener("input", (event) => {
  const val = Number(event.target.value);
  state.l4Resistance = clamp(val / 100, 0, 1);
  l4SliderReadout.textContent = `${val}%`;
});

l4EmergencyStopBtn.addEventListener("click", () => {
  state.l4Stopped = true;
  l4RecoveryPanel.classList.remove("hidden");
});

l4ResumeBtn.addEventListener("click", () => {
  state.l4Stopped = false;
  l4RecoveryPanel.classList.add("hidden");
});

l4RetryBtn.addEventListener("click", () => {
  startLevel4();
});

l3Slider.addEventListener("input", (event) => {
  const val = Number(event.target.value);
  state.l3Resistance = clamp(val / 100, 0, 1);
  l3SliderReadout.textContent = `${val}%`;
});

fogClearBtn.addEventListener("click", () => {
  state.fogClearTimer = 4.0;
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

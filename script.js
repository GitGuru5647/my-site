* { margin: 0; padding: 0; box-sizing: border-box; }

:root {
  --c1: #8bc34a;
  --c2: #33691e;
  --c3: #1b5e20;
}

html, body { min-height: 100%; }

body {
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  background: #08080c;
  color: #fff;
  overflow-x: hidden;
  -webkit-font-smoothing: antialiased;
  position: relative;
}

body.expanded { overflow: hidden; }

/* ============ Фоновое свечение ============ */
.ambient {
  position: fixed;
  border-radius: 50%;
  filter: blur(130px);
  opacity: 0.35;
  z-index: 0;
  pointer-events: none;
  transition: background-color 0.8s ease;
}
.ambient.a1 { width: 700px; height: 700px; top: -220px; left: -220px; background-color: var(--c1); }
.ambient.a2 { width: 700px; height: 700px; bottom: -220px; right: -220px; background-color: var(--c2); }

/* ============ Сетка ============ */
.app {
  position: relative;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
  max-width: 1300px;
  margin: 0 auto;
  padding: 48px 40px;
  min-height: 100vh;
  align-items: center;
}

/* ============ Панель банки ============ */
.can-panel {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 600px;
}

body.expanded .can-panel { position: relative; z-index: 101; }

.stage {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  perspective: 1400px;
  width: 100%;
}

.can-float {
  animation: float 4.5s ease-in-out infinite;
  transform-style: preserve-3d;
  position: relative;
}

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50%      { transform: translateY(-16px); }
}

.can-zoom {
  position: relative;
  transition: transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
  transform-origin: center center;
  transform-style: preserve-3d;
}

body.expanded .can-zoom { transform: scale(1.5); }

/* ============ Банка ============ */
.can {
  font-size: clamp(12px, 2.4vw, 16px);
  width: 13.5em;
  height: 27em;
  position: relative;
  transform-style: preserve-3d;
  cursor: pointer;
  transition: filter 0.3s;
  user-select: none;
  outline: none;
}
.can:hover { filter: brightness(1.06); }
.can:focus-visible { filter: brightness(1.1); }
body.expanded .can { cursor: zoom-out; }

.can.spinning { animation: spin 0.8s cubic-bezier(0.65, 0, 0.35, 1); }

@keyframes spin {
  0%   { transform: rotateY(0deg); }
  50%  { transform: rotateY(90deg); }
  100% { transform: rotateY(0deg); }
}

.can-body {
  position: relative;
  width: 100%;
  height: 100%;
  border-radius: 1em;
  overflow: hidden;
  background:
    linear-gradient(90deg,
      rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.2) 8%, rgba(255,255,255,0.05) 20%,
      rgba(255,255,255,0.35) 32%, rgba(255,255,255,0.6) 40%,
      rgba(255,255,255,0.35) 48%, rgba(255,255,255,0.05) 62%,
      rgba(0,0,0,0.2) 85%, rgba(0,0,0,0.8) 100%),
    linear-gradient(170deg, var(--c1) 0%, var(--c2) 55%, var(--c3) 100%);
  box-shadow:
    inset 0 0.4em 1em rgba(0,0,0,0.4),
    inset 0 -0.4em 1em rgba(0,0,0,0.4),
    0 0.5em 2em rgba(0,0,0,0.45);
}

/* Тряска */
.can-body.shaking { animation: shake 0.65s cubic-bezier(0.36, 0.07, 0.19, 0.97); }

@keyframes shake {
  0%, 100% { transform: translate(0, 0) rotate(0); }
  10% { transform: translate(-7px, 3px) rotate(-3deg); }
  20% { transform: translate(7px, -3px) rotate(3deg); }
  30% { transform: translate(-6px, 2px) rotate(-2.5deg); }
  40% { transform: translate(6px, -2px) rotate(2.5deg); }
  50% { transform: translate(-5px, 1px) rotate(-2deg); }
  60% { transform: translate(5px, -1px) rotate(2deg); }
  70% { transform: translate(-3px, 0) rotate(-1deg); }
  80% { transform: translate(3px, 0) rotate(1deg); }
  90% { transform: translate(-1px, 0) rotate(0); }
}

/* Металлические ободки */
.rim {
  position: absolute;
  left: 0; right: 0;
  height: 1.5em;
  background: linear-gradient(90deg,
    #3a3a3a 0%, #8a8a8a 10%, #e0e0e0 25%,
    #ffffff 45%, #f0f0f0 55%, #b0b0b0 70%,
    #6a6a6a 88%, #333 100%);
  z-index: 5;

transition: transform 0.55s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.4s;
}
.rim-top    { top: 0;    border-radius: 1em 1em 0 0; transform-origin: center bottom; }
.rim-bottom { bottom: 0; border-radius: 0 0 1em 1em; }

.rim-top::after {
  content: '';
  position: absolute;
  top: 0; left: 0; right: 0;
  height: 0.3em;
  background: linear-gradient(180deg, rgba(255,255,255,0.7), transparent);
  border-radius: 1em 1em 0 0;
}

/* Открытие банки — крышка поднимается */
.can.opened .rim-top {
  transform: translateY(-2.2em) rotateX(-72deg);
  opacity: 0.85;
}

/* Тёмное отверстие внутри банки */
.opening {
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%) scale(0);
  transform-origin: center top;
  width: 11em;
  height: 5em;
  border-radius: 0 0 50% 50% / 0 0 100% 100%;
  background: radial-gradient(ellipse at 50% 30%, #000 0%, #111 60%, #222 100%);
  box-shadow: inset 0 0.5em 1em rgba(0,0,0,0.9);
  opacity: 0;
  transition: transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.4s;
  z-index: 3;
}

.can.opened .opening {
  transform: translateX(-50%) scale(1);
  opacity: 1;
}

/* ============ Пена, текущая из банки ============ */
.foam {
  position: absolute;
  top: -3em;
  left: 50%;
  transform: translateX(-50%) scale(0);
  width: 15em;
  height: 10em;
  border-radius: 50%;
  background:
    radial-gradient(ellipse at 30% 25%, rgba(255,255,255,0.95) 0%, transparent 30%),
    radial-gradient(ellipse at 70% 30%, rgba(255,255,255,0.85) 0%, transparent 35%),
    radial-gradient(ellipse at 50% 70%, var(--c1) 0%, var(--c2) 60%, var(--c3) 100%);
  filter: blur(2px);
  opacity: 0;
  pointer-events: none;
  z-index: 20;
}

.can.opened .foam {
  animation: foamFlow 1.3s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
}

@keyframes foamFlow {
  0%   { transform: translateX(-50%) scale(0);   opacity: 0; }
  40%  { opacity: 1; }
  100% { transform: translateX(-50%) scale(1);   opacity: 0.95; }
}

/* ============ Пузырьки ============ */
.bubbles {
  position: absolute;
  top: -4em;
  left: 0;
  right: 0;
  height: 10em;
  pointer-events: none;
  z-index: 21;
  opacity: 0;
  transition: opacity 0.5s ease 0.5s;
}

.can.opened .bubbles { opacity: 1; }

.bubble {
  position: absolute;
  bottom: 0;
  border-radius: 50%;
  background: radial-gradient(circle at 30% 30%, rgba(255,255,255,0.95), var(--c1) 60%, var(--c2) 100%);
  animation: bubbleRise 2s ease-out infinite;
  opacity: 0;
}

@keyframes bubbleRise {
  0%   { transform: translateY(0) scale(0.3);    opacity: 0; }
  15%  { opacity: 0.9; }
  100% { transform: translateY(-9em) scale(1.2); opacity: 0; }
}

/* ============ Этикетка ============ */
.can-label {
  position: absolute;
  inset: 2em 1.2em;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.4em;
  text-align: center;
  z-index: 4;
  pointer-events: none;
  user-select: none;
}

.bolt {
  width: 2.2em;
  height: 2.2em;
  color: #fff;
  filter: drop-shadow(0 0.1em 0.3em rgba(0,0,0,0.45));
  opacity: 0.95;
  margin-bottom: 0.2em;
}

.brand {
  font-family: 'Bebas Neue', sans-serif;
  font-size: 4.5em;
  line-height: 0.9;
  letter-spacing: 0.02em;
  color: #fff;
  font-weight: 400;
  text-shadow: 0 0.05em 0.4em rgba(0,0,0,0.5);
}

.brand-sub {
  display: flex;
  align-items: center;
  gap: 0.6em;
  width: 100%;
  font-size: 0.75em;
  font-weight: 800;
  letter-spacing: 0.4em;
  color: rgba(255,255,255,0.95);
  text-transform: uppercase;
  margin-top: -0.3em;
}
.brand-sub::before,
.brand-sub::after {
  content: '';
  flex: 1;
  height: 1px;
  background: rgba(255,255,255,0.5);
}

.flavor-badge {
  margin-top: 1.2em;
  padding: 0.5em 1.2em;
  border-radius: 100px;
  background: rgba(0,0,0,0.35);
  border: 1px solid rgba(255,255,255,0.35);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
}

.flavor-name {
  font-size: 0.95em;
  font-weight: 800;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: #fff;
}

/* ============ Тень под банкой ============ */
.shadow {
  position: absolute;
  bottom: -0.6em;
  left: 50%;
  transform: translateX(-50%);
  width: 12em;
  height: 1.5em;
  background: radial-gradient(ellipse, rgba(0,0,0,0.75) 0%, transparent 70%);
  filter: blur(8px);
  animation: shadowFloat 4.5s ease-in-out infinite;
  pointer-events: none;
  transition: opacity 0.4s;
}

@keyframes shadowFloat {
  0%, 100% { transform: translateX(-50%) scale(1);    opacity: 0.75; }
  50%      { transform: translateX(-50%) scale(0.82); opacity: 0.4;  }
}

body.expanded .shadow { animation: none; opacity: 0; }

/* ============ Подсказка внизу банки ============ */
.can-hint {
  position: absolute;
  bottom: -3.5em;
  left: 50%;
  transform: translateX(-50%);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: rgba(255,255,255,0.4);
  white-space: nowrap;
  pointer-events: none;
  animation: hintPulse 2.5s ease-in-out infinite;
  transition: opacity 0.3s;
}

@keyframes hintPulse {
  0%, 100% { opacity: 0.35; }
  50%      { opacity: 0.75; }
}

body.expanded .can-hint { opacity: 0; animation: none; }

/* ============ Подсказка "Нажми ещё 2 раза" ============ */
.shake-hint {
  position: absolute;
  bottom: -5em;
  left: 50%;
  transform: translateX(-50%);
  font-size: 13px;
  font-weight: 800;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: rgba(255,255,255,0.55);
  text-shadow: 0 0 18px var(--c1), 0 0 4px rgba(0,0,0,0.8);
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.4s ease;
  white-space: nowrap;
  z-index: 15;
  font-family: inherit;
}

.shake-hint.show {
  opacity: 0.75;
  animation: shakeHintPulse 1.6s ease-in-out infinite;
}

@keyframes shakeHintPulse {
  0%, 100% { opacity: 0.4; }
  50%      { opacity: 0.95; }
}

/* ============ Панель вкусов ============ */
.flavors-panel {
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.panel-header .eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 14px;
  background: rgba(255,255,255,0.06);
  border: 1px solid rgba(255,255,255,0.1);
  border-radius: 100px;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: rgba(255,255,255,0.85);
  margin-bottom: 24px;
  width: fit-content;
}

.eyebrow-bolt {
  width: 14px;
  height: 14px;
  color: var(--c1);
  filter: drop-shadow(0 0 6px var(--c1));
  transition: color 0.5s, filter 0.5s;
}

.panel-header h1 {
  font-family: 'Bebas Neue', sans-serif;
  font-size: clamp(48px, 6vw, 76px);
  line-height: 0.92;
  letter-spacing: 0.01em;
  font-weight: 400;
  margin-bottom: 16px;
}

.panel-header p {
  font-size: 16px;
  color: rgba(255,255,255,0.55);
  max-width: 400px;
  line-height: 1.5;
}

.flavors-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-top: 32px;
  max-width: 480px;
}

.flavor {
  position: relative;
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 14px 18px;
  background: rgba(255,255,255,0.04);
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: 16px;
  cursor: pointer;
  color: #fff;
  text-align: left;
  width: 100%;
  transition: all 0.35s cubic-bezier(0.4, 0, 0.2, 1);
  font-family: inherit;
  overflow: hidden;
}

.flavor::before {
  content: '';
  position: absolute;
  inset: 0;
  background: var(--sw1);
  opacity: 0;
  transition: opacity 0.35s;
  z-index: 0;
}

.flavor:hover {
  background: rgba(255,255,255,0.07);
  transform: translateX(6px);
  border-color: rgba(255,255,255,0.15);
}

.flavor:focus-visible {
  outline: 2px solid var(--sw1);
  outline-offset: 2px;
}

.flavor.active {
  border-color: var(--sw1);
  background: rgba(255,255,255,0.06);
  box-shadow:
    0 8px 32px -12px var(--sw1),
    inset 0 0 24px -12px var(--sw1);
}

.flavor.active::before { opacity: 0.12; }

.flavor > * { position: relative; z-index: 1; }

.swatch {
  width: 44px;
  height: 44px;
  border-radius: 12px;

background: linear-gradient(135deg, var(--sw1), var(--sw2));
  flex-shrink: 0;
  box-shadow: inset 0 0 12px rgba(0,0,0,0.35);
  transition: box-shadow 0.35s, transform 0.35s;
}

.flavor.active .swatch {
  box-shadow:
    inset 0 0 12px rgba(0,0,0,0.35),
    0 0 20px -4px var(--sw1);
  transform: scale(1.05);
}

.flavor-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.flavor-title {
  font-size: 17px;
  font-weight: 700;
  letter-spacing: 0.01em;
}

.flavor-desc {
  font-size: 13px;
  color: rgba(255,255,255,0.55);
  font-weight: 500;
}

/* ============ Онбординг / Навигация ============ */
.onboarding {
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(5, 5, 10, 0.78);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.4s ease;
  padding: 20px;
}

.onboarding.show {
  opacity: 1;
  pointer-events: auto;
}

.onboarding-card {
  background: rgba(14, 14, 20, 0.96);
  border: 1px solid rgba(255,255,255,0.1);
  border-radius: 24px;
  padding: 28px;
  max-width: 460px;
  width: 100%;
  transform: translateY(24px) scale(0.96);
  transition: transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
  box-shadow:
    0 30px 80px -20px rgba(0,0,0,0.9),
    0 0 60px -30px var(--c1);
}

.onboarding.show .onboarding-card {
  transform: translateY(0) scale(1);
}

.onboarding-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 18px;
  gap: 12px;
}

.onboarding-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: var(--c1);
}

.onboarding-close {
  padding: 8px 16px;
  border-radius: 100px;
  background: var(--c1);
  color: #0a0a0a;
  border: none;
  font-weight: 800;
  font-size: 12px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  cursor: pointer;
  font-family: inherit;
  transition: transform 0.2s, box-shadow 0.2s;
}

.onboarding-close:hover {
  transform: scale(1.05);
  box-shadow: 0 0 24px -4px var(--c1);
}

.onboarding-title {
  font-family: 'Bebas Neue', sans-serif;
  font-size: 34px;
  line-height: 1;
  letter-spacing: 0.01em;
  margin-bottom: 14px;
  font-weight: 400;
}

.onboarding-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.onboarding-list li {
  display: flex;
  gap: 10px;
  font-size: 14px;
  line-height: 1.45;
  color: rgba(255,255,255,0.7);
}

.onboarding-list li b {
  color: #fff;
  font-weight: 700;
}

.onboarding-num {
  flex-shrink: 0;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: rgba(255,255,255,0.08);
  border: 1px solid rgba(255,255,255,0.15);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  font-weight: 800;
  color: var(--c1);
  margin-top: 1px;
}

.onboarding-highlight {
  outline: 2px solid var(--c1);
  outline-offset: 4px;
  animation: highlightPulse 1.5s ease-in-out infinite;
}

@keyframes highlightPulse {
  0%, 100% { outline-offset: 4px; }
  50%      { outline-offset: 9px; }
}

/* ============ Затемнение фона ============ */
.expanded-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(5, 5, 10, 0.82);
  backdrop-filter: blur(24px);
  -webkit-backdrop-filter: blur(24px);
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.5s ease;
  z-index: 100;
}

body.expanded .expanded-backdrop {
  opacity: 1;
  pointer-events: auto;
}

/* ============ Карточка описания ============ */
.can-details {
  position: fixed;
  z-index: 102;
  width: 340px;
  padding: 24px;
  background: rgba(14, 14, 20, 0.92);
  backdrop-filter: blur(24px);
  -webkit-backdrop-filter: blur(24px);
  border-radius: 24px;
  border: 1px solid rgba(255,255,255,0.1);
  border-top: 3px solid var(--accent, #8bc34a);
  box-shadow:
    0 24px 60px -20px rgba(0,0,0,0.9),

       0 0 60px -30px var(--accent, #8bc34a);
  opacity: 0;
  translate: 30px 0;
  transform: translateY(-50%);
  transition: opacity 0.25s ease, translate 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
  pointer-events: none;
  max-height: calc(100vh - 48px);
  overflow-y: auto;
  color: #fff;
}

body.expanded .can-details {
  opacity: 1;
  translate: 0 0;
  pointer-events: auto;
  transition: opacity 0.35s 0.3s ease, translate 0.5s 0.25s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.details-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
}

.details-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.15em;
  color: var(--accent, #8bc34a);
  text-transform: uppercase;
}

.details-close {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: rgba(255,255,255,0.08);
  border: 1px solid rgba(255,255,255,0.1);
  color: rgba(255,255,255,0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.25s;
  font-family: inherit;
}

.details-close:hover {
  background: rgba(255,255,255,0.15);
  color: #fff;
  transform: rotate(90deg);
}

.details-title {
  font-family: 'Bebas Neue', sans-serif;
  font-size: 42px;
  line-height: 1;
  letter-spacing: 0.01em;
  font-weight: 400;
  margin-bottom: 10px;
}

.details-desc {
  font-size: 14px;
  line-height: 1.55;
  color: rgba(255,255,255,0.65);
  margin-bottom: 20px;
}

.details-notes {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 20px;
}

.note {
  padding: 5px 12px;
  border-radius: 100px;
  background: rgba(255,255,255,0.06);
  border: 1px solid rgba(255,255,255,0.1);
  font-size: 12px;
  font-weight: 600;
  color: rgba(255,255,255,0.8);
}

.details-stats {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.stat {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 12px 14px;
  background: rgba(255,255,255,0.04);
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: 12px;
}

.stat-value {
  font-size: 18px;
  font-weight: 800;
  color: #fff;
}

.stat-label {
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: rgba(255,255,255,0.45);
}

/* ============ Адаптив ============ */
@media (max-width: 900px) {
  .app {
    grid-template-columns: 1fr;
    padding: 32px 20px 48px;
    gap: 20px;
    align-items: start;
  }
  .can-panel {
    min-height: auto;
    padding: 30px 0 10px;
    order: 1;
  }
  .flavors-panel { order: 2; }
  .panel-header {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
  }
  .panel-header p { margin: 0 auto; }
  .flavors-list { margin: 24px auto 0; }
  .flavor { text-align: left; }

  body.expanded .can-zoom { transform: scale(1.12); }

  .can-details {
    left: 16px;
    right: 16px;
    top: auto;
    bottom: 16px;
    width: auto;
    transform: none;
    translate: 0 30px;
    max-height: 52vh;
  }

  body.expanded .can-details { translate: 0 0; }

  .shake-hint { font-size: 11px; }
}

/* ============ Reduced motion ============ */
@media (prefers-reduced-motion: reduce) {
  .can-float, .shadow, .can-hint, .shake-hint.show,
  .onboarding-highlight, .bubble {
    animation: none !important;
  }
}


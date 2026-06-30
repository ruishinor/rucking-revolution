// @vitest-environment jsdom

import { beforeEach, afterEach, describe, expect, it, vi } from 'vitest';
import { formatTimer, initExerciseTimers } from '@/scripts/exercise-timer';

function renderTimerMarkup() {
  document.body.innerHTML = `
    <div
      class="exercise-timer"
      data-exercise="Push Up"
      data-timer-id="push-up"
      data-work-duration="5"
      data-rest-duration="3"
    >
      <div class="flex gap-2 mb-6">
        <button type="button" class="timer-mode-btn bg-primary text-white" data-mode="work" aria-pressed="true">WORK</button>
        <button type="button" class="timer-mode-btn bg-muted-100 text-muted-foreground hover:bg-muted-200" data-mode="rest" aria-pressed="false">REST</button>
      </div>
      <div id="timer-display-push-up">00:05</div>
      <p id="timer-status-push-up">Ready - Click Start to begin</p>
      <div id="timer-controls-push-up">
        <button type="button" data-action="start">START</button>
        <button type="button" data-action="pause" disabled>PAUSE</button>
        <button type="button" data-action="stop" disabled>STOP</button>
        <button type="button" data-action="reset">RESET</button>
      </div>
      <div>
        <span id="sets-counter-push-up">0</span>
        <button type="button" data-action="increment-set">+ Add Set</button>
      </div>
    </div>
  `;
}

describe('exercise timer runtime', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    renderTimerMarkup();
  });

  afterEach(() => {
    vi.useRealTimers();
    document.body.innerHTML = '';
  });

  it('formats timer values safely', () => {
    expect(formatTimer(65000)).toBe('01:05');
    expect(formatTimer(-1)).toBe('00:00');
  });

  it('starts on click and preserves remaining time when paused and resumed', () => {
    initExerciseTimers();

    const startButton = document.querySelector<HTMLButtonElement>('[data-action="start"]');
    const pauseButton = document.querySelector<HTMLButtonElement>('[data-action="pause"]');
    const timerDisplay = document.getElementById('timer-display-push-up');

    startButton?.click();
    vi.advanceTimersByTime(2100);
    pauseButton?.click();

    expect(timerDisplay?.textContent).toBe('00:02');

    startButton?.click();
    vi.advanceTimersByTime(1000);

    expect(timerDisplay?.textContent).toBe('00:01');
  });

  it('auto-switches from work to rest and increments completed sets', () => {
    initExerciseTimers();

    const startButton = document.querySelector<HTMLButtonElement>('[data-action="start"]');
    const setsCounter = document.getElementById('sets-counter-push-up');
    const statusDisplay = document.getElementById('timer-status-push-up');
    const workButton = document.querySelector<HTMLElement>('[data-mode="work"]');
    const restButton = document.querySelector<HTMLElement>('[data-mode="rest"]');

    startButton?.click();
    vi.advanceTimersByTime(5100);

    expect(setsCounter?.textContent).toBe('1');
    expect(statusDisplay?.textContent).toContain('Rest: Running');
    expect(workButton?.getAttribute('aria-pressed')).toBe('false');
    expect(restButton?.getAttribute('aria-pressed')).toBe('true');
  });

  it('initializes a timer only once even if init runs multiple times', () => {
    initExerciseTimers();
    initExerciseTimers();

    const incrementButton = document.querySelector<HTMLButtonElement>('[data-action="increment-set"]');
    const setsCounter = document.getElementById('sets-counter-push-up');

    incrementButton?.click();

    expect(setsCounter?.textContent).toBe('1');
  });
});

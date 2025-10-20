// script.js
// Based on your existing UIManager-centered code — only incremental edits applied:
//  - Countdown finish notifications -> toast overlay (success) 5s
//  - Navbar "Timers" (nav-home) returns to mode selector
//  - Mode selector shows clock + up/down arrows (Bootstrap Icons)
// Preserves classes, logs, try/catch, and WebAudio beep.

(function () {
  // --------------------------- Utilities ---------------------------
  const uid = (() => {
    let id = 0;
    return () => ++id;
  })();

  /**
   * Formats a time in milliseconds to a string hh:mm:ss.mmm or hh:mm:ss.
   * @param {number} ms - Time in milliseconds.
   * @param {boolean} [withMilliseconds=true] - Whether to include milliseconds.
   * @returns {string} Formatted time string.
   */
  function formatTime(ms, withMilliseconds = true) {
    try {
      const totalMs = Math.max(0, Math.floor(ms));
      const hours = Math.floor(totalMs / 3600000);
      const mins = Math.floor((totalMs % 3600000) / 60000);
      const secs = Math.floor((totalMs % 60000) / 1000);
      const msecs = totalMs % 1000;

      const hh = String(hours).padStart(2, '0');
      const mm = String(mins).padStart(2, '0');
      const ss = String(secs).padStart(2, '0');
      const msStr = String(msecs).padStart(3, '0');

      return withMilliseconds ? `${hh}:${mm}:${ss}.${msStr}` : `${hh}:${mm}:${ss}`;
    } catch (err) {
      console.error("formatTime error:", err);
      return "00:00:00.000";
    }
  }

  // --------------------------- Timer Classes ---------------------------
  /**
   * Stopwatch timer class.
   */
  class Stopwatch {
  /**
   * Creates a new Stopwatch instance.
   * @param {number} id - Unique identifier for the stopwatch.
   * @param {string} [label] - Optional label for display.
   */
  constructor(id, label = '') {
      this.id = id;
      this.label = label || `Stopwatch #${id}`;
      this.startTimestamp = null;
      this.elapsedBefore = 0;
      this.running = false;
      this._rafHandle = null;
      this.onTick = null;
      console.log(`[Stopwatch ${this.id}] created (label="${this.label}")`);
    }

  /**
   * Starts the stopwatch.
   */
  start() {
      try {
        if (this.running) {
          console.warn(`[Stopwatch ${this.id}] already running`);
          return;
        }
        this.startTimestamp = performance.now();
        this.running = true;
        this._loop();
        console.log(`[Stopwatch ${this.id}] started`);
      } catch (err) {
        console.error(`[Stopwatch ${this.id}] start error:`, err);
      }
    }

  /**
   * Pauses the stopwatch.
   */
  pause() {
      try {
        if (!this.running) return;
        const now = performance.now();
        this.elapsedBefore += now - this.startTimestamp;
        this.running = false;
        if (this._rafHandle) cancelAnimationFrame(this._rafHandle);
        this._rafHandle = null;
        console.log(`[Stopwatch ${this.id}] paused`);
      } catch (err) {
        console.error(`[Stopwatch ${this.id}] pause error:`, err);
      }
    }

  /**
   * Resets the stopwatch to zero.
   */
  reset() {
      try {
        this.startTimestamp = null;
        this.elapsedBefore = 0;
        this.running = false;
        if (this._rafHandle) cancelAnimationFrame(this._rafHandle);
        this._rafHandle = null;
        this._notify();
        console.log(`[Stopwatch ${this.id}] reset`);
      } catch (err) {
        console.error(`[Stopwatch ${this.id}] reset error:`, err);
      }
    }

  /**
   * Gets the elapsed time in milliseconds.
   * @returns {number} Elapsed time in ms.
   */
  getElapsed() {
      try {
        if (!this.running) return this.elapsedBefore;
        return this.elapsedBefore + (performance.now() - this.startTimestamp);
      } catch (err) {
        console.error(`[Stopwatch ${this.id}] getElapsed error:`, err);
        return this.elapsedBefore;
      }
    }

  /**
   * Internal loop for updating the stopwatch display.
   * @private
   */
  _loop() {
      try {
        const step = () => {
          try {
            if (!this.running) return;
            this._notify();
            this._rafHandle = requestAnimationFrame(step);
          } catch (err) {
            console.error(`[Stopwatch ${this.id}] _loop step error:`, err);
          }
        };
        this._rafHandle = requestAnimationFrame(step);
      } catch (err) {
        console.error(`[Stopwatch ${this.id}] _loop error:`, err);
      }
    }

  /**
   * Calls the onTick callback with the current elapsed time.
   * @private
   */
  _notify() {
      try {
        if (typeof this.onTick === 'function') this.onTick(this.getElapsed());
      } catch (err) {
        console.error(`[Stopwatch ${this.id}] notify error:`, err);
      }
    }
  }

  /**
   * Countdown timer class.
   */
  class Countdown {
  /**
   * Creates a new Countdown instance.
   * @param {number} id - Unique identifier for the countdown.
   * @param {number} durationMs - Initial duration in milliseconds.
   * @param {string} [label] - Optional label for display.
   */
  constructor(id, durationMs, label = '') {
      this.id = id;
      this.durationMs = Math.max(0, Math.floor(durationMs));
      this.remaining = this.durationMs;
      this.running = false;
      this.endTimestamp = null;
      this._rafHandle = null;
      this.onTick = null;
      this.onFinish = null;
      this.label = label || `Countdown #${id}`;
      console.log(`[Countdown ${this.id}] created duration=${this.durationMs}ms label="${this.label}"`);
    }

  /**
   * Starts the countdown.
   */
  start() {
      try {
        if (this.running) {
          console.warn(`[Countdown ${this.id}] already running`);
          return;
        }
        const now = performance.now();
        this.endTimestamp = now + this.remaining;
        this.running = true;
        this._loop();
        console.log(`[Countdown ${this.id}] started`);
      } catch (err) {
        console.error(`[Countdown ${this.id}] start error:`, err);
      }
    }

  /**
   * Pauses the countdown.
   */
  pause() {
      try {
        if (!this.running) return;
        this._updateRemaining();
        this.running = false;
        if (this._rafHandle) cancelAnimationFrame(this._rafHandle);
        this._rafHandle = null;
        this.endTimestamp = null;
        console.log(`[Countdown ${this.id}] paused`);
      } catch (err) {
        console.error(`[Countdown ${this.id}] pause error:`, err);
      }
    }

  /**
   * Resets the countdown to its initial duration.
   */
  reset() {
      try {
        this.remaining = this.durationMs;
        this.endTimestamp = null;
        this.running = false;
        if (this._rafHandle) cancelAnimationFrame(this._rafHandle);
        this._rafHandle = null;
        this._notify();
        console.log(`[Countdown ${this.id}] reset`);
      } catch (err) {
        console.error(`[Countdown ${this.id}] reset error:`, err);
      }
    }

  /**
   * Gets the remaining time in milliseconds.
   * @returns {number} Remaining time in ms.
   */
  getRemaining() {
      try {
        if (!this.running) return this.remaining;
        return Math.max(0, this.endTimestamp - performance.now());
      } catch (err) {
        console.error(`[Countdown ${this.id}] getRemaining error:`, err);
        return this.remaining;
      }
    }

  /**
   * Updates the remaining time based on current timestamp.
   * @private
   */
  _updateRemaining() {
      try {
        this.remaining = this.getRemaining();
      } catch (err) {
        console.error(`[Countdown ${this.id}] _updateRemaining error:`, err);
      }
    }

  /**
   * Internal loop for updating the countdown display.
   * @private
   */
  _loop() {
      try {
        const step = () => {
          try {
            if (!this.running) return;
            const rem = this.getRemaining();
            this._notify();
            if (rem <= 0) {
              this.running = false;
              if (this._rafHandle) cancelAnimationFrame(this._rafHandle);
              this._rafHandle = null;
              this.endTimestamp = null;
              this.remaining = 0;
              console.log(`[Countdown ${this.id}] finished`);
              try {
                if (typeof this.onFinish === 'function') this.onFinish();
              } catch (innerErr) {
                console.error(`[Countdown ${this.id}] onFinish callback error:`, innerErr);
              }
              return;
            }
            this._rafHandle = requestAnimationFrame(step);
          } catch (err) {
            console.error(`[Countdown ${this.id}] _loop step error:`, err);
          }
        };
        this._rafHandle = requestAnimationFrame(step);
      } catch (err) {
        console.error(`[Countdown ${this.id}] _loop error:`, err);
      }
    }

  /**
   * Calls the onTick callback with the current remaining time.
   * @private
   */
  _notify() {
      try {
        if (typeof this.onTick === 'function') this.onTick(this.getRemaining());
      } catch (err) {
        console.error(`[Countdown ${this.id}] notify error:`, err);
      }
    }
  }

  // --------------------------- UI Manager ---------------------------
  /**
   * UIManager handles all UI logic, event binding, and timer management for the stopwatch/countdown app.
   * @namespace UIManager
   */
  const UIManager = (function () {
    const stopwatches = new Map();
    const countdowns = new Map();

    const el = {
      modeSelector: document.getElementById('mode-selector'),
      mainNavbar: document.getElementById('main-navbar'),
      mainApp: document.getElementById('main-app'),
      stopwatchesView: document.getElementById('stopwatches-view'),
      countdownsView: document.getElementById('countdowns-view'),
      stopwatchesList: document.getElementById('stopwatches-list'),
      countdownsList: document.getElementById('countdowns-list'),
      createStopwatchBtn: document.getElementById('create-stopwatch'),
      createCountdownBtn: document.getElementById('create-countdown'),
      createCountdownFromForm: document.getElementById('create-countdown-from-form'),
      countdownForm: document.getElementById('countdown-form'),
      navStopwatches: document.getElementById('nav-stopwatches'),
      navCountdowns: document.getElementById('nav-countdowns'),
      navHome: document.getElementById('nav-home'),
      requestNotif: document.getElementById('request-notif'),
      toastContainer: document.getElementById('toast-container'),
      hours: document.getElementById('hours'),
      minutes: document.getElementById('minutes'),
      seconds: document.getElementById('seconds'),
      milliseconds: document.getElementById('milliseconds'),
      countdownLabelInput: document.getElementById('countdown-label'),
      clearLogsBtn: document.getElementById('clear-logs'),
      modeStopwatchesBtn: document.getElementById('mode-stopwatches'),
      modeCountdownsBtn: document.getElementById('mode-countdowns'),
    };

    // ensure horizontal lists have flex behavior (append to right)
    try { el.stopwatchesList.classList.add('d-flex', 'gap-3', 'overflow-auto'); } catch (e) {}
    try { el.countdownsList.classList.add('d-flex', 'gap-3', 'overflow-auto'); } catch (e) {}

    // audio context for beep
    let audioContext = null;

  /**
   * Initializes the UIManager and attaches event handlers.
   */
  function init() {
      try {
        console.log("[UIManager] init");
        attachEvents();
      } catch (err) {
        console.error("[UIManager] init error:", err);
      }
    }

  /**
   * Attaches event listeners to UI controls.
   * @private
   */
  function attachEvents() {
      try {
        // mode selection handlers
        if (el.modeStopwatchesBtn) {
          el.modeStopwatchesBtn.addEventListener("click", () => enterApp('stopwatches'));
          el.modeStopwatchesBtn.addEventListener("keydown", (e) => { if (e.key === 'Enter') enterApp('stopwatches'); });
        }
        if (el.modeCountdownsBtn) {
          el.modeCountdownsBtn.addEventListener("click", () => enterApp('countdowns'));
          el.modeCountdownsBtn.addEventListener("keydown", (e) => { if (e.key === 'Enter') enterApp('countdowns'); });
        }

        // navbar Home => main mode screen (NEW behavior)
        if (el.navHome) {
          el.navHome.addEventListener('click', (e) => {
            e.preventDefault();
            try {
              // hide main app UI and show mode selector
              el.mainNavbar?.classList.add('d-none');
              el.mainApp?.classList.add('d-none');
              el.modeSelector?.classList.remove('d-none');
            } catch (err) {
              console.error("[UIManager] navHome click error:", err);
            }
          });
        }

        el.createStopwatchBtn && el.createStopwatchBtn.addEventListener("click", () => createStopwatch());
        el.createCountdownBtn && el.createCountdownBtn.addEventListener("click", () => {
          showView('countdowns');
          el.hours?.focus();
        });

        el.createCountdownFromForm && el.createCountdownFromForm.addEventListener("click", () => {
          try {
            const h = parseInt(el.hours.value || '0', 10);
            const m = parseInt(el.minutes.value || '0', 10);
            const s = parseInt(el.seconds.value || '0', 10);
            const ms = parseInt(el.milliseconds.value || '0', 10);
            const label = el.countdownLabelInput.value || '';
            const totalMs = ((Math.max(0, h) * 60 + Math.max(0, m)) * 60 + Math.max(0, s)) * 1000 + Math.max(0, ms);
            if (totalMs <= 0) {
              createSuccessToast("Please provide a duration greater than zero.", 3000);
              return;
            }
            createCountdown(totalMs, label);
          } catch (err) {
            console.error("[UIManager] createCountdownFromForm error:", err);
          }
        });

        el.navStopwatches && el.navStopwatches.addEventListener('click', () => showView('stopwatches'));
        el.navCountdowns && el.navCountdowns.addEventListener('click', () => showView('countdowns'));

        el.requestNotif && el.requestNotif.addEventListener('click', requestNotificationPermission);

        el.clearLogsBtn && el.clearLogsBtn.addEventListener('click', () => {
          try {
            console.clear?.();
            console.info("Console cleared by user action (Clear Console Logs button).");
          } catch (err) {
            console.error("[UIManager] clear logs error:", err);
          }
        });
      } catch (err) {
        console.error("[UIManager] attachEvents error:", err);
      }
    }

  /**
   * Shows the main app UI for the selected mode.
   * @param {string} defaultView - 'stopwatches' or 'countdowns'.
   */
  function enterApp(defaultView) {
      try {
        // hide selector, show main UI and navbar
        el.modeSelector?.classList.add('d-none');
        el.mainNavbar?.classList.remove('d-none');
        el.mainApp?.classList.remove('d-none');
        // show requested view (stopwatches | countdowns)
        showView(defaultView === 'countdowns' ? 'countdowns' : 'stopwatches');
      } catch (err) {
        console.error("[UIManager] enterApp error:", err);
      }
    }

  /**
   * Switches between stopwatch and countdown views.
   * @param {string} view - 'stopwatches' or 'countdowns'.
   */
  function showView(view) {
      try {
        if (view === 'stopwatches') {
          el.stopwatchesView.classList.remove('d-none');
          el.countdownsView.classList.add('d-none');
          el.navStopwatches.classList.add('active');
          el.navCountdowns.classList.remove('active');
        } else {
          el.stopwatchesView.classList.add('d-none');
          el.countdownsView.classList.remove('d-none');
          el.navStopwatches.classList.remove('active');
          el.navCountdowns.classList.add('active');
        }
      } catch (err) {
        console.error("[UIManager] showView error:", err);
      }
    }

    // ------------------- Creation / Rendering (append to RIGHT) -------------------
  /**
   * Creates a new stopwatch and adds it to the UI.
   */
  function createStopwatch() {
      try {
        const id = uid();
        // prompt for label (default)
        let label = `Stopwatch #${id}`;
        try {
          const userInput = prompt("Enter a label for the stopwatch (optional):", label);
          if (typeof userInput === 'string') {
            const trimmed = userInput.trim();
            if (trimmed.length) label = trimmed;
          }
        } catch (err) {
          // prompt may be blocked in some contexts - fallback to default
          console.warn("[UIManager] prompt blocked or unavailable, using default label");
        }

        const sw = new Stopwatch(id, label);
        sw.onTick = (elapsed) => renderStopwatchTime(id, elapsed);
        stopwatches.set(id, sw);

        const card = renderStopwatchCard(id, sw);
        // append to RIGHT
        el.stopwatchesList.appendChild(card);
        console.log(`[UIManager] Stopwatch ${id} created and appended to right`);
      } catch (err) {
        console.error("[UIManager] createStopwatch error:", err);
      }
    }

  /**
   * Creates a new countdown timer and adds it to the UI.
   * @param {number} durationMs - Duration in milliseconds.
   * @param {string} [label] - Optional label for display.
   */
  function createCountdown(durationMs, label = '') {
      try {
        const id = uid();
        const cd = new Countdown(id, durationMs, label);
        cd.onTick = (remaining) => renderCountdownTime(id, remaining);
        cd.onFinish = () => handleCountdownFinish(id);
        countdowns.set(id, cd);

        const card = renderCountdownCard(id, cd);
        // append to RIGHT
        el.countdownsList.appendChild(card);
        showView('countdowns');
        console.log(`[UIManager] Countdown ${id} created and appended to right`);
      } catch (err) {
        console.error("[UIManager] createCountdown error:", err);
      }
    }

  /**
   * Renders a stopwatch card element for the UI.
   * @param {number} id - Stopwatch ID.
   * @param {Stopwatch} sw - Stopwatch instance.
   * @returns {HTMLElement} Stopwatch card element.
   */
  function renderStopwatchCard(id, sw) {
      try {
        const col = document.createElement('div');
        col.className = 'col-auto'; // sizing handled by CSS flex
        col.innerHTML = `
          <div class="card timer p-3">
            <div class="d-flex justify-content-between align-items-start">
              <div>
                <h5 class="mb-1">${escapeHtml(sw.label)}</h5>
                <div class="small small-muted">Live stopwatch</div>
              </div>
              <div class="small text-end small-muted">ID: ${id}</div>
            </div>

            <div class="my-3 text-center">
              <div id="sw-display-${id}" class="timer-display">${formatTime(0)}</div>
            </div>

            <div class="d-flex gap-2 card-controls">
              <button data-action="sw-start" data-id="${id}" class="btn btn-success btn-sm">Start</button>
              <button data-action="sw-pause" data-id="${id}" class="btn btn-warning btn-sm">Pause</button>
              <button data-action="sw-reset" data-id="${id}" class="btn btn-secondary btn-sm">Reset</button>
              <button data-action="sw-delete" data-id="${id}" class="btn btn-danger btn-sm ms-auto">Delete</button>
            </div>
          </div>
        `;

        col.addEventListener('click', (ev) => {
          try {
            const btn = ev.target.closest('button[data-action]');
            if (!btn) return;
            const action = btn.getAttribute('data-action');
            const tid = Number(btn.getAttribute('data-id'));
            handleStopwatchAction(action, tid);
          } catch (err) {
            console.error("[UIManager] Stopwatch card click handler error:", err);
          }
        });

        return col;
      } catch (err) {
        console.error("[UIManager] renderStopwatchCard error:", err);
        return document.createElement('div');
      }
    }

  /**
   * Renders a countdown card element for the UI.
   * @param {number} id - Countdown ID.
   * @param {Countdown} cd - Countdown instance.
   * @returns {HTMLElement} Countdown card element.
   */
  function renderCountdownCard(id, cd) {
      try {
        const col = document.createElement('div');
        col.className = 'col-auto';
        col.innerHTML = `
          <div class="card timer p-3">
            <div class="d-flex justify-content-between align-items-start">
              <div>
                <h5 class="mb-1">${escapeHtml(cd.label)}</h5>
                <div class="small small-muted">Duration: ${formatTime(cd.durationMs)}</div>
              </div>
              <div class="small text-end small-muted">ID: ${id}</div>
            </div>

            <div class="my-3 text-center">
              <div id="cd-display-${id}" class="timer-display">${formatTime(cd.remaining)}</div>
            </div>

            <div class="d-flex gap-2 card-controls">
              <button data-action="cd-start" data-id="${id}" class="btn btn-success btn-sm">Start</button>
              <button data-action="cd-pause" data-id="${id}" class="btn btn-warning btn-sm">Pause</button>
              <button data-action="cd-reset" data-id="${id}" class="btn btn-secondary btn-sm">Reset</button>
              <button data-action="cd-delete" data-id="${id}" class="btn btn-danger btn-sm ms-auto">Delete</button>
            </div>
          </div>
        `;

        col.addEventListener('click', (ev) => {
          try {
            const btn = ev.target.closest('button[data-action]');
            if (!btn) return;
            const action = btn.getAttribute('data-action');
            const tid = Number(btn.getAttribute('data-id'));
            handleCountdownAction(action, tid);
          } catch (err) {
            console.error("[UIManager] Countdown card click handler error:", err);
          }
        });

        return col;
      } catch (err) {
        console.error("[UIManager] renderCountdownCard error:", err);
        return document.createElement('div');
      }
    }

    // ------------------- Actions -------------------
  /**
   * Handles stopwatch button actions (start, pause, reset, delete).
   * @param {string} action - Action type.
   * @param {number} id - Stopwatch ID.
   */
  function handleStopwatchAction(action, id) {
      try {
        const sw = stopwatches.get(id);
        if (!sw) {
          console.warn(`[UIManager] no stopwatch with id ${id}`);
          return;
        }
        switch (action) {
          case 'sw-start':
            sw.start();
            break;
          case 'sw-pause':
            sw.pause();
            break;
          case 'sw-reset':
            sw.reset();
            renderStopwatchTime(id, 0);
            break;
          case 'sw-delete':
            sw.pause();
            stopwatches.delete(id);
            removeCardById('sw-display-' + id);
            console.log(`[UIManager] Stopwatch ${id} deleted`);
            break;
          default:
            console.warn("[UIManager] unknown stopwatch action", action);
        }
      } catch (err) {
        console.error("[UIManager] handleStopwatchAction error:", err);
      }
    }

  /**
   * Handles countdown button actions (start, pause, reset, delete).
   * @param {string} action - Action type.
   * @param {number} id - Countdown ID.
   */
  function handleCountdownAction(action, id) {
      try {
        const cd = countdowns.get(id);
        if (!cd) {
          console.warn(`[UIManager] no countdown with id ${id}`);
          return;
        }
        switch (action) {
          case 'cd-start':
            cd.start();
            break;
          case 'cd-pause':
            cd.pause();
            break;
          case 'cd-reset':
            cd.reset();
            renderCountdownTime(id, cd.remaining);
            break;
          case 'cd-delete':
            cd.pause();
            countdowns.delete(id);
            removeCardById('cd-display-' + id);
            console.log(`[UIManager] Countdown ${id} deleted`);
            break;
          default:
            console.warn("[UIManager] unknown countdown action", action);
        }
      } catch (err) {
        console.error("[UIManager] handleCountdownAction error:", err);
      }
    }

    // ------------------- Render updates -------------------
  /**
   * Updates the stopwatch display with the current elapsed time.
   * @param {number} id - Stopwatch ID.
   * @param {number} elapsed - Elapsed time in ms.
   */
  function renderStopwatchTime(id, elapsed) {
      try {
        const elDisplay = document.getElementById(`sw-display-${id}`);
        if (!elDisplay) return;
        elDisplay.textContent = formatTime(elapsed);
      } catch (err) {
        console.error(`[UIManager] renderStopwatchTime (${id}) error:`, err);
      }
    }

  /**
   * Updates the countdown display with the current remaining time.
   * @param {number} id - Countdown ID.
   * @param {number} remaining - Remaining time in ms.
   */
  function renderCountdownTime(id, remaining) {
      try {
        const elDisplay = document.getElementById(`cd-display-${id}`);
        if (!elDisplay) return;
        elDisplay.textContent = formatTime(remaining);
        try {
          if (remaining <= 5000) {
            elDisplay.parentElement.classList.add('text-danger');
          } else {
            elDisplay.parentElement.classList.remove('text-danger');
          }
        } catch (inner) {
          // ignore
        }
      } catch (err) {
        console.error(`[UIManager] renderCountdownTime (${id}) error:`, err);
      }
    }

  /**
   * Removes a timer card from the UI by display element ID.
   * @param {string} displayId - Element ID of the timer display.
   */
  function removeCardById(displayId) {
      try {
        const elDisplay = document.getElementById(displayId);
        if (!elDisplay) return;
        let card = elDisplay.closest('.col-auto');
        if (card) card.remove();
      } catch (err) {
        console.error("[UIManager] removeCardById error:", err);
      }
    }

    // ------------------- Countdown finish handling -------------------
  /**
   * Handles countdown completion (shows toast, notification, plays sound).
   * @param {number} id - Countdown ID.
   */
  function handleCountdownFinish(id) {
      try {
        const cd = countdowns.get(id);
        const title = cd ? (cd.label || `Countdown #${id}`) : `Countdown #${id}`;
        console.log(`[UIManager] Countdown ${id} finished. Notifying user.`);

        // NEW: show success-styled toast (overlay top-right) for 5 seconds
        createSuccessToast(`${title} finished`, 5000);

        // Notification API attempt
        if ('Notification' in window && Notification.permission === 'granted') {
          try {
            new Notification(title, { body: `${title} reached zero.` });
          } catch (err) {
            console.error("[UIManager] Notification API error:", err);
          }
        }

        // play sound
        playAlertSound();
      } catch (err) {
        console.error("[UIManager] handleCountdownFinish error:", err);
      }
    }

    // ------------------- Notifications & Audio -------------------
  /**
   * Requests browser notification permission from the user.
   */
  function requestNotificationPermission() {
      try {
        if (!('Notification' in window)) {
          createSuccessToast("This browser does not support desktop notifications.", 3000);
          return;
        }
        Notification.requestPermission().then((perm) => {
          console.log("[UIManager] Notification permission:", perm);
          createSuccessToast(`Notifications: ${perm}`, 3000);
        }).catch((err) => {
          console.error("[UIManager] requestNotificationPermission error:", err);
        });
      } catch (err) {
        console.error("[UIManager] requestNotificationPermission outer error:", err);
      }
    }

    /**
     * createSuccessToast
     * Uses Bootstrap Toast component appended to #toast-container (overlay).
     * Toasts do not impact layout (they are position-fixed overlay).
     */
  /**
   * Shows a success toast overlay using Bootstrap Toast.
   * @param {string} message - Message to display.
   * @param {number} [delay=5000] - Duration in ms before auto-hide.
   * @returns {bootstrap.Toast|undefined} Toast instance.
   */
  function createSuccessToast(message, delay = 5000) {
      try {
        const container = el.toastContainer || document.getElementById('toast-container') || document.body;
        const toastEl = document.createElement('div');
        toastEl.className = 'toast align-items-center text-bg-success border-0';
        toastEl.setAttribute('role', 'alert');
        toastEl.setAttribute('aria-live', 'polite');
        toastEl.setAttribute('aria-atomic', 'true');
        toastEl.innerHTML = `
          <div class="d-flex">
            <div class="toast-body fw-semibold">${escapeHtml(message)}</div>
            <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>
          </div>
        `;
        container.appendChild(toastEl);
        // instantiate and show
        const toast = new bootstrap.Toast(toastEl, { autohide: true, delay: delay });
        toast.show();
        toastEl.addEventListener('hidden.bs.toast', () => {
          try { toastEl.remove(); } catch (e) { /* ignore */ }
        });
        return toast;
      } catch (err) {
        console.error("[UIManager] createSuccessToast error:", err);
      }
    }

    /**
     * WebAudio beep
     */
  /**
   * Plays a beep sound using WebAudio API.
   */
  function playAlertSound() {
      try {
        try {
          if (!audioContext) {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (AudioCtx) audioContext = new AudioCtx();
          }
          if (audioContext) {
            const durationSec = 0.45;
            const now = audioContext.currentTime;
            const osc = audioContext.createOscillator();
            const gain = audioContext.createGain();

            osc.type = 'sine';
            osc.frequency.setValueAtTime(880, now);

            gain.gain.setValueAtTime(0, now);
            gain.gain.linearRampToValueAtTime(0.9, now + 0.01);
            gain.gain.exponentialRampToValueAtTime(0.001, now + durationSec);

            osc.connect(gain);
            gain.connect(audioContext.destination);

            osc.start(now);
            osc.stop(now + durationSec + 0.02);

            osc.onended = () => {
              try { osc.disconnect?.(); gain.disconnect?.(); } catch (err) { /* ignore */ }
            };

            return;
          }
        } catch (webaudioErr) {
          console.warn("[UIManager] WebAudio failed:", webaudioErr);
        }
        console.info("[UIManager] No audio available to play.");
      } catch (err) {
        console.error("[UIManager] playAlertSound error:", err);
      }
    }

    // ------------------- Helpers -------------------
  /**
   * Escapes HTML special characters for safe rendering.
   * @param {string} str - Input string.
   * @returns {string} Escaped string.
   */
  function escapeHtml(str) {
      if (!str) return '';
      return String(str)
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;')
        .replaceAll("'", '&#39;');
    }

    // ------------------- Public API -------------------
    return {
      init,
      createStopwatch,
      createCountdown,
    };
  })();

  // --------------------------- App bootstrap ---------------------------
  try {
    UIManager.init();
    console.log("[App] initialized (UIManager)");
  } catch (err) {
    console.error("[App] bootstrap error:", err);
  }
})();
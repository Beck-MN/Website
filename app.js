/* ==========================================================================
   BECK OS XP — Vanilla JS OS Shell, Winamp Synth, IE6 Nav, CMD.EXE & Lightbox
   Zero dependencies, progressive enhancement
   ========================================================================== */

(() => {
  const html = document.documentElement;
  const THEMES = ["bliss", "luna", "bliss84", "crt86"];
  let sfxEnabled = true;
  let audioCtx = null;

  /* ---------- Web Audio Helper (Retro Blips & Winamp 80s Synth) ---------- */
  const ensureAudio = () => {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    if (!audioCtx) audioCtx = new Ctx();
    if (audioCtx.state === "suspended") audioCtx.resume();
    return audioCtx;
  };

  const playTone = (freq, duration = 0.06, type = "square", gainPeak = 0.04) => {
    if (!sfxEnabled) return;
    const ctx = ensureAudio();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(gainPeak, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  };

  const playClick = () => playTone(760, 0.035, "triangle", 0.03);
  const playOpenChime = () => {
    playTone(523.25, 0.09, "triangle", 0.035);
    setTimeout(() => playTone(659.25, 0.12, "triangle", 0.035), 65);
  };

  /* ---------- Theme & CRT Scanlines ---------- */
  const themeRadios = [...document.querySelectorAll('input[name="desktop-theme"]')];
  const optScanlines = document.getElementById("opt-scanlines");
  const optSfx = document.getElementById("opt-sfx");
  const trayCrt = document.getElementById("tray-crt");
  const traySfx = document.getElementById("tray-sfx");
  const trayTheme = document.getElementById("tray-theme");

  const setTheme = (theme) => {
    const valid = THEMES.includes(theme) ? theme : "bliss";
    html.dataset.theme = valid;
    themeRadios.forEach((r) => {
      r.checked = r.value === valid;
    });
    try {
      localStorage.setItem("beck-xp-theme-v3", valid);
    } catch {}
    setStatus(`Theme switched to ${valid.toUpperCase()}`);
  };

  const setScanlines = (enabled) => {
    html.classList.toggle("crt-on", enabled);
    if (optScanlines) optScanlines.checked = enabled;
    if (trayCrt) trayCrt.setAttribute("aria-pressed", String(enabled));
    try {
      localStorage.setItem("beck-xp-crt", enabled ? "1" : "0");
    } catch {}
  };

  const setSfx = (enabled) => {
    sfxEnabled = enabled;
    if (optSfx) optSfx.checked = enabled;
    if (traySfx) {
      traySfx.setAttribute("aria-pressed", String(enabled));
      traySfx.style.opacity = enabled ? "1" : "0.48";
    }
  };

  try {
    const savedTheme = localStorage.getItem("beck-xp-theme-v3");
    if (savedTheme) setTheme(savedTheme);
    if (localStorage.getItem("beck-xp-crt") === "1") setScanlines(true);
  } catch {}

  themeRadios.forEach((radio) => {
    radio.addEventListener("change", () => {
      playClick();
      setTheme(radio.value);
    });
  });

  optScanlines?.addEventListener("change", () => {
    playClick();
    setScanlines(optScanlines.checked);
  });

  optSfx?.addEventListener("change", () => {
    setSfx(optSfx.checked);
    if (sfxEnabled) playClick();
  });

  trayCrt?.addEventListener("click", () => {
    playClick();
    setScanlines(!html.classList.contains("crt-on"));
  });

  traySfx?.addEventListener("click", () => {
    setSfx(!sfxEnabled);
    if (sfxEnabled) playClick();
  });

  trayTheme?.addEventListener("click", () => {
    playClick();
    const cur = THEMES.indexOf(html.dataset.theme || "bliss");
    setTheme(THEMES[(cur + 1) % THEMES.length]);
  });

  document.querySelectorAll("[data-toggle-scanlines]").forEach((btn) => {
    btn.addEventListener("click", () => {
      playClick();
      setScanlines(!html.classList.contains("crt-on"));
    });
  });

  /* ---------- Live System Tray Clock ---------- */
  const trayClock = document.getElementById("tray-clock");
  const updateClock = () => {
    if (!trayClock) return;
    const now = new Date();
    trayClock.textContent = now.toLocaleTimeString([], {
      hour: "numeric",
      minute: "2-digit",
    });
  };
  updateClock();
  setInterval(updateClock, 15000);

  /* ---------- Retro Visitor Hit Counter ---------- */
  const hitCounterEl = document.getElementById("hit-counter");
  if (hitCounterEl) {
    let count = 4819;
    try {
      const stored = parseInt(localStorage.getItem("beck-xp-hits") || "4818", 10);
      count = Number.isFinite(stored) ? stored + 1 : 4819;
      localStorage.setItem("beck-xp-hits", String(count));
    } catch {}
    hitCounterEl.textContent = String(count).padStart(6, "0");
  }

  /* ---------- IE6 Status Bar & Throbber ---------- */
  const statusMsg = document.getElementById("ie-status-msg");
  const throbber = document.getElementById("ie-throbber");
  const progressFill = document.getElementById("ie-progress-fill");
  let loadTimer = null;

  function setStatus(text) {
    if (statusMsg) statusMsg.textContent = text;
  }

  const triggerFakeLoad = (label = "Done — Welcome in! :D") => {
    if (!throbber || !progressFill) return;
    clearTimeout(loadTimer);
    throbber.classList.add("is-spinning");
    progressFill.style.width = "22%";
    setStatus("Opening page...");
    requestAnimationFrame(() => {
      progressFill.style.width = "82%";
    });
    loadTimer = setTimeout(() => {
      progressFill.style.width = "100%";
      throbber.classList.remove("is-spinning");
      setStatus(`✔ ${label}`);
    }, 360);
  };

  // Show hovered link URL in IE6 status bar
  document.querySelectorAll(".oldweb-page a, .xp-sidebar a").forEach((link) => {
    link.addEventListener("mouseenter", () => setStatus(link.href));
    link.addEventListener("mouseleave", () => setStatus("✔ Done — Welcome in! :D"));
  });

  /* ---------- Start Menu ---------- */
  const startBtn = document.getElementById("start-btn");
  const startMenu = document.getElementById("start-menu");

  const closeStartMenu = () => {
    if (!startMenu || startMenu.hidden) return;
    startMenu.hidden = true;
    startBtn?.setAttribute("aria-expanded", "false");
  };

  startBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    playClick();
    const opening = startMenu.hidden;
    startMenu.hidden = !opening;
    startBtn.setAttribute("aria-expanded", String(opening));
  });

  document.addEventListener("click", (e) => {
    if (startMenu && !startMenu.hidden && !startMenu.contains(e.target) && e.target !== startBtn) {
      closeStartMenu();
    }
  });

  /* ---------- Window Manager (Focus, Open, Minimize, Maximize, Drag) ---------- */
  let topZ = 90;
  const taskbarTabs = [...document.querySelectorAll("[data-taskbar-target]")];

  const syncTaskbar = (activeId) => {
    taskbarTabs.forEach((tab) => {
      const targetId = tab.dataset.taskbarTarget;
      const win = document.getElementById(targetId);
      if (!win) return;
      const isFloating = win.classList.contains("floating-window");
      if (isFloating) {
        tab.hidden = win.hidden && !win.dataset.minimized;
      }
      tab.classList.toggle("is-active", targetId === activeId && !win.hidden);
    });
  };

  const focusWindow = (id) => {
    const win = document.getElementById(id);
    if (!win) return;
    win.hidden = false;
    delete win.dataset.minimized;
    if (win.classList.contains("floating-window")) {
      topZ += 1;
      win.style.zIndex = String(topZ);
    }
    syncTaskbar(id);
  };

  const openWindow = (id) => {
    closeStartMenu();
    playOpenChime();
    focusWindow(id);
    if (id === "win-cmd") {
      setTimeout(() => document.getElementById("cmd-input")?.focus(), 40);
    }
  };

  const closeWindow = (id) => {
    const win = document.getElementById(id);
    if (!win) return;
    playClick();
    win.hidden = true;
    delete win.dataset.minimized;
    syncTaskbar("win-ie");
  };

  const minimizeWindow = (id) => {
    const win = document.getElementById(id);
    if (!win) return;
    playClick();
    win.hidden = true;
    win.dataset.minimized = "1";
    syncTaskbar("");
  };

  document.querySelectorAll("[data-open-window]").forEach((el) => {
    el.addEventListener("click", () => openWindow(el.dataset.openWindow));
  });

  document.querySelectorAll("[data-close-window]").forEach((el) => {
    el.addEventListener("click", () => closeWindow(el.dataset.closeWindow));
  });

  document.querySelectorAll("[data-minimize]").forEach((el) => {
    el.addEventListener("click", () => minimizeWindow(el.dataset.minimize));
  });

  document.querySelectorAll("[data-maximize]").forEach((el) => {
    el.addEventListener("click", () => {
      playClick();
      const win = document.getElementById(el.dataset.maximize);
      win?.classList.toggle("is-maximized");
    });
  });

  taskbarTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const id = tab.dataset.taskbarTarget;
      const win = document.getElementById(id);
      if (!win) return;
      playClick();
      if (!win.hidden && tab.classList.contains("is-active")) {
        minimizeWindow(id);
      } else {
        focusWindow(id);
      }
    });
  });

  // Draggable floating windows via titlebar
  document.querySelectorAll(".floating-window .xp-titlebar").forEach((bar) => {
    const win = bar.closest(".floating-window");
    if (!win) return;
    let dragging = false;
    let offsetX = 0;
    let offsetY = 0;

    bar.addEventListener("pointerdown", (e) => {
      if (e.target.closest("button")) return;
      focusWindow(win.id);
      const rect = win.getBoundingClientRect();
      win.classList.add("is-dragged");
      win.style.left = `${rect.left}px`;
      win.style.top = `${rect.top}px`;
      dragging = true;
      offsetX = e.clientX - rect.left;
      offsetY = e.clientY - rect.top;
      bar.setPointerCapture(e.pointerId);
    });

    bar.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const x = Math.max(4, Math.min(window.innerWidth - 120, e.clientX - offsetX));
      const y = Math.max(4, Math.min(window.innerHeight - 80, e.clientY - offsetY));
      win.style.left = `${x}px`;
      win.style.top = `${y}px`;
    });

    bar.addEventListener("pointerup", () => {
      dragging = false;
    });
  });

  /* ---------- IE6 Navigation History, Address Bar & Sidebar Toggle ---------- */
  const addressInput = document.getElementById("ie-address-input");
  const addressForm = document.getElementById("ie-address-form");
  const btnBack = document.getElementById("ie-back");
  const btnForward = document.getElementById("ie-forward");
  const btnRefresh = document.getElementById("ie-refresh");
  const sidebarToggle = document.getElementById("sidebar-toggle");
  const xpSidebar = document.getElementById("xp-sidebar");
  const navLinks = [...document.querySelectorAll(".xp-nav-list a")];

  const historyStack = ["#intro"];
  let historyIndex = 0;

  const updateNavButtons = () => {
    if (btnBack) btnBack.disabled = historyIndex <= 0;
    if (btnForward) btnForward.disabled = historyIndex >= historyStack.length - 1;
  };

  const navigateToHash = (hash, push = true) => {
    const clean = hash.startsWith("#") ? hash : `#${hash}`;
    const target = document.querySelector(clean);
    focusWindow("win-ie");
    closeStartMenu();
    if (addressInput) {
      addressInput.value = `http://www.beckchristensen.dev/~beck/${clean}`;
    }
    if (push && historyStack[historyIndex] !== clean) {
      historyStack.splice(historyIndex + 1);
      historyStack.push(clean);
      historyIndex = historyStack.length - 1;
    }
    updateNavButtons();
    navLinks.forEach((a) => a.classList.toggle("is-current", a.getAttribute("href") === clean));
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      triggerFakeLoad(`Loaded ${clean}`);
    }
  };

  document.querySelectorAll("[data-jump]").forEach((el) => {
    el.addEventListener("click", (e) => {
      const hash = el.dataset.jump;
      if (!hash) return;
      e.preventDefault();
      playClick();
      navigateToHash(hash, true);
      if (xpSidebar?.classList.contains("is-open")) {
        xpSidebar.classList.remove("is-open");
        sidebarToggle?.setAttribute("aria-expanded", "false");
      }
    });
  });

  btnBack?.addEventListener("click", () => {
    if (historyIndex > 0) {
      playClick();
      historyIndex -= 1;
      navigateToHash(historyStack[historyIndex], false);
    }
  });

  btnForward?.addEventListener("click", () => {
    if (historyIndex < historyStack.length - 1) {
      playClick();
      historyIndex += 1;
      navigateToHash(historyStack[historyIndex], false);
    }
  });

  btnRefresh?.addEventListener("click", () => {
    playClick();
    triggerFakeLoad("Refreshed beckchristensen.dev");
  });

  addressForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    playClick();
    const val = (addressInput?.value || "").trim().toLowerCase();
    const hashMatch = val.match(/#[a-z]+/);
    if (hashMatch) {
      navigateToHash(hashMatch[0], true);
    } else if (val.includes("cmd")) {
      openWindow("win-cmd");
    } else {
      navigateToHash("#intro", true);
    }
  });

  sidebarToggle?.addEventListener("click", () => {
    playClick();
    const open = xpSidebar.classList.toggle("is-open");
    sidebarToggle.setAttribute("aria-expanded", String(open));
  });

  // Focus Winamp deck helper
  document.querySelectorAll('[data-action="focus-winamp"]').forEach((btn) => {
    btn.addEventListener("click", () => {
      playClick();
      focusWindow("win-ie");
      closeStartMenu();
      xpSidebar?.classList.add("is-open");
      sidebarToggle?.setAttribute("aria-expanded", "true");
      const deck = document.getElementById("winamp-deck");
      if (deck) {
        deck.scrollIntoView({ behavior: "smooth", block: "center" });
        deck.classList.add("is-pulsing");
        setTimeout(() => deck.classList.remove("is-pulsing"), 1400);
      }
    });
  });

  // Copy email from Edit menu
  document.querySelectorAll("[data-copy-email]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      playClick();
      try {
        await navigator.clipboard.writeText("beck.christensen@gmail.com");
        setStatus("✔ Copied beck.christensen@gmail.com to clipboard!");
      } catch {
        setStatus("Email: beck.christensen@gmail.com");
      }
    });
  });

  /* ---------- Accessible Polaris-Compliant Experience Tabs ---------- */
  const expTabs = [...document.querySelectorAll(".xp-tab")];
  const activateTab = (tab, moveFocus = false) => {
    if (!tab) return;
    expTabs.forEach((btn) => {
      const active = btn === tab;
      btn.setAttribute("aria-selected", String(active));
      btn.tabIndex = active ? 0 : -1;
      const panel = document.getElementById(btn.getAttribute("aria-controls"));
      if (panel) panel.hidden = !active;
    });
    if (moveFocus) tab.focus();
  };

  expTabs.forEach((tab, i) => {
    tab.addEventListener("click", () => {
      playClick();
      activateTab(tab);
    });
    tab.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        activateTab(expTabs[(i + 1) % expTabs.length], true);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        activateTab(expTabs[(i - 1 + expTabs.length) % expTabs.length], true);
      } else if (e.key === "Home") {
        e.preventDefault();
        activateTab(expTabs[0], true);
      } else if (e.key === "End") {
        e.preventDefault();
        activateTab(expTabs[expTabs.length - 1], true);
      }
    });
  });

  document.querySelectorAll("[data-open-tab]").forEach((el) => {
    el.addEventListener("click", () => {
      activateTab(document.getElementById(el.dataset.openTab));
    });
  });

  /* ---------- Winamp 2.91 Classic 80s Web Audio Synth Deck ---------- */
  const winampDeck = document.getElementById("winamp-deck");
  const winampTime = document.getElementById("winamp-time");
  const winampLed = document.getElementById("winamp-led");
  const winampTitle = document.getElementById("winamp-track-title");
  const waPlay = document.getElementById("wa-play");
  const waPause = document.getElementById("wa-pause");
  const waStop = document.getElementById("wa-stop");
  const waPrev = document.getElementById("wa-prev");
  const waNext = document.getElementById("wa-next");

  const TRACKS = [
    {
      title: "1. Talking_Heads_83_Synth.mid",
      tempoMs: 260,
      wave: "triangle",
      notes: [293.66, 329.63, 392.0, 440.0, 392.0, 329.63, 293.66, 220.0],
    },
    {
      title: "2. KVSC_88.1_FM_Night_Mix.mid",
      tempoMs: 320,
      wave: "sine",
      notes: [261.63, 329.63, 392.0, 493.88, 440.0, 392.0, 329.63, 293.66],
    },
    {
      title: "3. WinXP_Bliss_Chime.mid",
      tempoMs: 420,
      wave: "sine",
      notes: [311.13, 392.0, 466.16, 622.25, 587.33, 466.16, 392.0, 311.13],
    },
  ];

  let trackIdx = 0;
  let stepIdx = 0;
  let elapsedSec = 0;
  let synthTimer = null;
  let secTimer = null;
  let isPlaying = false;

  const renderWinampTrack = () => {
    if (winampTitle) winampTitle.textContent = TRACKS[trackIdx].title;
    if (winampTime) {
      const m = String(Math.floor(elapsedSec / 60)).padStart(2, "0");
      const s = String(elapsedSec % 60).padStart(2, "0");
      winampTime.textContent = `${m}:${s}`;
    }
  };

  const stopSynthTimers = () => {
    clearInterval(synthTimer);
    clearInterval(secTimer);
    synthTimer = null;
    secTimer = null;
    isPlaying = false;
    winampDeck?.classList.remove("is-playing");
    waPlay?.classList.remove("is-on");
  };

  const startTrack = () => {
    const ctx = ensureAudio();
    stopSynthTimers();
    isPlaying = true;
    winampDeck?.classList.add("is-playing");
    waPlay?.classList.add("is-on");
    if (winampLed) winampLed.textContent = "PLAY";

    const track = TRACKS[trackIdx];
    const playStep = () => {
      if (!ctx) return;
      const freq = track.notes[stepIdx % track.notes.length];
      stepIdx += 1;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = track.wave;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(0.032, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + track.tempoMs / 900);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + track.tempoMs / 850);
    };

    playStep();
    synthTimer = setInterval(playStep, track.tempoMs);
    secTimer = setInterval(() => {
      elapsedSec += 1;
      renderWinampTrack();
    }, 1000);
    setStatus(`♫ Winamp playing: ${track.title}`);
  };

  waPlay?.addEventListener("click", startTrack);
  waPause?.addEventListener("click", () => {
    stopSynthTimers();
    if (winampLed) winampLed.textContent = "PAUSE";
  });
  waStop?.addEventListener("click", () => {
    stopSynthTimers();
    elapsedSec = 0;
    stepIdx = 0;
    renderWinampTrack();
    if (winampLed) winampLed.textContent = "STOP";
  });
  waPrev?.addEventListener("click", () => {
    trackIdx = (trackIdx - 1 + TRACKS.length) % TRACKS.length;
    elapsedSec = 0;
    stepIdx = 0;
    renderWinampTrack();
    if (isPlaying) startTrack();
    else playClick();
  });
  waNext?.addEventListener("click", () => {
    trackIdx = (trackIdx + 1) % TRACKS.length;
    elapsedSec = 0;
    stepIdx = 0;
    renderWinampTrack();
    if (isPlaying) startTrack();
    else playClick();
  });
  renderWinampTrack();

  /* ---------- Interactive 80s CRT Command Prompt (CMD.EXE) ---------- */
  const cmdForm = document.getElementById("cmd-form");
  const cmdInput = document.getElementById("cmd-input");
  const cmdOutput = document.getElementById("cmd-output");

  const appendCmd = (text, cls = "") => {
    if (!cmdOutput) return;
    const p = document.createElement("p");
    if (cls) p.className = cls;
    p.textContent = text;
    cmdOutput.appendChild(p);
    cmdOutput.scrollTop = cmdOutput.scrollHeight;
  };

  const appendNeofetch = () => {
    if (!cmdOutput) return;
    const theme = html.dataset.theme || "bliss";
    const crt = html.classList.contains("crt-on") ? "CRT ON" : "60Hz CRT";
    const rows = [
      ["      .---------.      ", { head: "beck@BLISS-XP-84" }],
      ["    .'           '.    ", { head: "----------------" }],
      ["   /   .-------.   \\   ", { key: "OS:", val: "Beck OS XP Pro (SP 1984)" }],
      ["  |   /         \\   |  ", { key: "Host:", val: "Gateway 2000 CowBox DX2" }],
      ["  |  '           '  |  ", { key: "Kernel:", val: "4.86-kvsc-hxc-generic" }],
      ["  |                 |  ", { key: "Uptime:", val: "42 yrs, 88 mins" }],
      ["  |    (o)   (o)    |  ", { key: "Packages:", val: "881 (winamp), 0 (react)" }],
      ["  |                 |  ", { key: "Shell:", val: "BECK-DOS 6.22 / CMD.EXE" }],
      ["   \\               /   ", { key: "Display:", val: `1024x768 @ ${crt}` }],
      ["    '.           .'    ", { key: "DE:", val: `XP Luna (${theme})` }],
      ["      '---------'      ", { key: "CPU:", val: "Pentium 88.1MHz (1) @ 1.98GHz" }],
      ["                       ", { key: "GPU:", val: "3dfx Voodoo3 3000 AGP (16MB)" }],
      ["                       ", { key: "Memory:", val: "48MB / 64MB SDRAM" }],
      ["                       ", { swatches: ["#0b5ce6", "#007b7a", "#3da64e", "#f59b23", "#ffe066", "#d67fd6", "#4cc9c0", "#faf8f2"] }],
    ];

    const pre = document.createElement("pre");
    pre.className = "cmd-neofetch";

    rows.forEach(([art, info], i) => {
      const artSpan = document.createElement("span");
      artSpan.className = "nf-art";
      artSpan.textContent = `${art}  `;
      pre.appendChild(artSpan);

      if (info.head) {
        const h = document.createElement("span");
        h.className = "nf-head";
        h.textContent = info.head;
        pre.appendChild(h);
      } else if (info.key) {
        const k = document.createElement("span");
        k.className = "nf-key";
        k.textContent = `${info.key.padEnd(10, " ")} `;
        const v = document.createElement("span");
        v.className = "nf-val";
        v.textContent = info.val;
        pre.append(k, v);
      } else if (info.swatches) {
        const wrap = document.createElement("span");
        wrap.className = "nf-swatches";
        info.swatches.forEach((hex) => {
          const sq = document.createElement("span");
          sq.className = "nf-swatch";
          sq.style.background = hex;
          wrap.appendChild(sq);
        });
        pre.appendChild(wrap);
      }

      if (i < rows.length - 1) pre.appendChild(document.createTextNode("\n"));
    });

    cmdOutput.appendChild(pre);
    cmdOutput.scrollTop = cmdOutput.scrollHeight;
  };

  const COMMANDS = {
    help: () =>
      [
        "AVAILABLE COMMANDS:",
        "  neofetch    - System specs & upside-down smiley art",
        "  whoami      - About Charles Beck Christensen",
        "  experience  - Career summary (SWE + Audio)",
        "  projects    - List shipped builds & releases",
        "  stack       - Languages, backend, infra, audio",
        "  kvsc        - KVSC 88.1 FM radio & audio info",
        "  byrne       - 1983 Talking Heads wisdom",
        "  theme <id>  - Switch theme: bliss | luna | bliss84 | crt86",
        "  scanlines   - Toggle CRT scanline overlay",
        "  winamp      - Start/stop 80s synth deck",
        "  clear       - Clear terminal screen",
        "  exit        - Close CMD.EXE",
      ].join("\n"),
    whoami: () =>
      "Charles Beck Christensen — Software Engineer @ Cluster Software (a16z-backed).\nB.S.E. Software Engineering, St. Cloud State University (2026).\nMinneapolis, MN <-> New York, NY. Bilingual: English & French.",
    ls: () => "INTRO.HTM   EXPERIENCE.SYS   PROJECTS/   SKILLS.CPL   EDUCATION.TXT   MY_PICTURES/   RESUME.PDF",
    dir: () => "Volume in drive C is BECK_OS_XP\nINTRO.HTM  EXPERIENCE.SYS  PROJECTS/  SKILLS.CPL  EDUCATION.TXT  RESUME.PDF",
    experience: () =>
      "SWE: Cluster Software (Sep 2026–Present) | refine. (Summer 2025)\nAUDIO: Mount Olivet AV Tech | First Avenue Event Ops | KVSC 88.1 FM (2024–2026) | SCSU Hockey Video",
    projects: () =>
      "1. PEAK Health Nepal Web Platform (peakhealthnepal.org)\n2. Long Distance Thought Journal (janehasacomplaint.com)\n3. Minecraft Farlands Speedrun Tracker (farlands.cc)\n4. KVSC Spotify Playlist Generator (Python/Streamlit)\n5. Monday Night Live Season 34 CD (Bandcamp)",
    stack: () =>
      "Go · TypeScript · Python · PostgreSQL · gRPC · React · Node.js · MongoDB · Redis · Docker · Kubernetes · Pro Tools",
    kvsc: () =>
      "KVSC 88.1 FM — Your Sound Alternative (St. Cloud, MN)\nFormer Music Director, Monday Night Live Lead Audio Engineer, & Host of The Moshpit / Indie Brunch.",
    byrne: () =>
      '"Home is where I want to be / Pick me up and turn me round..." — Talking Heads, This Must Be The Place (1983)',
  };

  cmdForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const raw = (cmdInput?.value || "").trim();
    if (!raw) return;
    playClick();
    appendCmd(`C:\\BECK> ${raw}`, "cmd-line-user");
    cmdInput.value = "";

    const [cmd, arg] = raw.toLowerCase().split(/\s+/);
    if (cmd === "neofetch" || cmd === "fastfetch") {
      appendNeofetch();
    } else if (cmd === "clear" || cmd === "cls") {
      cmdOutput.innerHTML = "";
    } else if (cmd === "exit") {
      closeWindow("win-cmd");
    } else if (cmd === "scanlines") {
      const next = !html.classList.contains("crt-on");
      setScanlines(next);
      appendCmd(`CRT scanlines: ${next ? "ON" : "OFF"}`);
    } else if (cmd === "theme") {
      if (arg && THEMES.includes(arg)) {
        setTheme(arg);
        appendCmd(`Desktop theme set to: ${arg}`);
      } else {
        appendCmd("Usage: theme bliss | theme luna | theme bliss84 | theme crt86");
      }
    } else if (cmd === "winamp") {
      if (isPlaying) {
        waStop?.click();
        appendCmd("Winamp stopped.");
      } else {
        startTrack();
        appendCmd(`Winamp playing: ${TRACKS[trackIdx].title}`);
      }
    } else if (COMMANDS[cmd]) {
      appendCmd(COMMANDS[cmd]());
    } else {
      appendCmd(`'${raw}' is not recognized. Type 'help' for commands.`, "cmd-line-err");
    }
  });

  /* ---------- Interactive Local Guestbook ---------- */
  const gbForm = document.getElementById("guestbook-form");
  const gbList = document.getElementById("guestbook-list");
  const gbCount = document.getElementById("guestbook-count");

  const DEFAULT_ENTRIES = [
    {
      name: "webmaster_beck",
      mood: ":D",
      msg: "Welcome in! :D Feel free to mess with Winamp, CMD.EXE, or switch desktop themes in Display Properties.",
      date: "1984/2026",
    },
    {
      name: "kvsc_88_1_bot",
      mood: "♫",
      msg: "Now spinning on the studio console: Monday Night Live Season 34 + HxC.",
      date: "ON AIR",
    },
  ];

  const loadGuestbook = () => {
    try {
      const raw = localStorage.getItem("beck-xp-guestbook");
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length) return parsed;
      }
    } catch {}
    return DEFAULT_ENTRIES;
  };

  let entries = loadGuestbook();

  const renderGuestbook = () => {
    if (!gbList) return;
    gbList.innerHTML = "";
    entries.forEach((item) => {
      const li = document.createElement("li");
      li.className = "guestbook-entry";
      const meta = document.createElement("div");
      meta.className = "guestbook-entry-meta";
      const who = document.createElement("span");
      who.textContent = `${item.name} [${item.mood}]`;
      const when = document.createElement("span");
      when.textContent = item.date;
      meta.append(who, when);
      const body = document.createElement("p");
      body.textContent = item.msg;
      li.append(meta, body);
      gbList.appendChild(li);
    });
    if (gbCount) {
      gbCount.textContent = `${entries.length} ${entries.length === 1 ? "entry" : "entries"}`;
    }
  };

  gbForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const nameEl = document.getElementById("gb-name");
    const moodEl = document.getElementById("gb-mood");
    const msgEl = document.getElementById("gb-msg");
    const name = (nameEl?.value || "").trim();
    const msg = (msgEl?.value || "").trim();
    if (!name || !msg) return;
    playOpenChime();
    entries = [
      {
        name,
        mood: moodEl?.value || ":D",
        msg,
        date: new Date().toLocaleDateString(),
      },
      ...entries,
    ].slice(0, 20);
    try {
      localStorage.setItem("beck-xp-guestbook", JSON.stringify(entries));
    } catch {}
    renderGuestbook();
    if (msgEl) msgEl.value = "";
    setStatus(`✔ Signed guestbook as ${name}!`);
  });

  renderGuestbook();

  /* ---------- Retro Webring ---------- */
  const WEBRING = [
    { label: "KVSC 88.1 FM — Your Sound Alternative", url: "https://kvsc.org" },
    { label: "Monday Night Live Season 34 (Bandcamp)", url: "https://kvsc.bandcamp.com/album/monday-night-live-season-34" },
    { label: "Listening: HxC (YouTube)", url: "https://youtu.be/jOB3IYBcJEE" },
    { label: "PEAK Health Nepal Capstone", url: "https://peakhealthnepal.org" },
    { label: "Minecraft Farlands Speedrun Tracker", url: "https://farlands.cc" },
    { label: "Beck's GitHub (Beck-MN)", url: "https://github.com/Beck-MN" },
  ];
  let wrIdx = 0;
  const wrCurrent = document.getElementById("wr-current");
  const updateWebring = () => {
    if (!wrCurrent) return;
    const node = WEBRING[wrIdx];
    wrCurrent.textContent = `Featured Node: ${node.label}`;
    wrCurrent.href = node.url;
  };
  document.getElementById("wr-prev")?.addEventListener("click", () => {
    playClick();
    wrIdx = (wrIdx - 1 + WEBRING.length) % WEBRING.length;
    updateWebring();
  });
  document.getElementById("wr-next")?.addEventListener("click", () => {
    playClick();
    wrIdx = (wrIdx + 1) % WEBRING.length;
    updateWebring();
  });
  document.getElementById("wr-random")?.addEventListener("click", () => {
    playClick();
    wrIdx = (wrIdx + 1 + Math.floor(Math.random() * (WEBRING.length - 1))) % WEBRING.length;
    updateWebring();
  });

  /* ---------- Recycle Bin & Power Off Easter Eggs ---------- */
  const emptyRecycleBtn = document.getElementById("empty-recycle-btn");
  const recycleList = document.getElementById("recycle-list");
  emptyRecycleBtn?.addEventListener("click", () => {
    playOpenChime();
    if (recycleList) {
      recycleList.innerHTML = "<li><span>✨</span> Recycle Bin is spotless. Zero buzzwords remaining.</li>";
    }
    emptyRecycleBtn.disabled = true;
    setStatus("✔ Emptied Recycle Bin");
  });

  const powerScreen = document.getElementById("power-screen");
  document.getElementById("btn-shutdown")?.addEventListener("click", () => {
    closeStartMenu();
    playTone(392, 0.14, "sine", 0.04);
    setTimeout(() => playTone(261.63, 0.22, "sine", 0.04), 120);
    if (powerScreen) powerScreen.hidden = false;
  });
  document.getElementById("btn-reboot")?.addEventListener("click", () => {
    playOpenChime();
    if (powerScreen) powerScreen.hidden = true;
    focusWindow("win-ie");
    triggerFakeLoad("Beck OS XP rebooted!");
  });

  /* ---------- Windows Picture & Fax Viewer Lightbox ---------- */
  const lightbox = document.getElementById("lightbox");
  const lightboxStage = document.getElementById("lightbox-stage");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxOpen = document.getElementById("lightbox-open");
  const triggers = [...document.querySelectorAll(".media-trigger")];
  let lbIndex = 0;

  const showLightboxAt = (idx) => {
    lbIndex = (idx + triggers.length) % triggers.length;
    const btn = triggers[lbIndex];
    const src = btn.dataset.full;
    const caption = btn.dataset.caption || "Picture Viewer";
    const alt = btn.querySelector("img")?.alt || caption;
    if (lightboxStage) {
      lightboxStage.innerHTML = "";
      const img = document.createElement("img");
      img.src = src;
      img.alt = alt;
      lightboxStage.appendChild(img);
    }
    if (lightboxCaption) lightboxCaption.textContent = `${caption} — Picture Viewer`;
    if (lightboxOpen) lightboxOpen.href = src;
  };

  triggers.forEach((btn, idx) => {
    btn.addEventListener("click", () => {
      playClick();
      showLightboxAt(idx);
      lightbox?.showModal?.();
    });
  });

  document.getElementById("lightbox-prev")?.addEventListener("click", () => {
    playClick();
    showLightboxAt(lbIndex - 1);
  });
  document.getElementById("lightbox-next")?.addEventListener("click", () => {
    playClick();
    showLightboxAt(lbIndex + 1);
  });
  document.getElementById("lightbox-close")?.addEventListener("click", () => {
    playClick();
    lightbox?.close?.();
  });
  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) lightbox.close();
  });

  /* ---------- Global Keyboard Shortcuts ---------- */
  document.addEventListener("keydown", (e) => {
    if (lightbox?.open) {
      if (e.key === "ArrowLeft") showLightboxAt(lbIndex - 1);
      if (e.key === "ArrowRight") showLightboxAt(lbIndex + 1);
      return;
    }
    if (e.key === "Escape") {
      closeStartMenu();
      const openFloating = [...document.querySelectorAll(".floating-window:not([hidden])")];
      if (openFloating.length) {
        closeWindow(openFloating[openFloating.length - 1].id);
      }
    }
  });
})();

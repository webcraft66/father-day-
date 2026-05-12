(function () {
  const envelopeShell = document.getElementById('envelopeShell');
  const typewriterText = document.getElementById('typewriterText');
  const cursor = document.getElementById('typewriterText') ? null : null;
  const revealPill = document.getElementById('revealPill');
  const steps = Array.from(document.querySelectorAll('#steps .step'));
  const surpriseToast = document.getElementById('surpriseToast');
  const replayBtn = document.getElementById('replayBtn');

  const fatherName = document.getElementById('fatherName');
  const senderName = document.getElementById('senderName');

  // Content (editable)
  const sayri =
    "पापा, आपकी दुआओं में मेरी हर जीत छुपी है—" +
    "\nआपके होने से ही मेरा दिल शांत और मजबूत रहता है।";

  const story =
    "जब भी मैं गिरा, आपने मुझे उठाया—" +
    "और कभी शब्दों से नहीं, अपने काम से समझाया कि प्यार कैसे निभाते हैं।" +
    "\nआपकी हँसी मेरी दुनिया की रोशनी है।";

  const gratitude =
    "आज मैं सिर्फ ‘Happy Father’s Day’ नहीं कह रहा…" +
    "\nमैं ये कहना चाहता हूँ—Thank you Papa, you are my shield, my hope, my home.";

  const fullText = {
    1: sayri,
    2: sayri + "\n\n" + story,
    3: sayri + "\n\n" + story + "\n\n" + gratitude
  };

  let opened = false;
  let stepIndex = 0;
  let typingTimer = null;
  let currentChar = 0;

  function clearTyping() {
    if (typingTimer) clearInterval(typingTimer);
    typingTimer = null;
    currentChar = 0;
    typewriterText.textContent = '';
  }

  function typeText(text, done) {
    clearInterval(typingTimer);
    typewriterText.textContent = '';
    currentChar = 0;

    const speed = 14; // ms per char
    typingTimer = setInterval(() => {
      currentChar++;
      typewriterText.textContent = text.slice(0, currentChar);
      if (currentChar >= text.length) {
        clearInterval(typingTimer);
        typingTimer = null;
        if (typeof done === 'function') done();
      }
    }, speed);
  }

  function setStepsActive(n) {
    steps.forEach((s) => {
      const sn = Number(s.getAttribute('data-step'));
      s.classList.toggle('active', sn <= n);
    });
  }

  function showToast() {
    if (!surpriseToast) return;
    surpriseToast.classList.add('show');
    // Hide after a short time
    setTimeout(() => surpriseToast.classList.remove('show'), 2600);

    // Confetti simple (lightweight)
    // Reuse existing CSS animation via dynamic elements if needed later.
    // For now, just add a few floating hearts for cuteness.
    const hearts = document.querySelector('.floating-hearts');
    if (hearts) {
      for (let i = 0; i < 8; i++) {
        const h = document.createElement('div');
        h.className = 'float-heart';
        h.textContent = i % 2 === 0 ? '💙' : '✨';
        h.style.left = `${10 + Math.random() * 80}%`;
        h.style.animationDelay = `${Math.random() * 200}ms`;
        hearts.appendChild(h);
        setTimeout(() => h.remove(), 1700);
      }
    }
  }

  function goToStep(n) {
    stepIndex = n;

    // Reveal pill and envelope open visual
    if (n > 0) {
      const s = envelopeShell;
      if (s) s.classList.add('is-open');
      if (revealPill) {
        revealPill.style.opacity = '1';
        revealPill.style.transform = 'translateY(0)';
      }
    }

    setStepsActive(n);

    const text = fullText[n] || '';
    if (text) {
      typeText(text);
    } else {
      clearTyping();
    }

    if (n === 3) showToast();
  }

  function openNext() {
    if (!envelopeShell) return;

    opened = true;

    if (stepIndex < 3) {
      goToStep(stepIndex + 1);
    } else {
      // If already fully revealed, replay from start for surprise
      goToStep(1);
    }
  }

  function resetAll() {
    opened = false;
    stepIndex = 0;
    if (envelopeShell) envelopeShell.classList.remove('is-open');
    if (revealPill) {
      revealPill.style.opacity = '';
      revealPill.style.transform = '';
    }
    if (surpriseToast) surpriseToast.classList.remove('show');
    setStepsActive(0);
    clearTyping();
  }

  if (envelopeShell) {
    envelopeShell.addEventListener('click', () => openNext());
    envelopeShell.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openNext();
      }
    });
  }

  if (replayBtn) {
    replayBtn.addEventListener('click', () => resetAll());
  }

  // Optional: set names if you want later (keep placeholders)
  if (fatherName && fatherName.textContent.trim().length === 0) fatherName.textContent = 'Papa';
  if (senderName && senderName.textContent.trim().length === 0) senderName.textContent = 'Your kid';

  // Initialize
  resetAll();

  // Fix: ensure envelope flap state on first click
  // by forcing CSS to compute once.
  setTimeout(() => {
    if (envelopeShell && opened) envelopeShell.classList.add('is-open');
  }, 50);
})();


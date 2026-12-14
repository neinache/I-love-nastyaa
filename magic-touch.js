(function () {
    const phrases = [
        "Ты моё счастье ❤️",
        "Безумно скучаю",
        "Самая родная",
        "Скоро обниму",
        "Люблю тебя, Малышка",
        "Ты моё всё",
        "Мой главный человек",
        "Думаю о тебе"
    ];

    const style = document.createElement("style");
    style.textContent = `
        .magic-ripple {
            position: fixed;
            border-radius: 50%;
            border: 1.5px solid rgba(255, 77, 109, 0.85);
            box-shadow: 0 0 15px rgba(255, 42, 109, 0.6);
            pointer-events: none;
            z-index: 90;
            transform: translate(-50%, -50%);
            animation: magicRing 1.1s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        @keyframes magicRing {
            0% { width: 10px; height: 10px; opacity: 1; }
            100% { width: 130px; height: 130px; opacity: 0; }
        }

        .magic-whisper {
            position: fixed;
            z-index: 95;
            font-size: 0.92rem;
            font-weight: 700;
            letter-spacing: 0.5px;
            color: #fff;
            text-shadow: 0 0 12px #ff2a6d, 0 0 24px #8338ec;
            pointer-events: none;
            white-space: nowrap;
            transform: translate(-50%, -50%);
            animation: whisperFloat 1.8s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        @keyframes whisperFloat {
            0% { opacity: 0; transform: translate(-50%, 0) scale(0.8); }
            20% { opacity: 1; transform: translate(-50%, -25px) scale(1.05); }
            100% { opacity: 0; transform: translate(-50%, -85px) scale(0.95); }
        }
    `;
    document.head.appendChild(style);

    let lastSpawn = 0;
    let phraseIdx = 0;

    function isStoryActive() {
        const startScreen = document.getElementById("startScreen");
        const topBar = document.getElementById("topBar");
        return startScreen && startScreen.classList.contains("fade-out") &&
               topBar && topBar.classList.contains("visible-ui");
    }

    function triggerMagic(x, y, withText) {
        if (!isStoryActive()) return;

        // Неоновая волна от касания
        const ring = document.createElement("div");
        ring.className = "magic-ripple";
        ring.style.left = x + "px";
        ring.style.top = y + "px";
        document.body.appendChild(ring);
        setTimeout(() => ring.remove(), 1100);

        // Всплывающая фраза
        if (withText) {
            const text = document.createElement("div");
            text.className = "magic-whisper";
            text.textContent = phrases[phraseIdx % phrases.length];
            phraseIdx++;
            text.style.left = x + "px";
            text.style.top = (y - 15) + "px";
            document.body.appendChild(text);
            setTimeout(() => text.remove(), 1800);
        }
    }

    // При клике/тапе в пустое место экрана — волна + нежная фраза
    document.addEventListener("pointerdown", (e) => {
        if (e.target.closest("button, input, .square-card, .extra-modal, .kiss-overlay")) return;
        triggerMagic(e.clientX, e.clientY, true);
    });

    // При ведении пальцем/мышкой по фону — мягкие световые круги на воде
    document.addEventListener("pointermove", (e) => {
        if (e.buttons === 0 && e.pointerType === "mouse") return;
        if (e.target.closest("button, input, .square-card, .extra-modal, .kiss-overlay")) return;
        const now = Date.now();
        if (now - lastSpawn > 140) {
            lastSpawn = now;
            triggerMagic(e.clientX, e.clientY, false);
        }
    });
})();

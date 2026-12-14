(function () {
    // Точная дата: 1 ноября 2026 года (месяц 10 = ноябрь)
    const START_DATE = new Date(2026, 10, 1);

    const style = document.createElement("style");
    style.textContent = `
        #loveRadarBtn {
            position: fixed;
            top: 20px;
            left: 50%;
            transform: translateX(-50%);
            z-index: 120;
            display: flex;
            align-items: center;
            gap: 9px;
            background: linear-gradient(135deg, rgba(36, 11, 44, 0.92), rgba(16, 5, 22, 0.95));
            border: 1px solid rgba(255, 117, 143, 0.5);
            color: #fff;
            padding: 7px 18px;
            border-radius: 50px;
            font-size: 0.8rem;
            font-weight: 700;
            letter-spacing: 0.4px;
            cursor: pointer;
            box-shadow: 0 8px 25px rgba(0, 0, 0, 0.6), 0 0 15px rgba(255, 42, 109, 0.25);
            opacity: 0;
            visibility: hidden;
            pointer-events: none;
            transition: all 0.35s cubic-bezier(0.22, 1, 0.36, 1);
        }
        #loveRadarBtn.ready {
            opacity: 1;
            visibility: visible;
            pointer-events: auto;
        }
        #loveRadarBtn:hover {
            border-color: #ff4d6d;
            background: linear-gradient(135deg, rgba(255, 42, 109, 0.35), rgba(36, 11, 44, 0.95));
            box-shadow: 0 0 25px rgba(255, 42, 109, 0.75);
            transform: translateX(-50%) scale(1.05);
        }
        .ecg-svg {
            width: 32px;
            height: 16px;
            overflow: visible;
        }
        .ecg-path {
            fill: none;
            stroke: #ff2a6d;
            stroke-width: 2.2;
            stroke-linecap: round;
            stroke-linejoin: round;
            stroke-dasharray: 60;
            stroke-dashoffset: 60;
            filter: drop-shadow(0 0 6px #ff2a6d);
            animation: ecgRun 2s linear infinite;
        }
        @keyframes ecgRun {
            0% { stroke-dashoffset: 60; }
            50% { stroke-dashoffset: 0; }
            100% { stroke-dashoffset: -60; }
        }

        .radar-modal {
            position: fixed;
            inset: 0;
            z-index: 10000;
            display: flex;
            justify-content: center;
            align-items: center;
            padding: 18px;
            background: radial-gradient(circle at center, rgba(24, 5, 30, 0.94), rgba(4, 1, 8, 0.98));
            backdrop-filter: blur(14px);
            opacity: 0;
            visibility: hidden;
            pointer-events: none;
            transition: opacity 0.45s ease, visibility 0.45s;
        }
        .radar-modal.open {
            opacity: 1;
            visibility: visible;
            pointer-events: auto;
        }

        .radar-card {
            position: relative;
            max-width: 460px;
            width: 100%;
            background: linear-gradient(155deg, rgba(44, 13, 52, 0.92), rgba(14, 4, 20, 0.98));
            border: 1px solid rgba(255, 117, 143, 0.45);
            border-radius: 34px;
            padding: 32px 24px 28px;
            text-align: center;
            box-shadow: 0 30px 70px rgba(0, 0, 0, 0.9), 0 0 45px rgba(255, 42, 109, 0.25);
            transform: scale(0.92) translateY(15px);
            transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);
            overflow: hidden;
        }
        .radar-modal.open .radar-card {
            transform: scale(1) translateY(0);
        }

        .radar-sub {
            font-size: 0.72rem;
            letter-spacing: 2.5px;
            color: #ff8fa3;
            font-weight: 700;
            text-transform: uppercase;
        }
        .radar-heading {
            font-size: 1.65rem;
            font-weight: 800;
            margin: 6px 0 4px;
            background: linear-gradient(90deg, #fff, #ffb3c1);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
        }
        .radar-date-badge {
            display: inline-block;
            font-size: 0.78rem;
            color: #d8c2e0;
            background: rgba(255, 255, 255, 0.06);
            padding: 4px 14px;
            border-radius: 20px;
            margin-bottom: 16px;
        }

        .radar-canvas-wrap {
            position: relative;
            width: 100%;
            height: 155px;
            border-radius: 24px;
            background: radial-gradient(circle at center, rgba(255, 42, 109, 0.14), rgba(8, 2, 12, 0.85));
            border: 1px solid rgba(255, 117, 143, 0.28);
            margin-bottom: 20px;
            overflow: hidden;
        }
        #orbitRadarCanvas {
            width: 100%;
            height: 100%;
            display: block;
        }

        .timer-label {
            font-size: 0.82rem;
            color: #ffb3c1;
            font-weight: 600;
            margin-bottom: 10px;
            letter-spacing: 0.5px;
        }
        .timer-grid {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 10px;
            margin-bottom: 24px;
        }
        .timer-cell {
            background: linear-gradient(160deg, rgba(255, 42, 109, 0.16), rgba(20, 6, 28, 0.85));
            border: 1px solid rgba(255, 117, 143, 0.3);
            border-radius: 18px;
            padding: 12px 4px;
            box-shadow: inset 0 0 12px rgba(255, 42, 109, 0.1);
        }
        .timer-cell b {
            display: block;
            font-size: 1.4rem;
            font-weight: 800;
            color: #fff;
            text-shadow: 0 0 10px rgba(255, 117, 143, 0.6);
        }
        .timer-cell span {
            font-size: 0.65rem;
            text-transform: uppercase;
            color: #ff8fa3;
            letter-spacing: 1px;
            font-weight: 700;
        }

        .radar-close {
            background: linear-gradient(45deg, #ff2a6d, #ff758f);
            border: none;
            color: #fff;
            padding: 12px 34px;
            border-radius: 50px;
            font-size: 0.95rem;
            font-weight: 700;
            cursor: pointer;
            box-shadow: 0 8px 25px rgba(255, 42, 109, 0.5);
            transition: transform 0.2s, box-shadow 0.2s;
        }
        .radar-close:hover {
            transform: scale(1.05);
            box-shadow: 0 10px 30px rgba(255, 42, 109, 0.85);
        }

        @media (max-width: 620px) {
            #loveRadarBtn { top: 68px; }
        }
    `;
    document.head.appendChild(style);
    // 1. Кнопка сверху
    const btn = document.createElement("button");
    btn.id = "loveRadarBtn";
    btn.type = "button";
    btn.innerHTML = `
        <svg class="ecg-svg" viewBox="0 0 32 16">
            <polyline class="ecg-path" points="0,8 8,8 11,2 15,15 19,4 22,8 32,8"/>
        </svg>
        <span id="topDaysBadge">Мы вместе ❤️</span>
    `;
    document.body.appendChild(btn);

    const waitStart = setInterval(() => {
        const startScreen = document.getElementById("startScreen");
        const topBar = document.getElementById("topBar");
        if (startScreen && startScreen.classList.contains("fade-out") && topBar && topBar.classList.contains("visible-ui")) {
            btn.classList.add("ready");
            clearInterval(waitStart);
        }
    }, 300);

    // 2. Модальное окно
    const modal = document.createElement("div");
    modal.className = "radar-modal";
    modal.innerHTML = `
        <div class="radar-card">
            <div class="radar-sub">НАША ИСТОРИЯ В ЦИФРАХ</div>
            <h3 class="radar-heading">Кирилл & Настя</h3>
            <div class="radar-date-badge">С 1 ноября 2026 года ❤️</div>

            <div class="radar-canvas-wrap">
                <canvas id="orbitRadarCanvas"></canvas>
            </div>

            <div class="timer-label">Каждая секунда с тобой бесценна:</div>
            <div class="timer-grid">
                <div class="timer-cell"><b id="tDays">0</b><span>Дней</span></div>
                <div class="timer-cell"><b id="tHours">0</b><span>Часов</span></div>
                <div class="timer-cell"><b id="tMins">0</b><span>Минут</span></div>
                <div class="timer-cell"><b id="tSecs">0</b><span>Секунд</span></div>
            </div>

            <button class="radar-close" id="closeRadarBtn" type="button">Вернуться к главам</button>
        </div>
    `;
    document.body.appendChild(modal);

    // 3. Анимация Canvas-радара (две планеты-сердца и дуга энергии между ними)
    const rCanvas = document.getElementById("orbitRadarCanvas");
    const rCtx = rCanvas.getContext("2d");
    let radarOpen = false;
    let tick = 0;

    function drawOrbitRadar() {
        if (!radarOpen) return;
        const rect = rCanvas.getBoundingClientRect();
        if (rCanvas.width !== rect.width || rCanvas.height !== rect.height) {
            rCanvas.width = rect.width || 400;
            rCanvas.height = rect.height || 155;
        }

        const w = rCanvas.width;
        const h = rCanvas.height;
        rCtx.clearRect(0, 0, w, h);
        tick += 0.03;

        const leftX = w * 0.22;
        const rightX = w * 0.78;
        const centerY = h * 0.52;

        [leftX, rightX].forEach((cx, idx) => {
            const color = idx === 0 ? "255, 42, 109" : "0, 245, 212";
            for (let r = 1; r <= 3; r++) {
                const radius = 16 + r * 12 + Math.sin(tick + r) * 2;
                rCtx.beginPath();
                rCtx.arc(cx, centerY, radius, 0, Math.PI * 2);
                rCtx.strokeStyle = `rgba(${color}, ${0.28 - r * 0.07})`;
                rCtx.lineWidth = 1.2;
                rCtx.stroke();
            }
        });

        const cpX = w * 0.5;
        const cpY = centerY - 42 + Math.sin(tick * 1.5) * 8;

        rCtx.beginPath();
        rCtx.moveTo(leftX, centerY);
        rCtx.quadraticCurveTo(cpX, cpY, rightX, centerY);
        const grad = rCtx.createLinearGradient(leftX, 0, rightX, 0);
        grad.addColorStop(0, "#ff2a6d");
        grad.addColorStop(0.5, "#ffb3c1");
        grad.addColorStop(1, "#00f5d4");
        rCtx.strokeStyle = grad;
        rCtx.lineWidth = 2.5;
        rCtx.stroke();

        const t = (Math.sin(tick * 0.9) + 1) / 2;
        const sparkX = (1 - t) * (1 - t) * leftX + 2 * (1 - t) * t * cpX + t * t * rightX;
        const sparkY = (1 - t) * (1 - t) * centerY + 2 * (1 - t) * t * cpY + t * t * centerY;

        rCtx.beginPath();
        rCtx.arc(sparkX, sparkY, 4.5, 0, Math.PI * 2);
        rCtx.fillStyle = "#fff";
        rCtx.shadowBlur = 15;
        rCtx.shadowColor = "#ff2a6d";
        rCtx.fill();
        rCtx.shadowBlur = 0;

        rCtx.beginPath();
        rCtx.arc(leftX, centerY, 8, 0, Math.PI * 2);
        rCtx.fillStyle = "#ff2a6d";
        rCtx.fill();

        rCtx.beginPath();
        rCtx.arc(rightX, centerY, 8, 0, Math.PI * 2);
        rCtx.fillStyle = "#00f5d4";
        rCtx.fill();

        rCtx.font = "bold 13px 'Segoe UI', sans-serif";
        rCtx.textAlign = "center";
        rCtx.fillStyle = "#ffb3c1";
        rCtx.fillText("Кирилл", leftX, centerY + 32);
        rCtx.fillStyle = "#a8fff0";
        rCtx.fillText("Настя", rightX, centerY + 32);

        rCtx.font = "bold 11px monospace";
        rCtx.fillStyle = "rgba(255, 255, 255, 0.75)";
        rCtx.fillText("0 КМ ДЛЯ СЕРДЕЦ", cpX, cpY - 10);

        requestAnimationFrame(drawOrbitRadar);
    }

    // 4. Живой расчёт времени с 1 ноября 2026
    function updateTimer() {
        const now = new Date();
        const diff = Math.max(0, now - START_DATE);
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const mins = Math.floor((diff / 1000 / 60) % 60);
        const secs = Math.floor((diff / 1000) % 60);

        document.getElementById("tDays").textContent = days;
        document.getElementById("tHours").textContent = hours < 10 ? "0" + hours : hours;
        document.getElementById("tMins").textContent = mins < 10 ? "0" + mins : mins;
        document.getElementById("tSecs").textContent = secs < 10 ? "0" + secs : secs;
        document.getElementById("topDaysBadge").textContent = `${days} дн. вместе ❤️`;
    }

    setInterval(updateTimer, 1000);
    updateTimer();

    btn.addEventListener("click", () => {
        modal.classList.add("open");
        radarOpen = true;
        drawOrbitRadar();
    });

    document.getElementById("closeRadarBtn").addEventListener("click", () => {
        modal.classList.remove("open");
        radarOpen = false;
    });
})();

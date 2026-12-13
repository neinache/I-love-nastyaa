(function () {
    const reasons = [
        "За твою невероятную улыбку, от которой у меня сразу поднимается настроение.",
        "За то, как искренне ты умеешь радоваться даже самым простым вещам.",
        "За твой голос, который успокаивает меня лучше любых слов.",
        "За то, что рядом с тобой я могу быть самим собой без масок.",
        "За твои глаза, в которые хочется смотреть бесконечно.",
        "За то, как сильно ты умеешь любить и заботиться.",
        "За наши долгие разговоры, когда время пролетает за секунду.",
        "За твой характер — сильный, но при этом такой нежный.",
        "За то, что ты веришь в меня и вдохновляешь двигаться вперёд.",
        "За твой смех — самый любимый звук во всей вселенной.",
        "За то, как мило ты злишься или обижаешься.",
        "За твоё терпение и умение ждать, несмотря на километры.",
        "За то, что ты стала для меня настоящим домом.",
        "За каждую нашу переписку, которую я перечитываю с улыбкой.",
        "За то, что ты делаешь меня счастливым просто тем, что ты есть.",
        "За твои мечты и планы, в которых есть мы вдвоём.",
        "За твою доброту и большое, открытое сердце.",
        "За то, что даже в самый тяжёлый день мысль о тебе даёт мне силы.",
        "За твою красоту, от которой каждый раз перехватывает дыхание.",
        "За то, что из миллионов людей на планете ты выбрала меня.",
        "За нашу будущую встречу, которую я жду больше всего на свете.",
        "За то, что ты понимаешь меня с полуслова.",
        "За твою нежность, которую я чувствую даже на расстоянии.",
        "За то, что с тобой любое будущее кажется светлым и настоящим.",
        "За то, что ты — моя самая главная девочка навсегда ❤️"
    ];

    // 1. Добавляем стили для карточки причин
    const style = document.createElement("style");
    style.textContent = `
        .reason-card-inner {
            background: linear-gradient(145deg, rgba(255, 42, 109, 0.16), rgba(24, 8, 32, 0.9));
            border: 1px solid rgba(255, 117, 143, 0.35);
            border-radius: 22px;
            padding: 26px 20px;
            margin-bottom: 22px;
            min-height: 135px;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.25s ease;
        }
        .reason-card-inner.flip {
            transform: scale(0.92) rotateY(15deg);
            opacity: 0.4;
        }
        .reason-counter {
            font-size: 0.72rem;
            font-weight: 700;
            letter-spacing: 2px;
            color: #ff8fa3;
            margin-bottom: 10px;
            text-transform: uppercase;
        }
        .reason-quote {
            font-size: 1.05rem;
            line-height: 1.55;
            color: #fff;
            font-weight: 500;
        }
        .reason-actions {
            display: flex;
            justify-content: center;
            gap: 10px;
            flex-wrap: wrap;
        }
        .modal-sec-btn {
            background: rgba(255, 255, 255, 0.08);
            border: 1px solid rgba(255, 143, 163, 0.4);
            color: #ffb3c1;
            padding: 11px 22px;
            border-radius: 50px;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.2s;
        }
        .modal-sec-btn:hover {
            background: rgba(255, 255, 255, 0.18);
            color: #fff;
        }
    `;
    document.head.appendChild(style);

    // 2. Ждём появления нижней панели из extras.js и добавляем туда кнопку
    function attachButton() {
        const dock = document.querySelector(".extra-dock");
        if (!dock) {
            setTimeout(attachButton, 300);
            return;
        }

        const btn = document.createElement("button");
        btn.className = "dock-pill";
        btn.id = "openReasonsBtn";
        btn.type = "button";
        btn.title = "Причины любви";
        btn.innerHTML = `
            <svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
            <span>Причины</span>
        `;
        dock.appendChild(btn);

        // 3. Создаём модальное окно
        const modal = document.createElement("div");
        modal.className = "extra-modal";
        modal.innerHTML = `
            <div class="letter-box">
                <span class="letter-badge">ДЛЯ НАСТИ ОТ КИРИЛЛА</span>
                <h3>Почему я тебя люблю</h3>
                <div class="reason-card-inner" id="reasonCard">
                    <div class="reason-counter" id="reasonNum">Причина #01</div>
                    <div class="reason-quote" id="reasonText">${reasons[0]}</div>
                </div>
                <div class="reason-actions">
                    <button class="modal-close" id="nextReasonBtn" type="button">Ещё причина ✨</button>
                    <button class="modal-sec-btn" id="closeReasonBtn" type="button">Закрыть</button>
                </div>
            </div>
        `;
        document.body.appendChild(modal);

        let lastIdx = 0;
        const cardEl = document.getElementById("reasonCard");
        const numEl = document.getElementById("reasonNum");
        const textEl = document.getElementById("reasonText");

        function showRandomReason() {
            cardEl.classList.add("flip");
            setTimeout(() => {
                let nextIdx;
                do {
                    nextIdx = Math.floor(Math.random() * reasons.length);
                } while (nextIdx === lastIdx && reasons.length > 1);
                lastIdx = nextIdx;

                const num = nextIdx + 1;
                numEl.textContent = `Причина #${num < 10 ? "0" + num : num}`;
                textEl.textContent = reasons[nextIdx];
                cardEl.classList.remove("flip");

                if (typeof burstHearts === "function") burstHearts(12);
            }, 220);
        }

        btn.addEventListener("click", () => {
            modal.classList.add("open");
            showRandomReason();
        });

        document.getElementById("nextReasonBtn").addEventListener("click", showRandomReason);
        document.getElementById("closeReasonBtn").addEventListener("click", () => modal.classList.remove("open"));
    }

    attachButton();
})();

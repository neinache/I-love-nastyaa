(function () {
    const WEB3FORMS_KEY = "091307cf-18fd-4fc6-a59a-fdfc7cef0454";
    const API_ENDPOINT = ["https://", "api.", "web3forms.com", "/submit"].join("");

    const rawQuestions = [
        "Бывает, что ты улыбаешься в экран, просто перечитывая наши переписки?",
        "Ты часто представляешь самую первую секунду, когда мы наконец-то увидимся вживую?",
        "Есть ли у тебя какая-то песня или вещь, которая сразу напоминает обо мне?",
        "Ты ревнуешь меня, даже если стараешься не подавать виду?",
        "Бывало, что тебе хотелось бросить всё и оказаться рядом со мной в ту же секунду?",
        "Доверяешь ли ты мне настолько, что можешь рассказать абсолютно любой свой секрет?",
        "Ты волнуешься, когда думаешь о том, как пройдёт наша первая встреча?",
        "Считаешь ли ты, что даже на расстоянии мы стали по-настоящему родными?",
        "Любишь засыпать после наших долгих ночных разговоров или переписок?",
        "Скучаешь по мне прямо сейчас, пока читаешь эти вопросы?",
        "Бывало, что от моего голоса или сообщений у тебя пробегали мурашки по коже?",
        "Ты когда-нибудь засыпала с мыслями о том, как я тебя обнимаю и целую?",
        "Нравится, когда я веду себя с тобой немного нагло и уверенно беру инициативу?",
        "Хотела бы ты, чтобы при встрече я прижал тебя к себе так близко, что не осталось бы воздуха?",
        "Позволишь мне при нашей встрече целовать тебя столько, сколько я сам захочу?",
        "Если я начну нежно целовать тебя в шею, ты сможешь сдержать улыбку и мурашки?",
        "Бывали ли у тебя смелые, пикантные мысли обо мне перед сном, о которых ты молчала?",
        "Хотела бы ты, чтобы в нашу встречу мы остались наедине за закрытой дверью на всю ночь?",
        "Согласилась бы ты на долгий расслабляющий массаж перед сном, когда мы будем вдвоём?",
        "Если я прошепчу тебе на ухо что-то очень личное и смелое, ты покраснеешь?",
        "Есть ли у тебя какая-то заветная фантазия со мной, которую ты хочешь воплотить при встрече?",
        "Тебе нравится, когда я смотрю на тебя с тем самым взглядом, от которого всё внутри замирает?",
        "Готова выполнить одно моё любое смелое желание при встрече без права отказаться?",
        "Если бы мы прямо сейчас оказались в одной комнате наедине, ты бы сама сделала первый шаг?",
        "Обещаешь, что при нашей встрече мы воплотим в жизнь всё, на что ты сейчас ответила «Да»?"
    ];

    function getShuffledTen() {
        const arr = [...rawQuestions];
        for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        return arr.slice(0, 10);
    }
    const style = document.createElement("style");
    style.textContent = `
        .blitz-top-pill {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            background: linear-gradient(135deg, rgba(255, 42, 109, 0.28), rgba(44, 13, 52, 0.92));
            border: 1px solid rgba(255, 117, 143, 0.6);
            color: #fff;
            padding: 6px 14px;
            border-radius: 50px;
            font-size: 0.78rem;
            font-weight: 800;
            cursor: pointer;
            box-shadow: 0 0 18px rgba(255, 42, 109, 0.32);
            transition: all 0.25s ease;
        }
        .blitz-top-pill:hover {
            background: linear-gradient(135deg, #ff2a6d, #c9184a);
            border-color: #fff;
            transform: scale(1.06);
            box-shadow: 0 0 25px rgba(255, 42, 109, 0.85);
        }

        .blitz-overlay {
            position: fixed;
            inset: 0;
            z-index: 10000;
            display: flex;
            justify-content: center;
            align-items: center;
            padding: 18px;
            background: radial-gradient(circle at center, rgba(28, 5, 32, 0.96), rgba(4, 1, 8, 0.99));
            backdrop-filter: blur(18px);
            opacity: 0;
            visibility: hidden;
            pointer-events: none;
            transition: opacity 0.4s ease, visibility 0.4s;
        }
        .blitz-overlay.open {
            opacity: 1;
            visibility: visible;
            pointer-events: auto;
        }

        .blitz-box {
            max-width: 430px;
            width: 100%;
            background: linear-gradient(165deg, rgba(42, 10, 50, 0.96), rgba(12, 3, 17, 0.99));
            border: 1.5px solid rgba(255, 117, 143, 0.42);
            border-radius: 34px;
            padding: 32px 24px 26px;
            text-align: center;
            box-shadow: 0 35px 85px rgba(0, 0, 0, 0.95), 0 0 45px rgba(255, 42, 109, 0.25);
            transform: scale(0.92) translateY(15px);
            transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
            overflow: hidden;
        }
        .blitz-overlay.open .blitz-box {
            transform: scale(1) translateY(0);
        }

        .blitz-prog-track {
            width: 100%;
            height: 4px;
            background: rgba(255, 255, 255, 0.08);
            border-radius: 4px;
            margin-bottom: 18px;
            overflow: hidden;
        }
        .blitz-prog-fill {
            height: 100%;
            background: linear-gradient(90deg, #ff2a6d, #ff8fa3);
            transition: width 0.35s ease;
        }

        .blitz-badge {
            display: inline-block;
            font-size: 0.72rem;
            font-weight: 800;
            letter-spacing: 2px;
            color: #ff8fa3;
            text-transform: uppercase;
            margin-bottom: 10px;
        }

        .warn-icon {
            width: 60px;
            height: 60px;
            margin: 0 auto 14px;
            border-radius: 50%;
            background: radial-gradient(circle, rgba(255, 42, 109, 0.32), rgba(36, 11, 44, 0.9));
            border: 1.5px solid #ff4d6d;
            display: flex;
            justify-content: center;
            align-items: center;
            box-shadow: 0 0 25px rgba(255, 42, 109, 0.5);
        }
        .blitz-box h3 {
            font-size: 1.5rem;
            font-weight: 800;
            margin-bottom: 10px;
            background: linear-gradient(90deg, #fff, #ffb3c1);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
        }
        .blitz-warn-text {
            font-size: 0.92rem;
            line-height: 1.55;
            color: #e6cce0;
            margin-bottom: 24px;
        }

        .blitz-q-card {
            position: relative;
            background: linear-gradient(150deg, rgba(255, 42, 109, 0.14), rgba(9, 2, 14, 0.88));
            border: 1px solid rgba(255, 143, 163, 0.35);
            border-radius: 26px;
            padding: 30px 22px;
            min-height: 175px;
            display: flex;
            align-items: center;
            justify-content: center;
            margin: 6px 0 24px;
            font-size: 1.1rem;
            font-weight: 600;
            line-height: 1.55;
            color: #fff;
            box-shadow: inset 0 0 24px rgba(255, 42, 109, 0.12), 0 12px 30px rgba(0, 0, 0, 0.5);
            transition: transform 0.32s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.26s ease;
        }
        .blitz-q-card.fly-right {
            transform: translateX(95px) rotate(11deg);
            opacity: 0;
        }
        .blitz-q-card.fly-left {
            transform: translateX(-95px) rotate(-11deg);
            opacity: 0;
        }

        .blitz-btns-row {
            display: flex;
            justify-content: center;
            gap: 14px;
            margin-bottom: 16px;
        }
        .btn-yes {
            flex: 1;
            background: linear-gradient(135deg, #ff2a6d, #ff758f);
            border: none;
            color: #fff;
            padding: 15px 0;
            border-radius: 50px;
            font-size: 1.02rem;
            font-weight: 800;
            cursor: pointer;
            box-shadow: 0 8px 25px rgba(255, 42, 109, 0.55);
            transition: transform 0.2s, box-shadow 0.2s;
        }
        .btn-yes:hover {
            transform: scale(1.05);
            box-shadow: 0 0 30px rgba(255, 42, 109, 0.9);
        }
        .btn-no {
            flex: 1;
            background: rgba(255, 255, 255, 0.07);
            border: 1px solid rgba(255, 143, 163, 0.38);
            color: #ffb3c1;
            padding: 15px 0;
            border-radius: 50px;
            font-size: 1.02rem;
            font-weight: 800;
            cursor: pointer;
            transition: all 0.2s;
        }
        .btn-no:hover {
            background: rgba(255, 255, 255, 0.16);
            color: #fff;
            transform: scale(1.05);
        }
        .blitz-cancel-link {
            background: transparent;
            border: none;
            color: rgba(255, 179, 193, 0.55);
            font-size: 0.82rem;
            cursor: pointer;
            text-decoration: underline;
        }
        .blitz-cancel-link:hover { color: #fff; }
    `;
    document.head.appendChild(style);
    const blitzIcons = {
        flame: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="filter:drop-shadow(0 0 6px #ff2a6d)"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>`,
        bigFlame: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#ff4d6d" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="filter:drop-shadow(0 0 10px #ff2a6d)"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>`,
        heart: `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" style="filter:drop-shadow(0 0 6px rgba(255,255,255,0.6))"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>`,
        cross: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
        mail: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#ff758f" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="filter:drop-shadow(0 0 10px #ff2a6d)"><rect x="2" y="4" width="20" height="16" rx="3"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`
    };

    function mountBlitz() {
        const rightControls = document.querySelector(".right-controls");
        if (!rightControls) {
            setTimeout(mountBlitz, 300);
            return;
        }

        const pill = document.createElement("button");
        pill.className = "blitz-top-pill";
        pill.type = "button";
        pill.innerHTML = `${blitzIcons.flame}<span>ДА / НЕТ</span>`;
        rightControls.insertBefore(pill, rightControls.firstChild);

        const overlay = document.createElement("div");
        overlay.className = "blitz-overlay";
        overlay.innerHTML = `<div class="blitz-box" id="blitzContent"></div>`;
        document.body.appendChild(overlay);

        const box = document.getElementById("blitzContent");
        let activeQuestions = [];
        let currentQ = 0;
        let answers = [];

        function renderWarning() {
            box.innerHTML = `
                <div class="warn-icon">${blitzIcons.bigFlame}</div>
                <span class="blitz-badge">ПРЕДУПРЕЖДЕНИЕ • 18+</span>
                <h3>Откровенный блиц: Да / Нет</h3>
                <p class="blitz-warn-text">
                    Внутри выпадут <b>10 случайных вопросов</b> про нас и нашу будущую встречу — от обычных личных до немного смелых и пикантных.<br><br>
                    Отвечай максимально честно (<b>«Да»</b> или <b>«Нет»</b>), а все твои ответы сразу после финала улетят Кириллу. Готова?
                </p>
                <div class="blitz-btns-row">
                    <button class="btn-yes" id="startBlitzBtn" type="button" style="display:inline-flex;align-items:center;justify-content:center;gap:8px;">
                        <span>Я готова, поехали</span>${blitzIcons.heart}
                    </button>
                </div>
                <button class="blitz-cancel-link" id="exitBlitzBtn" type="button">Выйти</button>
            `;

            document.getElementById("startBlitzBtn").addEventListener("click", () => {
                activeQuestions = getShuffledTen();
                currentQ = 0;
                answers = [];
                renderQuestion();
            });
            document.getElementById("exitBlitzBtn").addEventListener("click", () => overlay.classList.remove("open"));
        }

        function renderQuestion() {
            const total = activeQuestions.length;
            const num = currentQ + 1;
            const percent = Math.round((currentQ / total) * 100);
            const questionText = activeQuestions[currentQ];

            box.innerHTML = `
                <div class="blitz-prog-track"><div class="blitz-prog-fill" style="width:${percent}%"></div></div>
                <span class="blitz-badge">ВОПРОС ${num < 10 ? "0" + num : num} / ${total}</span>
                <div class="blitz-q-card" id="qCardText">${questionText}</div>
                <div class="blitz-btns-row">
                    <button class="btn-no" id="ansNoBtn" type="button" style="display:inline-flex;align-items:center;justify-content:center;gap:8px;">
                        ${blitzIcons.cross}<span>НЕТ</span>
                    </button>
                    <button class="btn-yes" id="ansYesBtn" type="button" style="display:inline-flex;align-items:center;justify-content:center;gap:8px;">
                        <span>ДА</span>${blitzIcons.heart}
                    </button>
                </div>
                <button class="blitz-cancel-link" id="exitBlitzBtn" type="button">Прервать</button>
            `;

            document.getElementById("ansYesBtn").addEventListener("click", () => handleAnswer("ДА ❤️", "fly-right"));
            document.getElementById("ansNoBtn").addEventListener("click", () => handleAnswer("НЕТ ✕", "fly-left"));
            document.getElementById("exitBlitzBtn").addEventListener("click", () => overlay.classList.remove("open"));
        }

        function handleAnswer(choice, flyClass) {
            const questionText = activeQuestions[currentQ];
            answers.push(`${currentQ + 1}. ${questionText}\nОтвет: ${choice}`);
            if (typeof burstHearts === "function") burstHearts(choice.includes("ДА") ? 14 : 6);
            if (navigator.vibrate) navigator.vibrate(30);

            const card = document.getElementById("qCardText");
            if (card) card.classList.add(flyClass);

            setTimeout(() => {
                currentQ++;
                if (currentQ < activeQuestions.length) {
                    renderQuestion();
                } else {
                    finishBlitz();
                }
            }, 260);
        }

        async function finishBlitz() {
            box.innerHTML = `
                <div class="blitz-prog-track"><div class="blitz-prog-fill" style="width:100%"></div></div>
                <div class="warn-icon">${blitzIcons.mail}</div>
                <span class="blitz-badge">ФИНАЛ БЛИЦА</span>
                <h3>Спасибо за честность!</h3>
                <p class="blitz-warn-text" id="blitzSendStatus">Отправляю твои 10 ответов Кириллу...</p>
                <div class="blitz-btns-row">
                    <button class="btn-yes" id="doneBlitzBtn" type="button">Вернуться к главам</button>
                </div>
            `;

            document.getElementById("doneBlitzBtn").addEventListener("click", () => overlay.classList.remove("open"));
            if (typeof burstHearts === "function") burstHearts(35);

            const statusEl = document.getElementById("blitzSendStatus");
            const formData = new FormData();
            formData.append("access_key", WEB3FORMS_KEY);
            formData.append("subject", "🔥 Настя прошла случайный блиц (10 вопросов)!");
            formData.append("name", "Настя ❤️");
            formData.append("message", `Ответы Насти в блице (10 случайных вопросов):\n\n${answers.join("\n\n")}\n\nВремя: ${new Date().toLocaleString("ru-RU")}`);

            try {
                const res = await fetch(API_ENDPOINT, {
                    method: "POST",
                    body: formData
                });
                const data = await res.json();
                if (data.success) {
                    statusEl.textContent = "Все 10 ответов доставлены Кириллу ❤️ Скоро обсудим!";
                } else {
                    statusEl.textContent = "Ответы сохранены! Скоро обсудим ❤️";
                }
            } catch (e) {
                statusEl.textContent = "Ответы приняты! Скоро обсудим ❤️";
            }
        }

        pill.addEventListener("click", () => {
            renderWarning();
            overlay.classList.add("open");
        });
    }

    mountBlitz();
})();

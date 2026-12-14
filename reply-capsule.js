(function () {
    const WEB3FORMS_KEY = "b170d3a4-3eda-4b94-b930-0c5e774cfbd2";
    const API_ENDPOINT = ["https://", "api.", "web3forms.com", "/submit"].join("");

    const style = document.createElement("style");
    style.textContent = `
        /* Стильная минималистичная строка ответа строго под 20-й главой */
        .minimal-reply-bar {
            position: fixed;
            bottom: 28px;
            left: 50%;
            transform: translateX(-50%) translateY(24px);
            z-index: 150;
            width: min(440px, 88vw);
            display: flex;
            align-items: center;
            gap: 10px;
            background: linear-gradient(135deg, rgba(36, 10, 44, 0.9), rgba(14, 4, 20, 0.95));
            backdrop-filter: blur(14px);
            border: 1px solid rgba(255, 117, 143, 0.45);
            border-radius: 50px;
            padding: 6px 6px 6px 20px;
            box-shadow: 0 15px 40px rgba(0, 0, 0, 0.85), 0 0 22px rgba(255, 42, 109, 0.25);
            opacity: 0;
            visibility: hidden;
            pointer-events: none;
            transition: opacity 0.55s ease, transform 0.55s cubic-bezier(0.22, 1, 0.36, 1), visibility 0.55s, border-color 0.3s ease, box-shadow 0.3s ease;
        }
        .minimal-reply-bar.visible {
            opacity: 1;
            visibility: visible;
            pointer-events: auto;
            transform: translateX(-50%) translateY(0);
        }
        .minimal-reply-bar:focus-within {
            border-color: #ff4d6d;
            box-shadow: 0 15px 40px rgba(0, 0, 0, 0.9), 0 0 32px rgba(255, 42, 109, 0.55);
        }
        .minimal-reply-input {
            flex: 1;
            background: transparent;
            border: none;
            color: #fff;
            font-size: 0.95rem;
            font-family: inherit;
            outline: none;
        }
        .minimal-reply-input::placeholder {
            color: rgba(255, 179, 193, 0.48);
        }
        .minimal-reply-send {
            width: 40px;
            height: 40px;
            border-radius: 50%;
            border: none;
            background: linear-gradient(135deg, #ff2a6d, #ff758f);
            color: #fff;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            flex-shrink: 0;
            box-shadow: 0 4px 16px rgba(255, 42, 109, 0.5);
            transition: transform 0.2s ease, box-shadow 0.2s ease, opacity 0.2s ease;
        }
        .minimal-reply-send:hover:not(:disabled) {
            transform: scale(1.08);
            box-shadow: 0 0 24px rgba(255, 42, 109, 0.9);
        }
        .minimal-reply-send:disabled {
            opacity: 0.55;
            cursor: default;
        }
        .minimal-reply-send svg {
            width: 17px;
            height: 17px;
            fill: #fff;
            margin-left: 2px;
        }
        .minimal-reply-done {
            width: 100%;
            text-align: center;
            font-size: 0.92rem;
            font-weight: 700;
            letter-spacing: 0.3px;
            color: #00f5d4;
            text-shadow: 0 0 12px rgba(0, 245, 212, 0.45);
            padding: 9px 14px 9px 0;
            animation: fadeDone 0.4s ease;
        }
        @keyframes fadeDone {
            from { opacity: 0; transform: scale(0.95); }
            to { opacity: 1; transform: scale(1); }
        }
        @media (max-width: 480px) {
            .minimal-reply-bar {
                bottom: 20px;
                padding: 5px 5px 5px 16px;
            }
            .minimal-reply-input {
                font-size: 0.88rem;
            }
            .minimal-reply-send {
                width: 36px;
                height: 36px;
            }
        }
    `;
    document.head.appendChild(style);
    const bar = document.createElement("div");
    bar.className = "minimal-reply-bar";
    bar.innerHTML = `
        <input type="text" class="minimal-reply-input" id="directReplyInput" placeholder="Написать ответ Любимому..." autocomplete="off" maxlength="500">
        <button type="button" class="minimal-reply-send" id="directReplySend" title="Отправить">
            <svg viewBox="0 0 24 24"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/></svg>
        </button>
    `;
    document.body.appendChild(bar);

    const input = document.getElementById("directReplyInput");
    const sendBtn = document.getElementById("directReplySend");
    let isSent = false;

    setInterval(() => {
        const counter = document.getElementById("slideCounter");
        const startScreen = document.getElementById("startScreen");
        const isStarted = startScreen && startScreen.classList.contains("fade-out");
        const isFinal = counter && counter.innerText.trim().startsWith("20");

        if (isStarted && isFinal) {
            bar.classList.add("visible");
        } else {
            bar.classList.remove("visible");
        }
    }, 300);

    async function sendDirect() {
        if (isSent) return;
        const text = input.value.trim();
        if (!text) return;

        sendBtn.disabled = true;
        input.disabled = true;

        const formData = new FormData();
        formData.append("access_key", WEB3FORMS_KEY);
        formData.append("subject", "💌 Ответ от Насти (20-я глава)");
        formData.append("name", "Настя ❤️");
        formData.append("message", `Ответ Насти:\n\n«${text}»\n\nВремя: ${new Date().toLocaleString("ru-RU")}`);

        try {
            const res = await fetch(API_ENDPOINT, {
                method: "POST",
                body: formData
            });
            const data = await res.json();
            if (data.success) {
                isSent = true;
                if (typeof burstHearts === "function") burstHearts(28);
                if (navigator.vibrate) navigator.vibrate([40, 40, 80]);
                bar.innerHTML = `<div class="minimal-reply-done">Отправлено Любимому ❤️</div>`;
            } else {
                sendBtn.disabled = false;
                input.disabled = false;
            }
        } catch (err) {
            sendBtn.disabled = false;
            input.disabled = false;
        }
    }

    sendBtn.addEventListener("click", sendDirect);
    input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
            e.preventDefault();
            sendDirect();
        }
    });
})();

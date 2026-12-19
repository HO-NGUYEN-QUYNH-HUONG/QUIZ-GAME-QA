const bubbleLayer = document.getElementById("bubble-layer");

if (bubbleLayer) {
    const MAX_BUBBLES = 18; // Giới hạn số bong bóng cùng lúc để luôn mượt

    // Tạo tiếng "bụp" nhẹ bằng Web Audio API
    const playPopSound = () => {
        try {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            const ctx = new AudioCtx();
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();

            osc.type = "sine";
            osc.frequency.setValueAtTime(520, ctx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(140, ctx.currentTime + 0.09);

            gain.gain.setValueAtTime(0.15, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.09);

            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start();
            osc.stop(ctx.currentTime + 0.09);
        } catch {
            // Bỏ qua nếu trình duyệt chặn audio
        }
    };

    const spawnBubble = () => {
        if (document.hidden || bubbleLayer.childElementCount >= MAX_BUBBLES) return;

        const bubble = document.createElement("span");
        bubble.className = "bubble";

        const size = Math.floor(Math.random() * 38) + 22; // 22px -> 60px
        const left = Math.random() * 94; // 0% -> 94% chiều ngang
        const duration = (Math.random() * 6 + 7).toFixed(1); // 7s -> 13s

        bubble.style.width = `${size}px`;
        bubble.style.height = `${size}px`;
        bubble.style.left = `${left}%`;
        bubble.style.animationDuration = `${duration}s`;

        bubble.addEventListener("click", (e) => {
            e.stopPropagation();
            if (bubble.classList.contains("popping")) return;
            bubble.classList.add("popping");
            playPopSound();
            setTimeout(() => bubble.remove(), 260);
        });

        bubble.addEventListener("animationend", () => {
            bubble.remove();
        });

        bubbleLayer.appendChild(bubble);
    };

    // Thả sẵn vài quả lúc mới mở trang + thả đều mỗi 850ms
    for (let i = 0; i < 6; i++) {
        setTimeout(spawnBubble, i * 250);
    }
    setInterval(spawnBubble, 850);
}
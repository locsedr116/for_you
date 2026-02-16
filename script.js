/* CÁC BIẾN CHUNG */
const img = document.getElementById("mainImage");
const overlay = document.getElementById("overlay");
const zoomImg = document.getElementById("zoomImage");
const downloadBtn = document.getElementById("downloadBtn");
const closeBtn = document.getElementById("closeBtn");
const rotateBtn = document.getElementById("rotateBtn");
const letter = document.getElementById("letter");
const viewImageBtn = document.getElementById("viewImageBtn");
const topText = document.getElementById("topText");
const bottomText = document.getElementById("bottomText");

// 🎵 BIẾN NHẠC
const music = document.getElementById("bgMusic");
const musicToggle = document.getElementById("musicToggle");
const musicIcon = document.getElementById("musicIcon");

const musicBar = document.getElementById("musicBar");
const songTitle = document.getElementById("songTitle");
const songSub = document.getElementById("songSub");
const seekRange = document.getElementById("seekRange");
const timeEl = document.getElementById("time");

// NÚT LỰA CHỌN
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const exitBtn = document.getElementById("exitBtn");
const backBtn = document.getElementById("backBtn");
const mainButtons = document.getElementById("mainButtons");
const secondaryButtons = document.getElementById("secondaryButtons");
const questionContainer = document.querySelector(".question-container");

let rotation = 0;
let heartInterval = null;
let fireworkInterval = null;
let isExiting = false;

function startFireworks() {
  if (fireworkInterval) return;

  firework("left");
  firework("right");

  fireworkInterval = setInterval(() => {
    firework("left");
    firework("right");
  }, 3000);
}

/* HỖ TRỢ: Lấy tên bài từ src */
function updateSongInfo() {
    try {
        const src = music.querySelector("source").getAttribute("src") || music.src || "";
        const parts = src.split("/").pop().split("?")[0];
        songTitle.textContent = decodeURIComponent(parts || "Unknown Track");
        songSub.textContent = parts || "";
    } catch (e) {
        songTitle.textContent = "Unknown Track";
        songSub.textContent = "";
    }
}
updateSongInfo();

/* CẬP NHẬT ICON NÚT NHẠC */
function setMusicIcon(isPlaying) {
    if (isPlaying) {
        musicToggle.setAttribute("aria-label", "Tạm dừng nhạc");
        musicIcon.innerHTML = `<rect x="6" y="5" width="4" height="14" rx="1" fill="white"></rect>
                               <rect x="14" y="5" width="4" height="14" rx="1" fill="white"></rect>`;
    } else {
        musicToggle.setAttribute("aria-label", "Phát nhạc");
        musicIcon.innerHTML = `<path d="M5 3v18l15-9L5 3z" fill="white"/>`;
    }
}

/* XỬ LÝ ẢNH CHÍNH */
img.onclick = () => {
    img.classList.add("clicked");
    setTimeout(() => {
        img.classList.remove("clicked");
        overlay.classList.add("show");
        zoomImg.src = img.src;
        downloadBtn.href = img.src;
    }, 200);
};

/* NÚT ĐÓNG / XOAY */
closeBtn.onclick = () => {
    overlay.classList.remove("show");
    rotation = 0;
    zoomImg.style.setProperty("--rot", "0deg");
};
rotateBtn.onclick = () => {
    rotation = (rotation + 180) % 360;
    zoomImg.style.setProperty("--rot", rotation + "deg");
};

/* HIỆU ỨNG TIM BAY (Heart Pixel) */
function createPixelHeart() {
    const heart = document.createElement("div");
    heart.className = "pixel-heart";
    const colors = ["#ff69b4", "#ffd700"];
    const color = colors[Math.floor(Math.random() * colors.length)];
    const pixelSize = Math.floor(Math.random() * 2 + 3);

    heart.style.setProperty("--p", pixelSize + "px");
    heart.style.setProperty("--c", color);
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.bottom = "-40px";
    heart.style.filter = `drop-shadow(0 0 8px ${color})`;
    heart.style.animationDuration = (Math.random() * 3 + 4) + "s";

    const matrix = [0,1,1,0,1,1,0, 1,1,1,1,1,1,1, 1,1,1,1,1,1,1, 0,1,1,1,1,1,0, 0,0,1,1,1,0,0, 0,0,0,1,0,0,0];
    matrix.forEach(v => {
        const px = document.createElement("span");
        if (!v) px.classList.add("empty");
        heart.appendChild(px);
    });
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 8000);
}

function createPixelParticles(x, y) {
    for (let i = 0; i < 12; i++) {
        const p = document.createElement("div");
        p.className = "pixel-particle";
        const angle = Math.random() * Math.PI * 2;
        const distance = Math.random() * 60 + 20;
        p.style.left = x + "px";
        p.style.top = y + "px";
        p.style.setProperty("--x", Math.cos(angle) * distance + "px");
        p.style.setProperty("--y", Math.sin(angle) * distance + "px");
        document.body.appendChild(p);
        setTimeout(() => p.remove(), 700);
    }
}

/* HÀM FORMAT TIME */
function formatTime(sec) {
    if (isNaN(sec)) return "0:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
}

/* ===== PHÁO HOA PIXEL ===== */
const FW_COLORS = ["#FFD700", "#FF69B4"];
const FW_PARTICLES = 10;
const FW_LIFE = 1800;

function firework(side) {
  const x = side === "left" ? 24 : window.innerWidth - 24;
  const y = Math.random() * window.innerHeight * 0.55 + 90;

  for (let i = 0; i < FW_PARTICLES; i++) {
    const p = document.createElement("div");
    p.className = "pixel";

    const color = FW_COLORS[Math.floor(Math.random() * FW_COLORS.length)];
    p.style.background = color;
    p.style.color = color;

    p.style.left = x + "px";
    p.style.top = y + "px";

    const angle = Math.random() * Math.PI * 2;
    const distance = Math.random() * 180 + 60;

    p.style.setProperty("--x", Math.cos(angle) * distance + "px");
    p.style.setProperty("--y", Math.sin(angle) * distance + "px");

    document.body.appendChild(p);
    setTimeout(() => p.remove(), FW_LIFE);
  }
}

/* ===== HÀM HIỆU ỨNG ẨN/HIỆN NÚT ===== */
function hideMainButtons() {
    mainButtons.style.animation = 'fadeOut 0.4s ease forwards';
    setTimeout(() => {
        mainButtons.style.display = 'none';
        mainButtons.style.animation = '';
    }, 400);
}

function showSecondaryButtons() {
    secondaryButtons.style.display = 'flex';
    setTimeout(() => {
        secondaryButtons.style.animation = 'fadeIn 0.4s ease forwards';
    }, 10);
}

function hideSecondaryButtons() {
    secondaryButtons.style.animation = 'fadeOut 0.4s ease forwards';
    setTimeout(() => {
        secondaryButtons.style.display = 'none';
        secondaryButtons.style.animation = '';
    }, 400);
}

function showMainButtons() {
    mainButtons.style.display = 'flex';
    setTimeout(() => {
        mainButtons.style.animation = 'fadeIn 0.4s ease forwards';
    }, 10);
}

/* ===== XỬ LÝ NÚT "CÓ" ===== */
yesBtn.onclick = () => {
    // Thêm hiệu ứng click
    yesBtn.classList.add("clicked");
    setTimeout(() => yesBtn.classList.remove("clicked"), 300);
    
    // 🔥 gọi pháo hoa
    startFireworks();
    
    // 1. Phát nhạc
    if (music) {
        music.play().then(() => {
            setMusicIcon(true);
        }).catch(error => {
            console.log("Trình duyệt chặn phát nhạc tự động: ", error);
            setMusicIcon(false);
        });
    }

    // 2. Hiện nút tròn và thanh tab bar
    musicToggle.classList.add("show");
    musicBar.classList.add("show");
    musicBar.setAttribute("aria-hidden", "false");

    // 3. Hiệu ứng nút "Có"
    yesBtn.classList.add("clicked");

    // 4. Bắn tim
    if (!heartInterval) {
        heartInterval = setInterval(createPixelHeart, 170);
    }

    // 5. Ẩn câu hỏi và hiện lá thư
    setTimeout(() => {
        questionContainer.style.animation = 'fadeOut 0.5s ease forwards';
        setTimeout(() => {
            questionContainer.style.display = "none";
            questionContainer.style.animation = '';
            letter.classList.add("show");
        }, 500);
    }, 400);
};

/* ===== XỬ LÝ NÚT "KHÔNG" ===== */
noBtn.onclick = () => {
    // Thêm hiệu ứng click và rung
    noBtn.classList.add("clicked");
    noBtn.style.animation = 'shake 0.9s ease-in-out';
    setTimeout(() => {
        noBtn.classList.remove("clicked");
        noBtn.style.animation = '';
    }, 900);
    
    // Thêm hiệu ứng đổi câu hỏi
    const questionText = document.querySelector('.question-text');
    questionText.classList.add('changing');
    
    setTimeout(() => {
        questionText.textContent = "Xem ik mò!";
        setTimeout(() => {
            questionText.classList.remove('changing');
        }, 400);
    }, 400);
    
    // Tạo thông báo nhỏ
    const message = document.createElement("div");
    message.textContent = "huhu:<";
    message.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: rgba(0,0,0,0.8);
        color: white;
        padding: 15px 25px;
        border-radius: 20px;
        font-size: 18px;
        font-weight: bold;
        z-index: 10000;
        animation: fadeInOut 2s ease;
    `;
    
    // Thêm animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeInOut {
            0% { opacity: 0; transform: translate(-50%, -50%) scale(0.8); }
            20% { opacity: 1; transform: translate(-50%, -50%) scale(1.1); }
            30% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
            80% { opacity: 1; }
            100% { opacity: 0; }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(message);
    
    // Ẩn nút chính, hiện nút phụ với animation
    hideMainButtons();
    setTimeout(showSecondaryButtons, 400);
    
    // Xóa thông báo sau 2 giây
    setTimeout(() => {
        if (message.parentNode) {
            message.remove();
        }
        if (style.parentNode) {
            style.remove();
        }
    }, 2000);
};

/* ===== XỬ LÝ NÚT "THOÁT" ===== */
exitBtn.onclick = () => {
    // Chặn nếu đang xử lý exit trước đó
    if (isExiting) return;
    isExiting = true;

    // Hiệu ứng click và lắc nút
    exitBtn.classList.add("clicked");
    exitBtn.style.animation = 'shake 0.9s ease-in-out';
    setTimeout(() => {
        exitBtn.classList.remove("clicked");
        exitBtn.style.animation = '';
    }, 900);

    // Xóa overlay và message cũ nếu còn sót (tránh trùng lặp)
    const oldOverlay = document.querySelector('.page-fade-overlay');
    if (oldOverlay) oldOverlay.remove();
    const oldMsg = document.querySelector('.exit-message');
    if (oldMsg) oldMsg.remove();

    // Tạo overlay mờ trang (màu đen chuyển dần)
    const overlay = document.createElement("div");
    overlay.className = "page-fade-overlay";
    document.body.appendChild(overlay);
    setTimeout(() => overlay.classList.add("show"), 10);

    // Tạo thông báo nổi (có class để dễ xóa sau)
    const message = document.createElement("div");
    message.className = "exit-message";               // thêm class để dễ query
    message.textContent = "baibai:<";                  // bạn có thể đổi nội dung
    message.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: rgba(0,0,0,0.8);
        color: white;
        padding: 15px 25px;
        border-radius: 20px;
        font-size: 18px;
        font-weight: bold;
        z-index: 10001;
        animation: fadeInOut 2s ease;
    `;
    document.body.appendChild(message);

    // Sau 2 giây (gần hết hiệu ứng thông báo) thì đóng trang
    setTimeout(() => {
        // Dọn dẹp
        if (message.parentNode) message.remove();
        if (overlay.parentNode) overlay.remove();

        // Reset cờ (phòng trường hợp chuyển hướng không thành công)
        isExiting = false;

        // Thoát thực sự
        if (window.opener) {
            window.close();               // Đóng nếu là popup
        } else {
            window.location.replace("about:blank");
            ; // Chuyển về trang trống
        }
    }, 2000);
};

/* ===== XỬ LÝ NÚT "QUAY LẠI" ===== */
backBtn.onclick = () => {
    // Thêm hiệu ứng click
    backBtn.classList.add("clicked");
    setTimeout(() => backBtn.classList.remove("clicked"), 300);
    
    // Đổi lại câu hỏi gốc
    const questionText = document.querySelector('.question-text');
    questionText.classList.add('changing');
    
    setTimeout(() => {
        questionText.textContent = "Chị có muốn nhận quà hongg?";
        setTimeout(() => {
            questionText.classList.remove('changing');
        }, 400);
    }, 400);
    
    // Ẩn nút phụ, hiện lại nút chính với animation
    hideSecondaryButtons();
    setTimeout(showMainButtons, 400);
};

/* NÚT TRONG LÁ THƯ (Hiện ảnh chính) */
viewImageBtn.onclick = () => {
    // Thêm hiệu ứng click
    viewImageBtn.classList.add("clicked");
    setTimeout(() => viewImageBtn.classList.remove("clicked"), 300);
    
    letter.classList.remove("show");
    setTimeout(() => {
        img.classList.add("show");
        topText.classList.add("show");
        bottomText.classList.add("show");
        const wrapper = document.querySelector(".wrapper");
        wrapper.style.top = "50%";
        wrapper.style.transform = "translate(-50%, -50%)";
    }, 300);
};

/* ======== XỬ LÝ NÚT TRÒN (PHÁT/TẠM DỪNG) ======== */
function toggleMusic() {
    if (!music) return;
    if (music.paused) {
        music.play().then(()=> setMusicIcon(true)).catch(()=> setMusicIcon(false));
    } else {
        music.pause();
        setMusicIcon(false);
    }
}
musicToggle.addEventListener("click", toggleMusic);
music.addEventListener("play", () => setMusicIcon(true));
music.addEventListener("pause", () => setMusicIcon(false));

/* ======== SEEK (THANH KÉO ĐỂ TUA) - LIVE SEEK ======== */
function updateSeekFillByPercent(pct) {
    if (seekRange && typeof pct === "number") {
        seekRange.style.setProperty('--pct', pct + '%');
    }
}

music.addEventListener("timeupdate", () => {
    if (isNaN(music.duration) || music.duration === 0) {
        seekRange.value = 0;
        updateSeekFillByPercent(0);
        timeEl.textContent = formatTime(music.currentTime);
        return;
    }
    const pct = (music.currentTime / music.duration) * 100;
    seekRange.value = pct;
    updateSeekFillByPercent(pct);
    timeEl.textContent = `${formatTime(music.currentTime)} / ${formatTime(music.duration)}`;
});

seekRange.addEventListener("input", (e) => {
    if (isNaN(music.duration) || music.duration === 0) return;
    const pct = Number(seekRange.value) || 0;
    const sec = (pct / 100) * music.duration;
    music.currentTime = sec;
    updateSeekFillByPercent(pct);
    timeEl.textContent = `${formatTime(sec)} / ${formatTime(music.duration)}`;
});

seekRange.addEventListener("change", (e) => {
    if (isNaN(music.duration) || music.duration === 0) return;
    const pct = Number(seekRange.value) || 0;
    music.currentTime = (pct / 100) * music.duration;
    updateSeekFillByPercent(pct);
});

music.addEventListener("loadedmetadata", () => {
    updateSongInfo();
    if (!isNaN(music.duration)) {
        timeEl.textContent = `${formatTime(music.currentTime)} / ${formatTime(music.duration)}`;
        updateSeekFillByPercent( (music.currentTime / music.duration) * 100 );
    }
});

musicToggle.addEventListener("keydown", (e) => {
    if (e.key === " " || e.key === "Enter") {
        e.preventDefault();
        toggleMusic();
    }
});

/* ===== CLICK Ở ĐÂU CŨNG CÓ EFFECT ===== */
document.addEventListener("pointerdown", (e) => {
    // ❌ bỏ qua khi bấm vào input range (thanh kéo nhạc)
    if (e.target.closest(".seek")) return;

    // 🔥 particle nổ tại vị trí bấm
    createPixelParticles(e.clientX, e.clientY);

    // 🌊 ripple tự do (vòng tròn lan)
    const ripple = document.createElement("div");
    ripple.style.position = "fixed";
    ripple.style.left = e.clientX + "px";
    ripple.style.top = e.clientY + "px";
    ripple.style.width = "12px";
    ripple.style.height = "12px";
    ripple.style.borderRadius = "50%";
    ripple.style.background = "rgba(255,255,255,0.7)";
    ripple.style.pointerEvents = "none";
    ripple.style.transform = "translate(-50%, -50%) scale(0)";
    ripple.style.animation = "freeRipple 600ms ease-out";
    ripple.style.zIndex = "99999";

    document.body.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
});
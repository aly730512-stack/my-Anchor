const PAGES = [
  {
    title: "النظرة الأولى",
    paragraphs: [
      "في 14 أبريل 2025 شفتك لأول مرة، ومن ساعتها واللي لفتني بصدق كان جمالك واحترامك وحضورك الهادي.",
      "وقتها كنا لسه غرباء، بس في حاجة جوايا عرفت إنك مش مرور عابر."
    ],
    photo: "./photos/01.jpg",
    caption: "14 أبريل 2025 — أول نظرة"
  },
  {
    title: "العودة والاعتراف",
    paragraphs: [
      "من أوائل شهر مارس رجعت أكلمك تاني، وكان جوايا اهتمام كبير ومحاولات صادقة أقنعك إن مشاعري حقيقية لحد لحظة الاعتراف.",
      "وفي 2 مايو 2026، أول مرة شفتك فيها بعد الاعتراف، كان الإحساس مزيج من فرحة وارتباك حلو يأكد إن القلب اختار صح."
    ],
    photo: "./photos/02.jpg",
    caption: "2 مايو 2026 — أول لقاء بعد الاعتراف"
  },
  {
    title: "الاختيار والونس",
    paragraphs: [
      "الحب عمره ما كان إن طريقنا يخلو من الزعل أو الخلافات، لكن قيمته في إننا بنرجع نسمع بعض ونختار نكمل.",
      "أوعدك أكون ليكي الأمان والونس والسند، وأعوضك عن أي لحظة فاتت قبل وجودي."
    ],
    photo: "./photos/03.jpg",
    caption: "ذكرياتنا وضحكاتنا"
  },
  {
    title: "الخاتمة",
    paragraphs: [
      "كانت هذه أول سنة لنا، وأتمنى أن تكون بداية العمر كله سوا. كل سنة وأنتِ حبيبتي، وكل سنة وأنتِ مرساتي، وكل سنة وقلبي يرسو عندكِ. إلى العمر كله... معكِ.",
      "أحبكِ.. لا لأن حكايتنا خلت من الصعاب، بل لأنني أتمنى أن يكون القادم أجمل، وأن نظل نختار أن نكملها معًا."
    ],
    photo: null,
    caption: ""
  }
];

let currentPage = 0;

const coverScreen = document.getElementById("cover-screen");
const lockScreen = document.getElementById("lock-screen");
const storyScreen = document.getElementById("story-screen");
const goLockBtn = document.getElementById("go-lock-btn");
const unlockForm = document.getElementById("unlock-form");
const passwordInput = document.getElementById("password-input");
const lockError = document.getElementById("lock-error");

const pageTitle = document.getElementById("page-title");
const pageIndicator = document.getElementById("page-indicator");
const storyContent = document.getElementById("story-content");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");

const audio = document.getElementById("bg-audio");
document.getElementById("play-btn").addEventListener("click", () => audio.play().catch(() => {}));
document.getElementById("pause-btn").addEventListener("click", () => audio.pause());
document.getElementById("restart-btn").addEventListener("click", () => {
  audio.currentTime = 0;
  audio.play().catch(() => {});
});

function showScreen(target) {
  [coverScreen, lockScreen, storyScreen].forEach((el) => el.classList.remove("active"));
  target.classList.add("active");
}

goLockBtn.addEventListener("click", () => showScreen(lockScreen));

unlockForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  lockError.textContent = "جاري التحقق...";
  try {
    const res = await fetch("/api/unlock", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password: passwordInput.value })
    });
    const data = await res.json();
    if (res.ok && data.ok) {
      lockError.textContent = "";
      renderPage(0);
      showScreen(storyScreen);
    } else {
      lockError.textContent = data.message || "كلمة المرور غير صحيحة.";
    }
  } catch {
    lockError.textContent = "مشكلة في الاتصال، حاول مرة أخرى.";
  }
});

function renderPage(index) {
  currentPage = Math.max(0, Math.min(PAGES.length - 1, index));
  const page = PAGES[currentPage];

  pageTitle.textContent = page.title;
  pageIndicator.textContent = `${currentPage + 1} / ${PAGES.length}`;

  const paragraphsHtml = page.paragraphs.map((p) => `<p>${p}</p>`).join("");
  const photoHtml = page.photo
    ? `<figure class="photo-slot"><img src="${page.photo}" alt="${page.caption}" onerror="this.parentElement.style.display='none'" /><figcaption class="photo-caption">${page.caption}</figcaption></figure>`
    : "";

  storyContent.innerHTML = paragraphsHtml + photoHtml;
  prevBtn.disabled = currentPage === 0;
  nextBtn.disabled = currentPage === PAGES.length - 1;
}

prevBtn.addEventListener("click", () => renderPage(currentPage - 1));
nextBtn.addEventListener("click", () => renderPage(currentPage + 1));

// العداد الحي من 2 مارس 2026 الساعة 12:00 منتصف الليل بتوقيت القاهرة (+02:00)
const START_DATE = new Date("2026-03-02T00:00:00+02:00");

function updateCounter() {
  const now = new Date();
  let diffSec = Math.max(0, Math.floor((now - START_DATE) / 1000));

  const months = Math.floor(diffSec / (30 * 24 * 3600));
  diffSec %= 30 * 24 * 3600;

  const days = Math.floor(diffSec / (24 * 3600));
  diffSec %= 24 * 3600;

  const hours = Math.floor(diffSec / 3600);
  diffSec %= 3600;

  const minutes = Math.floor(diffSec / 60);
  const seconds = diffSec % 60;

  document.getElementById("c-months").textContent = months;
  document.getElementById("c-days").textContent = days;
  document.getElementById("c-hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("c-minutes").textContent = String(minutes).padStart(2, "0");
  document.getElementById("c-seconds").textContent = String(seconds).padStart(2, "0");
}

updateCounter();
setInterval(updateCounter, 1000);

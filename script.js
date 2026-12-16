// FILE: script.js
const TOTAL_STEPS = 4;
let currentStep = 0;
let selectedPoinIdx = 0;
let activeBabIdx = 0;
let activeSceneIdx = 0;
const selesaiBabSet = new Set();
const jawabanKuis = {};

const POIN_PEMBAHASAN = [
  {
    icon: "🛡️",
    title: "1. Menjaga Kehormatan & Martabat (Hifzh al-'Irdh)",
    shortDesc: "Melindungi harga diri sendiri maupun sesama pengguna dari penghinaan, fitnah, dan penyebaran aib.",
    detailText:
      "Islam sangat memuliakan kehormatan setiap manusia. Di ruang digital yang serba terbuka, satu unggahan yang merendahkan orang lain dapat tersebar luas dalam hitungan detik dan menghancurkan reputasi seseorang seumur hidup."
  },
  {
    icon: "🕊️",
    title: "2. Menjaga Keselamatan & Ketertiban Masyarakat",
    shortDesc: "Mencegah perpecahan sosial akibat hoaks, provokasi SARA, dan ujaran kebencian di dunia maya.",
    detailText:
      "Informasi yang belum terverifikasi atau bernada provokatif berpotensi memicu ketegangan sosial dan kesalahpahaman massal. Sikap tabayun membantu menjaga ketenangan dan persaudaraan."
  },
  {
    icon: "🕌",
    title: "3. Sarana Ibadah & Dakwah Digital (Amar Ma'ruf)",
    shortDesc: "Mengubah gawai dan akun media sosial menjadi ladang pahala jariyah yang mencerahkan.",
    detailText:
      "Dengan niat yang lurus serta ilmu dan adab yang baik, media sosial dapat dimanfaatkan untuk berbagi ilmu agama, nasihat kebaikan, dan konten positif yang bermanfaat."
  },
  {
    icon: "🧠",
    title: "4. Menjaga Kesehatan Mental & Produktivitas",
    shortDesc: "Mengendalikan penggunaan gawai agar terhindar dari kecanduan, perbandingan sosial, dan kelalaian ibadah.",
    detailText:
      "Mengatur waktu layar (screen time) membantu pelajar tetap fokus belajar, menjaga keseimbangan emosi, dan menunaikan kewajiban ibadah tepat waktu."
  }
];

const DAFTAR_BAB = [
  {
    judul: "Bab 1: Hakikat Akhlak Bermedia Sosial",
    dalil: "QS. Al-Isra' [17]: 36 — \"Dan janganlah kamu mengikuti sesuatu yang tidak kamu ketahui...\"",
    isi: "Setiap aktivitas digital berada di bawah pengawasan Allah Swt. dan memiliki konsekuensi moral maupun sosial."
  },
  {
    judul: "Bab 2: Tabayun dalam Menerima Informasi",
    dalil: "QS. Al-Hujurat [49]: 6 — \"...jika seseorang yang fasik datang kepadamu membawa suatu berita, maka telitilah kebenarannya...\"",
    isi: "Biasakan mengecek sumber, tanggal, dan konteks sebelum memercayai atau membagikan pesan berantai."
  },
  {
    judul: "Bab 3: Bahaya Hoaks, Fitnah & Ghibah Digital",
    dalil: "Menyebarkan kabar tanpa fakta dapat merugikan sesama dan memicu konflik.",
    isi: "Hentikan rantai hoaks dengan tidak meneruskan pesan yang belum terbukti kebenarannya."
  },
  {
    judul: "Bab 4: Qaulan Layyinan & Etika Komunikasi",
    dalil: "QS. Taha [20]: 44 — Bertutur kata dengan lemah lembut agar menyentuh kesadaran.",
    isi: "Sampaikan klarifikasi dan tanggapan dengan bahasa yang santun dan menyejukkan."
  },
  {
    judul: "Bab 5: Menjaga Aib & Privasi Sesama",
    dalil: "HR. Muslim — Menutupi aib sesama muslim mendatangkan pertolongan dan penjagaan dari Allah.",
    isi: "Jangan menyebarkan tangkapan layar chat, foto, atau masalah pribadi orang lain tanpa izin."
  },
  {
    judul: "Bab 6: Pelopor Kebaikan Digital",
    dalil: "Sebaik-baik manusia adalah yang paling bermanfaat bagi orang lain.",
    isi: "Gunakan ruang digital untuk menebarkan maslahat, literasi yang sehat, dan ukhuwah."
  }
];

const ADEGAN_VIDEO = [
  {
    sec: 0,
    label: "0:00",
    heading: "Adegan 1: Pesan Berantai Mengejutkan di Grup",
    desc: "Ahmad menerima pesan berantai di grup WhatsApp kelas berisi kabar mengejutkan yang menyudutkan teman tanpa sumber resmi."
  },
  {
    sec: 25,
    label: "0:25",
    heading: "Adegan 2: Berhenti Sejenak & Melakukan Tabayun",
    desc: "Teringat QS. Al-Hujurat ayat 6, Ahmad menahan jarinya, mengecek tanggal serta sumber berita, dan bertanya langsung kepada guru pembina."
  },
  {
    sec: 55,
    label: "0:55",
    heading: "Adegan 3: Klarifikasi Santun & Menjaga Ukhuwah",
    desc: "Setelah terbukti hoaks, Ahmad menyampaikan klarifikasi dengan bahasa yang lembut dan santun (qaulan layyinan) di grup agar teman-teman tidak terprovokasi."
  },
  {
    sec: 85,
    label: "1:25",
    heading: "Adegan 4: Pesan Moral — Pikir Sebelum Klik",
    desc: "Saring sebelum sharing! Jadilah pelopor kebaikan digital yang menjaga lisan dan jari, menutup aib sesama, serta menebarkan maslahat di media sosial."
  }
];

const SOAL_KUIS = [
  {
    q: "1. Sikap paling tepat saat mendapat pesan berantai mengejutkan tanpa sumber resmi adalah...",
    opts: [
      "Langsung meneruskan ke grup lain",
      "Menahan diri, melakukan tabayun, dan mengecek kebenarannya",
      "Membalas dengan nada marah"
    ],
    ans: 1
  },
  {
    q: "2. Dalil utama tentang perintah tabayun saat menerima berita terdapat pada...",
    opts: ["QS. Al-Hujurat ayat 6", "QS. Al-Ikhlas ayat 1", "QS. Al-Fatihah ayat 1"],
    ans: 0
  },
  {
    q: "3. Setelah mengetahui kabar hoaks, sikap klarifikasi yang dianjurkan adalah...",
    opts: [
      "Menyindir di media sosial",
      "Menyebarkan ulang agar orang tahu",
      "Menyampaikan klarifikasi secara santun (qaulan layyinan)"
    ],
    ans: 2
  }
];

function goToStep(stepIndex) {
  currentStep = Math.max(0, Math.min(stepIndex, TOTAL_STEPS - 1));

  document.querySelectorAll(".wizard-step").forEach((el, idx) => {
    el.classList.toggle("is-active", idx === currentStep);
  });

  const topbar = document.getElementById("appTopbar");
  const prevBtn = document.getElementById("btnPrevStep");
  const nextBtn = document.getElementById("btnNextStep");

  if (topbar) {
    topbar.classList.toggle("is-hidden", currentStep < 3);
  }

  if (prevBtn) {
    prevBtn.disabled = currentStep === 0;
  }

  if (nextBtn) {
    nextBtn.disabled = currentStep >= TOTAL_STEPS - 1;
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function prevWizardStep() {
  goToStep(currentStep - 1);
}

function nextWizardStep() {
  goToStep(currentStep + 1);
}

function switchDarkTab(tabName) {
  document.querySelectorAll(".tab-pill").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.darkTab === tabName);
  });
  document.querySelectorAll(".dark-panel").forEach((panel) => {
    panel.classList.toggle("is-active", panel.id === `dark-panel-${tabName}`);
  });
}

function renderPoinPembahasan() {
  const grid = document.getElementById("poinCardsGrid");
  const box = document.getElementById("poinDetailBox");
  if (!grid || !box) return;

  grid.innerHTML = POIN_PEMBAHASAN.map((item, idx) => {
    const active = idx === selectedPoinIdx;
    return `
      <div class="poin-card ${active ? "is-selected" : ""}" onclick="selectPoin(${idx})">
        <div class="poin-card-top">
          <span>${item.icon}</span>
          <span class="poin-status-badge">${active ? "Sedang Dibuka ✓" : "Klik Detail ›"}</span>
        </div>
        <h4>${item.title}</h4>
        <p>${item.shortDesc}</p>
      </div>
    `;
  }).join("");

  const current = POIN_PEMBAHASAN[selectedPoinIdx];
  box.innerHTML = `
    <div class="poin-detail-head">
      <h4>${current.icon} ${current.title}</h4>
      <span class="uraian-tag">Uraian Mendalam</span>
    </div>
    <p style="margin:0;color:#e2e8f0;line-height:1.6;">${current.detailText}</p>
  `;
}

function selectPoin(idx) {
  selectedPoinIdx = idx;
  renderPoinPembahasan();
}

function renderBab() {
  const nav = document.getElementById("babNavList");
  const card = document.getElementById("babDetailCard");
  if (!nav || !card) return;

  nav.innerHTML = DAFTAR_BAB.map((b, idx) => {
    const done = selesaiBabSet.has(idx);
    const active = idx === activeBabIdx;
    return `
      <button type="button" class="bab-pick-btn ${active ? "is-active" : ""}" onclick="selectBab(${idx})">
        <div style="font-weight:700;font-size:0.88rem;">${b.judul}</div>
        <div style="font-size:0.75rem;color:#94a3b8;margin-top:3px;">${done ? "✓ Selesai dibaca" : "Belum dibaca"}</div>
      </button>
    `;
  }).join("");

  const cur = DAFTAR_BAB[activeBabIdx];
  const isDone = selesaiBabSet.has(activeBabIdx);

  card.innerHTML = `
    <h4 style="margin:0 0 10px;font-size:1.1rem;color:#5eead4;">${cur.judul}</h4>
    <p style="margin:0 0 12px;padding:10px 14px;background:#071120;border-left:3px solid #2dd4bf;border-radius:8px;color:#ccfbf1;font-size:0.88rem;">${cur.dalil}</p>
    <p style="margin:0 0 16px;color:#cbd5e1;line-height:1.6;">${cur.isi}</p>
    <button type="button" class="dark-btn" onclick="tandaiBab(${activeBabIdx})">${isDone ? "✓ Sudah Ditandai Selesai" : "Tandai Bab Selesai"}</button>
  `;
}

function selectBab(idx) {
  activeBabIdx = idx;
  renderBab();
}

function tandaiBab(idx) {
  selesaiBabSet.add(idx);
  const badge = document.getElementById("topMateriProgress");
  if (badge) badge.textContent = `${selesaiBabSet.size}/${DAFTAR_BAB.length} Bab`;
  renderBab();
}

function formatSec(s) {
  const safe = Math.max(0, Math.floor(s || 0));
  return `${Math.floor(safe / 60)}:${String(safe % 60).padStart(2, "0")}`;
}

function syncScene(idx, seek = false, play = false) {
  activeSceneIdx = Math.max(0, Math.min(idx, ADEGAN_VIDEO.length - 1));
  const scene = ADEGAN_VIDEO[activeSceneIdx];
  const video = document.getElementById("adabnetVideo");

  document.querySelectorAll(".scene-pick-btn").forEach((btn, i) => {
    btn.classList.toggle("is-active", i === activeSceneIdx);
  });

  const heading = document.getElementById("videoSceneHeading");
  const counter = document.getElementById("sceneCounterBadge");
  const clock = document.getElementById("videoClockBadge");
  const synBox = document.getElementById("sceneSynopsisBox");
  const prevBtn = document.getElementById("btnPrevScene");
  const nextBtn = document.getElementById("btnNextScene");

  if (heading) heading.textContent = scene.heading;
  if (counter) counter.textContent = `Adegan ${activeSceneIdx + 1} dari ${ADEGAN_VIDEO.length}`;
  if (clock) clock.textContent = `${scene.label} / 1:50`;
  if (prevBtn) prevBtn.disabled = activeSceneIdx === 0;
  if (nextBtn) nextBtn.disabled = activeSceneIdx === ADEGAN_VIDEO.length - 1;

  if (synBox) {
    synBox.innerHTML = `
      <strong style="color:#5eead4;">${scene.heading}</strong>
      <p style="margin:6px 0 0;color:#cbd5e1;line-height:1.55;">${scene.desc}</p>
    `;
  }

  if (seek && video) {
    const target =
      Number.isFinite(video.duration) && video.duration > 0
        ? Math.min(scene.sec, Math.max(0, video.duration - 0.5))
        : scene.sec;
    video.currentTime = target;
    if (play) video.play().catch(() => {});
  }
}

function initVideo() {
  const video = document.getElementById("adabnetVideo");
  const prevBtn = document.getElementById("btnPrevScene");
  const nextBtn = document.getElementById("btnNextScene");
  const clock = document.getElementById("videoClockBadge");

  document.querySelectorAll(".scene-pick-btn").forEach((btn, idx) => {
    btn.addEventListener("click", () => {
      const val = Number(btn.dataset.sec);
      if (!Number.isNaN(val)) {
        ADEGAN_VIDEO[idx].sec = val;
        ADEGAN_VIDEO[idx].label = formatSec(val);
      }
      syncScene(idx, true, true);
    });
  });

  if (prevBtn) prevBtn.addEventListener("click", () => syncScene(activeSceneIdx - 1, true, true));
  if (nextBtn) nextBtn.addEventListener("click", () => syncScene(activeSceneIdx + 1, true, true));

  if (video) {
    video.addEventListener("timeupdate", () => {
      if (clock) clock.textContent = `${formatSec(video.currentTime)} / 1:50`;
      let found = 0;
      for (let i = 0; i < ADEGAN_VIDEO.length; i++) {
        if (video.currentTime >= ADEGAN_VIDEO[i].sec) found = i;
      }
      if (found !== activeSceneIdx) syncScene(found, false, false);
    });
  }

  syncScene(0, false, false);
}

function renderQuiz() {
  const box = document.getElementById("quizBox");
  if (!box) return;

  box.innerHTML =
    SOAL_KUIS.map((item, qIdx) => {
      const opts = item.opts
        .map((opt, oIdx) => {
          const picked = jawabanKuis[qIdx] === oIdx;
          return `
            <button type="button" class="bab-pick-btn ${picked ? "is-active" : ""}" style="width:100%;margin-bottom:8px;" onclick="pilihJawaban(${qIdx}, ${oIdx})">
              ${opt}
            </button>
          `;
        })
        .join("");

      return `<div style="margin-bottom:16px;"><div style="font-weight:700;margin-bottom:8px;">${item.q}</div>${opts}</div>`;
    }).join("") +
    `
      <button type="button" class="dark-btn" onclick="hitungSkor()">Hitung Skor</button>
      <div id="hasilSkorText" style="margin-top:12px;font-weight:700;color:#5eead4;"></div>
    `;
}

function pilihJawaban(qIdx, oIdx) {
  jawabanKuis[qIdx] = oIdx;
  renderQuiz();
}

function hitungSkor() {
  let benar = 0;
  SOAL_KUIS.forEach((item, idx) => {
    if (jawabanKuis[idx] === item.ans) benar++;
  });
  const skor = Math.round((benar / SOAL_KUIS.length) * 100);
  const topSkor = document.getElementById("topSkorKuis");
  const hasil = document.getElementById("hasilSkorText");
  if (topSkor) topSkor.textContent = `${skor}`;
  if (hasil) hasil.textContent = `Benar ${benar}/${SOAL_KUIS.length} — Skor: ${skor}`;
}

document.addEventListener("DOMContentLoaded", () => {
  goToStep(0);
  renderPoinPembahasan();
  renderBab();
  initVideo();
  renderQuiz();
});
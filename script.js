// FILE: script.js
let selectedPoinIdx = 0;
let activeBabIdx = 0;
let activeSceneIdx = 0;
let quizSubmitted = false;
const selesaiBabSet = new Set();
const jawabanKuis = {};
const jawabanKasus = {};

const POIN_PEMBAHASAN = [
  {
    icon: "🛡️",
    title: "1. Menjaga Kehormatan & Martabat (Hifzh al-'Irdh)",
    shortDesc: "Melindungi harga diri sendiri maupun sesama pengguna dari penghinaan, fitnah, dan penyebaran aib.",
    detailText:
      "Islam sangat memuliakan kehormatan setiap manusia. Di ruang digital yang serba terbuka, satu unggahan yang merendahkan orang lain dapat tersebar luas dalam hitungan detik dan menghancurkan reputasi seseorang seumur hidup.",
    exampleNote: "Contoh penerapan: tidak mengunggah tangkapan layar chat pribadi, ejekan, atau aib teman ke status maupun grup publik."
  },
  {
    icon: "🕊️",
    title: "2. Menjaga Keselamatan & Ketertiban Masyarakat",
    shortDesc: "Mencegah perpecahan sosial akibat hoaks, provokasi SARA, dan ujaran kebencian di dunia maya.",
    detailText:
      "Informasi yang belum terverifikasi atau bernada provokatif berpotensi memicu ketegangan sosial dan kesalahpahaman massal. Sikap tabayun membantu menjaga ketenangan dan persaudaraan.",
    exampleNote: "Contoh penerapan: menghentikan pesan berantai yang memicu permusuhan dan mengonfirmasinya kepada sumber resmi atau guru."
  },
  {
    icon: "🕌",
    title: "3. Sarana Ibadah & Dakwah Digital (Amar Ma'ruf)",
    shortDesc: "Mengubah gawai dan akun media sosial menjadi ladang pahala jariyah yang mencerahkan.",
    detailText:
      "Dengan niat yang lurus serta ilmu dan adab yang baik, media sosial dapat dimanfaatkan untuk berbagi ilmu agama, nasihat kebaikan, dan konten positif yang bermanfaat.",
    exampleNote: "Contoh penerapan: membagikan ringkasan pelajaran, ajakan kebaikan, dan informasi valid yang membantu teman belajar."
  },
  {
    icon: "🧠",
    title: "4. Menjaga Kesehatan Mental & Produktivitas",
    shortDesc: "Mengendalikan penggunaan gawai agar terhindar dari kecanduan, perbandingan sosial, dan kelalaian ibadah.",
    detailText:
      "Mengatur waktu layar (screen time) membantu pelajar tetap fokus belajar, menjaga keseimbangan emosi, dan menunaikan kewajiban ibadah tepat waktu.",
    exampleNote: "Contoh penerapan: menjadwalkan waktu bebas gawai saat belajar, beribadah, dan beristirahat malam."
  }
];

const DAFTAR_BAB = [
  {
    shortTitle: "Akhlak Digital",
    judul: "Bab 1: Hakikat Akhlak Bermedia Sosial",
    tujuan: "Memahami makna akhlak dalam perspektif Islam dan kaitannya dengan perilaku bermedia sosial bagi pelajar SMA/MA kelas XI.",
    dalil: "QS. Al-Isra' [17]: 36 — Pesan agar manusia tidak bertindak berdasarkan dugaan atau ketidaktahuan, karena pendengaran, penglihatan, dan hati akan dimintai pertanggungjawaban.",
    subbab: [
      {
        subjudul: "A. Pengertian Akhlak dan Ruang Digital",
        paragraf: [
          "Dalam ajaran Islam, akhlak adalah sifat yang tertanam kuat dalam jiwa yang melahirkan perbuatan secara spontan tanpa perlu dipikirkan panjang. Akhlak terbagi menjadi akhlak mahmudah (terpuji) dan akhlak mazmumah (tercela).",
          "Kemajuan teknologi informasi menghadirkan media sosial sebagai ruang interaksi baru. Meski tidak bertatap muka secara langsung, setiap aktivitas di ruang digital tetap merupakan perbuatan manusia yang bernilai moral dan spiritual."
        ]
      },
      {
        subjudul: "B. Muraqabah dan Tanggung Jawab Jejak Digital",
        paragraf: [
          "Konsep muraqabah berarti menyadari bahwa Allah Swt. senantiasa mengawasi setiap gerak-gerik hamba-Nya, termasuk saat mengetik komentar, mengunggah foto, atau menekan tombol bagikan.",
          "Berbeda dengan ucapan lisan yang cepat berlalu, jejak digital cenderung tersimpan lama dan mudah didokumentasikan. Oleh sebab itu, kesadaran diri sebelum bertindak menjadi fondasi utama akhlak digital."
        ]
      },
      {
        subjudul: "C. Contoh Kasus & Hikmah Pembelajaran",
        paragraf: [
          "Contoh kasus: seorang siswa mengunggah status sindiran samar di media sosial setelah berselisih pendapat di kelas. Meski tidak menyebut nama, teman-teman satu angkatan langsung menebak maksudnya sehingga memicu ketegangan.",
          "Hikmahnya, kedewasaan beragama di era digital tampak dari kemampuan menahan emosi, menjaga martabat diri, dan memastikan setiap unggahan membawa manfaat."
        ]
      }
    ],
    refleksiBab: "Sebelum menekan tombol kirim atau unggah, tanyakan pada diri sendiri: apakah tindakan ini diridai Allah dan bermanfaat bagi orang lain?"
  },
  {
    shortTitle: "Tabayun",
    judul: "Bab 2: Tabayun dalam Menerima Informasi",
    tujuan: "Menerapkan prinsip tabayun saat menghadapi berita, pesan berantai, dan konten viral di media sosial.",
    dalil: "QS. Al-Hujurat [49]: 6 — Panduan bagi orang beriman untuk meneliti dan memverifikasi kebenaran berita agar tidak menimbulkan kerugian akibat kecerobohan.",
    subbab: [
      {
        subjudul: "A. Hakikat Tabayun di Era Banjir Informasi",
        paragraf: [
          "Tabayun secara bahasa berarti mencari kejelasan hingga terang benderang. Dalam konteks digital, tabayun adalah proses verifikasi fakta sebelum memercayai atau menyebarkan informasi.",
          "Di tengah derasnya arus informasi, kecepatan sering kali mengalahkan ketelitian. Sikap tergesa-gesa menyebarkan kabar yang belum jelas dapat merugikan pihak lain dan menimbulkan penyesalan."
        ]
      },
      {
        subjudul: "B. Langkah Praktis Melakukan Tabayun",
        paragraf: [
          "Langkah pertama adalah berhenti sejenak dan tidak langsung bereaksi emosional, terutama pada berita yang memancing amarah, takut, atau kebencian.",
          "Langkah berikutnya adalah memeriksa sumber resmi, tanggal peristiwa, kesesuaian judul dengan isi, serta menanyakannya kepada pihak terpercaya seperti guru, orang tua, atau lembaga berwenang."
        ]
      },
      {
        subjudul: "C. Contoh Kasus & Hikmah Pembelajaran",
        paragraf: [
          "Contoh kasus: beredar pesan berantai di grup kelas tentang perubahan jadwal ujian atau isu pelanggaran siswa yang belum jelas asal-usulnya. Siswa yang bertabayun akan mengecek pengumuman resmi sekolah atau bertanya kepada wali kelas sebelum ikut menyebarkan.",
          "Hikmahnya, tabayun melindungi masyarakat dari kepanikan palsu dan melatih berpikir kritis secara beradab."
        ]
      }
    ],
    refleksiBab: "Apakah kamu sudah membiasakan mengecek sumber dan fakta sebelum meneruskan pesan berantai hari ini?"
  },
  {
    shortTitle: "Hoaks & Ghibah",
    judul: "Bab 3: Bahaya Hoaks, Fitnah & Ghibah Digital",
    tujuan: "Mengenali dampak buruk hoaks, fitnah, dan ghibah di ruang digital serta menghindari keterlibatan di dalamnya.",
    dalil: "Ajaran Islam melarang keras menyebarkan kebohongan, tuduhan tanpa bukti, dan membicarakan keburukan orang lain yang dapat merusak kehormatan dan persaudaraan.",
    subbab: [
      {
        subjudul: "A. Memahami Hoaks dan Fitnah Digital",
        paragraf: [
          "Hoaks adalah informasi yang tidak sesuai fakta namun dikemas seolah-olah benar, sedangkan fitnah adalah tuduhan atau kabar bohong yang mencemarkan nama baik seseorang atau kelompok.",
          "Di media sosial, penyebaran hoaks sering dipercepat oleh fitur bagikan ulang. Seseorang yang ikut meneruskan kabar palsu tanpa memeriksa kebenarannya turut memperluas dampak buruk informasi tersebut."
        ]
      },
      {
        subjudul: "B. Ghibah dalam Obrolan Grup dan Komentar",
        paragraf: [
          "Ghibah tidak hanya terjadi dalam percakapan lisan, tetapi juga melalui obrolan grup chat, komentar terselubung, maupun sindiran di linimasa yang membicarakan kekurangan orang lain.",
          "Membuka kelemahan atau kesalahan orang lain di hadapan banyak orang dapat melukai perasaan, meruntuhkan kepercayaan, dan memperkeruh suasana pertemanan."
        ]
      },
      {
        subjudul: "C. Contoh Kasus & Hikmah Pembelajaran",
        paragraf: [
          "Contoh kasus: sekelompok siswa membicarakan kekurangan teman sekelas di grup chat sambil bercanda. Ketika pesan tersebut bocor atau terbaca oleh yang bersangkutan, tercipta rasa sakit hati dan perpecahan di kelas.",
          "Hikmahnya, memutus rantai hoaks dan ghibah digital merupakan bentuk perlindungan terhadap ukhuwah dan ketertiban bersama."
        ]
      }
    ],
    refleksiBab: "Jika melihat obrolan yang mulai menjurus pada ejekan atau kabar tidak pasti, bagaimana cara kamu bersikap?"
  },
  {
    shortTitle: "Qaulan Layyinan",
    judul: "Bab 4: Qaulan Layyinan & Etika Komunikasi",
    tujuan: "Membiasakan komunikasi digital yang santun, lembut, dan membangun (qaulan layyinan) dalam diskusi maupun klarifikasi.",
    dalil: "QS. Taha [20]: 44 — Tuntunan untuk menyampaikan perkataan dengan lemah lembut agar dapat menyentuh kesadaran tanpa memicu perlawanan yang tidak perlu.",
    subbab: [
      {
        subjudul: "A. Makna Qaulan Layyinan dalam Interaksi Digital",
        paragraf: [
          "Qaulan layyinan berarti perkataan yang lembut, halus, dan penuh pertimbangan. Lembut di sini bukan berarti lemah atau membenarkan kesalahan, melainkan tegas dalam prinsip namun santun dalam penyampaian.",
          "Tanpa intonasi suara dan ekspresi wajah, teks di media sosial mudah disalahartikan sebagai nada marah atau merendahkan. Oleh karena itu, pemilihan kata menjadi sangat menentukan."
        ]
      },
      {
        subjudul: "B. Etika Berbeda Pendapat dan Klarifikasi",
        paragraf: [
          "Perbedaan pandangan dalam diskusi kelas atau media sosial adalah hal yang wajar. Etika komunikasi menuntut kita fokus pada gagasan, bukan menyerang pribadi lawan bicara.",
          "Saat meluruskan informasi keliru, gunakan bahasa yang menghargai, jelas, dan menenangkan agar orang lain lebih mudah menerima kebenaran."
        ]
      },
      {
        subjudul: "C. Contoh Kasus & Hikmah Pembelajaran",
        paragraf: [
          "Contoh kasus: ada teman yang salah memahami informasi tugas sekolah di grup kelas. Menjawab dengan kalimat yang sopan dan jelas jauh lebih efektif membuat suasana kelas tetap kondusif dibanding membalas dengan nada ketus.",
          "Hikmahnya, bahasa yang santun menumbuhkan rasa saling menghargai dan mencegah konflik berkepanjangan."
        ]
      }
    ],
    refleksiBab: "Sudahkah kalimat yang kamu tulis di komentar atau pesan singkat mencerminkan sikap santun dan saling menghargai?"
  },
  {
    shortTitle: "Privasi & Aib",
    judul: "Bab 5: Menjaga Aib & Privasi Sesama",
    tujuan: "Menghormati privasi data pribadi dan membiasakan menutup aib sesama di lingkungan digital.",
    dalil: "Hadis Riwayat Muslim — Menegaskan keutamaan menutupi aib seorang muslim agar Allah juga menutupi aibnya di dunia dan akhirat.",
    subbab: [
      {
        subjudul: "A. Batas Privasi dan Amanah Informasi",
        paragraf: [
          "Tidak semua hal yang kita ketahui atau kita lihat layak dibagikan ke ruang publik. Percakapan pribadi, foto orang lain, nomor telepon, alamat, maupun kondisi keluarga merupakan ranah privasi yang harus dihormati.",
          "Menyebarkan informasi pribadi tanpa izin bukan hanya melanggar adab, tetapi juga dapat menimbulkan risiko keamanan dan penyalahgunaan data."
        ]
      },
      {
        subjudul: "B. Bahaya Penyalahgunaan Tangkapan Layar (Screenshot)",
        paragraf: [
          "Fitur tangkapan layar memudahkan siapa saja merekam percakapan atau unggahan. Jika disalahgunakan untuk mempermalukan orang lain, tindakan ini dapat merusak kepercayaan antarindividu.",
          "Menjaga amanah percakapan adalah bagian dari kejujuran dan akhlak terpuji yang harus dijaga dalam pertemanan maupun kegiatan organisasi."
        ]
      },
      {
        subjudul: "C. Contoh Kasus & Hikmah Pembelajaran",
        paragraf: [
          "Contoh kasus: seseorang mengambil tangkapan layar curhatan atau kesalahan kecil temannya lalu mengirimkannya ke pihak lain. Sikap tersebut merusak rasa aman dalam berteman.",
          "Hikmahnya, menjaga aib dan privasi orang lain membangun rasa saling percaya serta mencerminkan kemuliaan akhlak."
        ]
      }
    ],
    refleksiBab: "Apakah kamu selalu meminta izin dan menjaga kerahasiaan sebelum membagikan foto atau tangkapan layar milik orang lain?"
  },
  {
    shortTitle: "Pelopor Kebaikan",
    judul: "Bab 6: Pelopor Kebaikan Digital",
    tujuan: "Mengembangkan peran aktif pelajar muslim sebagai penyebar konten positif, literasi sehat, dan maslahat di media sosial.",
    dalil: "Hadis tentang kemanfaatan — Mengajak manusia untuk menjadi pribadi yang menghadirkan manfaat sebesar-besarnya bagi sesama.",
    subbab: [
      {
        subjudul: "A. Dari Konsumen Pasif Menjadi Kreator Bermaslahat",
        paragraf: [
          "Pelajar di era digital tidak cukup hanya menghindari keburukan, tetapi juga perlu menghadirkan kebaikan. Konten edukatif, motivasi belajar, kutipan hikmah, dan informasi bermanfaat dapat menjadi nilai tambah di ruang digital.",
          "Dengan niat ikhlas dan keteladanan, aktivitas digital dapat diarahkan menjadi sarana belajar dan saling menguatkan."
        ]
      },
      {
        subjudul: "B. Menjaga Keseimbangan Waktu dan Ibadah",
        paragraf: [
          "Media sosial hanyalah alat bantu, bukan tujuan utama hidup. Pengaturan waktu yang baik memastikan kewajiban ibadah, belajar, istirahat, dan interaksi keluarga tidak terabaikan.",
          "Mengendalikan diri dari scrolling berlebihan membantu menjaga fokus, kesehatan mental, dan produktivitas harian."
        ]
      },
      {
        subjudul: "C. Contoh Kasus & Hikmah Pembelajaran",
        paragraf: [
          "Contoh kasus: siswa membuat ringkasan materi pelajaran, infografis adab, atau ajakan positif yang membantu teman-teman menghadapi ujian dan menjaga semangat belajar.",
          "Hikmahnya, teknologi yang diarahkan dengan iman dan adab akan menjadi sarana kebaikan yang membawa keberkahan."
        ]
      }
    ],
    refleksiBab: "Kebaikan kecil apa yang bisa kamu bagikan atau lakukan di ruang digital minggu ini untuk memberi manfaat bagi sekitar?"
  }
];

const DAFTAR_KASUS = [
  {
    title: "Kasus 1: Pesan Berantai Mengejutkan di Grup Kelas",
    context:
      "Seorang anggota grup WhatsApp kelas mengirim pesan berantai bertuliskan 'Diteruskan berkali-kali' yang menuduh seorang teman berbuat curang tanpa bukti dan tanpa sumber resmi.",
    opts: [
      "A. Langsung meneruskan pesan tersebut ke grup lain agar teman-teman cepat tahu.",
      "B. Menahan diri tidak menyebarkannya, lalu melakukan tabayun dengan mengecek fakta dan mengonfirmasi kepada guru pembina.",
      "C. Membalas dengan sindiran tajam di grup agar pengirimnya merasa malu."
    ],
    correct: 1,
    feedbackRight:
      "Tepat! Menahan diri dan melakukan tabayun (QS. Al-Hujurat [49]: 6) mencegah tersebarnya fitnah serta menjaga nama baik dan ketertiban kelas.",
    feedbackWrong:
      "Kurang tepat. Menyebarkan kabar tanpa verifikasi atau membalas dengan sindiran berpotensi memperluas fitnah dan memicu konflik."
  },
  {
    title: "Kasus 2: Tangkapan Layar (Screenshot) Obrolan Pribadi",
    context:
      "Temanmu mengirimkan tangkapan layar chat pribadi yang berisi keluhan seorang siswa tentang tugas kelompok, lalu mengajakmu membagikannya ke akun media sosial.",
    opts: [
      "A. Mengunggahnya dengan menutupi foto profilnya saja agar tetap ramai.",
      "B. Menolak menyebarkannya serta menasihati secara santun agar privasi dan aib sesama tetap dijaga.",
      "C. Menjadikannya bahan candaan di kolom komentar publik."
    ],
    correct: 1,
    feedbackRight:
      "Tepat! Menjaga kerahasiaan percakapan dan menutup aib sesama mencerminkan amanah, empati, dan akhlak terpuji di ruang digital.",
    feedbackWrong:
      "Kurang tepat. Membagikan tangkapan layar percakapan pribadi ke ruang publik atau menjadikannya bahan ejekan melanggar privasi dan merusak ukhuwah."
  }
];

const ADEGAN_VIDEO = [
  {
    label: "Adegan 1",
    heading: "Adegan 1: Pesan Berantai Mengejutkan di Grup",
    desc: "Seorang remaja bernama Ahmad menerima pesan berantai di grup WhatsApp kelas berisi kabar mengejutkan yang menyudutkan seorang teman tanpa disertai sumber resmi."
  },
  {
    label: "Adegan 2",
    heading: "Adegan 2: Berhenti Sejenak & Melakukan Tabayun",
    desc: "Teringat QS. Al-Hujurat ayat 6 tentang perintah tabayun, Ahmad menahan jarinya untuk tidak meneruskan pesan tersebut. Ia mengecek tanggal, sumber berita, dan bertanya langsung kepada guru pembina."
  },
  {
    label: "Adegan 3",
    heading: "Adegan 3: Klarifikasi Santun & Menjaga Ukhuwah",
    desc: "Setelah terbukti kabar tersebut adalah hoaks, Ahmad menyampaikan klarifikasi dengan bahasa yang lembut dan santun (qaulan layyinan) di grup agar teman-temannya tidak ikut terprovokasi."
  },
  {
    label: "Adegan 4",
    heading: "Adegan 4: Pesan Moral — Pikir Sebelum Klik",
    desc: "Saring sebelum sharing! Jadilah pelopor kebaikan digital yang menjaga lisan dan jari, menutup aib sesama, serta menebarkan maslahat di media sosial."
  }
];

const SOAL_KUIS = [
  {
    q: "1. Sikap paling tepat saat menerima pesan berantai mengejutkan tanpa sumber resmi adalah...",
    opts: [
      "Langsung meneruskan ke grup lain",
      "Menahan diri, melakukan tabayun, dan mengecek kebenarannya",
      "Membalas dengan nada marah di grup"
    ],
    ans: 1,
    pembahasan: "Prinsip tabayun menuntut kita meneliti kebenaran informasi sebelum memercayai atau menyebarkannya."
  },
  {
    q: "2. Dalil utama tentang kewajiban melakukan tabayun saat menerima berita terdapat pada...",
    opts: ["QS. Al-Hujurat [49]: 6", "QS. Al-Ikhlas [112]: 1", "QS. Al-Fatihah [1]: 1"],
    ans: 0,
    pembahasan: "QS. Al-Hujurat ayat 6 memerintahkan orang beriman untuk meneliti berita agar tidak mencelakakan kaum secara tidak sadar."
  },
  {
    q: "3. Setelah mengetahui bahwa suatu kabar adalah hoaks, sikap klarifikasi yang dianjurkan adalah...",
    opts: [
      "Menyindir di media sosial",
      "Menyebarkan ulang agar banyak orang tahu",
      "Menyampaikan klarifikasi secara santun (qaulan layyinan)"
    ],
    ans: 2,
    pembahasan: "Klarifikasi yang baik disampaikan dengan qaulan layyinan (lembut dan santun) agar meredam provokasi dan menjaga ukhuwah."
  },
  {
    q: "4. Kesadaran bahwa Allah Swt. senantiasa mengawasi setiap ketikan dan unggahan di dunia maya disebut...",
    opts: ["Muraqabah", "Namimah", "Tabzir"],
    ans: 0,
    pembahasan: "Muraqabah adalah kesadaran diri bahwa Allah mengawasi seluruh perbuatan, termasuk jejak digital."
  },
  {
    q: "5. Membagikan tangkapan layar percakapan atau foto pribadi orang lain tanpa izin termasuk pelanggaran terhadap...",
    opts: ["Hak cipta iklan", "Privasi dan amanah menjaga aib sesama", "Aturan tanda baca"],
    ans: 1,
    pembahasan: "Menjaga privasi dan menutup aib sesama merupakan bagian penting dari akhlak bermedia sosial."
  },
  {
    q: "6. Prinsip 'Saring Sebelum Sharing' pada intinya mengajarkan pelajar untuk...",
    opts: [
      "Mengejar jumlah suka dan komentar terbanyak",
      "Menilai kebenaran, manfaat, dan kesantunan konten sebelum membagikannya",
      "Mengabaikan seluruh informasi di grup kelas"
    ],
    ans: 1,
    pembahasan: "Saring sebelum sharing berarti memastikan informasi benar, bermanfaat, santun, dan tidak merugikan pihak lain."
  }
];

function openView(viewName) {
  document.querySelectorAll(".app-view").forEach((el) => {
    el.classList.toggle("is-active", el.id === `view-${viewName}`);
  });

  const topbar = document.getElementById("appTopbar");
  if (topbar) {
    topbar.classList.toggle("is-hidden", viewName === "splash");
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openExitModal() {
  const modal = document.getElementById("exitModal");
  if (modal) modal.classList.remove("is-hidden");
}

function closeExitModal() {
  const modal = document.getElementById("exitModal");
  if (modal) modal.classList.add("is-hidden");
}

function confirmExit() {
  closeExitModal();
  openView("splash");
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
    <div class="poin-example-note">${current.exampleNote}</div>
  `;
}

function selectPoin(idx) {
  selectedPoinIdx = idx;
  renderPoinPembahasan();
}

function renderBab() {
  const tabsRow = document.getElementById("babTabsRow");
  const card = document.getElementById("babDetailCard");
  const btnPrev = document.getElementById("btnPrevBab");
  const btnNext = document.getElementById("btnNextBab");
  if (!tabsRow || !card) return;

  tabsRow.innerHTML = DAFTAR_BAB.map((b, idx) => {
    const done = selesaiBabSet.has(idx);
    const active = idx === activeBabIdx;
    return `
      <button type="button" class="bab-tab-btn ${active ? "is-active" : ""}" onclick="selectBab(${idx})">
        <span class="bab-tab-num">Bab ${idx + 1} ${done ? "✓" : ""}</span>
        <span class="bab-tab-title">${b.shortTitle}</span>
      </button>
    `;
  }).join("");

  const cur = DAFTAR_BAB[activeBabIdx];
  const isDone = selesaiBabSet.has(activeBabIdx);

  const subbabHtml = cur.subbab
    .map(
      (sb) => `
        <div class="bab-subbab-block">
          <h5>${sb.subjudul}</h5>
          ${sb.paragraf.map((p) => `<p class="bab-paragraf-buku">${p}</p>`).join("")}
        </div>
      `
    )
    .join("");

  card.innerHTML = `
    <div class="bab-buku-header">
      <span class="uraian-tag">MATERI LENGKAP • BAB ${activeBabIdx + 1} DARI ${DAFTAR_BAB.length}</span>
      <h4 class="bab-buku-title">${cur.judul}</h4>
      <p class="bab-tujuan-box"><strong>Tujuan Pembelajaran:</strong> ${cur.tujuan}</p>
    </div>
    <div class="bab-dalil-box">${cur.dalil}</div>
    <div class="bab-isi-buku">${subbabHtml}</div>
    <div class="bab-refleksi-box">
      <strong>Refleksi Bab:</strong> ${cur.refleksiBab}
    </div>
    <div class="bab-action-bar">
      <button type="button" class="dark-btn" onclick="tandaiBab(${activeBabIdx})">${isDone ? "✓ Sudah Ditandai Selesai" : "Tandai Bab Selesai"}</button>
    </div>
  `;

  if (btnPrev) {
    btnPrev.disabled = activeBabIdx === 0;
  }
  if (btnNext) {
    btnNext.textContent =
      activeBabIdx < DAFTAR_BAB.length - 1
        ? `Lanjut ke Bab ${activeBabIdx + 2} →`
        : "Lanjut ke Studi Kasus →";
  }
}

function selectBab(idx) {
  activeBabIdx = Math.max(0, Math.min(idx, DAFTAR_BAB.length - 1));
  renderBab();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function prevBab() {
  if (activeBabIdx > 0) selectBab(activeBabIdx - 1);
}

function nextBab() {
  if (activeBabIdx < DAFTAR_BAB.length - 1) {
    selectBab(activeBabIdx + 1);
  } else {
    openView("kasus");
  }
}

function tandaiBab(idx) {
  selesaiBabSet.add(idx);
  const badge = document.getElementById("topMateriProgress");
  if (badge) badge.textContent = `${selesaiBabSet.size}/${DAFTAR_BAB.length} Bab`;
  renderBab();
}

function renderKasus() {
  const box = document.getElementById("kasusBox");
  if (!box) return;

  box.innerHTML = DAFTAR_KASUS.map((item, kIdx) => {
    const picked = jawabanKasus[kIdx];
    const isAnswered = typeof picked === "number";
    const isRight = isAnswered && picked === item.correct;

    const optsHtml = item.opts
      .map((opt, oIdx) => {
        const active = picked === oIdx;
        return `
          <button
            type="button"
            class="bab-pick-btn ${active ? "is-active" : ""}"
            onclick="pilihKasus(${kIdx}, ${oIdx})"
          >${opt}</button>
        `;
      })
      .join("");

    const fbHtml = isAnswered
      ? `<div class="${isRight ? "bab-dalil-box" : "bab-refleksi-box"}" style="margin:12px 0 0;">${isRight ? item.feedbackRight : item.feedbackWrong}</div>`
      : "";

    return `
      <div class="dark-subcard" style="margin-bottom:16px;">
        <h3 style="margin:0 0 8px;color:#5eead4;">${item.title}</h3>
        <p style="margin:0 0 14px;color:#cbd5e1;line-height:1.6;">${item.context}</p>
        <div style="display:flex;flex-direction:column;gap:8px;">${optsHtml}</div>
        ${fbHtml}
      </div>
    `;
  }).join("");
}

function pilihKasus(kIdx, oIdx) {
  jawabanKasus[kIdx] = oIdx;
  renderKasus();
}

function syncScene(idx, triggerFrame = false) {
  activeSceneIdx = Math.max(0, Math.min(idx, ADEGAN_VIDEO.length - 1));
  const scene = ADEGAN_VIDEO[activeSceneIdx];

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
  if (clock) clock.textContent = `${scene.label} / 4`;
  if (prevBtn) prevBtn.disabled = activeSceneIdx === 0;
  if (nextBtn) nextBtn.disabled = activeSceneIdx === ADEGAN_VIDEO.length - 1;

  if (synBox) {
    synBox.innerHTML = `
      <strong style="color:#5eead4;">${scene.heading}</strong>
      <p style="margin:6px 0 0;color:#cbd5e1;line-height:1.55;">${scene.desc}</p>
    `;
  }

  const animFrame = document.getElementById("adabnetAnimFrame");
  if (triggerFrame && animFrame && animFrame.contentWindow) {
    animFrame.contentWindow.postMessage(
      { type: "ADABNET_SCENE", sceneIndex: activeSceneIdx },
      "*"
    );
  }
}

function initVideo() {
  const prevBtn = document.getElementById("btnPrevScene");
  const nextBtn = document.getElementById("btnNextScene");

  document.querySelectorAll(".scene-pick-btn").forEach((btn, idx) => {
    btn.addEventListener("click", () => {
      syncScene(idx, true);
    });
  });

  if (prevBtn) prevBtn.addEventListener("click", () => syncScene(activeSceneIdx - 1, true));
  if (nextBtn) nextBtn.addEventListener("click", () => syncScene(activeSceneIdx + 1, true));

  window.addEventListener("message", (event) => {
    if (!event.data || event.data.type !== "ADABNET_SCENE_CHANGED") return;
    const idx = Number(event.data.sceneIndex);
    if (!Number.isNaN(idx) && idx >= 0 && idx < ADEGAN_VIDEO.length && idx !== activeSceneIdx) {
      syncScene(idx, false);
    }
  });

  syncScene(0, false);
}

function renderQuiz() {
  const box = document.getElementById("quizBox");
  if (!box) return;

  let benar = 0;
  SOAL_KUIS.forEach((item, idx) => {
    if (jawabanKuis[idx] === item.ans) benar++;
  });
  const skor = Math.round((benar / SOAL_KUIS.length) * 100);
  const lulus = skor >= 75;

  const soalHtml = SOAL_KUIS.map((item, qIdx) => {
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

    const pembahasanHtml = quizSubmitted
      ? `<div class="poin-example-note" style="margin-top:6px;"><strong>Pembahasan:</strong> ${item.pembahasan}</div>`
      : "";

    return `<div style="margin-bottom:18px;"><div style="font-weight:700;margin-bottom:8px;color:#f8fafc;">${item.q}</div>${opts}${pembahasanHtml}</div>`;
  }).join("");

  const hasilHtml = quizSubmitted
    ? `
      <div class="${lulus ? "bab-dalil-box" : "bab-refleksi-box"}" style="margin-top:14px;">
        <strong>Hasil Evaluasi:</strong> Benar ${benar}/${SOAL_KUIS.length} — <strong>Skor: ${skor}</strong> (${lulus ? "Tuntas / Lulus KKM ≥ 75" : "Perlu Mengulang / KKM ≥ 75"}).
      </div>
    `
    : "";

  box.innerHTML = `
    ${soalHtml}
    <div style="display:flex;gap:10px;flex-wrap:wrap;">
      <button type="button" class="btn-start-teal" onclick="hitungSkor()">Hitung Skor &amp; Pembahasan</button>
      <button type="button" class="dark-btn" onclick="resetKuis()">Ulangi Kuis</button>
    </div>
    ${hasilHtml}
  `;
}

function pilihJawaban(qIdx, oIdx) {
  jawabanKuis[qIdx] = oIdx;
  renderQuiz();
}

function hitungSkor() {
  quizSubmitted = true;
  let benar = 0;
  SOAL_KUIS.forEach((item, idx) => {
    if (jawabanKuis[idx] === item.ans) benar++;
  });
  const skor = Math.round((benar / SOAL_KUIS.length) * 100);
  const topSkor = document.getElementById("topSkorKuis");
  if (topSkor) topSkor.textContent = `${skor}`;
  renderQuiz();
}

function resetKuis() {
  quizSubmitted = false;
  Object.keys(jawabanKuis).forEach((k) => delete jawabanKuis[k]);
  const topSkor = document.getElementById("topSkorKuis");
  if (topSkor) topSkor.textContent = "Belum";
  renderQuiz();
}

document.addEventListener("DOMContentLoaded", () => {
  openView("splash");
  renderPoinPembahasan();
  renderBab();
  renderKasus();
  initVideo();
  renderQuiz();
});
// =========================================================
// DATA 6 BAB MATERI ADABNET — FORMAT BUKU TEKS PELAJARAN PAI KELAS XI
// Referensi: Buku Siswa & Buku Guru PAI Kelas XI (Kemendikbudristek),
// Al-Qur'an & Terjemahnya (Kemenag RI), Fatwa MUI No. 24/2017, UU ITE
// =========================================================
const MATERI_CHAPTERS = [
  {
    number: 1,
    shortTitle: "Pengertian & Urgensi",
    title: "Bab 1: Pengertian dan Urgensi Etika Digital dalam Islam",
    subtitle: "Memahami Ruang Digital sebagai Bagian dari Muamalah dan Pengawasan Allah Swt.",
    bookSections: [
      {
        heading: "A. Pengertian Etika Digital dalam Perspektif Islam",
        paragraphs: [
          "Perkembangan teknologi informasi dan komunikasi pada abad ke-21 telah melahirkan ruang interaksi baru yang dikenal sebagai ruang digital atau dunia siber. Melalui gawai pintar (smartphone) dan jaringan internet, manusia dapat bertukar pesan, menyampaikan gagasan, berdagang, belajar, hingga berdakwah lintas batas geografis dalam hitungan detik. Namun, kemudahan akses tersebut sering kali membuat sebagian pengguna lupa bahwa ruang digital dihuni oleh manusia nyata yang memiliki hak, perasaan, dan martabat yang wajib dihormati.",
          "Secara etimologis, kata 'etika' berasal dari bahasa Yunani ethos yang berarti watak kesusilaan atau adat kebiasaan. Dalam khazanah Islam, padanan kata yang paling dekat dengan etika adalah akhlak (jamak dari khuluq) dan adab, yakni sifat yang tertanam kuat dalam jiwa yang mendorong lahirnya perbuatan baik secara spontan tanpa memerlukan pertimbangan panjang. Sementara itu, 'digital' merujuk pada segala sistem dan perangkat berbasis teknologi komputer serta jaringan internet.",
          "Dengan demikian, etika digital dalam Islam dapat didefinisikan sebagai seperangkat nilai akhlak, tata krama (adab), dan ketentuan syariat Islam yang mengatur perilaku seorang muslim ketika mengakses, memproduksi, mengomentari, serta menyebarkan informasi melalui perangkat digital dan media sosial. Etika digital menuntut keselarasan antara kesalehan di dunia nyata dengan kesalehan di dunia maya, sehingga kehadiran seorang muslim di internet senantiasa membawa kemaslahatan (kebaikan) dan menjauhkan kemudaratan (kerusakan)."
        ]
      },
      {
        heading: "B. Kedudukan Dunia Digital dalam Hukum Muamalah",
        paragraphs: [
          "Dalam sistematika ajaran Islam, interaksi antarmanusia di media sosial termasuk ke dalam ranah muamalah. Kaidah dasar dalam fiqih muamalah menyatakan: 'Al-ashlu fil-mu'amalati al-ibahah hatta yadulla ad-dalilu 'ala tahrimiha' (Hukum asal dalam seluruh urusan muamalah adalah mubah atau diperbolehkan, sampai ada dalil yang melarangnya). Artinya, Islam sangat terbuka terhadap kemajuan teknologi digital dan tidak pernah memusuhi inovasi media sosial.",
          "Meskipun hukum asalnya boleh, aktivitas bermedia sosial dapat berubah menjadi wajib apabila digunakan untuk menyampaikan kebenaran yang mendesak atau menolong sesama; menjadi sunah apabila dipakai untuk berdakwah, belajar, dan mempererat silaturahmi; menjadi makruh apabila menghabiskan waktu untuk hal yang sia-sia (laghw); bahkan menjadi haram apabila digunakan untuk menyebarkan berita bohong (hoaks), fitnah, ujaran kebencian, pornografi, perjudian daring, maupun membuka aib orang lain.",
          "Penegasan ini sejalan dengan Fatwa Majelis Ulama Indonesia (MUI) Nomor 24 Tahun 2017 tentang Hukum dan Pedoman Bermuamalah melalui Media Sosial. Dalam fatwa tersebut dijelaskan bahwa setiap muslim yang bermuamalah melalui media sosial wajib mengokohkan keimanan dan ketakwaan, menjaga ukhuwah Islamiyah (persaudaraan sesama muslim) maupun ukhuwah wathaniyah (persaudaraan sebangsa), serta memverifikasi setiap informasi sebelum disebarkan."
        ]
      },
      {
        heading: "C. Urgensi Menerapkan Etika Digital bagi Pelajar Muslim",
        paragraphs: [
          "Pertama, menjaga kehormatan diri dan martabat sesama (hifzh al-'irdh). Islam menempatkan kehormatan seorang manusia pada kedudukan yang sangat mulia. Di dunia digital yang memiliki jejak permanen (digital footprint), satu komentar yang menghina atau satu unggahan yang membuka aib teman dapat tersebar luas dan merusak nama baik seseorang seumur hidup.",
          "Kedua, menjaga keselamatan dan ketertiban masyarakat. Banyak kerusuhan sosial, perpecahan antarpelajar, maupun permusuhan antarkeluarga di dunia nyata yang dipicu oleh provokasi dan kabar bohong di grup pesan instan. Dengan menerapkan etika digital, pelajar muslim berperan sebagai juru damai yang memutus rantai hoaks sebelum menimbulkan kepanikan publik.",
          "Ketiga, menjadikan teknologi sebagai sarana ibadah dan amal jariyah. Setiap konten edukatif, nasihat kebaikan, atau karya kreatif yang dibagikan di media sosial akan terus mengalirkan pahala jariyah selama konten tersebut memberi manfaat kepada orang lain. Sebaliknya, konten buruk yang terus dibagikan ulang akan menjadi dosa jariyah yang memberatkan timbangan amal di akhirat."
        ]
      }
    ],
    babDalil: {
      source: "Tadabbur Al-Qur'an — QS. An-Nahl / 16: 125",
      arab: "اُدْعُ اِلٰى سَبِيْلِ رَبِّكَ بِالْحِكْمَةِ وَالْمَوْعِظَةِ الْحَسَنَةِ وَجَادِلْهُمْ بِالَّتِيْ هِيَ اَحْسَنُۗ اِنَّ رَبَّكَ هُوَ اَعْلَمُ بِمَنْ ضَلَّ عَنْ سَبِيْلِهٖ وَهُوَ اَعْلَمُ بِالْمُهْتَدِيْنَ",
      latin: "Ud'u ilā sabīli rabbika bil-ḥikmati wal-mau'iẓatil-ḥasanati wa jādilhum billatī hiya aḥsan, inna rabbaka huwa a'lamu biman ḍalla 'an sabīlihī wa huwa a'lamu bil-muhtadīn.",
      arti: "“Serulah (manusia) kepada jalan Tuhanmu dengan hikmah dan pengajaran yang baik, dan berdebatlah dengan mereka dengan cara yang baik. Sesungguhnya Tuhanmu, Dialah yang lebih mengetahui siapa yang sesat dari jalan-Nya dan Dialah yang lebih mengetahui siapa yang mendapat petunjuk.”",
      tafsirRingkas:
        "Kandungan Ayat: Allah Swt. mengajarkan tiga metode utama dalam berkomunikasi dan berinteraksi di ruang publik: (1) Al-Hikmah, yaitu penyampaian yang bijaksana, cerdas, dan sesuai sasaran; (2) Al-Mau'izhah al-Hasanah, yaitu nasihat yang lembut, menyentuh hati, dan tidak menyakiti; serta (3) Mujadalah billati hiya ahsan, yaitu berdiskusi atau berargumentasi secara santun, objektif, dan menghargai lawan bicara."
    },
    wawasanBox: {
      title: "🔍 Wawasan Keislaman: Konsep Muraqabah di Dunia Maya",
      text: "Sering kali seseorang berani berkata kasar di kolom komentar karena menggunakan akun anonim (tanpa nama asli) dan merasa tidak ada orang yang mengenalinya. Dalam tasawuf dan akhlak Islam, seorang mukmin wajib memiliki sifat muraqabah, yaitu kesadaran penuh bahwa Allah Swt. selalu mengawasi dirinya di mana pun ia berada—baik saat sendirian di dalam kamar maupun saat mengetik pesan di balik layar gawai."
    },
    kisahBox: {
      title: "📖 Ilustrasi Kehidupan: Jejak Digital yang Menentukan Masa Depan",
      text: "Rafi adalah seorang siswa kelas XI yang aktif di media sosial. Suatu hari, karena terbawa emosi saat tim sepak bola sekolahnya kalah, ia menulis komentar penuh makian dan hinaan fisik kepada tim lawan di akun publik. Tiga tahun kemudian, saat Rafi mendaftar beasiswa perguruan tinggi bergengsi, panitia seleksi menelusuri rekam jejak digital para kandidat dan menemukan komentar lama tersebut. Rafi pun dinyatakan tidak lolos seleksi karakter. Kisah ini mengingatkan kita bahwa jejak digital tidak pernah benar-benar hilang dan mencerminkan kualitas akhlak pemiliknya."
    },
    miniQuiz: {
      question: "Berdasarkan Fatwa MUI No. 24 Tahun 2017 dan kaidah fiqih muamalah, bagaimana hukum asal bermuamalah melalui media sosial dalam Islam?",
      options: [
        "Haram secara mutlak karena lebih banyak menimbulkan keburukan",
        "Mubah (boleh) selama tidak melanggar prinsip syariat, tidak merugikan orang lain, dan membawa maslahat",
        "Wajib bagi seluruh umat Islam tanpa syarat apa pun"
      ],
      answer: 1,
      explanation: "Tepat! Hukum asal bermuamalah di media sosial adalah mubah (boleh), dan hukumnya dapat berubah menjadi wajib, sunah, makruh, atau haram tergantung pada niat, cara penggunaan, dan dampaknya."
    }
  },
  {
    number: 2,
    shortTitle: "Dalil Qur'an & Hadis",
    title: "Bab 2: Dalil Al-Qur'an dan Hadis tentang Etika Bermedia",
    subtitle: "Menelaah Pedoman Wahyu dan Sunnah Nabi Saw. dalam Menerima dan Menyampaikan Informasi",
    bookSections: [
      {
        heading: "A. Kedudukan Tulisan dan Ketikan dalam Kaidah Syariat",
        paragraphs: [
          "Sebagian orang keliru memahami bahwa larangan menggunjing (ghibah), berdusta, atau memfitnah hanya berlaku apabila diucapkan secara lisan secara tatap muka. Padahal, para ulama ahli fiqih sejak berabad-abad lalu telah merumuskan kaidah penting: 'Al-kitabah ka al-khithab' (Tulisan memiliki kedudukan hukum yang sama dengan ucapan lisan).",
          "Di era digital, jari-jemari yang mengetik status, menulis komentar, atau menekan tombol 'teruskan' (forward) pada aplikasi pesan instan berfungsi persis seperti lisan yang berbicara. Bahkan, dampak tulisan di media sosial sering kali jauh lebih luas dan tahan lama dibandingkan ucapan lisan karena dapat dibaca oleh ribuan orang secara berulang-ulang."
        ]
      },
      {
        heading: "B. Pedoman Al-Qur'an tentang Literasi Informasi dan Tabayun",
        paragraphs: [
          "Al-Qur'an memberikan perhatian sangat serius terhadap validitas sebuah berita. Dalam QS. Al-Hujurat ayat 6, Allah Swt. memerintahkan orang-orang beriman untuk melakukan tabayun (meneliti dan memeriksa kebenaran berita) apabila menerima kabar dari pihak yang belum jelas kredibilitasnya. Tujuan perintah ini sangat jelas: agar kita tidak menimpakan musibah atau tuduhan palsu kepada suatu kaum karena kecerobohan (bijahalah), yang pada akhirnya hanya melahirkan penyesalan mendalam.",
          "Lebih lanjut, dalam QS. Al-Isra' ayat 36, Allah Swt. melarang manusia mengikuti, mempercayai, atau menyebarkan sesuatu yang tidak memiliki dasar ilmu pengetahuan. Ayat ini menutup dengan peringatan tegas bahwa pendengaran (as-sam'), penglihatan (al-bashar), dan hati nurani (al-fu'ad) kelak akan dimintai pertanggungjawaban satu per satu di hadapan Allah Swt."
        ]
      },
      {
        heading: "C. Pedoman Hadis Nabi Saw. tentang Keselamatan Lisan dan Tangan",
        paragraphs: [
          "Rasulullah Saw. merangkum standar keimanan seseorang dalam kalimat yang sangat singkat namun padat makna: 'Barang siapa yang beriman kepada Allah dan hari akhir, hendaklah ia berkata baik atau diam' (HR. Bukhari dan Muslim). Hadis ini mengajarkan prinsip kendali diri (self-censorship): sebelum mengunggah sesuatu, timbanglah apakah unggahan itu mengandung kebaikan. Jika tidak bermanfaat atau berpotensi menyakiti orang lain, maka diam (tidak mengunggah dan tidak berkomentar) adalah pilihan yang jauh lebih mulia.",
          "Dalam hadis lain riwayat Bukhari dan Muslim, Nabi Saw. mendefinisikan muslim sejati sebagai sosok yang membuat sesama muslim merasa aman dan selamat dari gangguan lisan serta tangannya. Di era modern, makna 'tangan' mencakup jari-jari yang mengetik di papan ketik gawai. Seorang muslim tidak layak disebut berakhlak mulia apabila jari-jarinya masih gemar menuliskan komentar keji yang melukai hati saudaranya."
        ]
      }
    ],
    dalils: [
      {
        source: "1. QS. Al-Hujurat / 49: 6 — Perintah Tabayun (Klarifikasi Berita)",
        arab: "يٰٓاَيُّهَا الَّذِيْنَ اٰمَنُوْٓا اِنْ جَاۤءَكُمْ فَاسِقٌۢ بِنَبَاٍ فَتَبَيَّنُوْٓا اَنْ تُصِيْبُوْا قَوْمًاۢ بِجَهَالَةٍ فَتُصْبِحُوْا عَلٰى مَا فَعَلْتُمْ نٰدِمِيْنَ",
        latin: "Yā ayyuhal-lażīna āmanū in jā'akum fāsiqum binaba'in fatabayyanū an tuṣībū qaumam bijahālatin fatuṣbiḥū 'alā mā fa'altum nādimīn.",
        arti: "“Wahai orang-orang yang beriman, jika seseorang yang fasik datang kepadamu membawa suatu berita, maka telitilah kebenarannya, agar kamu tidak mencelakakan suatu kaum karena kebodohan (kecerobohan), yang akhirnya kamu menyesali perbuatanmu itu.”",
        tafsirRingkas:
          "Asbabun Nuzul & Kandungan: Ayat ini turun berkaitan dengan peristiwa diutusnya Al-Walid bin Uqbah untuk memungut zakat dari Bani Musthaliq, namun terjadi kesalahpahaman informasi yang hampir memicu peperangan. Allah menurunkan ayat ini sebagai aturan baku bagi umat Islam agar tidak terburu-buru mempercayai berita sebelum memverifikasi faktanya."
      },
      {
        source: "2. QS. Al-Hujurat / 49: 11–12 — Larangan Mengolok-olok, Suuzan & Ghibah",
        arab: "يٰٓاَيُّهَا الَّذِيْنَ اٰمَنُوْا لَا يَسْخَرْ قَوْمٌ مِّنْ قَوْمٍ عَسٰٓى اَنْ يَّكُوْنُوْا خَيْرًا مِّنْهُمْ ... وَلَا تَجَسَّسُوْا وَلَا يَغْتَبْ بَّعْضُكُمْ بَعْضًا",
        latin: "Yā ayyuhal-lażīna āmanū lā yaskhar qaumum min qaumin 'asā ay yakūnū khairam minhum ... wa lā tajassasū wa lā yagtab ba'ḍukum ba'ḍā.",
        arti: "“Wahai orang-orang yang beriman, janganlah suatu kaum mengolok-olok kaum yang lain karena boleh jadi mereka (yang diolok-olokkan) lebih baik dari mereka ... Janganlah kamu mencari-cari kesalahan orang lain (tajassus) dan janganlah ada di antara kamu yang menggunjing sebagian yang lain (ghibah).”",
        tafsirRingkas:
          "Kandungan Ayat: Allah melarang empat penyakit sosial sekaligus: sukhriyah (mengolok-olok/merundung), suuzan (berprasangka buruk), tajassus (memata-matai atau mengorek-ngorek aib pribadi orang lain di media sosial), dan ghibah (menggunjing keburukan orang lain)."
      },
      {
        source: "3. QS. Al-Isra' / 17: 36 — Pertanggungjawaban Pendengaran, Penglihatan & Hati",
        arab: "وَلَا تَقْفُ مَا لَيْسَ لَكَ بِهٖ عِلْمٌ ۗاِنَّ السَّمْعَ وَالْبَصَرَ وَالْفُؤَادَ كُلُّ اُولٰۤىِٕكَ كَانَ عَنْهُ مَسْـُٔوْلًا",
        latin: "Wa lā taqfu mā laisa laka bihī 'ilm, innas-sam'a wal-baṣara wal-fu'āda kullu ulā'ika kāna 'anhu mas'ūlā.",
        arti: "“Janganlah engkau mengikuti sesuatu yang tidak kauketahui. Sesungguhnya pendengaran, penglihatan, dan hati nurani, semua itu akan diminta pertanggungjawabannya.”",
        tafsirRingkas:
          "Kandungan Ayat: Melarang bersaksi palsu, menyebarkan rumor, atau ikut berkomentar pada persoalan yang tidak dipahami ilmunya. Semua pancaindra akan bersaksi di pengadilan akhirat."
      },
      {
        source: "4. QS. Qaf / 50: 18 — Setiap Ucapan & Ketikan Dicatat Malaikat",
        arab: "مَا يَلْفِظُ مِنْ قَوْلٍ اِلَّا لَدَيْهِ رَقِيْبٌ عَتِيْدٌ",
        latin: "Mā yalfiẓu min qaulin illā ladaihi raqībun 'atīd.",
        arti: "“Tidak ada suatu kata pun yang terucap melainkan ada di sisinya malaikat pengawas yang selalu siap (mencatat).”",
        tafsirRingkas:
          "Kandungan Ayat: Sekalipun sebuah komentar atau unggahan buruk telah dihapus oleh pemilik akun dari server internet, catatan amal dari malaikat Raqib dan Atid tidak akan pernah terhapus kecuali dengan tobat nasuha dan permintaan maaf kepada korban."
      },
      {
        source: "5. Hadis Riwayat Bukhari & Muslim — Berkata Baik atau Diam",
        arab: "مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الْآخِرِ فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ",
        latin: "Man kāna yu'minu billāhi wal-yaumil-ākhiri falyaqul khairan au liyaṣmut.",
        arti: "“Barang siapa yang beriman kepada Allah dan hari akhir, hendaklah ia berkata baik atau diam.” (HR. Bukhari dan Muslim)",
        tafsirRingkas:
          "Kandungan Hadis: Iman yang benar melahirkan kendali atas ucapan dan ketikan. Diam dari komentar buruk adalah bentuk ibadah dan penyelamat diri."
      },
      {
        source: "6. Hadis Riwayat Bukhari & Muslim — Selamat dari Lisan dan Tangan (Jari)",
        arab: "الْمُسْلِمُ مَنْ سَلِمَ الْمُسْلِمُونَ مِنْ لِسَانِهِ وَيَدِهِ",
        latin: "Al-muslimu man salimal-muslimūna min lisānihī wa yadih.",
        arti: "“Muslim sejati adalah orang yang membuat muslim lainnya selamat dari gangguan lisan dan tangannya.” (HR. Bukhari dan Muslim)",
        tafsirRingkas:
          "Kandungan Hadis: Indikator kualitas keislaman seseorang diukur dari sejauh mana orang lain merasa aman dari ucapan lisannya dan tulisan jari-jemarinya."
      }
    ],
    wawasanBox: {
      title: "🔍 Wawasan Keislaman: Bahaya Menyebarkan Setiap Apa yang Didengar",
      text: "Dalam Shahih Muslim disebutkan hadis Nabi Saw.: 'Kafa bil-mar'i kadziban an yuhadditsa bikulli ma sami'a' (Cukuplah seseorang dikatakan berdusta apabila ia menceritakan kembali setiap apa yang ia dengar). Hadis ini merupakan peringatan keras bagi warganet yang hobi menekan tombol 'Share' atau 'Forward' tanpa memeriksa kebenaran berita terlebih dahulu."
    },
    miniQuiz: {
      question: "Menurut kaidah Ushul Fiqih 'Al-kitabah ka al-khithab', bagaimana kedudukan tulisan, status, dan komentar di media sosial dalam hukum Islam?",
      options: [
        "Tidak memiliki konsekuensi hukum karena hanya berupa teks elektronik",
        "Memiliki kedudukan hukum yang sama dengan ucapan lisan secara langsung",
        "Hanya dicatat oleh malaikat apabila dibaca lebih dari seribu orang"
      ],
      answer: 1,
      explanation: "Benar! Kaidah 'Al-kitabah ka al-khithab' menegaskan bahwa tulisan memiliki kedudukan hukum dan konsekuensi pahala/dosa yang sama dengan ucapan lisan."
    }
  },
  {
    number: 3,
    shortTitle: "Penyakit Sosial Digital",
    title: "Bab 3: Penyakit Sosial di Dunia Digital",
    subtitle: "Mengenali Bentuk-Bentuk Penyimpangan Akhlak di Ruang Siber serta Dampak Kerusakannya",
    bookSections: [
      {
        heading: "A. Pengertian Penyakit Sosial di Dunia Digital",
        paragraphs: [
          "Penyakit sosial dalam sosiologi dan akhlak Islam merujuk pada segala bentuk perilaku menyimpang yang melanggar norma agama, kesusilaan, dan hukum masyarakat sehingga mengganggu ketenteraman hidup bersama. Ketika interaksi manusia berpindah ke ruang maya, penyakit sosial lama seperti fitnah, ghibah, adu domba, dan kesombongan bermetamorfosis menjadi penyakit sosial digital dengan daya jangkau yang jauh lebih luas.",
          "Faktor utama munculnya penyakit sosial digital antara lain adalah rendahnya literasi digital, hilangnya empati akibat tidak bertatap muka langsung dengan lawan bicara (online disinhibition effect), dorongan mencari popularitas instan (validasi), serta lemahnya kesadaran pengawasan Allah Swt."
        ]
      },
      {
        heading: "B. Ragam Penyakit Sosial Digital yang Wajib Dihindari",
        paragraphs: [
          "1. Hoaks (Berita Bohong) dan Fitnah: Hoaks adalah informasi yang direkayasa untuk menutupi informasi sebenarnya atau menciptakan kegaduhan. Dalam Islam, menyebarkan hoaks termasuk perbuatan dusta (al-kadzib) dan fitnah (al-buhtan) yang dosanya lebih kejam daripada pembunuhan karena merusak kehormatan seseorang di hadapan publik.",
          "2. Ghibah dan Namimah Digital: Ghibah adalah membicarakan keburukan saudara sesama muslim di belakangnya yang apabila ia mendengarnya tentu ia tidak suka, meskipun hal itu benar adanya. Di dunia digital, ghibah marak terjadi di grup percakapan rahasia maupun kolom komentar akun gosip. Adapun namimah (adu domba) sering dilakukan dengan memotong tangkapan layar (screenshot) percakapan untuk memicu permusuhan antar teman.",
          "3. Perundungan Siber (Cyberbullying): Merupakan tindakan agresif yang dilakukan secara sengaja dan berulang untuk menyakiti, mengintimidasi, atau mempermalukan korban melalui media digital—seperti mengejek kondisi fisik (body shaming), menghina latar belakang keluarga, hingga melakukan pengeroyokan komentar negatif.",
          "4. Ujaran Kebencian (Hate Speech) dan Provokasi SARA: Yaitu ungkapan yang menghasut kebencian atau permusuhan terhadap individu maupun kelompok berdasarkan Suku, Agama, Ras, dan Antargolongan. Islam tegas melarang merendahkan kelompok lain sebagaimana termaktub dalam QS. Al-Hujurat ayat 13.",
          "5. Riya' dan Pamer Kemewahan (Flexing): Riya' adalah melakukan amal ibadah (seperti bersedekah atau membaca Al-Qur'an) bukan karena Allah Swt., melainkan agar dipuji oleh pengikut di media sosial. Sementara flexing adalah memamerkan kekayaan atau gaya hidup mewah secara berlebihan yang dapat menumbuhkan sifat takabur (sombong) dan memicu kecemburuan sosial.",
          "6. Membuka Aib dan Melanggar Privasi (Doxing): Menyebarkan data pribadi seseorang (alamat rumah, nomor telepon, riwayat medis) atau tangkapan layar percakapan yang memalukan tanpa izin pemiliknya merupakan bentuk pengkhianatan amanah dan kezaliman yang nyata.",
          "7. Kecanduan Gawai dan Konten Negatif: Penggunaan internet tanpa kendali dapat menyeret pelajar pada situs perjudian daring (maisir) dan konten pornografi yang merusak akal, hati, serta melalaikan kewajiban salat dan belajar."
        ]
      }
    ],
    babDalil: {
      source: "Tadabbur Al-Qur'an — QS. Al-Hujurat / 49: 12 (Perumpamaan Pelaku Ghibah)",
      arab: "يٰٓاَيُّهَا الَّذِيْنَ اٰمَنُوا اجْتَنِبُوْا كَثِيْرًا مِّنَ الظَّنِّۖ اِنَّ بَعْضَ الظَّنِّ اِثْمٌ وَّلَا تَجَسَّسُوْا وَلَا يَغْتَبْ بَّعْضُكُمْ بَعْضًاۗ اَيُحِبُّ اَحَدُكُمْ اَنْ يَّأْكُلَ لَحْمَ اَخِيْهِ مَيْتًا فَكَرِهْتُمُوْهُۗ",
      latin: "Yā ayyuhal-lażīna āmanujtanibū kaṡīram minaẓ-ẓanni inna ba'ḍaẓ-ẓanni iṡmuw wa lā tajassasū wa lā yagtab ba'ḍukum ba'ḍā, ayuḥibbu aḥadukum ay ya'kula laḥma akhīhi maitan fakarihtumūh.",
      arti: "“Wahai orang-orang yang beriman! Jauhilah banyak dari prasangka, sesungguhnya sebagian prasangka itu dosa, dan janganlah kamu mencari-cari kesalahan orang lain, dan janganlah ada di antara kamu yang menggunjing sebagian yang lain. Apakah ada di antara kamu yang suka memakan daging saudaranya yang sudah mati? Tentu kamu merasa jijik.”",
      tafsirRingkas:
        "Kandungan Ayat: Al-Qur'an menggambarkan pelaku ghibah dengan perumpamaan yang sangat menjijikkan—memakan bangkai saudaranya sendiri—karena orang yang digunjing tidak hadir untuk membela dirinya, persis seperti mayat yang tidak berdaya."
    },
    comparison: [
      {
        good: "Menjaga rahasia percakapan pribadi teman dan menutupi kekhilafannya (HR. Muslim).",
        bad: "Mengambil tangkapan layar (screenshot) aib teman lalu menyebarkannya menjadi meme."
      },
      {
        good: "Menyembunyikan amal sedekah agar terjaga keikhlasannya di sisi Allah Swt.",
        bad: "Merekam wajah fakir miskin saat diberi bantuan demi konten viral dan pujian (riya')."
      }
    ],
    kisahBox: {
      title: "📖 Ilustrasi Kasus: Dampak Cyberbullying di Lingkungan Sekolah",
      text: "Nadia tidak sengaja terpeleset saat upacara bendera di sekolah. Tanpa sepengetahuannya, seseorang merekam kejadian itu dan mengunggahnya ke media sosial dengan narasi ejekan. Dalam sehari, video tersebut ditonton ribuan kali dan dibanjiri komentar hinaan fisik. Nadia mengalami trauma psikologis hingga enggan masuk sekolah selama berminggu-minggu. Peristiwa ini membuktikan bahwa candaan yang melampaui batas di media sosial adalah bentuk perundungan siber yang sangat menyakitkan."
    },
    miniQuiz: {
      question: "Dalam QS. Al-Hujurat ayat 12, Allah Swt. mengibaratkan perilaku ghibah (menggunjing keburukan orang lain) seperti...",
      options: [
        "Membuang harta benda ke dalam lautan yang dalam",
        "Memakan daging saudaranya sendiri yang sudah mati",
        "Menyalakan api di tengah padang rumput yang kering"
      ],
      answer: 1,
      explanation: "Benar! Al-Qur'an mengibaratkan ghibah seperti memakan daging saudara sendiri yang sudah mati karena korban tidak berada di tempat untuk membela kehormatannya."
    }
  },
  {
    number: 4,
    shortTitle: "Prinsip Adab Bermedia",
    title: "Bab 4: Prinsip Adab Bermedia Sosial dalam Islam",
    subtitle: "Lima Pilar Akhlak Islami dan Standar Komunikasi Mulia (Qaulan) di Dunia Maya",
    bookSections: [
      {
        heading: "A. Lima Pilar Utama Adab Bermedia Sosial",
        paragraphs: [
          "Agar ruang digital menjadi ladang kebaikan yang aman dan bermartabat, setiap muslim wajib berpegang teguh pada lima pilar adab bermedia sosial berikut ini:",
          "1. Tabayun (Klarifikasi dan Verifikasi): Memeriksa kebenaran sumber, keakuratan data, serta konteks waktu sebuah informasi sebelum mempercayai atau membagikannya. Tabayun merupakan benteng utama agar umat Islam tidak menjadi korban maupun pelaku penyebaran hoaks.",
          "2. Jujur dan Otentik (As-Shidq): Menyampaikan informasi sesuai fakta yang sebenarnya tanpa melebih-lebihkan, mengurangi, ataupun memanipulasi bukti visual. Kejujuran juga menuntut penggunaan identitas yang bertanggung jawab, bukan bersembunyi di balik akun palsu untuk menipu.",
          "3. Santun dalam Bertutur Kata: Memilih bahasa yang sopan, halus, dan menghargai lawan bicara meskipun terjadi perbedaan pendapat. Kesantunan mencerminkan kelembutan hati seorang mukmin yang meneladani akhlak Rasulullah Saw.",
          "4. Menutup Aib dan Menjaga Privasi: Rasulullah Saw. bersabda, 'Barang siapa menutupi aib seorang muslim di dunia, niscaya Allah akan menutupi aibnya di dunia dan akhirat' (HR. Muslim). Jika menemukan kesalahan teman, nasihatilah secara empat mata melalui pesan pribadi (Direct Message), bukan mempermalukannya di kolom komentar publik.",
          "5. Amanah dan Menghargai Hak Cipta: Bertanggung jawab atas setiap informasi yang dipublikasikan serta menghormati karya intelektual orang lain dengan selalu mencantumkan sumber atau kredit pembuat karya asli."
        ]
      },
      {
        heading: "B. Prinsip Komunikasi Islami (Qaulan) dalam Al-Qur'an",
        paragraphs: [
          "Al-Qur'an mengenalkan beberapa istilah kunci sebagai standar etika berkomunikasi yang sangat relevan diterapkan dalam menulis status maupun komentar di media sosial:",
          "• Qaulan Sadida (QS. Al-Ahzab: 70): Perkataan yang benar, jujur, lurus, dan tidak mengandung kebohongan sedikit pun.\n• Qaulan Karima (QS. Al-Isra': 23): Perkataan yang mulia, penuh penghormatan, dan santun, terutama kepada orang tua, guru, dan orang yang lebih tua.\n• Qaulan Layyinan (QS. Thaha: 44): Perkataan yang lemah lembut dan menyejukkan hati, bahkan ketika mengingatkan pihak yang keliru.\n• Qaulan Ma'rufa (QS. Al-Baqarah: 235): Perkataan yang baik, pantas, serta sesuai dengan norma kesopanan masyarakat."
        ]
      }
    ],
    babDalil: {
      source: "Tadabbur Al-Qur'an — QS. Al-Ahzab / 33: 70–71",
      arab: "يٰٓاَيُّهَا الَّذِيْنَ اٰمَنُوا اتَّقُوا اللّٰهَ وَقُوْلُوْا قَوْلًا سَدِيْدًاۙ ۝ يُّصْلِحْ لَكُمْ اَعْمَالَكُمْ وَيَغْفِرْ لَكُمْ ذُنُوْبَكُمْۗ",
      latin: "Yā ayyuhal-lażīna āmanuttaqullāha wa qūlū qaulan sadīdā. Yuṣliḥ lakum a'mālakum wa yagfir lakum żunūbakum.",
      arti: "“Wahai orang-orang yang beriman! Bertakwalah kamu kepada Allah dan ucapkanlah perkataan yang benar, niscaya Allah akan memperbaiki amal-amalmu dan mengampuni dosa-dosamu.”",
      tafsirRingkas:
        "Kandungan Ayat: Allah mengaitkan secara langsung antara ketakwaan dengan kejujuran dalam berucap (qaulan sadida). Buah dari perkataan dan tulisan yang jujur adalah diperbaikinya kualitas amal perbuatan serta diampuninya dosa-dosa oleh Allah Swt."
    },
    wawasanBox: {
      title: "🔍 Filter Emas Sebelum Posting: Saring Sebelum Sharing",
      text: "Sebelum menekan tombol 'Kirim' atau 'Posting', biasakan menguji konten dengan empat saringan emas: (1) BENARKAH informasinya secara fakta? (2) BERMANFAATKAH isinya bagi pembaca? (3) BAIKKAH pilihan bahasa dan adab penyampaiannya? (4) PANTASKAH dibagikan di ruang publik? Jika salah satu jawaban adalah 'Tidak', urungkan niat untuk mengunggahnya."
    },
    comparison: [
      {
        good: "Menggunakan bahasa santun (qaulan layyinan) dan argumen berbasis data saat berdiskusi.",
        bad: "Memakai huruf kapital seluruhnya, kata makian, dan ejekan saat tidak sepaham dengan orang lain."
      },
      {
        good: "Mencantumkan nama penulis dan tautan sumber asli saat mengutip artikel atau infografis.",
        bad: "Menghapus tanda air (watermark) karya orang lain lalu mengklaimnya sebagai karya sendiri."
      }
    ],
    miniQuiz: {
      question: "Istilah komunikasi dalam Al-Qur'an yang bermakna perkataan lemah lembut dan menyejukkan hati ketika menasihati orang lain adalah...",
      options: [
        "Qaulan Layyinan",
        "Qaulan Tsaqila",
        "Qaulan Maysura"
      ],
      answer: 0,
      explanation: "Tepat! Qaulan layyinan (QS. Thaha: 44) berarti perkataan yang lemah lembut sehingga pesan kebaikan mudah diterima tanpa melukai perasaan."
    }
  },
  {
    number: 5,
    shortTitle: "Maslahat Etika Digital",
    title: "Bab 5: Maslahat dan Keharmonisan dari Etika Digital",
    subtitle: "Mewujudkan Rahmatan lil 'Alamin, Ketenangan Jiwa, dan Perlindungan Hukum di Era Siber",
    bookSections: [
      {
        heading: "A. Konsep Kemaslahatan (Al-Mashlahah) dalam Etika Digital",
        paragraphs: [
          "Seluruh syariat Islam diturunkan untuk mewujudkan kemaslahatan (kebaikan dan kesejahteraan) serta mencegah kerusakan (mafsadat) bagi manusia di dunia dan akhirat. Dalam kajian Maqashid As-Syari'ah (tujuan utama syariat), penerapan etika digital Islami berfungsi menjaga lima kebutuhan pokok manusia: menjaga agama (hifzh ad-din) dari konten menyesatkan, menjaga jiwa (hifzh an-nafs) dari tekanan mental cyberbullying, menjaga akal (hifzh al-'aql) dari hoaks, menjaga kehormatan (hifzh al-'irdh) dari fitnah, serta menjaga harta (hifzh al-mal) dari penipuan daring dan judi online."
        ]
      },
      {
        heading: "B. Manfaat Nyata bagi Individu dan Masyarakat",
        paragraphs: [
          "1. Maslahat bagi Pribadi (Individu): Pengguna yang menjaga etika digital akan merasakan ketenangan batin (thuma'ninah) karena tidak terbebani rasa bersalah, permusuhan, maupun penyesalan akibat salah berucap. Waktunya lebih produktif untuk menuntut ilmu, dan jejak digitalnya yang bersih menjadi modal kepercayaan bagi masa depan akademik maupun kariernya.",
          "2. Maslahat bagi Keharmonisan Masyarakat: Apabila masyarakat membiasakan tabayun dan tutur kata santun, media sosial akan bertransformasi menjadi ruang publik yang sehat, saling mempercayai, dan penuh empati. Solidaritas sosial seperti penggalangan donasi kemanusiaan maupun penyebaran literasi ilmu dapat berjalan efektif tanpa kecurigaan.",
          "3. Perlindungan dari Konflik dan Jeratan Hukum Negara (UU ITE): Di Indonesia, aktivitas ruang siber diatur dalam Undang-Undang Nomor 11 Tahun 2008 beserta perubahannya tentang Informasi dan Transaksi Elektronik (UU ITE). Pasal-pasal dalam UU ITE melarang distribusi konten asusila, perjudian, pencemaran nama baik, pemerasan, penyebaran berita bohong yang merugikan konsumen, serta ujaran kebencian berbasis SARA. Dengan demikian, ketaatan terhadap etika digital Islami secara otomatis melindungi warga negara dari sanksi pidana penjara maupun denda."
        ]
      }
    ],
    babDalil: {
      source: "Tadabbur Al-Qur'an — QS. Al-Anbiya' / 21: 107",
      arab: "وَمَآ اَرْسَلْنٰكَ اِلَّا رَحْمَةً لِّلْعٰلَمِيْنَ",
      latin: "Wa mā arsalnāka illā raḥmatal lil-'ālamīn.",
      arti: "“Dan Kami tidak mengutus engkau (Muhammad) melainkan untuk (menjadi) rahmat bagi seluruh alam.”",
      tafsirRingkas:
        "Kandungan Ayat: Kehadiran umat Nabi Muhammad Saw. di mana pun berada—termasuk di ruang digital—harus memancarkan kasih sayang, kedamaian, dan manfaat bagi seluruh makhluk, bukan menjadi sumber kegaduhan dan permusuhan."
    },
    wawasanBox: {
      title: "🔍 Sinergi Akhlak Islam dan Hukum Positif (UU ITE)",
      text: "Ajaran Islam dan hukum negara memiliki titik temu yang sangat kuat dalam menjaga ketertiban ruang digital. Ketika seorang pelajar menjauhi fitnah, ghibah, dan penghinaan karena takut kepada Allah Swt., pada saat yang sama ia juga telah menjadi warga negara yang taat hukum dan terhindar dari jeratan pasal pencemaran nama baik dalam UU ITE."
    },
    comparison: [
      {
        good: "Linimasa media sosial menjadi taman ilmu, sumber inspirasi, dan jembatan silaturahmi.",
        bad: "Linimasa menjadi arena caci maki, adu domba, dan sumber kecemasan sosial."
      },
      {
        good: "Reputasi diri terjaga baik sehingga dipercaya dalam lingkungan pendidikan maupun pekerjaan.",
        bad: "Kehilangan kepercayaan publik dan berisiko terjerat kasus hukum pencemaran nama baik."
      }
    ],
    miniQuiz: {
      question: "Dalam tujuan syariat Islam (Maqashid As-Syari'ah), menjauhi penyebaran fitnah dan pembukaan aib orang lain di media sosial termasuk upaya memelihara...",
      options: [
        "Kehormatan dan martabat manusia (Hifzh al-'Irdh)",
        "Kecepatan akses jaringan internet",
        "Jumlah pengikut dan popularitas akun"
      ],
      answer: 0,
      explanation: "Benar! Menjauhi fitnah dan menjaga privasi orang lain merupakan wujud nyata pelaksanaan Hifzh al-'Irdh (memelihara kehormatan dan martabat manusia)."
    }
  },
  {
    number: 6,
    shortTitle: "Kampanye & Sikap Bijak",
    title: "Bab 6: Kampanye dan Sikap Bijak Bermedia Sosial",
    subtitle: "Langkah Praktis Tabayun Digital dan Peran Pelajar sebagai Pelopor Kebaikan",
    bookSections: [
      {
        heading: "A. Lima Langkah Praktis Tabayun Digital (SOP Anti-Hoaks)",
        paragraphs: [
          "Ketika menerima pesan berantai atau melihat unggahan berita yang mengejutkan, seorang pelajar muslim harus menerapkan lima langkah tabayun secara berurutan:",
          "Langkah 1 — Berhenti Sejenak (Pause): Kendalikan emosi keterkejutan, kemarahan, atau ketakutan. Jangan terburu-buru menekan tombol 'Teruskan' (Forward) atau 'Bagikan' (Share).\nLangkah 2 — Periksa Sumber dan Tanggal Berita: Cermati siapa pembuat berita tersebut. Apakah berasal dari situs resmi lembaga atau media massa yang terdaftar dan kredibel? Periksa pula tanggal terbitnya karena hoaks sering mendaur ulang peristiwa lama.\nLangkah 3 — Bandingkan dengan Sumber Tepercaya: Lakukan pencarian silang (cross-check) di mesin pencari atau kanal cek fakta resmi seperti TurnBackHoax.id dan Kementerian Komunikasi dan Digital (Komdigi).\nLangkah 4 — Konfirmasi kepada Pihak Berwenang: Apabila informasi menyangkut lingkungan sekolah atau masyarakat sekitar, tanyakan langsung kepada guru, wali kelas, atau tokoh masyarakat setempat.\nLangkah 5 — Putuskan dengan Bijak: Jika terbukti benar dan bermanfaat, silakan bagikan dengan narasi yang santun. Namun jika terbukti hoaks atau meragukan, hentikan penyebarannya pada diri kita sendiri dan berikan edukasi yang lembut kepada pengirimnya."
        ]
      },
      {
        heading: "B. Bentuk Kampanye dan Aksi Nyata Pelajar Muslim",
        paragraphs: [
          "Sebagai generasi yang akrab dengan teknologi, pelajar muslim hendaknya aktif mengampanyekan etika bermedia sosial yang santun melalui berbagai media kreatif: membuat poster digital edukatif, video pendek berdurasi 1–3 menit (reels/shorts) tentang bahaya cyberbullying, utas (thread) literasi digital dengan tagar positif seperti #SaringSebelumSharing, #TabayunDulu, dan #BerkataBaikAtauDiam, serta membiasakan penggunaan fitur Laporkan (Report) dan Blokir (Block) terhadap akun penyebar konten negatif tanpa ikut menyebarkannya."
        ]
      }
    ],
    babDalil: {
      source: "Tadabbur Al-Qur'an — QS. Ali 'Imran / 3: 104",
      arab: "وَلْتَكُنْ مِّنْكُمْ اُمَّةٌ يَّدْعُوْنَ اِلَى الْخَيْرِ وَيَأْمُرُوْنَ بِالْمَعْرُوْفِ وَيَنْهَوْنَ عَنِ الْمُنْكَرِ ۗ وَاُولٰۤىِٕكَ هُمُ الْمُفْلِحُوْنَ",
      latin: "Waltakum minkum ummatuy yad'ūna ilal-khairi wa ya'murūna bil-ma'rūfi wa yanhauna 'anil-munkar, wa ulā'ika humul-mufliḥūn.",
      arti: "“Dan hendaklah di antara kamu ada segolongan orang yang menyeru kepada kebajikan, menyuruh (berbuat) yang makruf, dan mencegah dari yang mungkar. Dan mereka itulah orang-orang yang beruntung.”",
      tafsirRingkas:
        "Kandungan Ayat: Allah menjanjikan keberuntungan dunia dan akhirat bagi kelompok umat Islam yang aktif menyerukan kebaikan (amar ma'ruf) dan mencegah kemungkaran (nahi munkar), termasuk melalui kampanye literasi digital yang santun."
    },
    wawasanBox: {
      title: "🔍 Mengapa Hoaks Tidak Boleh Dibagikan Meskipun Niatnya Mengkritik?",
      text: "Algoritma media sosial bekerja berdasarkan interaksi (klik, komentar, dan bagikan). Ketika seseorang membagikan ulang unggahan hoaks atau ujaran kebencian meskipun disertai tulisan 'Jangan percaya info ini!', sistem tetap menghitungnya sebagai interaksi tinggi sehingga unggahan tersebut justru semakin viral. Cara terbaik menghentikan hoaks adalah tidak menyebarkannya sama sekali dan melaporkannya melalui fitur Report."
    },
    kisahBox: {
      title: "📖 Refleksi Akhir & Komitmen Pelajar Beradab Digital",
      text: "“Aku menyadari bahwa setiap huruf yang kutulis dan setiap tombol bagikan yang kutekan adalah bagian dari amal perbuatanku. Mulai hari ini, aku berkomitmen untuk selalu bertabayun sebelum percaya, menjaga kesantunan di setiap komentar, melindungi aib sesama, serta menjadikan media sosialku sebagai ruang dakwah dan kebaikan yang membawa manfaat.”"
    },
    miniQuiz: {
      question: "Urutan langkah tabayun yang paling tepat ketika menerima pesan berantai berisi kabar mengejutkan di grup WhatsApp adalah...",
      options: [
        "Langsung meneruskan ke grup lain → Mengecek sumber → Meminta maaf jika salah",
        "Berhenti sejenak → Periksa sumber & tanggal → Bandingkan/konfirmasi → Putuskan berbagi atau hentikan",
        "Mengomentari dengan marah → Menghapus grup → Memblokir semua anggota"
      ],
      answer: 1,
      explanation: "Tepat sekali! Berhenti sejenak, memeriksa sumber serta tanggal, melakukan konfirmasi ke pihak tepercaya, lalu memutuskan apakah layak dibagikan atau dihentikan adalah SOP tabayun digital yang benar."
    }
  }
];

// =========================================================
// DATA 3 SKENARIO STUDI KASUS (STORYBOARD HALAMAN 11)
// =========================================================
const CASE_STUDIES = [
  {
    id: 1,
    icon: "📲",
    title: "Skenario 1: Pesan Berantai Mengejutkan di Grup WhatsApp",
    scenario:
      "Di grup WhatsApp kelas, seorang teman meneruskan pesan berantai berlabel 'Diteruskan berkali-kali' yang menyebutkan bahwa besok sekolah diliburkan mendadak karena isu yang belum jelas sumbernya, disertai ajakan 'Sebarkan ke semua grup sekarang juga!'. Apa tindakan terbaikmu?",
    options: [
      {
        text: "Langsung meneruskan pesan tersebut ke grup keluarga dan teman lain agar mereka cepat tahu.",
        correct: false,
        feedback:
          "Kurang tepat. Menyebarkan informasi tanpa memeriksa sumber dan kebenarannya melanggar perintah tabayun dalam QS. Al-Hujurat/49: 6 dan berisiko menyebarkan hoaks."
      },
      {
        text: "Menahan diri tidak membagikannya, lalu mengonfirmasi kebenaran informasi tersebut kepada wali kelas atau pihak sekolah resmi.",
        correct: true,
        feedback:
          "Tepat sekali! Inilah wujud nyata sikap tabayun (QS. Al-Hujurat/49: 6): berhenti sejenak, tidak ikut menyebarkan kabar meragukan, dan melakukan konfirmasi kepada pihak berwenang."
      },
      {
        text: "Mengomentari pesan tersebut dengan kata-kata kasar di grup karena merasa kesal.",
        correct: false,
        feedback:
          "Kurang tepat. Menegur dengan kata-kata kasar bertentangan dengan prinsip qaulan karima (berkata mulia dan lembut). Sampaikan klarifikasi dengan santun setelah mengecek fakta."
      }
    ]
  },
  {
    id: 2,
    icon: "📸",
    title: "Skenario 2: Tangkapan Layar Memalukan Teman Dijadikan Meme",
    scenario:
      "Salah satu temanmu tanpa sengaja mengirim foto dengan ekspresi lucu yang memalukan lalu segera menghapusnya. Namun, ada teman lain yang sempat mengambil tangkapan layar (screenshot) dan berniat menjadikannya stiker atau meme di media sosial. Sikapmu adalah...",
    options: [
      {
        text: "Ikut menyimpan tangkapan layar tersebut dan menjadikannya bahan tertawaan bersama teman-teman.",
        correct: false,
        feedback:
          "Kurang tepat. Perilaku tersebut termasuk mengolok-olok (QS. Al-Hujurat/49: 11), membuka aib, serta melakukan perundungan siber (cyberbullying) yang dapat melukai mental korban."
      },
      {
        text: "Menasihati teman yang mengambil screenshot secara pribadi dengan santun agar menghapusnya demi menjaga aib dan perasaan teman.",
        correct: true,
        feedback:
          "Sangat tepat! Menutup aib sesama dan menjaga privasi orang lain merupakan prinsip utama adab Islami. Menasihati secara pribadi dengan bahasa lembut (qaulan layyinan) akan menjaga kehormatan teman."
      },
      {
        text: "Membagikan tangkapan layar itu ke akun publik agar banyak mendapat tanda suka (like).",
        correct: false,
        feedback:
          "Tidak tepat. Menyebarkan foto orang lain tanpa izin untuk mempermalukannya melanggar adab menjaga privasi sekaligus berisiko melanggar hukum (UU ITE)."
      }
    ]
  },
  {
    id: 3,
    icon: "💬",
    title: "Skenario 3: Komentar Kasar pada Unggahan yang Berbeda Pendapat",
    scenario:
      "Saat membaca unggahan edukasi di media sosial, kamu menemukan kolom komentar yang dipenuhi perdebatan panas dan caci maki antarpengguna karena perbedaan pandangan. Bagaimana sikap pengguna muslim yang beradab?",
    options: [
      {
        text: "Ikut membalas komentar dengan sindiran pedas agar pihak yang berbeda pendapat merasa kalah.",
        correct: false,
        feedback:
          "Kurang tepat. Membalas keburukan dengan caci maki hanya memperkeruh suasana dan melanggar hadis Nabi Saw.: 'Barang siapa beriman kepada Allah dan hari akhir, hendaklah ia berkata baik atau diam.'"
      },
      {
        text: "Menyampaikan pendapat secara objektif dengan bahasa yang santun dan menyejukkan, atau memilih diam dari perdebatan yang tidak bermanfaat.",
        correct: true,
        feedback:
          "Tepat! Mengedepankan tutur kata santun (qaulan sadida) atau menahan jari dari perdebatan sia-sia mencerminkan akhlak mulia dan menjaga ruang digital tetap harmonis."
      },
      {
        text: "Menyebarkan tangkapan layar perdebatan tersebut untuk memancing lebih banyak keributan.",
        correct: false,
        feedback:
          "Kurang tepat. Memperluas pertikaian termasuk namimah (adu domba) digital yang merusak ukhuwah."
      }
    ]
  }
];

// =========================================================
// DATA 10 SOAL KUIS EVALUASI (LAMPIRAN HALAMAN 11-12)
// =========================================================
const QUIZ_QUESTIONS = [
  {
    q: "Etika digital dalam Islam paling tepat diartikan sebagai ...",
    opts: [
      "aturan membatasi penggunaan internet",
      "adab dan akhlak Islami dalam menggunakan teknologi dan media sosial",
      "cara mendapatkan banyak pengikut",
      "teknik membuat konten viral"
    ],
    ans: 1
  },
  {
    q: "Perintah tabayun terdapat dalam QS. ...",
    opts: [
      "Al-Hujurat/49: 6",
      "Al-Fatihah/1: 1",
      "Al-Ikhlas/112: 1",
      "Al-Kautsar/108: 1"
    ],
    ans: 0
  },
  {
    q: "Langkah pertama yang tepat saat menerima kabar mengejutkan di grup WhatsApp adalah ...",
    opts: [
      "langsung membagikannya agar cepat diketahui",
      "mengomentarinya dengan emosi",
      "memeriksa sumber dan kebenarannya",
      "mengabaikan sekaligus ikut percaya"
    ],
    ans: 2
  },
  {
    q: "Dalam konteks digital, \"tangan\" pada hadis tentang selamatnya muslim lain dari lisan dan tangan dapat dimaknai ...",
    opts: [
      "kekuatan fisik",
      "barang bawaan",
      "kemampuan bekerja",
      "tulisan, unggahan, dan komentar"
    ],
    ans: 3
  },
  {
    q: "Membagikan tangkapan layar yang memalukan dari teman termasuk perilaku ...",
    opts: [
      "membuka aib dan melanggar privasi",
      "berbagi informasi",
      "dakwah digital",
      "tabayun"
    ],
    ans: 0
  },
  {
    q: "Mengunggah sedekah semata-mata agar dipuji termasuk sifat ...",
    opts: [
      "ikhlas",
      "riya'",
      "tawadhu",
      "qana'ah"
    ],
    ans: 1
  },
  {
    q: "Qaulan karima berarti ...",
    opts: [
      "perkataan keras",
      "perkataan singkat",
      "perkataan yang mulia dan santun",
      "perkataan rahasia"
    ],
    ans: 2
  },
  {
    q: "Mengolok-olok fisik seseorang di kolom komentar merupakan contoh ...",
    opts: [
      "kritik membangun",
      "perundungan siber",
      "tabayun",
      "nasihat"
    ],
    ans: 1
  },
  {
    q: "Salah satu maslahat etika digital bagi masyarakat adalah ...",
    opts: [
      "meningkatnya perdebatan",
      "menurunnya rasa percaya",
      "terciptanya ruang digital yang harmonis",
      "bertambahnya hoaks"
    ],
    ans: 2
  },
  {
    q: "Sikap bijak ketika menemukan hoaks adalah ...",
    opts: [
      "membagikan sambil memberi peringatan tanpa memeriksa",
      "menyebarkannya ke banyak grup",
      "diam-diam ikut mempercayainya",
      "tidak menyebarkan, mengklarifikasi, dan melaporkannya"
    ],
    ans: 3
  }
];

// =========================================================
// DATA ADEGAN VIDEO ANIMASI "PIKIR SEBELUM KLIK"
// =========================================================
const VIDEO_SCENES = [
  {
    icon: "📱💬",
    title: "Adegan 1: Pesan Berantai Mengejutkan di Grup",
    narration:
      "“Seorang remaja bernama Ahmad menerima pesan berantai di grup WhatsApp kelas berisi kabar mengejutkan yang menyudutkan seorang teman tanpa disertai sumber resmi.”"
  },
  {
    icon: "🛑🔍",
    title: "Adegan 2: Berhenti Sejenak & Melakukan Tabayun",
    narration:
      "“Teringat QS. Al-Hujurat ayat 6 tentang perintah tabayun, Ahmad menahan jarinya untuk tidak meneruskan pesan tersebut. Ia mengecek tanggal, sumber berita, dan bertanya langsung kepada guru pembina.”"
  },
  {
    icon: "🤝🌸",
    title: "Adegan 3: Klarifikasi Santun & Menjaga Ukhuwah",
    narration:
      "“Setelah terbukti kabar tersebut adalah hoaks, Ahmad menyampaikan klarifikasi dengan bahasa yang lembut dan santun (qaulan layyinan) di grup agar teman-temannya tidak ikut terprovokasi.”"
  },
  {
    icon: "🌟🕌",
    title: "Adegan 4: Pesan Moral — Pikir Sebelum Klik",
    narration:
      "“Saring sebelum sharing! Jadilah pelopor kebaikan digital yang menjaga lisan dan jari, menutup aib sesama, serta menebarkan maslahat di media sosial.”"
  }
];

// =========================================================
// STATE APLIKASI
// =========================================================
let appState = {
  currentChapterIdx: 0,
  chapterMiniQuizChoice: {},
  completedChapters: new Set(),
  caseIdx: 0,
  caseSelectedOption: null,
  studentName: "",
  quizStarted: false,
  quizIdx: 0,
  quizAnswers: Array(QUIZ_QUESTIONS.length).fill(null),
  quizScore: null,
  videoSceneIdx: 0
};

// =========================================================
// NAVIGASI OPENING & MENU UTAMA (FLOWCHART)
// =========================================================
function goToScreen(screenId) {
  document.querySelectorAll(".screen-view").forEach(el => el.classList.add("hidden"));
  document.getElementById("app-shell").classList.add("hidden");
  const target = document.getElementById(screenId);
  if (target) target.classList.remove("hidden");
}

function enterMainMenu() {
  document.querySelectorAll(".screen-view").forEach(el => el.classList.add("hidden"));
  document.getElementById("app-shell").classList.remove("hidden");
  openMenu("home");
}

function openMenu(viewName) {
  document.querySelectorAll(".menu-view").forEach(v => v.classList.add("hidden"));
  const target = document.getElementById(`view-${viewName}`);
  if (target) target.classList.remove("hidden");

  if (viewName === "materi") renderMateriView();
  if (viewName === "kasus") renderKasusView();
  if (viewName === "kuis") renderKuisView();
  if (viewName === "video") renderVideoScene();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function updateHUD() {
  document.getElementById("hudMateriProgress").textContent = `${appState.completedChapters.size}/6 Bab`;
  document.getElementById("hudQuizScore").textContent =
    appState.quizScore !== null ? `${appState.quizScore}/100` : "Belum";
}

// =========================================================
// MENU 3: MATERI BERURUTAN — TAMPILAN BUKU TEKS PELAJARAN
// =========================================================
function renderMateriView() {
  const idx = appState.currentChapterIdx;
  appState.completedChapters.add(idx);
  updateHUD();

  const chapter = MATERI_CHAPTERS[idx];
  const stepper = document.getElementById("materiStepper");

  stepper.innerHTML = MATERI_CHAPTERS.map((ch, i) => {
    const isActive = i === idx;
    const isVisited = appState.completedChapters.has(i);
    return `
      <button onclick="jumpToChapter(${i})"
        class="p-2.5 rounded-xl border text-left transition ${
          isActive
            ? "bg-emerald-600/25 border-emerald-500 text-white"
            : isVisited
            ? "bg-slate-900 border-emerald-500/30 text-slate-300 hover:bg-slate-800"
            : "bg-slate-900 border-slate-800 text-slate-400 hover:bg-slate-800"
        }">
        <div class="text-[10px] font-bold uppercase ${isActive ? "text-emerald-300" : "text-slate-400"}">
          Bab ${ch.number} ${isVisited ? "✓" : ""}
        </div>
        <div class="text-xs font-semibold truncate mt-0.5">${ch.shortTitle}</div>
      </button>
    `;
  }).join("");

  const container = document.getElementById("materiContentContainer");

  let bodyHtml = `
    <!-- KOP BUKU PELAJARAN -->
    <div class="border-b border-slate-800 pb-6 space-y-2">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <span class="px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-bold uppercase tracking-wider">
          Buku Teks PAI & Budi Pekerti • Kelas XI • Bab ${chapter.number}
        </span>
        <span class="text-xs text-slate-400 font-mono">Halaman Modul ${chapter.number} / 6</span>
      </div>
      <h3 class="text-2xl sm:text-3xl font-extrabold text-white pt-1 leading-tight">${chapter.title}</h3>
      <p class="text-sm sm:text-base font-medium text-amber-300">${chapter.subtitle}</p>
    </div>

    <!-- URAIAN BACAAN UTAMA (BERPARAGRAF SEPERTI BUKU PAKET) -->
    <article class="space-y-6 text-slate-200 leading-relaxed">
      ${chapter.bookSections
        .map(
          sec => `
        <section class="space-y-3">
          <h4 class="text-lg font-bold text-emerald-300 border-l-4 border-emerald-500 pl-3">${sec.heading}</h4>
          <div class="space-y-3.5 text-sm sm:text-[15px] text-slate-200 leading-7 text-justify">
            ${sec.paragraphs
              .map(
                p => `<p class="whitespace-pre-line">${p}</p>`
              )
              .join("")}
          </div>
        </section>
      `
        )
        .join("")}
    </article>

    <!-- KOLOM TADABBUR DALIL KHUSUS BAB -->
    ${
      chapter.babDalil
        ? `<div class="p-6 rounded-2xl bg-slate-950 border border-emerald-500/30 space-y-3">
            <div class="text-xs font-bold text-emerald-400 uppercase tracking-wider">🕌 ${chapter.babDalil.source}</div>
            <p class="arabic-text text-2xl sm:text-3xl text-amber-200 text-right leading-loose py-2">${chapter.babDalil.arab}</p>
            <p class="text-xs sm:text-sm italic text-slate-400">${chapter.babDalil.latin}</p>
            <p class="text-sm text-slate-100 leading-relaxed border-t border-slate-800 pt-3">${chapter.babDalil.arti}</p>
            ${
              chapter.babDalil.tafsirRingkas
                ? `<div class="p-3.5 rounded-xl bg-emerald-950/30 border border-emerald-500/20 text-xs sm:text-sm text-emerald-100 leading-relaxed">
                    ${chapter.babDalil.tafsirRingkas}
                  </div>`
                : ""
            }
          </div>`
        : ""
    }
  `;

  // Daftar 6 Dalil Lengkap (Khusus Bab 2)
  if (chapter.dalils) {
    bodyHtml += `
      <div class="space-y-5">
        <h4 class="text-lg font-bold text-emerald-300 border-l-4 border-emerald-500 pl-3">D. Kumpulan Ayat Al-Qur'an dan Hadis Pilihan</h4>
        ${chapter.dalils
          .map(
            d => `
          <div class="p-6 rounded-2xl bg-slate-950 border border-emerald-500/25 space-y-3">
            <div class="text-xs sm:text-sm font-bold text-emerald-400 uppercase tracking-wide">${d.source}</div>
            <p class="arabic-text text-2xl sm:text-3xl text-amber-200 text-right leading-loose py-1">${d.arab}</p>
            <p class="text-xs sm:text-sm italic text-slate-400">${d.latin}</p>
            <p class="text-sm text-slate-100 leading-relaxed border-t border-slate-800 pt-3">${d.arti}</p>
            ${
              d.tafsirRingkas
                ? `<div class="p-3.5 rounded-xl bg-slate-900 border border-slate-800 text-xs sm:text-sm text-slate-300 leading-relaxed">
                    ${d.tafsirRingkas}
                  </div>`
                : ""
            }
          </div>
        `
          )
          .join("")}
      </div>
    `;
  }

  // Rubrik Buku Paket: Wawasan Keislaman
  if (chapter.wawasanBox) {
    bodyHtml += `
      <div class="p-5 rounded-2xl bg-cyan-950/30 border border-cyan-500/30 space-y-2">
        <h4 class="font-bold text-base text-cyan-300">${chapter.wawasanBox.title}</h4>
        <p class="text-sm text-slate-200 leading-relaxed text-justify">${chapter.wawasanBox.text}</p>
      </div>
    `;
  }

  // Rubrik Buku Paket: Kisah Teladan / Ilustrasi Nyata
  if (chapter.kisahBox) {
    bodyHtml += `
      <div class="p-5 rounded-2xl bg-amber-950/25 border border-amber-500/30 space-y-2">
        <h4 class="font-bold text-base text-amber-300">${chapter.kisahBox.title}</h4>
        <p class="text-sm text-slate-200 leading-relaxed text-justify">${chapter.kisahBox.text}</p>
      </div>
    `;
  }

  // Tabel Perbandingan Akhlak Mahmudah vs Madzmumah
  if (chapter.comparison) {
    bodyHtml += `
      <div class="space-y-3">
        <h4 class="text-base font-bold text-white">⚖️ Tabel Perbandingan Perilaku dalam Kehidupan Sehari-hari</h4>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          ${chapter.comparison
            .map(
              item => `
            <div class="p-4 rounded-xl bg-emerald-950/30 border border-emerald-500/30 text-xs sm:text-sm text-emerald-100 leading-relaxed">
              <strong class="text-emerald-400 block mb-1">✅ Perilaku Beradab (Akhlak Mahmudah):</strong>
              ${item.good}
            </div>
            <div class="p-4 rounded-xl bg-rose-950/30 border border-rose-500/30 text-xs sm:text-sm text-rose-100 leading-relaxed">
              <strong class="text-rose-400 block mb-1">❌ Perilaku Menyimpang (Akhlak Madzmumah):</strong>
              ${item.bad}
            </div>
          `
            )
            .join("")}
        </div>
      </div>
    `;
  }

  // Uji Pemahaman Sub-Bab (Latihan Mandiri Buku Paket)
  if (chapter.miniQuiz) {
    const chosenAns = appState.chapterMiniQuizChoice[idx];
    bodyHtml += `
      <div class="p-5 rounded-2xl bg-slate-800/70 border border-slate-700 space-y-3">
        <div class="flex items-center justify-between">
          <h4 class="text-sm font-bold text-indigo-300">✍️ Uji Pemahaman Bab ${chapter.number}</h4>
          <span class="text-xs text-slate-400">Latihan Penguasaan Konsep</span>
        </div>
        <p class="text-sm font-semibold text-white">${chapter.miniQuiz.question}</p>
        <div class="space-y-2">
          ${chapter.miniQuiz.options
            .map((opt, oIdx) => {
              let optStyle = "bg-slate-900 hover:bg-slate-800 border-slate-700 text-slate-200";
              if (chosenAns !== undefined) {
                if (oIdx === chapter.miniQuiz.answer) {
                  optStyle = "bg-emerald-600/25 border-emerald-500 text-emerald-100 font-semibold";
                } else if (oIdx === chosenAns) {
                  optStyle = "bg-rose-600/25 border-rose-500 text-rose-100";
                }
              }
              return `
                <button type="button" onclick="answerChapterMiniQuiz(${idx}, ${oIdx})"
                  class="w-full text-left px-4 py-3 rounded-xl border text-xs sm:text-sm transition ${optStyle}">
                  ${String.fromCharCode(65 + oIdx)}. ${opt}
                </button>
              `;
            })
            .join("")}
        </div>
        ${
          chosenAns !== undefined
            ? `<p class="text-xs sm:text-sm font-medium ${
                chosenAns === chapter.miniQuiz.answer ? "text-emerald-400" : "text-amber-300"
              }">
                ${chosenAns === chapter.miniQuiz.answer ? "✅ " : "💡 "} ${chapter.miniQuiz.explanation}
              </p>`
            : ""
        }
      </div>
    `;
  }

  // Navigasi Bawah & Percabangan Flowchart "Paham Materi?" di Bab 6
  if (idx < MATERI_CHAPTERS.length - 1) {
    bodyHtml += `
      <div class="flex items-center justify-between pt-5 border-t border-slate-800">
        <button onclick="prevChapter()" ${idx === 0 ? "disabled" : ""}
          class="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition ${
            idx === 0
              ? "bg-slate-800/40 text-slate-600 cursor-not-allowed"
              : "bg-slate-800 hover:bg-slate-700 text-slate-200"
          }">
          ← Halaman Bab Sebelumnya
        </button>
        <button onclick="nextChapter()" class="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-xs sm:text-sm font-bold text-white shadow-lg shadow-emerald-600/20 transition">
          Lanjut ke Bab ${idx + 2} →
        </button>
      </div>
    `;
  } else {
    bodyHtml += `
      <div class="p-5 rounded-2xl bg-amber-500/10 border border-amber-500/30 space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h4 class="font-bold text-base text-amber-300">🤔 Konfirmasi Flowchart: Apakah Kamu Sudah Paham Semua Materi?</h4>
            <p class="text-xs text-slate-300 mt-0.5">Jika belum paham, ulangi bacaan dari Bab 1. Jika sudah paham, lanjutkan ke Studi Kasus!</p>
          </div>
          <div class="flex flex-wrap gap-2.5">
            <button onclick="jumpToChapter(0)" class="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-600 text-xs font-semibold text-amber-200 transition">
              ↺ Belum Paham (Ulang Bab 1)
            </button>
            <button onclick="openMenu('kasus')" class="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-xs font-bold text-white shadow-lg transition">
              ✓ Sudah Paham (Lanjut Studi Kasus →)
            </button>
          </div>
        </div>
      </div>
    `;
  }

  container.innerHTML = bodyHtml;
}

function answerChapterMiniQuiz(chapterIdx, optionIdx) {
  appState.chapterMiniQuizChoice[chapterIdx] = optionIdx;
  renderMateriView();
}

function jumpToChapter(i) {
  appState.currentChapterIdx = i;
  renderMateriView();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function nextChapter() {
  if (appState.currentChapterIdx < MATERI_CHAPTERS.length - 1) {
    appState.currentChapterIdx++;
    renderMateriView();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

function prevChapter() {
  if (appState.currentChapterIdx > 0) {
    appState.currentChapterIdx--;
    renderMateriView();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

// =========================================================
// MENU 4: STUDI KASUS INTERAKTIF (3 SKENARIO)
// =========================================================
function renderKasusView() {
  const cIdx = appState.caseIdx;
  const item = CASE_STUDIES[cIdx];
  const selected = appState.caseSelectedOption;
  const container = document.getElementById("kasusContainer");

  container.innerHTML = `
    <div class="space-y-6 animate-pop">
      <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-4">
        <span class="px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 text-xs font-bold">
          Skenario ${cIdx + 1} dari ${CASE_STUDIES.length}
        </span>
        <div class="flex gap-1.5">
          ${CASE_STUDIES.map(
            (_, i) =>
              `<span class="w-8 h-2 rounded-full ${
                i === cIdx ? "bg-purple-500" : i < cIdx ? "bg-emerald-500" : "bg-slate-700"
              }"></span>`
          ).join("")}
        </div>
      </div>

      <div class="p-5 rounded-2xl bg-slate-950/90 border border-slate-800 space-y-3">
        <div class="text-4xl">${item.icon}</div>
        <h3 class="text-lg sm:text-xl font-bold text-white">${item.title}</h3>
        <p class="text-sm text-slate-300 leading-relaxed">${item.scenario}</p>
      </div>

      <div class="space-y-3">
        <p class="text-xs font-bold uppercase tracking-wider text-slate-400">Pilih Respons / Tindakanmu:</p>
        ${item.options
          .map((opt, oIdx) => {
            let styleClass = "bg-slate-800/80 hover:bg-slate-800 border-slate-700 text-slate-200";
            if (selected !== null) {
              if (opt.correct) {
                styleClass = "bg-emerald-600/25 border-emerald-500 text-emerald-100";
              } else if (selected === oIdx) {
                styleClass = "bg-rose-600/25 border-rose-500 text-rose-100";
              } else {
                styleClass = "bg-slate-900/60 border-slate-800 text-slate-500";
              }
            }
            return `
              <button onclick="selectCaseOption(${oIdx})"
                class="option-btn w-full text-left p-4 rounded-xl border text-xs sm:text-sm leading-relaxed ${styleClass}">
                <strong class="mr-2">${String.fromCharCode(65 + oIdx)}.</strong> ${opt.text}
              </button>
            `;
          })
          .join("")}
      </div>

      ${
        selected !== null
          ? `
        <div class="p-4 rounded-2xl border ${
          item.options[selected].correct
            ? "bg-emerald-950/40 border-emerald-500/40 text-emerald-200"
            : "bg-amber-950/40 border-amber-500/40 text-amber-200"
        } space-y-2 animate-pop">
          <div class="font-bold text-sm">
            ${item.options[selected].correct ? "✅ Respons Tepat!" : "💡 Umpan Balik & Penjelasan Adab:"}
          </div>
          <p class="text-xs sm:text-sm leading-relaxed">${item.options[selected].feedback}</p>
        </div>
      `
          : ""
      }

      <div class="flex items-center justify-between pt-4 border-t border-slate-800">
        <button onclick="prevCase()" ${cIdx === 0 ? "disabled" : ""}
          class="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold ${
            cIdx === 0 ? "bg-slate-800/40 text-slate-600 cursor-not-allowed" : "bg-slate-800 hover:bg-slate-700 text-slate-200"
          }">
          ← Kasus Sebelumnya
        </button>

        ${
          cIdx < CASE_STUDIES.length - 1
            ? `<button onclick="nextCase()" ${selected === null ? "disabled" : ""}
                class="px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition ${
                  selected === null
                    ? "bg-slate-800 text-slate-500 cursor-not-allowed"
                    : "bg-purple-600 hover:bg-purple-500 text-white shadow-lg"
                }">
                Lanjut ke Kasus ${cIdx + 2} →
              </button>`
            : `<button onclick="openMenu('kuis')" ${selected === null ? "disabled" : ""}
                class="px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition ${
                  selected === null
                    ? "bg-slate-800 text-slate-500 cursor-not-allowed"
                    : "bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg"
                }">
                Selesai Studi Kasus • Lanjut Kuis 🏆 →
              </button>`
        }
      </div>
    </div>
  `;
}

function selectCaseOption(oIdx) {
  appState.caseSelectedOption = oIdx;
  renderKasusView();
}

function nextCase() {
  if (appState.caseIdx < CASE_STUDIES.length - 1) {
    appState.caseIdx++;
    appState.caseSelectedOption = null;
    renderKasusView();
  }
}

function prevCase() {
  if (appState.caseIdx > 0) {
    appState.caseIdx--;
    appState.caseSelectedOption = null;
    renderKasusView();
  }
}

// =========================================================
// MENU 5: KUIS EVALUASI (TULIS NAMA -> 10 SOAL -> NILAI >= 70)
// =========================================================
function renderKuisView() {
  const container = document.getElementById("kuisContainer");

  if (!appState.quizStarted) {
    container.innerHTML = `
      <div class="max-w-lg mx-auto py-4 space-y-6 text-center animate-pop">
        <div class="w-16 h-16 rounded-2xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center text-3xl mx-auto">📝</div>
        <div class="space-y-2">
          <h3 class="text-xl font-bold text-white">Petunjuk Kuis Evaluasi AdabNet</h3>
          <p class="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Kuis terdiri dari <strong>10 soal pilihan ganda</strong>. Setiap soal bernilai 10 poin (total 100). Nilai ketuntasan minimal adalah <strong>≥ 70</strong> untuk melanjutkan ke Video Pembelajaran.
          </p>
        </div>
        <div class="text-left space-y-2">
          <label for="quizStudentName" class="block text-xs font-bold uppercase text-slate-400">Tulis Nama Lengkap Peserta Didik:</label>
          <input id="quizStudentName" type="text" value="${appState.studentName}" placeholder="Contoh: Ahmad Fauzi (XI IPA 1)"
            class="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 focus:border-indigo-500 focus:outline-none text-sm text-white" />
        </div>
        <button onclick="beginQuiz()" class="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-sm font-bold text-white shadow-lg shadow-indigo-600/25 transition">
          Mulai Mengerjakan Kuis →
        </button>
      </div>
    `;
    return;
  }

  if (appState.quizScore !== null) {
    const passed = appState.quizScore >= 70;
    const correctCount = appState.quizScore / 10;

    container.innerHTML = `
      <div class="max-w-xl mx-auto py-6 text-center space-y-6 animate-pop">
        <div class="text-6xl">${passed ? "🎉🏆" : "📖💪"}</div>
        <div class="space-y-1">
          <span class="px-3 py-1 rounded-full text-xs font-bold uppercase ${
            passed ? "bg-emerald-500/20 text-emerald-300" : "bg-rose-500/20 text-rose-300"
          }">
            ${passed ? "LULUS KKM (NILAI ≥ 70)" : "BELUM MENCAPAI KKM (< 70)"}
          </span>
          <h3 class="text-2xl font-extrabold text-white pt-2">Hasil Evaluasi: ${appState.studentName}</h3>
          <div class="text-5xl font-black my-3 ${passed ? "text-emerald-400" : "text-rose-400"}">${appState.quizScore}</div>
          <p class="text-sm text-slate-300">Jawaban Benar: <strong>${correctCount}</strong> dari <strong>${QUIZ_QUESTIONS.length}</strong> soal</p>
        </div>

        <div class="p-4 rounded-2xl bg-slate-950 border border-slate-800 text-xs sm:text-sm text-slate-300 leading-relaxed">
          ${
            passed
              ? "Alhamdulillah! Pemahamanmu tentang Adab dan Etika Digital Islami sudah sangat baik. Silakan lanjut menonton Video Pembelajaran."
              : "Nilai kamu masih di bawah 70. Sesuai alur pembelajaran, silakan pelajari kembali materi agar pemahamanmu semakin kuat sebelum mengulang kuis."
          }
        </div>

        <div class="flex flex-wrap justify-center gap-3">
          ${
            passed
              ? `<button onclick="openMenu('video')" class="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-sm font-bold text-white shadow-lg transition">
                  Lanjut ke Video Pembelajaran 🎬 →
                </button>`
              : `<button onclick="openMenu('materi')" class="px-6 py-3 rounded-xl bg-amber-600 hover:bg-amber-500 text-sm font-bold text-white shadow-lg transition">
                  ← Kembali Pelajari Materi
                </button>`
          }
          <button onclick="resetQuiz()" class="px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-sm font-semibold text-slate-200 transition">
            ↺ Ulangi Kuis
          </button>
        </div>
      </div>
    `;
    return;
  }

  const qIdx = appState.quizIdx;
  const currentQ = QUIZ_QUESTIONS[qIdx];
  const chosen = appState.quizAnswers[qIdx];

  container.innerHTML = `
    <div class="space-y-6 animate-pop">
      <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-4">
        <div class="text-xs text-slate-400">Peserta: <strong class="text-white">${appState.studentName}</strong></div>
        <span class="px-3 py-1 rounded-lg bg-indigo-500/20 text-indigo-300 text-xs font-bold">
          Soal ${qIdx + 1} / ${QUIZ_QUESTIONS.length}
        </span>
      </div>

      <h3 class="text-base sm:text-lg font-bold text-white leading-relaxed">
        ${qIdx + 1}. ${currentQ.q}
      </h3>

      <div class="space-y-3">
        ${currentQ.opts
          .map((opt, oIdx) => {
            let btnClass = "bg-slate-800/80 hover:bg-slate-800 border-slate-700 text-slate-200";
            if (chosen !== null) {
              if (oIdx === currentQ.ans) {
                btnClass = "bg-emerald-600/25 border-emerald-500 text-emerald-100 font-semibold";
              } else if (oIdx === chosen) {
                btnClass = "bg-rose-600/25 border-rose-500 text-rose-100";
              } else {
                btnClass = "bg-slate-900/50 border-slate-800 text-slate-500";
              }
            }
            return `
              <button onclick="answerQuizQuestion(${oIdx})" ${chosen !== null ? "disabled" : ""}
                class="option-btn w-full text-left p-4 rounded-xl border text-xs sm:text-sm ${btnClass}">
                <strong class="mr-2">${String.fromCharCode(65 + oIdx)}.</strong> ${opt}
              </button>
            `;
          })
          .join("")}
      </div>

      ${
        chosen !== null
          ? `<div class="text-xs font-semibold ${
              chosen === currentQ.ans ? "text-emerald-400" : "text-rose-400"
            }">
              ${
                chosen === currentQ.ans
                  ? "✅ Jawaban Benar!"
                  : `❌ Kurang tepat. Jawaban yang benar adalah ${String.fromCharCode(65 + currentQ.ans)}. ${
                      currentQ.opts[currentQ.ans]
                    }`
              }
            </div>`
          : `<div class="text-xs text-slate-400">* Pilih salah satu jawaban di atas untuk mengaktifkan tombol lanjut.</div>`
      }

      <div class="flex items-center justify-between pt-4 border-t border-slate-800">
        <button onclick="prevQuizQuestion()" ${qIdx === 0 ? "disabled" : ""}
          class="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold ${
            qIdx === 0 ? "bg-slate-800/40 text-slate-600 cursor-not-allowed" : "bg-slate-800 hover:bg-slate-700 text-slate-200"
          }">
          ← Sebelumnya
        </button>

        ${
          qIdx < QUIZ_QUESTIONS.length - 1
            ? `<button onclick="nextQuizQuestion()" ${chosen === null ? "disabled" : ""}
                class="px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition ${
                  chosen === null
                    ? "bg-slate-800 text-slate-500 cursor-not-allowed"
                    : "bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg"
                }">
                Soal Berikutnya →
              </button>`
            : `<button onclick="finishQuiz()" ${chosen === null ? "disabled" : ""}
                class="px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition ${
                  chosen === null
                    ? "bg-slate-800 text-slate-500 cursor-not-allowed"
                    : "bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg"
                }">
                Lihat Nilai Akhir ✓
              </button>`
        }
      </div>
    </div>
  `;
}

function beginQuiz() {
  const input = document.getElementById("quizStudentName");
  const nameVal = input ? input.value.trim() : "";
  if (!nameVal) {
    alert("Silakan masukkan nama kamu terlebih dahulu sebelum memulai kuis.");
    return;
  }
  appState.studentName = nameVal;
  appState.quizStarted = true;
  appState.quizIdx = 0;
  appState.quizAnswers = Array(QUIZ_QUESTIONS.length).fill(null);
  appState.quizScore = null;
  renderKuisView();
}

function answerQuizQuestion(oIdx) {
  if (appState.quizAnswers[appState.quizIdx] !== null) return;
  appState.quizAnswers[appState.quizIdx] = oIdx;
  renderKuisView();
}

function nextQuizQuestion() {
  if (appState.quizIdx < QUIZ_QUESTIONS.length - 1) {
    appState.quizIdx++;
    renderKuisView();
  }
}

function prevQuizQuestion() {
  if (appState.quizIdx > 0) {
    appState.quizIdx--;
    renderKuisView();
  }
}

function finishQuiz() {
  let correct = 0;
  QUIZ_QUESTIONS.forEach((q, idx) => {
    if (appState.quizAnswers[idx] === q.ans) correct++;
  });
  appState.quizScore = correct * 10;
  updateHUD();
  renderKuisView();
}

function resetQuiz() {
  appState.quizStarted = false;
  appState.quizIdx = 0;
  appState.quizAnswers = Array(QUIZ_QUESTIONS.length).fill(null);
  appState.quizScore = null;
  updateHUD();
  renderKuisView();
}

// =========================================================
// MENU 6: VIDEO PEMBELAJARAN ("PIKIR SEBELUM KLIK")
// =========================================================
function renderVideoScene() {
  const s = VIDEO_SCENES[appState.videoSceneIdx];
  document.getElementById("videoSceneIcon").textContent = s.icon;
  document.getElementById("videoSceneBadge").textContent = `Adegan ${appState.videoSceneIdx + 1} dari ${VIDEO_SCENES.length}`;
  document.getElementById("videoSceneTitle").textContent = s.title;
  document.getElementById("videoSceneNarration").textContent = s.narration;
}

function nextVideoScene() {
  appState.videoSceneIdx = (appState.videoSceneIdx + 1) % VIDEO_SCENES.length;
  renderVideoScene();
}

function prevVideoScene() {
  appState.videoSceneIdx = (appState.videoSceneIdx - 1 + VIDEO_SCENES.length) % VIDEO_SCENES.length;
  renderVideoScene();
}

// =========================================================
// MENU 9: KONFIRMASI KELUAR & HALAMAN PENUTUP
// =========================================================
function openExitConfirm() {
  document.getElementById("exitModal").classList.remove("hidden");
}

function closeExitConfirm() {
  document.getElementById("exitModal").classList.add("hidden");
}

function confirmExit() {
  closeExitConfirm();
  goToScreen("screen-closing");
}

function restartApp() {
  appState.currentChapterIdx = 0;
  appState.chapterMiniQuizChoice = {};
  appState.completedChapters.clear();
  appState.caseIdx = 0;
  appState.caseSelectedOption = null;
  appState.quizStarted = false;
  appState.quizIdx = 0;
  appState.quizAnswers = Array(QUIZ_QUESTIONS.length).fill(null);
  appState.quizScore = null;
  appState.videoSceneIdx = 0;
  updateHUD();
  goToScreen("screen-intro");
}

// Inisialisasi awal
updateHUD();
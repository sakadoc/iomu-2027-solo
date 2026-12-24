/* IOMU 2027 — Immersive 3D Surakarta Silhouette Line Experience (Bilingual EN/ID) */
(function () {
  'use strict';

  const isFileProtocol = typeof window !== 'undefined' && window.location && window.location.protocol === 'file:';
  const assetBase = isFileProtocol ? './public/assets/brand' : './assets/brand';
  const galleryBase = isFileProtocol ? './public/assets/gallery' : './assets/gallery';
  const hotelBase = isFileProtocol ? './public/assets/hotels' : './assets/hotels';
  const soloBase = isFileProtocol ? './public/assets/solo' : './assets/solo';
  const docsBase = isFileProtocol ? './public/assets/docs' : './assets/docs';
  const DEFAULT_ASSETS = {
    logoDarkBg: `${assetBase}/logo-iomu-dark.png`,
    logoLightBg: `${assetBase}/logo-iomu-light.png`,
    logoMonoGold: `${assetBase}/logo-iomu-mono-gold.png`,
    logoMonoWhite: `${assetBase}/logo-iomu-mono-white.png`,
    logoEmblem: `${assetBase}/logo-iomu-emblem.png`,
    logoPerdoki: `${assetBase}/logo-perdoki.png`,
    logoIdi: `${assetBase}/logo-idi.png`,
    logoHeaderCobrand: `${assetBase}/logo-header-cobrand.jpg`,
    logoFinal3d: `${assetBase}/logo-iomu-final-3d.png`,
    kawungAccent: `${assetBase}/pola-kawung-accent.png`,
    kawungGold: `${assetBase}/pola-kawung-emas.png`,
    kawungGreen: `${assetBase}/pola-kawung-hijau.png`,
    gununganGold: `${assetBase}/gunungan-emas.png`,
    skylineCream: `${assetBase}/skyline-solo-cream.png`,
    panggungSanggaBuwanaPhoto: `${assetBase}/landmark-panggung-sangga-buwana.png`,
    delegates2026OverlayPhoto: `${assetBase}/foto-peserta-2026-overlay.jpg`,
    homeHeroVideo: `${assetBase}/home-hero-bg.mp4`,
    footerBannerVideo: `${assetBase}/footer-banner-video.mp4`,
    lawuTransitionVideo: `${assetBase}/lawu-to-solo-transition.mp4`,
    pinGoldIcon: `${assetBase}/icon-pin-emas.png`,
    footerDelegatesPhoto: `${assetBase}/foto-peserta-footer.jpg`,
    logoFooterWhite: `${assetBase}/logo-footer-white.png`,
    bannerFooterContoh: `${assetBase}/banner-footer-contoh.jpg`,
    callForAbstractsPdf: `${docsBase}/call-for-abstracts-iomu-2027.pdf`,
  };
  const ASSETS = Object.assign({}, DEFAULT_ASSETS, window.IOMU_BRAND_ASSETS || {});
  if (typeof document !== 'undefined' && document.documentElement && ASSETS.kawungAccent) {
    document.documentElement.style.setProperty('--iomu-kawung-accent-url', `url("${ASSETS.kawungAccent}")`);
  }

  function createHeritageIllustrationDataUri(title, motif) {
    const motifs = {
      pendopo: '<rect x="60" y="210" width="240" height="20" fill="#C69C54"/><polygon points="45,165 180,95 315,165" fill="#1F4A42" stroke="#C69C54" stroke-width="3"/><polygon points="120,125 180,55 240,125" fill="#14302B" stroke="#DDBE82" stroke-width="3"/><rect x="85" y="165" width="10" height="45" fill="#DDBE82"/><rect x="135" y="165" width="10" height="45" fill="#DDBE82"/><rect x="215" y="165" width="10" height="45" fill="#DDBE82"/><rect x="265" y="165" width="10" height="45" fill="#DDBE82"/>',
      batik: '<circle cx="180" cy="145" r="78" fill="#1F4A42" stroke="#C69C54" stroke-width="3"/><path d="M180,75 Q220,115 180,145 Q140,115 180,75 Z" fill="#DDBE82" opacity="0.88"/><path d="M180,215 Q220,175 180,145 Q140,175 180,215 Z" fill="#DDBE82" opacity="0.88"/><path d="M110,145 Q150,105 180,145 Q150,185 110,145 Z" fill="#C69C54" opacity="0.9"/><path d="M250,145 Q210,105 180,145 Q210,185 250,145 Z" fill="#C69C54" opacity="0.9"/><circle cx="180" cy="145" r="14" fill="#F4E9D7"/>',
      mosque: '<rect x="75" y="165" width="210" height="55" fill="#F4E9D7" stroke="#C69C54" stroke-width="2.5"/><path d="M125,165 C125,95 235,95 235,165 Z" fill="#F4E9D7" stroke="#C69C54" stroke-width="3"/><rect x="65" y="85" width="14" height="135" fill="#F4E9D7" stroke="#C69C54" stroke-width="2"/><rect x="281" y="85" width="14" height="135" fill="#F4E9D7" stroke="#C69C54" stroke-width="2"/><polygon points="64,85 72,62 80,85" fill="#C69C54"/><polygon points="280,85 288,62 296,85" fill="#C69C54"/><line x1="180" y1="88" x2="180" y2="112" stroke="#C69C54" stroke-width="3"/>',
      pasargede: '<rect x="155" y="75" width="50" height="145" fill="#F4E9D7" stroke="#C69C54" stroke-width="2.5"/><polygon points="145,75 180,45 215,75" fill="#C69C54"/><circle cx="180" cy="108" r="16" fill="#14302B" stroke="#C69C54" stroke-width="3"/><rect x="55" y="155" width="95" height="65" fill="#1F4A42" stroke="#C69C54" stroke-width="2"/><rect x="210" y="155" width="95" height="65" fill="#1F4A42" stroke="#C69C54" stroke-width="2"/>',
      triwindu: '<rect x="70" y="120" width="220" height="100" rx="8" fill="#1F4A42" stroke="#C69C54" stroke-width="2.5"/><circle cx="120" cy="168" r="24" fill="#F4E9D7" stroke="#C69C54" stroke-width="3"/><circle cx="180" cy="168" r="24" fill="#F4E9D7" stroke="#C69C54" stroke-width="3"/><circle cx="240" cy="168" r="24" fill="#F4E9D7" stroke="#C69C54" stroke-width="3"/><polygon points="105,120 180,75 255,120" fill="#C69C54"/>',
      museum: '<rect x="65" y="140" width="230" height="80" fill="#F4E9D7" stroke="#C69C54" stroke-width="2.5"/><polygon points="45,140 180,78 315,140" fill="#14302B" stroke="#C69C54" stroke-width="3"/><path d="M148,220 L148,172 A32,32 0 0,1 212,172 L212,220 Z" fill="#1F4A42" stroke="#C69C54" stroke-width="2.5"/>',
      tjolomadoe: '<rect x="55" y="145" width="250" height="75" fill="#F4E9D7" stroke="#C69C54" stroke-width="2.5"/><rect x="110" y="62" width="22" height="83" fill="#8A662C"/><rect x="228" y="80" width="18" height="65" fill="#8A662C"/><path d="M145,220 L145,175 A35,35 0 0,1 215,175 L215,220 Z" fill="#14302B" stroke="#C69C54" stroke-width="2"/>',
    };
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 280"><defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#14302B"/><stop offset="70%" stop-color="#1F4A42"/><stop offset="100%" stop-color="#0E231F"/></linearGradient></defs><rect width="360" height="280" fill="url(#bg)"/><circle cx="180" cy="110" r="95" fill="#C69C54" opacity="0.14"/>${motifs[motif] || motifs.pendopo}<rect x="0" y="232" width="360" height="48" fill="#14302B" opacity="0.9"/><text x="180" y="261" text-anchor="middle" fill="#F4E9D7" font-family="Montserrat, Arial, sans-serif" font-size="13" font-weight="700">${title.replace(/&/g, '&amp;')}</text></svg>`;
    return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
  }

  const I18N = {
    en: {
      journeyMap: 'Journey Map',
      mode2d: '2D Mode',
      mode3d: '3D',
      heroTag: '01 / 08 · HOME',
      heroEyebrow: 'ANNUAL EVENT',
      heroTitleGold: 'SYMPOSIUM',
      heroSubtitleYear: 'IOMU 2027',
      bookReservation: 'BOOK RESERVATION',
      buyTicket: 'Buy Ticket',
      skipIntro: 'Skip Intro',
      welcomeScript: 'Welcome to Solo',
      themeBadge: 'Event Theme · DRAFT',
      datesLabel: 'May 7–9, 2027 · International Conference & Workshop',
      venueBadge: 'Where: Alila Solo (Jl. Slamet Riyadi No. 562, Jajar, Laweyan, Surakarta, Central Java 57144)',
      whenLabel: 'When: May 7–9, 2027',
      exploreCta: 'EXPLORE IOMU 2027 ↓',
      infoCta: 'VIEW EVENT INFORMATION',
      welcomeMsgBadge: 'Welcome Message',
      photoTba: 'Photo TBA',
      associatesTitle: 'Organized & Supported In Collaboration With',
      sponsorsTitle: 'Our Esteemed Sponsors',
      sponsorsSub: 'Sponsored by — Official sponsor logos & partners coming soon',
      invitedSpeakersBadge: 'Invited Speakers — Official portraits & confirmations coming soon',
      galleryScript: 'Past Moments',
      galleryTag: '05 / 08 · Previous IOMU Documentation (Post Moments)',
      galleryHeading: 'Gallery — Past Moments Highlights',
      galleryDesc: 'Relive the spirit, scientific exchange, and camaraderie from previous Indonesian Occupational Medicine Updates (IOMU) editions before we gather in Surakarta.',
      newsScript: 'Latest Updates',
      newsTag: 'Announcements & Releases',
      newsHeading: 'News & Updates',
      newsDesc: 'Official announcements, abstract submission timelines, and scientific committee updates for IOMU 2027.',
      contactHeading: 'Contact Us',
      contactSub: 'Have questions regarding registration, scientific program, or sponsorship? Reach out to our committee:',
      privacyPolicy: 'Privacy Policy',
      transactionPolicy: 'Transaction Policy',
      policyPlaceholderTitle: 'Policy Document (Placeholder)',
      policyPlaceholderBody: 'The official Privacy Policy and Transaction Policy for IOMU 2027 — PERDOKI will be published here prior to live ticket sales.',
      quickLinks: 'Quick Links',
      otherPages: 'Other Pages',
      followUs: 'Follow Us',
      aboutTag: '02 / 08 · About IOMU 2027 & More Details',
      aboutScript: 'About Us',
      aboutHeading: 'ABOUT IOMU 2027',
      aboutDesc: 'Discover the mission, scientific collaborations, Surakarta heritage setting, and target disciplines behind the 19th Indonesian Occupational Medicine Updates.',
      aboutEventTitle: 'The 19th Indonesian Occupational Medicine Updates (IOMU XIX)',
      aboutEventOrg: 'Organized by PERDOKI (Indonesian Occupational Medicine Association / IOMA)',
      aboutEventDateLoc: 'May 7–9, 2027 · Hotel Alila Solo, Surakarta, Central Java',
      aboutIntroPara: 'The 19th Indonesian Occupational Medicine Updates 2027 (IOMU 2027) is an upcoming scientific meeting organized by PERDOKI (Perhimpunan Dokter Spesialis Kedokteran Okupasi Indonesia) or IOMA. Hosted at Hotel Alila Solo on May 7–9, 2027, IOMU brings together clinicians, researchers, and workplace health leaders.',
      aboutCollabLead: 'Guided by the theme “From Global Evidence to Local Impact: Advancing Occupational Medicine for Healthy, Resilient, and Sustainable Workforces,” our key organizational pillars cover:',
      aboutBullets: [
        'Translating global occupational health evidence into practical local workplace action',
        'Addressing climate change, the green transition, digitalization, AI, metabolic & mental health',
        'Integrated worker health programs: medical screening, fitness for work, rehabilitation & fatigue management',
        'International scientific collaborations with the ILO, ICOH, and IOMSC',
        'Warm Javanese cultural hospitality in Surakarta — “The Spirit of Java”',
      ],
      aboutPointerPara: 'Click the button on the right to register or explore each category under More Details to open the detailed information popup.',
      aboutCtaHero: 'Register Here',
      aboutMoreGrand: 'Know More About Our Grand Event',
      aboutMoreGrandSub: 'Introduction, Point A & Point B Objectives',
      aboutMoreAudience: 'Target Participants & Partners',
      aboutMoreAudienceSub: 'Disciplines, ILO, ICOH & IOMSC Collaborations',
      aboutMoreSolo: 'Surakarta Heritage & 3D Landmarks',
      aboutMoreSoloSub: 'Host City Story & Interactive 3D Landmarks',
      aboutMoreSponsors: 'Our Esteemed Sponsors & Contacts',
      aboutMoreSponsorsSub: 'Sponsorship Slots & Committee Contact Info',
      aboutSoloTitle: 'Explore Solo Interactive 3D Landmarks',
      aboutSoloBody: 'Travel along a stylized 3D silhouette corridor inspired by Surakarta (Solo) — a Javanese royal city renowned for living batik heritage, timeless pendopo architecture, and warm scholarly hospitality.',
      aboutLandmarksTitle: 'Explore Interactive Solo 3D Landmarks',
      grandEventScript: 'Grand Event',
      grandEventHeading: 'KNOW MORE ABOUT OUR GRAND EVENT',
      confPhotoBadge: 'Community in Heritage Attire',
      confPhotoNote: 'Official Venue: Hotel Alila Solo · Accreditation details remain To Be Announced until official release.',
      confPhotoCaption: 'Official IOMU Community Documentation · May 7–9, 2027 · Hotel Alila Solo, Surakarta',
      wsScript: 'Scientific Program',
      wsTag: '03 / 08 · Program & More Details',
      wsHeading: 'PROGRAM AT A GLANCE',
      wsDesc: 'Explore the 3-day scientific architecture of IOMU XIX in Surakarta and click any card under More Details for full modal specifications.',
      wsEventTitle: 'The 19th Indonesian Occupational Medicine Updates (IOMU XIX)',
      wsEventVenue: 'Hotel Alila Solo, Surakarta, Indonesia',
      wsEventDate: 'May 7–9, 2027',
      wsOverviewPara: 'IOMU XIX is a three-day international scientific meeting organized by PERDOKI / IOMA to promote knowledge exchange, clinical skill development, and cross-sector collaboration in Occupational Medicine.',
      wsThemeLead: 'Aligned with the theme “From Global Evidence to Local Impact: Advancing Occupational Medicine for Healthy, Resilient, and Sustainable Workforces,” the program will include:',
      wsBullets: [
        'Keynote Lectures',
        'Plenary Sessions',
        'Symposia and Panel Discussions',
        'Workshops (5 Hands-On Workshops · May 7, 2027)',
        'Scientific Paper and Poster Presentations (Oral & E-Poster)',
        'Networking Sessions',
      ],
      wsSchedulePointer: 'The detailed three-day conference and workshop rundown is accessible via the Event Schedule section or by exploring each detail popup on the right.',
      wsAccessRundownHero: 'Access Event Rundown Here',
      wsMoreDetailsTitle: 'MORE DETAILS',
      wsMoreConf: 'Symposium',
      wsMoreConfSub: 'Symposium Days · May 8–9, 2027',
      wsMoreWorkshop: 'Workshop',
      wsMoreWorkshopSub: '5 Hands-On Tracks · May 7, 2027',
      wsMorePricing: 'Pricing',
      wsMorePricingSub: 'Early Bird & Regular Fees',
      wsMoreOralPoster: 'Oral and Poster Presentation',
      wsMoreOralPosterSub: 'Call for Abstracts & Scientific Sessions',
      wsClickInspect: 'View details',
      wsPavilionHint: '3D Pavilion · Focus Camera',
      wsParticipantsWill: 'Participants will:',
      wsSidebarPhotoBadge: 'May 7, 2027 · Hotel Alila Solo',
      wsSidebarRegister: 'Register Here',
      wsSidebarRundown: 'Access Event Rundown',
      wsSidebarMenuTitle: 'MENU',
      wsMenuBackHome: 'Back to Home',
      wsMenuAbout: 'About Us',
      wsMenuSchedule: 'Event Rundown & Agenda',
      wsMenuSpeakers: 'Speakers & Experts',
      wsMenuGallery: 'Past Moments Gallery',
      wsMenuAccommodation: 'Hotel & Accommodation',
      wsPavilionSectionTitle: 'Explore 3D Program Pavilions',
      statusPrefix: 'Status',
      dateLabel: 'Date',
      timeLabel: 'Time',
      speakerLabel: 'Speaker',
      roomLabel: 'Venue & Room',
      spScript: 'Distinguished Faculty',
      spTag: '04 / 08 · Speaker Exhibition Colonnade',
      spHeading: 'Speakers & Experts',
      spDesc: 'Two dedicated speaker lineups: <strong>10 Confirmed Workshop Speakers</strong> and <strong>37 Confirmed Symposium Speakers</strong>. Drag or swipe to explore, click a photo to view the full profile.',
      spSearchPlaceholder: 'Search name, role, or institution…',
      wsListTitle: '1. Workshop Speakers',
      wsListSub: 'Clinical & practical hands-on workshop instructors (Photo · Name · Position/Role)',
      wsBadge: 'Workshop Track · To Be Announced',
      confListTitle: '2. Symposium Speakers',
      confListSub: 'Keynote, plenary & international symposium faculty (Photo · Name · Position/Role)',
      showCompact: 'Show Compact Grid (12)',
      showAllPrefix: 'Show All',
      confSpeakersSuffix: 'Symposium Speakers',
      spFilterAll: 'All Faculty & Speakers',
      spFilterWs: 'Workshop Faculty',
      spFilterConf: 'Symposium Faculty',
      spTopicLabel: 'SESSION TOPIC',
      spViewProfile: 'View Profile',
      spSearchLabel: 'Search speakers',
      spWsEyebrow: 'Track 01 · Hands-on Clinical Workshops',
      spWsTitle: 'Workshop Speakers',
      spSemEyebrow: 'Track 02 · Plenary & Symposium',
      spSemTitle: 'Symposium Speakers',
      spPeople: 'speakers',
      spOf: 'of',
      spDragHint: 'Drag / swipe',
      spAutoPause: 'Pause auto-scroll',
      spAutoPlay: 'Resume auto-scroll',
      spPrev: 'Scroll left',
      spNext: 'Scroll right',
      spEmpty: 'No speakers match',
      agScript: 'Three-Day Journey',
      agTag: '05 / 08 · Golden Event Timeline',
      agHeading: 'Conference Agenda',
      agLocationPrefix: 'Venue',
      exScript: 'Explore Solo',
      exTag: '06 / 08 · Explore Solo — Heritage & Stories',
      exHeading: 'Iconic Destinations & Cultural Stories of Surakarta',
      exDesc: 'Discover the history, royal architecture, batik craftsmanship, culinary gems, and creative spaces across Solo. Click any destination card to read the full story or open Google Maps.',
      exVenueBadge: 'Conference Venue: Hotel Alila Solo',
      readStory: 'Read Story',
      openMap: 'Map',
      googlePhotos: 'Google Photos',
      menuBtn: 'Menu',
      accScript: 'Stay in Solo',
      accTag: '07 / 08 · Official Venue & Accommodation',
      accHeading: 'Conference Venue & Accommodation',
      accDesc: 'IOMU 2027 is centered at <strong>Hotel Alila Solo</strong> along Slamet Riyadi Boulevard, supported by curated alternative hotels across Surakarta.',
      focusAlilaBtn: 'Focus Alila Tower',
      inspectDetails: 'Inspect Details',
      viewGoogleMaps: 'View on Google Maps',
      highlightsTitle: 'Property & Venue Highlights',
      altHotelsTitle: 'Nearby Alternative Hotels Around Surakarta',
      altHotelsSub: 'Convenient partner and nearby hotels along Slamet Riyadi, Laweyan, Purwosari, and Banjarsari.',
      detailsBtn: 'Details →',
      regScript: 'Join the Journey',
      regTag: '08 / 08 · Registration Gateway',
      regHeading: 'BE PART OF IOMU 2027',
      regSub: 'JOIN THE JOURNEY · MAY 7–9, 2027 · HOTEL ALILA SOLO, SURAKARTA',
      regBannerTitle: 'Registration Information Coming Soon',
      regBannerDesc: 'Online participant registration and payment remain intentionally inactive until a backend endpoint is configured.',
      regPreviewBadge: 'Preview Ready',
      regNameLabel: 'Full Name & Titles',
      regEmailLabel: 'Email Address',
      regCategoryLabel: 'Participant Category',
      regWorkshopLabel: 'Workshop Track',
      regBackendStatus: 'Backend Status: Disabled (Registration Information Coming Soon)',
      regSubmit: 'REGISTER NOW →',
      regNoticeMsg: 'Registration Information Coming Soon. No live backend is configured yet; form preview validated locally without transmitting data.',
      mapScript: 'Solo Route',
      mapHeading: 'Interactive Journey Map — IOMU 2027',
      returnJourney: 'Return to Scroll Journey',
      openMapDirections: 'Open Map Directions',
      culturalHighlight: 'Cultural Highlight',
      visitorTip: 'Visitor Cultural Tip',
      areaLabel: 'Area',
      programEntries: 'Program Information Entries',
      roleTrackLabel: 'Role / Position Track',
      titlesLabel: 'Academic & Professional Titles',
      institutionLabel: 'Institution',
      presentationLabel: 'Presentation Title',
      bioLabel: 'Biography',
      footerVenue: 'Venue: Hotel Alila Solo',
      allFilter: 'All',
    },
    id: {
      journeyMap: 'Peta Rute',
      mode2d: 'Mode 2D',
      mode3d: '3D',
      heroTag: '01 / 08 · BERANDA',
      heroEyebrow: 'ACARA TAHUNAN',
      heroTitleGold: 'KONFERENSI',
      heroSubtitleYear: 'IOMU 2027',
      bookReservation: 'BOOK RESERVATION',
      buyTicket: 'Buy Ticket',
      skipIntro: 'Lewati Intro',
      welcomeScript: 'Selamat Datang',
      themeBadge: 'Tema Acara · DRAF',
      datesLabel: '7–9 Mei 2027 · Konferensi & Workshop Internasional',
      venueBadge: 'Lokasi: Alila Solo (Jl. Slamet Riyadi No. 562, Jajar, Laweyan, Surakarta, Jawa Tengah 57144)',
      whenLabel: 'Waktu: 7–9 Mei 2027',
      exploreCta: 'JELAJAHI IOMU 2027 ↓',
      infoCta: 'LIHAT INFORMASI ACARA',
      welcomeMsgBadge: 'Sambutan Resmi',
      photoTba: 'Foto Segera Hadir',
      associatesTitle: 'Diselenggarakan & Didukung Dalam Kolaborasi Bersama',
      sponsorsTitle: 'Sponsor Kami',
      sponsorsSub: 'Disponsori oleh — Logo sponsor & mitra resmi segera hadir',
      invitedSpeakersBadge: 'Pembicara Undangan — Foto & konfirmasi resmi segera hadir',
      galleryScript: 'Kilas Balik',
      galleryTag: '05 / 08 · Dokumentasi IOMU Terdahulu (Post Moments)',
      galleryHeading: 'Galeri — Sorotan Post Moments',
      galleryDesc: 'Mengenang kembali semangat kebersamaan dan pertukaran ilmiah dari perhelatan Indonesian Occupational Medicine Updates (IOMU) edisi sebelumnya.',
      newsScript: 'Kabar Terbaru',
      newsTag: 'Pengumuman & Rilis',
      newsHeading: 'Berita & Pembaruan',
      newsDesc: 'Pengumuman resmi, jadwal pengumpulan abstrak, dan informasi terbaru dari Komite Ilmiah IOMU 2027.',
      contactHeading: 'Hubungi Kami',
      contactSub: 'Memiliki pertanyaan terkait registrasi, program ilmiah, atau sponsor? Hubungi narahubung panitia kami:',
      privacyPolicy: 'Kebijakan Privasi',
      transactionPolicy: 'Kebijakan Transaksi',
      policyPlaceholderTitle: 'Dokumen Kebijakan (Placeholder)',
      policyPlaceholderBody: 'Dokumen resmi Kebijakan Privasi dan Kebijakan Transaksi IOMU 2027 — PERDOKI akan dipublikasikan di sini sebelum pembukaan penjualan tiket.',
      quickLinks: 'Tautan Cepat',
      otherPages: 'Halaman Lainnya',
      followUs: 'Ikuti Kami',
      aboutTag: '02 / 08 · Tentang IOMU 2027 & Detail Lengkap',
      aboutScript: 'Tentang Kami',
      aboutHeading: 'ABOUT IOMU 2027',
      aboutDesc: 'Pelajari misi, kolaborasi ilmiah internasional, nuansa kota pusaka Surakarta, serta cakupan peserta IOMU ke-19.',
      aboutEventTitle: 'Indonesian Occupational Medicine Updates ke-19 (IOMU XIX)',
      aboutEventOrg: 'Diselenggarakan oleh PERDOKI (Perhimpunan Dokter Spesialis Kedokteran Okupasi Indonesia / IOMA)',
      aboutEventDateLoc: '7–9 Mei 2027 · Hotel Alila Solo, Surakarta, Jawa Tengah',
      aboutIntroPara: 'The 19th Indonesian Occupational Medicine Updates 2027 (IOMU 2027) adalah pertemuan ilmiah yang diselenggarakan oleh PERDOKI (IOMA) di Hotel Alila Solo pada 7–9 Mei 2027, mempertemukan dokter spesialis okupasi, akademisi, dan praktisi kesehatan kerja.',
      aboutCollabLead: 'Mengusung tema “From Global Evidence to Local Impact: Advancing Occupational Medicine for Healthy, Resilient, and Sustainable Workforces,” fokus utama acara ini meliputi:',
      aboutBullets: [
        'Menerjemahkan bukti ilmiah kedokteran okupasi global menjadi aksi nyata di tempat kerja lokal',
        'Adaptasi perubahan iklim, transisi hijau, digitalisasi & AI, serta tantangan kesehatan metabolik dan mental',
        'Program kesehatan pekerja terintegrasi: skrining medis, kelaikan kerja, rehabilitasi & manajemen kelelahan',
        'Kolaborasi ilmiah internasional bersama organisasi terkemuka seperti ILO, ICOH, dan IOMSC',
        'Keramahtamahan budaya Jawa di Surakarta — “The Spirit of Java”',
      ],
      aboutPointerPara: 'Klik tombol pendaftaran di samping atau pilih setiap menu di kotak More Details untuk membuka popup informasi lengkap.',
      aboutCtaHero: 'Daftar Sekarang',
      aboutMoreGrand: 'Know More About Our Grand Event',
      aboutMoreGrandSub: 'Pengantar, Poin A & Poin B Fokus Acara',
      aboutMoreAudience: 'Target Participants & Partners',
      aboutMoreAudienceSub: 'Sasaran Profesi, ILO, ICOH & Mitra IOMSC',
      aboutMoreSolo: 'Surakarta Heritage & 3D Landmarks',
      aboutMoreSoloSub: 'Cerita Kota Solo & Landmark 3D Interaktif',
      aboutMoreSponsors: 'Our Esteemed Sponsors & Contacts',
      aboutMoreSponsorsSub: 'Slot Sponsor & Narahubung Panitia',
      aboutSoloTitle: 'Jelajahi Landmark 3D Interaktif Solo',
      aboutSoloBody: 'Telusuri koridor siluet 3D bertema Surakarta (Solo) — kota budaya Jawa yang terkenal dengan warisan batik, pendopo anggun, dan keramahtamahan ilmiah.',
      aboutLandmarksTitle: 'Jelajahi Landmark 3D Interaktif Solo',
      grandEventScript: 'Acara Utama',
      grandEventHeading: 'KNOW MORE ABOUT OUR GRAND EVENT',
      confPhotoBadge: 'Komunitas dalam Busana Adat',
      confPhotoNote: 'Lokasi Resmi: Hotel Alila Solo · Detail akreditasi/SKP akan diumumkan resmi kemudian.',
      confPhotoCaption: 'Dokumentasi Resmi Komunitas IOMU · 7–9 Mei 2027 · Hotel Alila Solo, Surakarta',
      wsScript: 'Program Ilmiah',
      wsTag: '03 / 08 · Program & Detail Lengkap',
      wsHeading: 'PROGRAM AT A GLANCE',
      wsDesc: 'Jelajahi struktur ilmiah 3 hari IOMU XIX di Surakarta dan klik setiap menu di kotak More Details untuk membuka popup detail lengkap.',
      wsEventTitle: 'Indonesian Occupational Medicine Updates ke-19 (IOMU XIX)',
      wsEventVenue: 'Hotel Alila Solo, Surakarta, Indonesia',
      wsEventDate: '7–9 Mei 2027',
      wsOverviewPara: 'IOMU XIX adalah pertemuan ilmiah internasional tiga hari yang diselenggarakan oleh PERDOKI / IOMA untuk mendorong pertukaran ilmu, peningkatan keterampilan klinis, serta kolaborasi lintas sektor di bidang Kedokteran Okupasi.',
      wsThemeLead: 'Selaras dengan tema “From Global Evidence to Local Impact: Advancing Occupational Medicine for Healthy, Resilient, and Sustainable Workforces,” rangkaian program akan mencakup:',
      wsBullets: [
        'Kuliah Kunci (Keynote Lectures)',
        'Sidang Pleno (Plenary Sessions)',
        'Simposium dan Diskusi Panel',
        'Workshop (5 Workshop Praktik · 7 Mei 2027)',
        'Presentasi Makalah Ilmiah & Poster (Oral & E-Poster)',
        'Sesi Jejaring Profesional (Networking Sessions)',
      ],
      wsSchedulePointer: 'Rundown lengkap acara tiga hari dapat diakses melalui tombol Jadwal Acara di samping atau dengan mengklik setiap menu detail di kotak More Details.',
      wsAccessRundownHero: 'Akses Rundown Acara di Sini',
      wsMoreDetailsTitle: 'MORE DETAILS',
      wsMoreConf: 'Symposium',
      wsMoreConfSub: 'Hari Simposium · 8–9 Mei 2027',
      wsMoreWorkshop: 'Workshop',
      wsMoreWorkshopSub: '5 Jalur Praktik · 7 Mei 2027',
      wsMorePricing: 'Pricing',
      wsMorePricingSub: 'Tarif Early Bird & Reguler',
      wsMoreOralPoster: 'Oral and Poster Presentation',
      wsMoreOralPosterSub: 'Panggilan Abstrak & Presentasi Ilmiah',
      wsClickInspect: 'Lihat detail',
      wsPavilionHint: 'Paviliun 3D · Fokus Kamera',
      wsParticipantsWill: 'Peserta akan mempelajari:',
      wsSidebarPhotoBadge: '7 Mei 2027 · Hotel Alila Solo',
      wsSidebarRegister: 'Daftar Sekarang',
      wsSidebarRundown: 'Akses Rundown Acara',
      wsSidebarMenuTitle: 'MENU',
      wsMenuBackHome: 'Kembali ke Beranda',
      wsMenuAbout: 'Tentang Kami',
      wsMenuSchedule: 'Jadwal & Rundown Acara',
      wsMenuSpeakers: 'Pembicara & Pakar',
      wsMenuGallery: 'Galeri IOMU Sebelumnya',
      wsMenuAccommodation: 'Hotel & Akomodasi',
      wsPavilionSectionTitle: 'Jelajahi Paviliun Program 3D',
      statusPrefix: 'Status',
      dateLabel: 'Tanggal',
      timeLabel: 'Waktu',
      speakerLabel: 'Pembicara',
      roomLabel: 'Lokasi & Ruangan',
      spScript: 'Jajaran Pakar',
      spTag: '04 / 08 · Galeri Pameran Pembicara',
      spHeading: 'Pembicara & Pakar',
      spDesc: 'Dua deretan narasumber: <strong>10 Pembicara Workshop Terkonfirmasi</strong> dan <strong>37 Pembicara Symposium Terkonfirmasi</strong>. Seret atau geser untuk menjelajah, klik foto untuk melihat profil lengkap.',
      spSearchPlaceholder: 'Cari nama, jabatan, atau institusi…',
      wsListTitle: '1. Pembicara Workshop',
      wsListSub: 'Instruktur praktik klinis & teknis workshop (Foto · Nama · Jabatan/Peran)',
      wsBadge: 'Jalur Workshop · Akan Diumumkan',
      confListTitle: '2. Pembicara Konferensi',
      confListSub: 'Keynote, pleno & pembicara simposium internasional (Foto · Nama · Jabatan/Peran)',
      showCompact: 'Tampilkan Ringkas (12)',
      showAllPrefix: 'Tampilkan Semua',
      confSpeakersSuffix: 'Pembicara Konferensi',
      spFilterAll: 'Semua Pembicara',
      spFilterWs: 'Instruktur Workshop',
      spFilterConf: 'Pembicara Konferensi',
      spTopicLabel: 'TOPIK SESI',
      spViewProfile: 'Lihat Profil',
      spSearchLabel: 'Cari pembicara',
      spWsEyebrow: 'Lini 01 · Workshop Klinis & Praktik',
      spWsTitle: 'Pembicara Workshop',
      spSemEyebrow: 'Lini 02 · Pleno & Simposium',
      spSemTitle: 'Pembicara Seminar',
      spPeople: 'orang',
      spOf: 'dari',
      spDragHint: 'Seret / geser',
      spAutoPause: 'Jeda gerak otomatis',
      spAutoPlay: 'Lanjutkan gerak otomatis',
      spPrev: 'Geser ke kiri',
      spNext: 'Geser ke kanan',
      spEmpty: 'Tidak ada pembicara yang cocok dengan',
      agScript: 'Perjalanan Tiga Hari',
      agTag: '05 / 08 · Linimasa Acara Emas',
      agHeading: 'Agenda Konferensi',
      agLocationPrefix: 'Lokasi',
      exScript: 'Jelajah Solo',
      exTag: '06 / 08 · Jelajah Solo — Destinasi & Cerita',
      exHeading: 'Destinasi Ikonik & Narasi Budaya Surakarta',
      exDesc: 'Temukan kisah sejarah, arsitektur keraton, kampung batik, pasar bersejarah, hingga ruang kreatif kota Solo. Klik kartu destinasi untuk membaca narasi lengkap atau membuka peta lokasi.',
      exVenueBadge: 'Lokasi Konferensi: Hotel Alila Solo',
      readStory: 'Baca Cerita',
      openMap: 'Peta',
      googlePhotos: 'Foto Google',
      menuBtn: 'Menu',
      accScript: 'Menginap di Solo',
      accTag: '07 / 08 · Venue Resmi & Akomodasi',
      accHeading: 'Venue & Akomodasi Konferensi',
      accDesc: 'Akomodasi utama sekaligus lokasi kegiatan dipusatkan di <strong>Hotel Alila Solo</strong> di koridor Jl. Slamet Riyadi, dilengkapi pilihan hotel alternatif sekitar Surakarta.',
      focusAlilaBtn: 'Fokus Menara Alila',
      inspectDetails: 'Lihat Detail',
      viewGoogleMaps: 'Buka di Google Maps',
      highlightsTitle: 'Keunggulan Venue & Fasilitas',
      altHotelsTitle: 'Pilihan Hotel Alternatif di Sekitar Surakarta',
      altHotelsSub: 'Rekomendasi hotel sekitar di koridor Jl. Slamet Riyadi, Laweyan, Purwosari, dan Banjarsari.',
      detailsBtn: 'Detail →',
      regScript: 'Mari Bergabung',
      regTag: '08 / 08 · Gerbang Registrasi',
      regHeading: 'JADI BAGIAN DARI IOMU 2027',
      regSub: 'BERGABUNG DALAM PERJALANAN · 7–9 MEI 2027 · HOTEL ALILA SOLO, SURAKARTA',
      regBannerTitle: 'Informasi Registrasi Segera Hadir',
      regBannerDesc: 'Pendaftaran peserta dan pembayaran daring belum diaktifkan hingga sistem backend registrasi resmi terhubung.',
      regPreviewBadge: 'Mode Pratinjau',
      regNameLabel: 'Nama Lengkap & Gelar',
      regEmailLabel: 'Alamat Email',
      regCategoryLabel: 'Kategori Peserta',
      regWorkshopLabel: 'Pilihan Jalur Workshop',
      regBackendStatus: 'Status Backend: Nonaktif (Informasi Registrasi Segera Hadir)',
      regSubmit: 'DAFTAR SEKARANG →',
      regNoticeMsg: 'Informasi Registrasi Segera Hadir. Backend registrasi belum diaktifkan; pratinjau formulir divalidasi secara lokal tanpa mengirim data.',
      mapScript: 'Rute Solo',
      mapHeading: 'Peta Perjalanan Interaktif — IOMU 2027',
      returnJourney: 'Kembali ke Perjalanan',
      openMapDirections: 'Buka Petunjuk Peta',
      culturalHighlight: 'Sorotan Budaya',
      visitorTip: 'Tips Kunjungan',
      areaLabel: 'Kawasan',
      programEntries: 'Entri Informasi Program',
      roleTrackLabel: 'Jabatan / Peran Sesi',
      titlesLabel: 'Gelar Akademik & Profesi',
      institutionLabel: 'Institusi',
      presentationLabel: 'Judul Presentasi',
      bioLabel: 'Biografi',
      footerVenue: 'Lokasi Acara: Hotel Alila Solo',
      allFilter: 'Semua',
    },
  };

  const WORKSHOP_ROLES = [
    { en: 'Workshop Lead — Clinical Occupational Medicine', id: 'Ketua Workshop — Kedokteran Okupasi Klinis' },
    { en: 'Instructor — Workplace Ergonomics & Musculoskeletal Assessment', id: 'Instruktur — Ergonomi Kerja & Penilaian Muskuloskeletal' },
    { en: 'Lead Facilitator — Occupational Spirometry & Respiratory Care', id: 'Fasilitator Utama — Spirometri Okupasi & Respirasi Kerja' },
    { en: 'Faculty — Occupational Audiometry & Hearing Conservation', id: 'Pengajar — Audiometri Kerja & Konservasi Pendengaran' },
    { en: 'Instructor — Return-to-Work & Functional Capacity Evaluation', id: 'Instruktur — Kembali Bekerja & Evaluasi Kapasitas Fungsional' },
    { en: 'Lead Trainer — Occupational Toxicology & Biomonitoring', id: 'Pelatih Utama — Toksikologi Okupasi & Biomonitoring' },
    { en: 'Facilitator — Fitness-for-Work in High-Risk Industries', id: 'Fasilitator — Penilaian Kelaikan Kerja Industri Berisiko Tinggi' },
    { en: 'Faculty — Occupational Mental Health & Psychosocial Risk', id: 'Pengajar — Kesehatan Jiwa Kerja & Risiko Psikososial' },
    { en: 'Instructor — Industrial Hygiene & Exposure Risk Mapping', id: 'Instruktur — Higiene Industri & Pemetaan Pajanan' },
    { en: 'Trainer — Occupational Dermatology Clinical Practice', id: 'Pelatih — Praktik Klinis Dermatologi Akibat Kerja' },
    { en: 'Facilitator — Heat Stress & Climate-Resilient Workplaces', id: 'Fasilitator — Tekanan Panas & Tempat Kerja Tangguh Iklim' },
    { en: 'Lead — Emergency Medical Response in Industrial Sites', id: 'Pemimpin Sesi — Tanggap Darurat Medis Lokasi Industri' },
    { en: 'Instructor — Medical Surveillance Data & Health Analytics', id: 'Instruktur — Surveilans Medis & Analitik Kesehatan Kerja' },
    { en: 'Faculty — Shift Work, Fatigue Risk & Circadian Health', id: 'Pengajar — Kerja Shift, Kelelahan & Kesehatan Sirkadian' },
    { en: 'Mentor — Occupational Disease Causation & Disability Grading', id: 'Mentor — Diagnosis Penyakit Akibat Kerja & Penilaian Kecacatan' },
  ];

  const CONFERENCE_ROLES = [
    { en: 'Keynote Speaker — Global Occupational Health Policy', id: 'Pembicara Kunci — Kebijakan Kesehatan Kerja Global' },
    { en: 'Keynote Speaker — Sustainable & Resilient Workforces', id: 'Pembicara Kunci — Tenaga Kerja Sehat & Berkelanjutan' },
    { en: 'Plenary Speaker — Occupational Medicine Updates', id: 'Pembicara Pleno — Pembaruan Kedokteran Okupasi' },
    { en: 'International Guest Lecturer — Evidence-Based Practice', id: 'Dosen Tamu Internasional — Praktik Berbasis Bukti' },
    { en: 'Plenary Faculty — Workplace Preventive Standards', id: 'Pembicara Pleno — Standar Preventif Tempat Kerja' },
    { en: 'Symposium Speaker — Industrial Toxicology', id: 'Pembicara Simposium — Toksikologi Industri' },
    { en: 'Symposium Speaker — Occupational Respiratory Diseases', id: 'Pembicara Simposium — Penyakit Paru Akibat Kerja' },
    { en: 'Symposium Speaker — Ergonomics & Future of Work', id: 'Pembicara Simposium — Ergonomi & Masa Depan Kerja' },
    { en: 'Symposium Speaker — Mental Health at the Workplace', id: 'Pembicara Simposium — Kesehatan Mental di Tempat Kerja' },
    { en: 'Symposium Speaker — Return-to-Work Frameworks', id: 'Pembicara Simposium — Kerangka Kembali Bekerja' },
  ];

  const GALLERY_COORDS = [
    [-9.0, 0, -140],
    [9.0, 0, -143],
    [-9.0, 0, -149],
    [9.0, 0, -152],
    [-9.0, 0, -158],
    [9.0, 0, -161],
  ];

  const WORKSHOP_SPEAKERS_DATA = [
    {
      name: 'Dr. dr. Aria Kekalih, MTI, SpKKLP, MKK',
      wsCode: 'Workshop 1',
      wsTitle: { en: 'Workshop 1: Human-in-the-Loop AI in Occupational Medicine', id: 'Workshop 1: Human-in-the-Loop AI dalam Kedokteran Okupasi' },
      role: { en: 'Speaker — Workshop 1: Human-in-the-Loop AI in Occupational Medicine', id: 'Pembicara — Workshop 1: Human-in-the-Loop AI dalam Kedokteran Okupasi' },
      titles: { en: 'MTI, SpKKLP, MKK', id: 'MTI, SpKKLP, MKK' },
    },
    {
      name: 'Dr.dr. Ade Mutiara, MKK, SpOK, FACOEM',
      wsCode: 'Workshop 1',
      wsTitle: { en: 'Workshop 1: Human-in-the-Loop AI in Occupational Medicine', id: 'Workshop 1: Human-in-the-Loop AI dalam Kedokteran Okupasi' },
      role: { en: 'Speaker — Workshop 1: Human-in-the-Loop AI in Occupational Medicine', id: 'Pembicara — Workshop 1: Human-in-the-Loop AI dalam Kedokteran Okupasi' },
      titles: { en: 'MKK, SpOK, FACOEM', id: 'MKK, SpOK, FACOEM' },
    },
    {
      name: 'dr. Royanul Arief, MM–K3L',
      wsCode: 'Workshop 2',
      wsTitle: { en: 'Workshop 2: Advanced Health Impact Assessment', id: 'Workshop 2: Advanced Health Impact Assessment' },
      role: { en: 'Speaker — Workshop 2: Advanced Health Impact Assessment', id: 'Pembicara — Workshop 2: Advanced Health Impact Assessment' },
      titles: { en: 'MM–K3L', id: 'MM–K3L' },
    },
    {
      name: 'dr. Arif Hening Mustikaningrum, MKK, Sp.Ok',
      wsCode: 'Workshop 2',
      wsTitle: { en: 'Workshop 2: Advanced Health Impact Assessment', id: 'Workshop 2: Advanced Health Impact Assessment' },
      role: { en: 'Speaker — Workshop 2: Advanced Health Impact Assessment', id: 'Pembicara — Workshop 2: Advanced Health Impact Assessment' },
      titles: { en: 'MKK, Sp.Ok', id: 'MKK, Sp.Ok' },
    },
    {
      name: 'Prof. Dr. dr. Dewi S. Soemarko, MS, SpOk(K)',
      wsCode: 'Workshop 3',
      wsTitle: { en: 'Workshop 3: Fatigue Risk Management', id: 'Workshop 3: Fatigue Risk Management' },
      role: { en: 'Speaker — Workshop 3: Fatigue Risk Management', id: 'Pembicara — Workshop 3: Fatigue Risk Management' },
      titles: { en: 'MS, SpOk(K)', id: 'MS, SpOk(K)' },
    },
    {
      name: 'dr. Nuri Purwito Adi, MSc, MKK, SpOk(K), PhD',
      wsCode: 'Workshop 3',
      wsTitle: { en: 'Workshop 3: Fatigue Risk Management', id: 'Workshop 3: Fatigue Risk Management' },
      role: { en: 'Speaker — Workshop 3: Fatigue Risk Management', id: 'Pembicara — Workshop 3: Fatigue Risk Management' },
      titles: { en: 'MSc, MKK, SpOk(K), PhD', id: 'MSc, MKK, SpOk(K), PhD' },
    },
    {
      name: 'Dr. Ir. Adithya Sudiarno, ST, IDipNEBOSH, MT, ACPE',
      wsCode: 'Workshop 4',
      wsTitle: { en: 'Workshop 4: Work-Related Musculoskeletal Disorders', id: 'Workshop 4: Work-Related Musculoskeletal Disorders' },
      role: { en: 'Speaker — Workshop 4: Work-Related Musculoskeletal Disorders', id: 'Pembicara — Workshop 4: Work-Related Musculoskeletal Disorders' },
      titles: { en: 'ST, IDipNEBOSH, MT, ACPE', id: 'ST, IDipNEBOSH, MT, ACPE' },
    },
    {
      name: 'dr. Radite Nusasenjaya, MKK, Sp.Ok',
      wsCode: 'Workshop 4',
      wsTitle: { en: 'Workshop 4: Work-Related Musculoskeletal Disorders', id: 'Workshop 4: Work-Related Musculoskeletal Disorders' },
      role: { en: 'Speaker — Workshop 4: Work-Related Musculoskeletal Disorders', id: 'Pembicara — Workshop 4: Work-Related Musculoskeletal Disorders' },
      titles: { en: 'MKK, Sp.Ok', id: 'MKK, Sp.Ok' },
    },
    {
      name: 'Prof. dr. Muchtaruddin Mansyur, MS, Sp.Ok, Subsp. ToksiKO(K), Ph.D',
      wsCode: 'Workshop 5',
      wsTitle: { en: 'Workshop 5: Etiologic Reasoning: Cognitive Bias and Noise (Sp.Ok only)', id: 'Workshop 5: Etiologic Reasoning: Cognitive Bias and Noise (Sp.Ok only)' },
      role: { en: 'Speaker — Workshop 5: Etiologic Reasoning: Cognitive Bias and Noise (Sp.Ok only)', id: 'Pembicara — Workshop 5: Etiologic Reasoning: Cognitive Bias and Noise (Sp.Ok only)' },
      titles: { en: 'MS, Sp.Ok, Subsp. ToksiKO(K), Ph.D', id: 'MS, Sp.Ok, Subsp. ToksiKO(K), Ph.D' },
    },
    {
      name: 'Dr. dr. Suryo Wibowo, MKK, Sp.Ok, Subsp. PsiKO(K)',
      wsCode: 'Workshop 5',
      wsTitle: { en: 'Workshop 5: Etiologic Reasoning: Cognitive Bias and Noise (Sp.Ok only)', id: 'Workshop 5: Etiologic Reasoning: Cognitive Bias and Noise (Sp.Ok only)' },
      role: { en: 'Speaker — Workshop 5: Etiologic Reasoning: Cognitive Bias and Noise (Sp.Ok only)', id: 'Pembicara — Workshop 5: Etiologic Reasoning: Cognitive Bias and Noise (Sp.Ok only)' },
      titles: { en: 'MKK, Sp.Ok, Subsp. PsiKO(K)', id: 'MKK, Sp.Ok, Subsp. PsiKO(K)' },
    },
  ];

  const WORKSHOP_SPEAKERS = WORKSHOP_SPEAKERS_DATA.map((item, idx) => {
    const num = String(idx + 1).padStart(2, '0');
    const coord = GALLERY_COORDS[idx % GALLERY_COORDS.length];
    return {
      id: `workshop-speaker-${num}`,
      track: 'workshop',
      photo: null, // isi URL/path foto resmi, mis. './assets/brand/speakers/ws-01.jpg'
      slotLabel: { en: `${item.wsCode} · Speaker`, id: `${item.wsCode} · Pembicara` },
      fullName: { en: item.name, id: item.name },
      titles: item.titles,
      positionTitle: item.role,
      institution: { en: 'IOMU XIX Solo 2027 Faculty', id: 'Instruktur IOMU XIX Solo 2027' },
      presentationTitle: item.wsTitle,
      biography: {
        en: `Confirmed speaker for ${item.wsTitle.en} at IOMU XIX Solo 2027 (Friday, May 7, 2027 at Hotel Alila Solo). Portrait and detailed biography to follow.`,
        id: `Pembicara terkonfirmasi untuk ${item.wsTitle.id} pada IOMU XIX Solo 2027 (Jumat, 7 Mei 2027 di Hotel Alila Solo). Foto dan biografi lengkap menyusul.`,
      },
      status: 'Confirmed',
      position: coord,
      cameraFocusPos: [coord[0] < 0 ? -3.5 : 3.5, 3.2, coord[2] + 6],
      cameraLookAt: [coord[0], 2.3, coord[2]],
    };
  });

  const SYMPOSIUM_SPEAKERS_DATA = [
    { name: 'Prof. Muchtaruddin Mansyur', topic: 'Ethical Decision-Making in Occupational Medicine: Navigating Professional Responsibilities, Worker Rights, and Organizational Interests' },
    { name: 'dr. Peter Conaughton', topic: 'Bridging Policy and Practice in Occupational Health' },
    { name: 'President Elect ICOH', topic: 'From Global Evidence to Local Action: Bridging Occupational Health Gaps Across Diverse Workforces' },
    { name: 'Dr. dr. Liem Jen Fuk, MKK, Sp.Ok., Subsp.ToksiKO(K)', topic: 'Shaping the Future of Occupational Medicine through Education and Leadership' },
    { name: 'Dr. dr. Astrid B. Sulistomo, MPH, Sp.Ok, Subsp.BioKO(K)', topic: 'Navigating Complex Fitness-for-Work Decisions in Occupational Medicine' },
    { name: 'dr. Iwan Susilo Joko, MKK, Sp.Ok', topic: 'From Compliance to Impact: Measuring the Value of Occupational Health Programs' },
    { name: 'dr. Vitri Widyaningsih, MS, Ph.D', topic: 'Integrating Occupational Health into Primary Healthcare: Lessons from Central Java' },
    { name: 'Prof. Dr. Sunisa Chaiklieng', topic: 'Advancing Occupational Health Protection for Agricultural Workers: Lessons from Thailand' },
    { name: 'dr. David Rudy Wibowo, Sp.Ok', topic: 'Standardizing Occupational Health Services through Clinical Pathways and Quality Assurance' },
    { name: 'Prof. Dr. dr. Stevanus Adrianto Passat, SH, MKK, MH, MM, C.Med, CIRP, QRGP, FIMMA', topic: 'Disability and Inclusive Employment: Medicolegal and Social Health Insurance Perspectives' },
    { name: 'dr. Rakhmi Savitri, MKK, SpOk', topic: 'From Clinical Recovery to Work Readiness: Occupational Rehabilitation and Return-to-Work' },
    { name: 'dr. Kiki Sutjahyo, MS, SpOk, Subsp. ToksiKO', topic: 'Recognizing Occupational Toxicity: Clinical Red Flags and Exposure-Based Diagnosis' },
    { name: 'dr. Franseda, SpOk', topic: 'From Suspected Work-Related Disease to Defensible Clinical Causation' },
    { name: 'dr. Lidwina Margaretha Laka Bansena, Sp.Ok', topic: 'Optimizing Medical Surveillance for Early Detection of Occupational Diseases' },
    { name: 'dr. Agustina Puspitasari, SpOk, Subsp. BioKO(K)', topic: 'Integrating Vaccination and Primary Prevention into Worker Health Programs' },
    { name: 'Prof. Dr. dr. Dewi Sumaryani Soemarko, MS, Sp.Ok., Subsp.PsiKO(K)', topic: 'Occupational Health Risks in Land Transportation: Evidence to Practice' },
    { name: 'dr. Endang Jojor Tinambunan, SpOk', topic: 'Fitness for Safety-Critical Jobs: Risk-Based Decisions in Heavy Industry' },
    { name: 'Prof. Koji Mori', topic: 'Beyond Compliance: Health and Productivity Management as a Strategic Investment in Sustainable Workforces' },
    { name: 'Prof. David Koh', topic: 'The Evolving Landscape of Occupational Medicine: Global Evidence, Emerging Risks, and New Frontiers' },
    { name: 'dr. Ratih Nurdiany Sumirat, MKK, SpOk, HIMA', topic: 'Managing Chemical Exposures in Mining and Oil & Gas: From Exposure Assessment to Occupational Disease Prevention' },
    { name: 'dr. Bramantyo Eko Wahyudi, MKK, Sp.Ok', topic: 'Managing Occupational Health Across Multiple Mining Sites: Challenges and Best Practices' },
    { name: 'Prof. Tomohiro Ishimaru', topic: 'Advancing Occupational Health Services for Small Enterprises and Informal Workers: Lessons from Pneumoconiosis Research in Kazakhstan' },
    { name: 'Ms. Yuka Shimizu', topic: 'Strengthening Social Protection and Partnerships for Healthy, Resilient, and Sustainable Workforces' },
    { name: 'dr. Freddy Christianto, MKK, SpOk', topic: 'Artificial Intelligence in Occupational Medicine: Model Development, Validation, and Clinical Translation' },
    { name: 'dr. Iwan Sugiarta, Sp.Ok', topic: 'Beyond Annual MCU: Implementing Integrated Digital Occupational Health Management Systems' },
    { name: 'dr. Denta Aditya Episana, MKK, Sp.Ok', topic: 'Bridging Hospitals and Workplaces through Digital Occupational Health Services' },
    { name: 'dr. Dewi Yunia Fitriani, SpOk, PhD', topic: 'Planetary Health in Occupational Medicine: A New Perspective on Workplace Risk Assessment' },
    { name: 'Dr. Gogillan Sevaratnam', topic: 'Occupational Health in the Green Transition: Emerging Risks and Strategies for Sustainable Worker Protection' },
    { name: 'Muthia Ashifa, SKM, M.K.K.K, HIU, CCMs', topic: 'Protecting Workers from Extreme Heat: Evidence-Based Strategies for Occupational Heat Stress Prevention' },
    { name: 'Prof. Akinori Nakata', topic: 'Social Jetlag in Modern Workplaces: Implications for Worker Health and Management Strategies' },
    { name: 'Dr. dr. Yosephine Sri Sutanti, MS, SpOk, Subsp PsiKO', topic: 'Mental Health at Work: From Early Recognition to Fitness-for-Work Decisions' },
    { name: 'Dr. dr. Suryo Wibowo, MKK, SpOk, Subsp. PsiKO(K)', topic: 'When Fatigue Compromises Safety: Cognitive Performance and Fitness for Duty in High-Risk Work' },
    { name: 'Dr. Haris Setyawan, SKM, M.Kes.', topic: 'Managing Fatigue Risks in Shift Work: From Workload Assessment to Preventive Controls' },
    { name: 'dr. Reny Mulyani, MKK, Sp.Ok', topic: 'Managing Chronic Diseases at Work: Integrating Clinical Care, Functional Assessment, and Job Retention' },
    { name: 'dr. Izzatul Abadiyah, SpOk', topic: 'Preventing Cardiometabolic Diseases through Workplace Lifestyle and Health Promotion Programs' },
    { name: 'Ardiyanto, S.T., M.Sc., Ph.D., AEP', topic: 'From Ergonomic Risk Assessment to Workplace Redesign: Evidence-Based Strategies for MSD Prevention' },
    { name: 'dr. Wening Tri Mawanti, Sp.Ok', topic: 'Clinical Management of Work-Related Low Back Pain: From Diagnosis to Functional Recovery' },
  ];

  const CONFERENCE_SPEAKERS = SYMPOSIUM_SPEAKERS_DATA.map((item, idx) => {
    const num = String(idx + 1).padStart(2, '0');
    const coord = GALLERY_COORDS[idx % GALLERY_COORDS.length];
    return {
      id: `conf-speaker-${num}`,
      track: 'conference',
      photo: null, // isi URL/path foto resmi, mis. './assets/brand/speakers/sem-01.jpg'
      slotLabel: { en: `Symposium Speaker ${num}`, id: `Pembicara Symposium ${num}` },
      fullName: { en: item.name, id: item.name },
      titles: { en: 'Symposium Speaker · IOMU XIX Solo 2027', id: 'Pembicara Symposium · IOMU XIX Solo 2027' },
      positionTitle: { en: item.topic, id: item.topic },
      institution: { en: 'IOMU XIX Solo 2027 Faculty', id: 'Pembicara IOMU XIX Solo 2027' },
      presentationTitle: { en: item.topic, id: item.topic },
      biography: {
        en: `Confirmed Symposium speaker presenting "${item.topic}" at IOMU XIX Solo 2027 (May 8–9, 2027 at Hotel Alila Solo). Portrait and detailed biography to follow.`,
        id: `Pembicara Symposium terkonfirmasi dengan topik "${item.topic}" pada IOMU XIX Solo 2027 (8–9 Mei 2027 di Hotel Alila Solo). Foto dan biografi lengkap menyusul.`,
      },
      status: 'Confirmed',
      position: coord,
      cameraFocusPos: [coord[0] < 0 ? -3.5 : 3.5, 3.2, coord[2] + 6],
      cameraLookAt: [coord[0], 2.3, coord[2]],
    };
  });

  const EVENT_DATA = {
    shortName: 'IOMU 2027',
    fullName: 'IOMU 2027 — The 19th Indonesian Occupational Medicine Updates',
    eventType: 'International Conference & Workshop',
    dates: 'May 7–9, 2027',
    datesDisplay: '7–9 May 2027',
    city: 'Surakarta (Solo), Central Java, Indonesia',
    cityShort: 'Surakarta, Solo',
    venue: 'Alila Solo (Jl. Slamet Riyadi No. 562, Jajar, Laweyan, Surakarta, Central Java 57144)',
    theme: 'From Global Evidence to Local Impact: Advancing Occupational Medicine for Healthy, Resilient, and Sustainable Workforces',
    email: 'event@iomu.perdoki.or.id',
    reservationUrl: 'https://event.perdoki.or.id/events',
    contacts: [
      { name: 'dr. Puti Dwi Ginanti, Sp.Ok, MARS', phone: '+62 856-9100-0185', wa: 'https://wa.me/6285691000185' },
      { name: 'dr. Hindiyati Nuriah, Sp.Ok', phone: '+62 821-1113-1413', wa: 'https://wa.me/6282111131413' },
    ],
    associates: [
      { name: 'ILO', full: 'International Labour Organization' },
      { name: 'ICOH', full: 'International Commission on Occupational Health' },
      { name: 'IOMSC', full: 'International Occupational Medicine Society Collaborative' },
    ],
    socials: [
      { platform: 'Instagram', handle: '@iomu.official', url: 'https://instagram.com/iomu.official' },
      { platform: 'YouTube', handle: 'Perdoki Pusat', url: 'https://www.youtube.com/@perdoki' },
      { platform: 'Website', handle: 'iomu.perdoki.or.id', url: 'https://iomu.perdoki.or.id' },
    ],
    hashtags: ['#IOMU2027', '#IOMUSolo', '#PERDOKI', '#OccupationalMedicine'],
    participantCategories: [
      { en: 'Occupational Medicine Specialist (Sp.Ok / PERDOKI Member)', id: 'Dokter Spesialis Okupasi (Sp.Ok / Anggota PERDOKI)' },
      { en: 'General Practitioner / Company Physician', id: 'Dokter Umum / Dokter Perusahaan' },
      { en: 'Occupational Health & Safety Professional', id: 'Profesional Keselamatan & Kesehatan Kerja (K3)' },
      { en: 'International Delegate', id: 'Delegasi Internasional' },
      { en: 'Resident / Postgraduate Student', id: 'Residen / Mahasiswa Pascasarjana' },
    ],
    workshopTracks: [
      { en: 'Track A — Clinical Occupational Medicine Updates (To Be Announced)', id: 'Jalur A — Pembaruan Kedokteran Okupasi Klinis (TBA)' },
      { en: 'Track B — Workplace Risk & Ergonomics Workshop (To Be Announced)', id: 'Jalur B — Workshop Risiko Kerja & Ergonomi (TBA)' },
      { en: 'Track C — Return-to-Work & Disability Assessment (To Be Announced)', id: 'Jalur C — Penilaian Kembali Bekerja & Kecacatan (TBA)' },
    ],
    welcomeMessages: [
      {
        id: 'welcome-oc',
        role: { en: 'Chairperson of the Organizing Committee', id: 'Ketua Panitia Pelaksana (Organizing Committee)' },
        organization: { en: 'Indonesian Occupational Medicine Updates (IOMU) XIX · Solo, Indonesia – May 7–9, 2027', id: 'Indonesian Occupational Medicine Updates (IOMU) XIX · Solo, Indonesia – 7–9 Mei 2027' },
        name: { en: 'dr. Ferdianto, Sp.Ok', id: 'dr. Ferdianto, Sp.Ok' },
        greeting: { en: 'Welcome Message from the Chairperson of the Organizing Committee', id: 'Kata Sambutan Ketua Panitia Pelaksana' },
        paragraphs: {
          en: [
            'Greetings from the Organizing Committee of the 19th Indonesian Occupational Medicine Updates (IOMU XIX). Together with the Indonesian Occupational Medicine Association (PERDOKI), it is my pleasure to invite occupational medicine specialists, physicians, health and safety professionals, researchers, students, and our international partners to join us at Alila Solo, Surakarta, on May 7–9, 2027.',
            'Since its first event, IOMU has grown from a national gathering of occupational physicians into a forum where clinicians, academics, industry, and policy makers learn from one another. Every edition leaves something behind: new collaborations, better practice in the workplace, and a stronger professional community. After a successful IOMU XVIII in Surabaya, we now bring this tradition to Solo.',
            'This year’s theme, “From Global Evidence to Local Impact: Advancing Occupational Medicine for Healthy, Resilient, and Sustainable Workforces,” asks a practical question: how do we turn what the world already knows into real change for the workers we serve every day? Research, international guidelines, and new technologies only matter when they reach the clinic, the factory floor, the mine site, the farm, and the small enterprise. At IOMU XIX, we aim to close that gap together by sharing evidence, testing it against local conditions, and leaving with solutions that work for Indonesian workplaces.',
            'Over the course of three days, the scientific program of IOMU XIX will feature workshops, plenary lectures, concurrent and parallel symposium sessions, and oral and poster presentations. Topics will range from occupational health systems, fitness for work, rehabilitation and inclusive employment, leadership and ethics, climate adaptation, metabolic disease, and integrated worker health programs, to psychosocial risks and mental health, fatigue and human performance, occupational disease recognition, ergonomics and musculoskeletal health, and occupational health across construction, transportation, logistics, agriculture, mining, oil and gas, and informal enterprises. Beyond knowledge dissemination, the conference aspires to be a forum for advocacy, policy dialogue, and strategic collaboration that will strengthen occupational health systems in Indonesia and contribute to global goals for safe, healthy, and decent work.',
            'We wish to extend our highest appreciation to our organizing partners, sponsors, and contributors for their generous support, and to the organizing committees whose dedication and commitment have made this event possible. Most importantly, we recognize the participants whose enthusiasm and intellectual engagement are the very essence of IOMU’s continuing relevance and impact.',
            'It is our hope that IOMU XIX in Solo will not only enrich our scientific knowledge, but also inspire innovative solutions, foster stronger professional networks, and shape the future of occupational medicine both in Indonesia and internationally. By turning evidence into action and working together across disciplines and borders, we move closer to our shared vision: healthier workers, safer workplaces, and more resilient and sustainable societies. We warmly welcome you to Solo, “the Spirit of Java,” a city where Javanese heritage and hospitality meet modern progress, and we look forward to an engaging, fruitful, and memorable IOMU XIX.',
          ],
          id: [
            'Salam hangat dari Panitia Pelaksana Indonesian Occupational Medicine Updates ke-19 (IOMU XIX). Bersama Perhimpunan Dokter Spesialis Kedokteran Okupasi Indonesia (PERDOKI), dengan senang hati kami mengundang para dokter spesialis kedokteran okupasi, dokter, profesional K3, peneliti, mahasiswa, serta mitra internasional untuk bergabung bersama kami di Alila Solo, Surakarta, pada 7–9 Mei 2027.',
            'Sejak pertama kali digelar, IOMU telah berkembang dari pertemuan nasional dokter okupasi menjadi forum tempat klinisi, akademisi, industri, dan pembuat kebijakan saling belajar. Setiap edisi selalu meninggalkan jejak bermakna: kolaborasi baru, praktik kerja yang lebih baik, serta komunitas profesi yang semakin kuat. Setelah kesuksesan IOMU XVIII di Surabaya, kini tradisi ini kami bawa ke Solo.',
            'Tema tahun ini, “From Global Evidence to Local Impact: Advancing Occupational Medicine for Healthy, Resilient, and Sustainable Workforces,” mengajukan pertanyaan praktis: bagaimana kita mengubah pengetahuan global menjadi perubahan nyata bagi para pekerja yang kita layani setiap hari? Riset, pedoman internasional, dan teknologi baru hanya bermakna bila menjangkau klinik, lantai pabrik, tambang, lahan pertanian, dan usaha kecil. Di IOMU XIX, kita menjembatani kesenjangan tersebut dengan berbagi bukti ilmiah, mengujinya sesuai kondisi lokal, dan membawa pulang solusi nyata bagi tempat kerja di Indonesia.',
            'Selama tiga hari, program ilmiah IOMU XIX akan menghadirkan workshop, kuliah pleno, simposium paralel, serta presentasi oral dan poster. Topiknya mencakup sistem kesehatan kerja, kelaikan kerja, rehabilitasi dan ketenagakerjaan inklusif, kepemimpinan dan etika, adaptasi iklim, penyakit metabolik, program kesehatan pekerja terintegrasi, hingga risiko psikososial, kelelahan kerja, pengenalan penyakit akibat kerja, ergonomi, serta kesehatan kerja di sektor konstruksi, transportasi, logistik, pertanian, pertambangan, migas, dan sektor informal.',
            'Kami menyampaikan apresiasi setinggi-tingginya kepada mitra penyelenggara, sponsor, kontributor, serta seluruh panitia atas dedikasi dan dukungan penuhnya. Terlebih lagi, kami menghargai seluruh peserta yang antusiasmenya menjadi inti dari keberlanjutan dampak IOMU.',
            'Kami berharap IOMU XIX di Solo tidak hanya memperkaya khazanah keilmuan, tetapi juga menginspirasi solusi inovatif, mempererat jejaring profesional, dan membentuk masa depan kedokteran okupasi di Indonesia maupun internasional. Selamat datang di Solo, “The Spirit of Java”, tempat warisan budaya Jawa bertemu kemajuan modern.',
          ],
        },
        closing: { en: 'With profound respect, dr. Ferdianto, Sp.Ok — Chairperson of the Organizing Committee', id: 'Hormat kami, dr. Ferdianto, Sp.Ok — Ketua Panitia Pelaksana IOMU XIX' },
      },
      {
        id: 'welcome-ioma',
        role: { en: 'Message from IOMA', id: 'Sambutan Ketua PERDOKI / IOMA' },
        organization: { en: 'Indonesian Occupational Medicine Association (IOMA / PERDOKI)', id: 'Perhimpunan Dokter Spesialis Kedokteran Okupasi Indonesia (IOMA / PERDOKI)' },
        name: { en: 'Chairperson of IOMA / PERDOKI (To Be Announced)', id: 'Ketua Umum IOMA / PERDOKI (Akan Diumumkan)' },
        greeting: { en: 'Distinguished colleagues and partners in occupational health,', id: 'Rekan sejawat dan mitra kesehatan kerja yang terhormat,' },
        paragraphs: {
          en: [
            'Guided by our theme, "From Global Evidence to Local Impact: Advancing Occupational Medicine for Healthy, Resilient, and Sustainable Workforces", IOMU 2027 marks an important milestone in translating international scientific standards into practical worker protection.',
            'Together with national and global experts across our plenary symposia and specialized workshops at Hotel Alila Solo, let us strengthen collaboration and preventive occupational health leadership.',
          ],
          id: [
            'Dipandu tema "From Global Evidence to Local Impact: Advancing Occupational Medicine for Healthy, Resilient, and Sustainable Workforces", IOMU 2027 menjadi tonggak penting penerjemahan bukti ilmiah global menjadi perlindungan nyata bagi pekerja Indonesia.',
            'Bersama para pakar nasional dan internasional di Hotel Alila Solo, mari perkuat kolaborasi, keunggulan ilmiah, dan kepemimpinan kedokteran okupasi preventif.',
          ],
        },
        closing: { en: 'Welcome to IOMU 2027 — Surakarta, Central Java.', id: 'Selamat datang di IOMU 2027 — Surakarta, Jawa Tengah.' },
      },
    ],
    grandEventSections: [
      {
        title: { en: 'Introduction', id: 'Pengantar' },
        subtitle: { en: '19th Scientific Meeting · PERDOKI / IOMA', id: 'Pertemuan Ilmiah ke-19 · PERDOKI / IOMA' },
        description: {
          en: 'The 19th Indonesian Occupational Medicine Updates 2027 (IOMU 2027) is an upcoming scientific meeting organized by PERDOKI (Perhimpunan Dokter Spesialis Kedokteran Okupasi Indonesia) or Indonesian Occupational Medicine Association (IOMA), held on May 7–9, 2027 at Alila Solo, Surakarta, Central Java.',
          id: 'Indonesian Occupational Medicine Updates ke-19 tahun 2027 (IOMU 2027) adalah pertemuan ilmiah yang diselenggarakan oleh PERDOKI (Perhimpunan Dokter Spesialis Kedokteran Okupasi Indonesia) / IOMA pada 7–9 Mei 2027 di Alila Solo, Surakarta, Jawa Tengah.',
        },
      },
      {
        title: { en: 'Know More About Our Grand Event', id: 'Kenali Lebih Dekat Acara Kami' },
        subtitle: { en: 'Global Collaborations · ILO · ICOH · IOMSC', id: 'Kolaborasi Global · ILO · ICOH · IOMSC' },
        description: {
          en: 'Designed for occupational medicine specialists, other specialists, PPDS residents, MKK/MKKK/MPH students, company & primary care doctors, OH nurses & paramedics, OHS & industrial hygiene practitioners, and HR/HSE personnel, featuring collaborations with ILO, ICOH, and IOMSC.',
          id: 'Dirancang bagi dokter spesialis okupasi, dokter spesialis lain, PPDS, mahasiswa MKK/MKKK/MPH, dokter perusahaan & layanan primer, perawat/paramedis kerja, praktisi K3, higiene industri, serta HR/HSE dengan kolaborasi internasional bersama ILO, ICOH, dan IOMSC.',
        },
      },
      {
        title: { en: 'Translating Evidence to Action', id: 'Dari Bukti Global ke Aksi Lokal' },
        subtitle: { en: 'Point A · Resilient Workforces', id: 'Poin A · Tenaga Kerja Tangguh' },
        description: {
          en: 'The event focuses on translating global evidence into local action, advancing occupational health practices that keep workers healthy, resilient, and productive amid climate change, the green transition, digitalization and artificial intelligence, and the rising burden of metabolic and mental health conditions.',
          id: 'Berfokus pada penerjemahan bukti global menjadi aksi lokal guna memajukan praktik kesehatan kerja yang menjaga pekerja tetap sehat, tangguh, dan produktif di tengah perubahan iklim, transisi hijau, digitalisasi & AI, serta meningkatnya beban penyakit metabolik dan kesehatan mental.',
        },
      },
      {
        title: { en: 'Integrated Worker Health', id: 'Kesehatan Pekerja Terintegrasi' },
        subtitle: { en: 'Point B · Sustainable Growth', id: 'Poin B · Pertumbuhan Berkelanjutan' },
        description: {
          en: 'The event advocates for investing in integrated worker health programs, from medical screening and fitness for work to rehabilitation, fatigue management, and psychosocial support, to reduce absenteeism, enable inclusive employment, and promote sustainable growth for both workers and organizations.',
          id: 'Mendorong investasi program kesehatan pekerja terintegrasi — mulai dari skrining medis dan kelaikan kerja hingga rehabilitasi, manajemen kelelahan, dan dukungan psikososial — untuk menekan absensi, mendorong inklusivitas kerja, dan menumbuhkan organisasi secara berkelanjutan.',
        },
      },
    ],
    gallery2026: Array.from({ length: 16 }, (_, idx) => {
      const num = String(idx + 1).padStart(2, '0');
      const labels = [
        { en: 'Opening Keynote & Plenary Hall', id: 'Sambutan Pembuka & Sidang Pleno' },
        { en: 'Scientific Panel Dialogue', id: 'Dialog Panel Ilmiah' },
        { en: 'Occupational Medicine Experts Forum', id: 'Forum Pakar Kedokteran Okupasi' },
        { en: 'Symposium & Delegate Engagement', id: 'Simposium & Interaksi Delegasi' },
        { en: 'Keynote Speaker Address', id: 'Pemaparan Pembicara Kunci' },
        { en: 'Interactive Clinical Updates', id: 'Pembaruan Klinis Interaktif' },
        { en: 'Delegates Fellowship Moment', id: 'Momen Keakraban Delegasi' },
        { en: 'Collaborative Workshop Session', id: 'Sesi Workshop Kolaboratif' },
        { en: 'Multidisciplinary Exchange', id: 'Pertukaran Ilmu Multidisiplin' },
        { en: 'PERDOKI Community Gathering', id: 'Kebersamaan Komunitas PERDOKI' },
        { en: 'Plenary Q&A & Discussion', id: 'Diskusi & Tanya Jawab Pleno' },
        { en: 'Workplace Health Innovations', id: 'Inovasi Kesehatan Kerja' },
        { en: 'National & Global Perspectives', id: 'Perspektif Nasional & Global' },
        { en: 'Scientific Poster & Networking', id: 'Presentasi Ilmiah & Jejaring' },
        { en: 'Collegial Knowledge Sharing', id: 'Berbagi Pengalaman Sejawat' },
        { en: 'IOMU Heritage & Camaraderie', id: 'Semangat Kebersamaan IOMU' },
      ];
      const lbl = labels[idx] || { en: `IOMU Highlight ${num}`, id: `Dokumentasi IOMU ${num}` };
      return {
        id: `gal-${num}`,
        image: `${galleryBase}/gallery-${num}.jpg`,
        title: lbl,
        caption: {
          en: `Past Moments · Indonesian Occupational Medicine Updates (${num} / 16)`,
          id: `Kilas Balik · Indonesian Occupational Medicine Updates (${num} / 16)`,
        },
      };
    }),
    newsItems: [
      { id: 'news-1', date: 'May 2027 · Upcoming', title: { en: 'Official Venue Confirmed at Hotel Alila Solo', id: 'Lokasi Resmi Ditetapkan di Hotel Alila Solo' }, summary: { en: 'IOMU XIX will be hosted at Alila Solo, Jl. Slamet Riyadi No. 562, Surakarta on May 7–9, 2027.', id: 'IOMU XIX akan diselenggarakan di Alila Solo, Jl. Slamet Riyadi No. 562, Surakarta pada 7–9 Mei 2027.' } },
      { id: 'news-2', date: 'Coming Soon', title: { en: 'Call for Abstracts: Oral & Poster Presentations', id: 'Panggilan Abstrak: Presentasi Oral & Poster' }, summary: { en: 'Submission guidelines and deadlines for researchers and practitioners will be announced soon.', id: 'Panduan dan tenggat pengumpulan abstrak bagi peneliti dan praktisi akan segera diumumkan.' } },
      { id: 'news-3', date: 'Coming Soon', title: { en: 'Registration & Workshop Seat Reservation Open via PERDOKI Portal', id: 'Pendaftaran & Reservasi Tiket melalui Portal PERDOKI' }, summary: { en: 'Reserve your conference and workshop seats directly through event.perdoki.or.id.', id: 'Pemesanan tiket konferensi dan workshop tersedia melalui portal event.perdoki.or.id.' } },
    ],
    chapters: [
      { index: 1, code: '01 / 08', id: 'home', menuLabel: { en: 'Home', id: 'Beranda' }, title: { en: 'Welcome to Solo', id: 'Selamat Datang di Solo' }, subtitle: { en: 'Opening Gunungan & Chairperson Welcomes', id: 'Gerbang Gunungan & Sambutan Pimpinan' }, progressStart: 0.0, progressEnd: 0.125 },
      { index: 2, code: '02 / 08', id: 'about', menuLabel: { en: 'About Us', id: 'Tentang Kami' }, title: { en: 'About IOMU 2027', id: 'Tentang IOMU 2027' }, subtitle: { en: 'Know More About Our Grand Event', id: 'Kenali Lebih Dekat Acara Kami' }, progressStart: 0.125, progressEnd: 0.25 },
      { index: 3, code: '03 / 08', id: 'workshops', menuLabel: { en: 'Program', id: 'Program' }, title: { en: 'Workshops & Symposia', id: 'Workshop & Simposium' }, subtitle: { en: 'May 7 Workshop · May 8–9 Conference', id: '7 Mei Workshop · 8–9 Mei Konferensi' }, progressStart: 0.25, progressEnd: 0.375 },
      { index: 4, code: '04 / 08', id: 'speakers', menuLabel: { en: 'Speaker', id: 'Pembicara' }, title: { en: 'Speakers & Experts', id: 'Pembicara & Pakar' }, subtitle: { en: '10 Workshop & 37 Symposium Speakers', id: '10 Instruktur Workshop & 37 Pembicara Symposium' }, progressStart: 0.375, progressEnd: 0.50 },
      { index: 5, code: '05 / 08', id: 'gallery', menuLabel: { en: 'Gallery', id: 'Galeri' }, title: { en: 'Gallery — Past Moments', id: 'Galeri — Post Moments' }, subtitle: { en: 'IOMU Documentation & Highlights', id: 'Dokumentasi & Sorotan IOMU' }, progressStart: 0.50, progressEnd: 0.625 },
      { index: 6, code: '06 / 08', id: 'explore-solo', menuLabel: 'Explore Solo', menuLabelObj: { en: 'Explore Solo', id: 'Jelajah Solo' }, title: { en: 'Explore Solo', id: 'Jelajah Solo' }, subtitle: { en: 'Surakarta Heritage & Cultural Stories', id: 'Warisan Budaya & Destinasi Solo' }, progressStart: 0.625, progressEnd: 0.75 },
      { index: 7, code: '07 / 08', id: 'accommodation', menuLabel: { en: 'Accommodation', id: 'Akomodasi' }, title: { en: 'Venue & Accommodation', id: 'Venue & Akomodasi' }, subtitle: { en: 'Alila Solo & Partner Alternatives', id: 'Alila Solo & Pilihan Sekitar' }, progressStart: 0.75, progressEnd: 0.875 },
      { index: 8, code: '08 / 08', id: 'registration', menuLabel: { en: 'Contact Us', id: 'Hubungi Kami' }, title: { en: 'Contact & Registration', id: 'Kontak & Registrasi' }, subtitle: { en: 'Join the Journey at Alila Solo', id: 'Bergabung di Alila Solo' }, progressStart: 0.875, progressEnd: 1.01 },
    ],
    landmarks: [
      { id: 'gapura-gladag', name: 'Gapura Gladag', sublabel: 'Gateway', category: { en: 'Royal Ceremonial Gateway', id: 'Gerbang Kehormatan Kota' }, stylizedNote: { en: 'Stylized 3D silhouette interpretation inspired by Surakarta city landmarks.', id: 'Interpretasi siluet 3D bergaya arsitektur landmark Surakarta.' }, description: { en: 'Standing along Slamet Riyadi Boulevard as the historic ceremonial entrance toward the royal quarter, Gapura Gladag welcomes visitors entering the cultural heart of Surakarta.', id: 'Berdiri megah di koridor Jl. Slamet Riyadi sebagai gerbang kehormatan menuju kawasan keraton, Gapura Gladag menyambut setiap tamu yang memasuki jantung budaya Surakarta.' }, culturalHighlight: { en: 'Twin ceremonial pillars crowned with traditional Javanese gable silhouettes.', id: 'Pilar kembar dengan mahkota ornamen klasik Jawa.' }, position: [0, 0, 4], pinOffset: [0, 6.9, 0], cameraFocusPos: [4.8, 3.8, 12.5], cameraLookAt: [0, 2.5, 4], mapUrl: 'https://www.google.com/maps/search/?api=1&query=Gapura+Gladag+Surakarta', photo: 'https://commons.wikimedia.org/wiki/Special:FilePath/Kraton_Surakarta.jpg?width=900', fallbackPhoto: createHeritageIllustrationDataUri('Gapura Gladag', 'pendopo'), photoCredit: 'Referensi Visual Kawasan Keraton & Gladag Surakarta (Wikimedia Commons)', chapterId: 'about' },
      { id: 'tugu-jam-pasar-gede', name: 'Tugu Jam Pasar Gede', sublabel: 'Landmark', category: { en: 'Historic Clock Tower', id: 'Menara Jam Bersejarah' }, stylizedNote: { en: 'Stylized 3D silhouette interpretation inspired by Pasar Gede Surakarta.', id: 'Interpretasi siluet 3D bergaya arsitektur Pasar Gede Surakarta.' }, description: { en: 'An iconic landmark tower near the historic Pasar Gede Harjonagoro market district, marking the vibrant confluence of Solo commerce, culinary heritage, and colonial-era architecture.', id: 'Menara jam ikonik di persimpangan Pasar Gede Harjonagoro yang menjadi penanda sejarah perdagangan, kuliner legendaris, dan akulturasi arsitektur kota Solo.' }, culturalHighlight: { en: 'Four-sided illuminated clock tower rising above a stepped heritage plinth.', id: 'Menara jam empat sisi di atas landasan bertingkat bersejarah.' }, position: [-9.5, 0, -10], pinOffset: [0, 8.8, 0], cameraFocusPos: [-3.5, 4.4, -3.5], cameraLookAt: [-9.5, 3.6, -10], mapUrl: 'https://www.google.com/maps/search/?api=1&query=Tugu+Jam+Pasar+Gede+Surakarta', photo: 'https://commons.wikimedia.org/wiki/Special:FilePath/Pasar_Gede_Harjonagoro_Surakarta.jpg?width=900', fallbackPhoto: createHeritageIllustrationDataUri('Tugu Jam Pasar Gede', 'pasargede'), photoCredit: 'Foto: Kawasan Pasar Gede Harjonagoro & Tugu Jam Surakarta (Wikimedia Commons, CC BY-SA)', chapterId: 'about' },
      { id: 'keraton-surakarta', name: 'Keraton Surakarta', sublabel: 'Palace Heritage', category: { en: 'Royal Palace Heritage', id: 'Istana Pusaka Kerajaan' }, stylizedNote: { en: 'Stylized 3D silhouette interpretation inspired by Keraton Kasunanan Surakarta.', id: 'Interpretasi siluet 3D bergaya arsitektur Keraton Kasunanan Surakarta.' }, description: { en: 'Representing the enduring architectural philosophy of Keraton Kasunanan Surakarta Hadiningrat, blending serene courtyards, deep Keraton green motifs, and classic tiered Joglo roofs.', id: 'Mewakili filosofi tata ruang Keraton Kasunanan Surakarta Hadiningrat yang memadukan pelataran tenang, nuansa hijau keraton, dan atap Joglo klasik bertingkat.' }, culturalHighlight: { en: 'Layered Javanese Joglo courtyard reflecting cosmic harmony and royal stewardship.', id: 'Pelataran Joglo bertingkat simbol harmoni kosmos dan kebijaksanaan.' }, position: [9.5, 0, -22], pinOffset: [0, 5.4, 0], cameraFocusPos: [3.2, 4.5, -14.5], cameraLookAt: [9.5, 2.2, -22], mapUrl: 'https://www.google.com/maps/search/?api=1&query=Keraton+Surakarta+Hadiningrat', photo: ASSETS.panggungSanggaBuwanaPhoto, fallbackPhoto: createHeritageIllustrationDataUri('Keraton Surakarta', 'pendopo'), photoCredit: 'Foto: Kawasan Keraton Kasunanan Surakarta (Herusutimbul, CC BY-SA 4.0)', chapterId: 'about' },
      { id: 'panggung-sangga-buwana', name: 'Panggung Sangga Buwana', sublabel: 'Photo Available', category: { en: 'Octagonal Royal Tower', id: 'Menara Oktagonal Keraton' }, stylizedNote: { en: 'Stylized 3D model paired with licensed photography (Herusutimbul, CC BY-SA 4.0).', id: 'Model siluet 3D dilengkapi foto berlisensi resmi (Herusutimbul, CC BY-SA 4.0).' }, description: { en: 'The renowned octagonal tower within the Keraton Surakarta compound, celebrated for its distinct multi-level timber balconies, pitched roof, and panoramic watchtower silhouette.', id: 'Menara segi delapan bersejarah di kompleks Keraton Surakarta yang terkenal dengan balkon kayu bertingkat, atap lancip, dan siluet menara pengamatan kota.' }, culturalHighlight: { en: 'Octagonal observation spire bridging Javanese royal tradition and architectural grace.', id: 'Puncak menara oktagonal penghubung tradisi luhur dan keanggunan arsitektur.' }, position: [10.5, 0, -34], pinOffset: [0, 9.7, 0], cameraFocusPos: [4.0, 5.2, -26.0], cameraLookAt: [10.5, 4.0, -34], mapUrl: 'https://www.google.com/maps/search/?api=1&query=Panggung+Sangga+Buwana+Surakarta', photo: ASSETS.panggungSanggaBuwanaPhoto, photoCredit: 'Foto: Panggung Sangga Buwana, Keraton Surakarta. Herusutimbul, CC BY-SA 4.0', chapterId: 'about' },
      { id: 'pendopo-mangkunegaran', name: 'Pendopo Mangkunegaran', sublabel: 'Royal Pavilion', category: { en: 'Grand Royal Pavilion', id: 'Pendopo Agung Praja' }, stylizedNote: { en: 'Stylized 3D silhouette interpretation inspired by Pura Mangkunegaran.', id: 'Interpretasi siluet 3D bergaya arsitektur Pura Mangkunegaran.' }, description: { en: 'An expansive open-air Javanese pendopo famed for its soaring Joglo timber canopy and rhythmic column geometry—an emblem of warm Surakarta hospitality for scholarly gatherings.', id: 'Pendopo terbuka megah kebanggaan Pura Mangkunegaran dengan konstruksi atap Joglo kayu jati dan barisan saka guru yang melambangkan keramahtamahan Surakarta.' }, culturalHighlight: { en: 'Open-plan ceremonial colonnade bathed in warm golden lantern light.', id: 'Kolonade pendopo terbuka bermandikan cahaya lentera emas.' }, position: [-9.5, 0, -36], pinOffset: [0, 5.9, 0], cameraFocusPos: [-3.5, 4.0, -28.0], cameraLookAt: [-9.5, 2.2, -36], mapUrl: 'https://www.google.com/maps/search/?api=1&query=Pura+Mangkunegaran+Surakarta', photo: 'https://commons.wikimedia.org/wiki/Special:FilePath/Grand_Pendopo,_Mangkunegaran_Palace.jpg?width=900', fallbackPhoto: createHeritageIllustrationDataUri('Pendopo Mangkunegaran', 'pendopo'), photoCredit: 'Foto: Grand Pendopo, Pura Mangkunegaran Surakarta (Wikimedia Commons, CC BY-SA)', chapterId: 'about' },
      { id: 'masjid-raya-sheikh-zayed', name: 'Masjid Raya Sheikh Zayed', sublabel: 'Cultural', category: { en: 'Iconic Cultural & Spiritual Landmark', id: 'Ikon Arsitektur & Spiritual Solo' }, stylizedNote: { en: 'Stylized 3D silhouette interpretation inspired by Masjid Raya Sheikh Zayed Solo.', id: 'Interpretasi siluet 3D bergaya arsitektur Masjid Raya Sheikh Zayed Solo.' }, description: { en: 'A luminous modern architectural landmark in Surakarta distinguished by its sweeping cream domes, four slender minarets, and gold-accented arcades.', id: 'Ikon arsitektur modern kota Surakarta dengan kubah megah putih gading, empat menara menjulang, serta motif batik pada interior karpetnya.' }, culturalHighlight: { en: 'Ivory-cream central dome flanked by four minarets and reflective courtyard pools.', id: 'Kubah utama krem gading diapit empat menara dan kolam refleksi.' }, position: [-9.5, 0, -214], pinOffset: [0, 7.6, 0], cameraFocusPos: [-2.8, 4.8, -205], cameraLookAt: [-9.5, 3.0, -214], mapUrl: 'https://www.google.com/maps/search/?api=1&query=Masjid+Raya+Sheikh+Zayed+Surakarta', photo: 'https://commons.wikimedia.org/wiki/Special:FilePath/Halaman_luar_dari_Masjid_Sheikh_Zayed_Surakarta.jpg?width=900', fallbackPhoto: createHeritageIllustrationDataUri('Masjid Raya Sheikh Zayed', 'mosque'), photoCredit: 'Foto: Masjid Raya Sheikh Zayed Surakarta (Wikimedia Commons, CC BY-SA 4.0)', chapterId: 'explore-solo' },
      { id: 'tugu-pamandengan', name: 'Tugu Pamandengan', sublabel: 'Monument', category: { en: 'Historic City Axis Monument', id: 'Tugu Poros Bersejarah Kota' }, stylizedNote: { en: 'Stylized 3D silhouette interpretation inspired by Tugu Pamandengan Solo.', id: 'Interpretasi siluet 3D bergaya arsitektur Tugu Pamandengan Solo.' }, description: { en: 'A poised obelisk monument situated at the historic zero-point axis facing Keraton Surakarta, symbolizing focus, clarity of vision, and purposeful orientation.', id: 'Monumen obelisk bersejarah di titik nol kota Solo yang menghadap langsung ke Keraton Surakarta, melambangkan kejernihan visi dan arah tujuan.' }, culturalHighlight: { en: 'Slender golden-tipped obelisk standing as a contemplative marker in central Solo.', id: 'Obelisk ramping berpuncak emas sebagai penanda poros pusat kota Solo.' }, position: [8.5, 0, -220], pinOffset: [0, 7.8, 0], cameraFocusPos: [3.0, 3.8, -212], cameraLookAt: [8.5, 2.8, -220], mapUrl: 'https://www.google.com/maps/search/?api=1&query=Tugu+Pamandengan+Surakarta', photo: 'https://commons.wikimedia.org/wiki/Special:FilePath/Tugu_Pemandengan_Surakarta.jpg?width=900', fallbackPhoto: createHeritageIllustrationDataUri('Tugu Pamandengan', 'pendopo'), photoCredit: 'Foto: Tugu Pamandengan Surakarta (Wikimedia Commons, CC BY-SA)', chapterId: 'explore-solo' },
    ],
    soloDestinations: [
      {
        id: 'dest-keraton',
        name: 'Keraton Kasunanan & Panggung Sangga Buwana',
        shortName: 'Keraton Surakarta',
        category: { en: 'Royal Palace Heritage', id: 'Pusaka Istana Keraton' },
        locationNote: 'Baluwarti, Pasar Kliwon, Surakarta',
        image: ASSETS.panggungSanggaBuwanaPhoto,
        secondaryImage: 'https://commons.wikimedia.org/wiki/Special:FilePath/Panggung_Sangga_Buwana.jpg?width=900',
        fallbackImage: ASSETS.panggungSanggaBuwanaPhoto,
        imageCaption: 'Foto: Panggung Sangga Buwana, Keraton Surakarta (Herusutimbul, CC BY-SA 4.0 · Wikimedia Commons)',
        googlePhotosUrl: 'https://www.google.com/search?tbm=isch&q=Keraton+Kasunanan+Surakarta+Panggung+Sangga+Buwana',
        narrativeTitle: { en: 'Cosmological Heart & Royal Observation Tower of Solo', id: 'Jantung Kosmologi & Menara Pengamatan Kerajaan' },
        narrativeStory: {
          en: 'Established by Susuhunan Pakubuwono II in 1745 along the banks of the Bengawan Solo river, Keraton Kasunanan Surakarta unites Javanese cosmological spatial harmony with refined palace architecture. Rising above its courtyard is the octagonal Panggung Sangga Buwana tower (built in 1782), traditionally serving as a royal meditation sanctuary and city watchtower.',
          id: 'Didirikan oleh Susuhunan Pakubuwono II pada tahun 1745 saat pusat Mataram Islam dipindahkan ke tepian Bengawan Solo, Keraton Kasunanan Surakarta memadukan tata ruang filosofis Jawa dengan keanggunan arsitektur tradisional. Di dalamnya menjulang menara oktagonal Panggung Sangga Buwana yang dibangun pada 1782 sebagai tempat semadi raja sekaligus menara pengamatan kota.',
        },
        culturalTip: { en: 'Dress modestly and enjoy a quiet morning walk through the surrounding Baluwarti heritage quarter.', id: 'Kenakan pakaian sopan dan sempatkan menyusuri kawasan Baluwarti yang tenang di pagi hari.' },
        mapUrl: 'https://www.google.com/maps/search/?api=1&query=Keraton+Surakarta+Hadiningrat',
      },
      {
        id: 'dest-mangkunegaran',
        name: 'Pura Mangkunegaran & Pendopo Ageng',
        shortName: 'Pura Mangkunegaran',
        category: { en: 'Duchy Palace & Performing Arts', id: 'Istana Kadipaten & Seni Tari' },
        locationNote: 'Jl. Ronggowarsito, Banjarsari, Surakarta',
        image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Grand_Pendopo,_Mangkunegaran_Palace.jpg?width=900',
        secondaryImage: 'https://commons.wikimedia.org/wiki/Special:FilePath/Pura_Mangkunegaran.jpg?width=900',
        fallbackImage: createHeritageIllustrationDataUri('Pura Mangkunegaran', 'pendopo'),
        imageCaption: 'Foto: Pendopo Ageng Pura Mangkunegaran Surakarta (Wikimedia Commons, CC BY-SA)',
        googlePhotosUrl: 'https://www.google.com/search?tbm=isch&q=Pura+Mangkunegaran+Pendopo+Ageng+Surakarta',
        narrativeTitle: { en: 'Nail-Free Teak Pendopo at Solo’s Cultural Core', id: 'Kemegahan Pendopo Tanpa Paku di Pusat Kebudayaan Solo' },
        narrativeStory: {
          en: 'Founded in 1757 following the Treaty of Salatiga by Raden Mas Said (KGPAA Mangkunegara I), Pura Mangkunegaran showcases the vast teakwood Pendopo Ageng blending Javanese and European craftsmanship. Its painted zodiac ceiling symbolizes cosmic harmony, while the Pracima Tuin royal gardens revive classic Surakarta gastronomy.',
          id: 'Berdiri sejak Perjanjian Salatiga tahun 1757 oleh Raden Mas Said (KGPAA Mangkunegara I), Pura Mangkunegaran menyimpan Pendopo Ageng berkonstruksi kayu jati megah bergaya Jawa-Eropa. Langit-langit pendopo melambangkan harmoni kosmos Jawa, sementara taman Pracima Tuin kini menghadirkan pengalaman kuliner klasik bangsawan Solo.',
        },
        culturalTip: { en: 'Visit from morning to afternoon to see centuries-old dance masks, royal heirlooms, and gamelan ensembles.', id: 'Kunjungi pada pagi hingga sore hari untuk menyaksikan koleksi topeng tari, pusaka, dan gamelan bersejarah.' },
        mapUrl: 'https://www.google.com/maps/search/?api=1&query=Pura+Mangkunegaran+Surakarta',
      },
      {
        id: 'dest-kampung-batik',
        name: 'Kampung Batik Laweyan & Kauman',
        shortName: 'Kampung Batik Solo',
        category: { en: 'Living Batik Heritage', id: 'Kampung Warisan Batik' },
        locationNote: 'Laweyan & Pasar Kliwon, Surakarta',
        image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Kampung_Batik_Kauman.jpg?width=900',
        secondaryImage: 'https://commons.wikimedia.org/wiki/Special:FilePath/Laweyan.jpg?width=900',
        fallbackImage: createHeritageIllustrationDataUri('Kampung Batik Solo', 'batik'),
        imageCaption: 'Foto: Suasana Lorong Kampung Batik Kauman & Laweyan Solo (Wikimedia Commons, CC BY-SA)',
        googlePhotosUrl: 'https://www.google.com/search?tbm=isch&q=Kampung+Batik+Laweyan+dan+Kauman+Solo',
        narrativeTitle: { en: 'Centuries of Royal Court Patterns & Merchant Alleys', id: 'Jejak Saudagar Batik dan Motif Keraton Sepanjang Zaman' },
        narrativeStory: {
          en: 'Solo preserves two distinct historic batik neighborhoods: Kauman beside the Grand Mosque, celebrated for classical royal court batik, and Laweyan, home to 19th-century merchant mansions behind tall heritage walls. Strolling its artistic lanes reveals artisans crafting hand-drawn canting batik and natural indigo dyeing.',
          id: 'Solo memiliki dua kampung batik bersejarah dengan karakter berbeda: Kauman di dekat Masjid Agung sebagai penyedia batik tulis klasik bergaya keraton, serta Laweyan dengan rumah-rumah saudagar berpagar tinggi sejak era abad ke-19. Di gang-gang sempit yang artistik, pengunjung dapat melihat langsung proses mencanting hingga pewarnaan alam.',
        },
        culturalTip: { en: 'Ideal for a late-afternoon walking tour combined with a hands-on canting batik workshop.', id: 'Cocok untuk wisata jalan kaki sore sembari mengikuti workshop singkat membatik tulis.' },
        mapUrl: 'https://www.google.com/maps/search/?api=1&query=Kampung+Batik+Laweyan+Surakarta',
      },
      {
        id: 'dest-sheikh-zayed',
        name: 'Masjid Raya Sheikh Zayed Solo',
        shortName: 'Masjid Sheikh Zayed',
        category: { en: 'Modern Architectural Landmark', id: 'Ikon Arsitektur Modern' },
        locationNote: 'Gilingan, Banjarsari, Surakarta',
        image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Halaman_luar_dari_Masjid_Sheikh_Zayed_Surakarta.jpg?width=900',
        secondaryImage: 'https://commons.wikimedia.org/wiki/Special:FilePath/MAGHRIB_DI_MASJID_RAYA_SYEIKH_ZAYED,_SOLO.jpg?width=900',
        fallbackImage: createHeritageIllustrationDataUri('Masjid Raya Sheikh Zayed', 'mosque'),
        imageCaption: 'Foto: Eksterior Masjid Raya Sheikh Zayed Surakarta (Wikimedia Commons, CC BY-SA 4.0)',
        googlePhotosUrl: 'https://www.google.com/search?tbm=isch&q=Masjid+Raya+Sheikh+Zayed+Solo+Surakarta',
        narrativeTitle: { en: 'A Symbol of Friendship Woven with Indonesian Batik Motifs', id: 'Simbol Persahabatan dengan Sentuhan Motif Batik Nusantara' },
        narrativeStory: {
          en: 'Inaugurated in November 2022 as a radiant tribute modeled after Abu Dhabi’s Sheikh Zayed Grand Mosque, this ivory-domed sanctuary pairs Middle Eastern marble grandeur with Indonesian batik-patterned carpets. At dusk, warm golden illumination reflects across its courtyard pools.',
          id: 'Diresmikan pada November 2022 sebagai replika indah Sheikh Zayed Grand Mosque di Abu Dhabi, masjid berkubah putih gading dan beraksen emas ini memadukan marmer megah Timur Tengah dengan karpet bermotif batik Indonesia. Cahaya senja yang memantul di kolam refleksinya menjadikannya ikon arsitektur modern kota Solo.',
        },
        culturalTip: { en: 'Best visited around sunset through evening when golden architectural lighting highlights the white domes.', id: 'Waktu terbaik berkunjung adalah menjelang senja hingga malam saat pencahayaan emas menyorot kubah utama.' },
        mapUrl: 'https://www.google.com/maps/search/?api=1&query=Masjid+Raya+Sheikh+Zayed+Surakarta',
      },
      {
        id: 'dest-pasargede',
        name: 'Pasar Gede Harjonagoro & Tugu Jam',
        shortName: 'Pasar Gede Solo',
        category: { en: 'Culinary & Colonial-Javanese Market', id: 'Pasar Bersejarah & Kuliner Legendaris' },
        locationNote: 'Jl. Jend. Urip Sumoharjo, Jebres, Surakarta',
        image: `${soloBase}/solo-pasar-gede.jpg`,
        secondaryImage: 'https://commons.wikimedia.org/wiki/Special:FilePath/Pasar_Gede_Harjonagoro_Surakarta.jpg?width=900',
        fallbackImage: createHeritageIllustrationDataUri('Pasar Gede & Tugu Jam', 'pasargede'),
        imageCaption: 'Foto: Kawasan Pasar Gede Harjonagoro Surakarta (Koleksi Wisata Solo / IOMU)',
        googlePhotosUrl: 'https://www.google.com/search?tbm=isch&q=Pasar+Gede+Harjonagoro+Tugu+Jam+Solo',
        narrativeTitle: { en: 'Thomas Karsten’s 1930 Landmark of Flavors & Acculturation', id: 'Karya Thomas Karsten Tahun 1930 yang Penuh Cita Rasa' },
        narrativeStory: {
          en: 'Designed in 1930 by Dutch architect Herman Thomas Karsten, Pasar Gede seamlessly marries Javanese tajug roofs with airy tropical-colonial arches. Outside its main junction stands the iconic Tugu Jam clock tower, anchoring Surakarta’s famed culinary haven and Javanese-Chinese cultural heritage.',
          id: 'Dirancang oleh arsitek Belanda Herman Thomas Karsten pada tahun 1930, Pasar Gede mempertemukan atap tajug Jawa dengan struktur kolonial yang sejuk dan lapang. Tepat di persimpangannya berdiri Tugu Jam Pasar Gede yang menjadi penanda pusat aktivitas warga, kuliner legendaris dawet telasih, hingga akulturasi budaya Tionghoa-Jawa.',
        },
        culturalTip: { en: 'Don’t miss the iconic iced dawet telasih and authentic Javanese morning market delicacies inside.', id: 'Jangan lewatkan es dawet telasih legendaris serta aneka jajanan pasar tradisional di lantai dasar.' },
        mapUrl: 'https://www.google.com/maps/search/?api=1&query=Pasar+Gede+Harjonagoro+Surakarta',
      },
      {
        id: 'dest-triwindu',
        name: 'Pasar Antik Triwindu & Koridor Ngarsopuro',
        shortName: 'Pasar Triwindu',
        category: { en: 'Antique Curios & Night Promenade', id: 'Pasar Barang Antik & Koridor Seni' },
        locationNote: 'Jl. Diponegoro, Keprabon, Banjarsari, Surakarta',
        image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Pasar_Triwindu_1.jpg?width=900',
        secondaryImage: 'https://commons.wikimedia.org/wiki/Special:FilePath/Pasar_Triwindu_2.jpg?width=900',
        fallbackImage: createHeritageIllustrationDataUri('Pasar Antik Triwindu', 'triwindu'),
        imageCaption: 'Foto: Koleksi Barang Antik Pasar Triwindu Ngarsopuro (Wikimedia Commons, CC BY-SA)',
        googlePhotosUrl: 'https://www.google.com/search?tbm=isch&q=Pasar+Antik+Triwindu+Ngarsopuro+Solo',
        narrativeTitle: { en: 'Vintage Treasures Preserved Since the 1939 Windu Jubilee', id: 'Harta Karun Vintage Sejak Peringatan Windu Ketiga 1939' },
        narrativeStory: {
          en: 'Built in 1939 to commemorate the 24th reign anniversary (three windu) of KGPAA Mangkunegara VII, Triwindu Antique Market houses brass chandeliers, carved wayang masks, vintage porcelain, and historic coins. On weekend evenings, the adjoining Ngarsopuro promenade comes alive with local crafts and street art.',
          id: 'Dibangun pada tahun 1939 untuk memperingati 24 tahun (tiga windu) bertahtanya KGPAA Mangkunegara VII, Pasar Triwindu menyimpan ribuan benda antik seperti lampu gantung kuno, wayang kulit, topeng kayu, hingga koin klasik. Di malam akhir pekan, koridor Ngarsopuro di depannya berubah menjadi ruang seni, kriya, dan kuliner jalanan yang hangat.',
        },
        culturalTip: { en: 'Browse the upper-floor antique stalls by day, then stroll the illuminated Ngarsopuro night promenade.', id: 'Jelajahi lantai dua Pasar Triwindu di siang hari lalu nikmati suasana malam koridor Ngarsopuro.' },
        mapUrl: 'https://www.google.com/maps/search/?api=1&query=Pasar+Antik+Triwindu+Surakarta',
      },
      {
        id: 'dest-danar-hadi',
        name: 'Museum Batik Danar Hadi (Ndalem Wuryaningratan)',
        shortName: 'Museum Danar Hadi',
        category: { en: 'Textile Museum & Heritage Complex', id: 'Museum Tekstil & Ndalem Bersejarah' },
        locationNote: 'Jl. Slamet Riyadi No. 261, Laweyan, Surakarta',
        image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Museum_Batik_Danar_Hadi.jpg?width=900',
        secondaryImage: 'https://commons.wikimedia.org/wiki/Special:FilePath/Gapura_Kampung_Batik_Kauman.jpg?width=900',
        fallbackImage: createHeritageIllustrationDataUri('Museum Batik Danar Hadi', 'museum'),
        imageCaption: 'Foto: Kompleks Museum Batik Danar Hadi / Ndalem Wuryaningratan (Wikimedia Commons, CC BY-SA)',
        googlePhotosUrl: 'https://www.google.com/search?tbm=isch&q=Museum+Batik+Danar+Hadi+Solo',
        narrativeTitle: { en: 'Walking Through 10,000 Centuries-Old Batik Masterpieces', id: 'Menyusuri 10.000 Lembar Sejarah Wastra Batik Nusantara' },
        narrativeStory: {
          en: 'Set inside the aristocratic Ndalem Wuryaningratan Javanese-colonial estate along Slamet Riyadi, Museum Batik Danar Hadi safeguards over 10,000 rare textiles spanning royal palace motifs, coastal batik, merchant batik, and cross-cultural Nusantara-European designs.',
          id: 'Berlokasi di dalam kompleks rumah bangsawan Ndalem Wuryaningratan bergaya arsitektur Jawa-Kolonial, Museum Batik Danar Hadi menyimpan lebih dari sepuluh ribu koleksi batik kuno dari batik keraton Surakarta-Yogyakarta, batik pesisir, batik saudagaran, hingga pengaruh budaya Belanda dan Tionghoa.',
        },
        culturalTip: { en: 'Join the guided curatorial tour inside the gallery to discover the symbolism woven into every classical pattern.', id: 'Ikuti tur berpemandu di dalam museum untuk memahami makna filosofis di balik tiap motif klasik.' },
        mapUrl: 'https://www.google.com/maps/search/?api=1&query=Museum+Batik+Danar+Hadi+Surakarta',
      },
      {
        id: 'dest-tjolomadoe',
        name: 'De Tjolomadoe Heritage Sugar Mill',
        shortName: 'De Tjolomadoe',
        category: { en: 'Industrial Heritage Museum', id: 'Museum Pusaka Industri' },
        locationNote: 'Colomadu, ~10 mins from Hotel Alila Solo',
        image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Pabrik_Gula_Colomadu.jpg?width=900',
        secondaryImage: `${soloBase}/solo-lokananta.jpg`,
        fallbackImage: createHeritageIllustrationDataUri('De Tjolomadoe', 'tjolomadoe'),
        imageCaption: 'Foto: Arsitektur Heritage De Tjolomadoe / Eks PG Colomadu (Wikimedia Commons, CC BY-SA)',
        googlePhotosUrl: 'https://www.google.com/search?tbm=isch&q=De+Tjolomadoe+Karanganyar+Solo',
        narrativeTitle: { en: 'Revitalized 1861 Sugar Mill Near Hotel Alila Solo', id: 'Revitalisasi Pabrik Gula Bersejarah 1861 Dekat Alila Solo' },
        narrativeStory: {
          en: 'Standing on Solo’s western edge minutes from Hotel Alila Solo, the historic 1861 Colomadu sugar mill built by Mangkunegara IV has been transformed into De Tjolomadoe, preserving colossal German industrial machinery in a museum-grade exhibition hall.',
          id: 'Terletak di sisi barat Solo tak jauh dari Hotel Alila Solo, bekas Pabrik Gula Colomadu yang didirikan Mangkunegara IV pada tahun 1861 direvitalisasi menjadi De Tjolomadoe dengan mesin-mesin raksasa bersejarah yang terawat artistik.',
        },
        culturalTip: { en: 'Only ~10 minutes from Hotel Alila Solo, making it effortless to visit between conference sessions.', id: 'Sangat dekat dari kawasan Hotel Alila Solo (±10 menit berkendara), ideal untuk kunjungan singkat antar-sesi.' },
        mapUrl: 'https://www.google.com/maps/search/?api=1&query=De+Tjolomadoe+Karanganyar',
      },
      {
        id: 'dest-gotikswan',
        name: 'Galeri Batik Go Tik Swan (Hardjonagoro)',
        shortName: 'Batik Go Tik Swan',
        category: { en: 'Maestro Batik Indonesia', id: 'Maestro Batik Indonesia' },
        locationNote: 'Kratonan, Serengan, Surakarta',
        image: `${soloBase}/solo-batik-gotikswan.jpg`,
        fallbackImage: createHeritageIllustrationDataUri('Batik Go Tik Swan', 'batik'),
        imageCaption: 'Foto: Karya Wastra Batik Go Tik Swan Surakarta (Koleksi IOMU / Alila Solo)',
        googlePhotosUrl: 'https://www.google.com/search?tbm=isch&q=Batik+Go+Tik+Swan+Hardjonagoro+Solo',
        narrativeTitle: { en: 'Where Javanese Court Philosophy Met Vibrant Batik Indonesia', id: 'Perpaduan Filosofi Keraton Jawa & Warna Batik Indonesia' },
        narrativeStory: {
          en: 'Honoring the legacy of maestro Panembahan Hardjonagoro (Go Tik Swan), this heritage batik atelier showcases timeless hand-drawn motifs uniting classical Surakarta patterns with rich Nusantara coastal palettes.',
          id: 'Mengabadikan karya maestro Panembahan Hardjonagoro (Go Tik Swan), galeri batik legendaris ini menampilkan batik tulis berkelas yang menyatukan motif klasik Surakarta dengan kekayaan warna pesisir Nusantara.',
        },
        culturalTip: { en: 'Discover collector-grade batik textiles and learn the philosophical stories behind traditional sogan hues.', id: 'Amati koleksi batik tulis klasik dan kisah filosofi di balik warna sogan khas Surakarta.' },
        mapUrl: 'https://www.google.com/maps/search/?api=1&query=Batik+Hardjonagoro+Go+Tik+Swan+Solo',
      },
      {
        id: 'dest-lokananta',
        name: 'Lokananta Bloc — Indonesia’s First Recording Studio',
        shortName: 'Lokananta Bloc',
        category: { en: 'Music History & Creative Hub', id: 'Sejarah Musik & Ruang Kreatif' },
        locationNote: 'Jl. Ahmad Yani No. 379A, Kerten (~6 mins from Alila Solo)',
        image: `${soloBase}/solo-lokananta.jpg`,
        fallbackImage: createHeritageIllustrationDataUri('Lokananta Solo', 'museum'),
        imageCaption: 'Foto: Gedung Bersejarah Lokananta Bloc Surakarta (Koleksi IOMU / Alila Solo)',
        googlePhotosUrl: 'https://www.google.com/search?tbm=isch&q=Lokananta+Bloc+Solo',
        narrativeTitle: { en: 'Preserving Indonesian Musical Archives Since 1956', id: 'Menjaga Arsip Musik & Piringan Hitam Nusantara Sejak 1956' },
        narrativeStory: {
          en: 'Founded in 1956 as Indonesia’s pioneering national record label and pressing studio, Lokananta now flourishes as Lokananta Bloc — housing an interactive vinyl museum, heritage recording rooms, live music amphitheater, and artisan cafés.',
          id: 'Berdiri pada 1956 sebagai studio rekaman dan pabrik piringan hitam pertama milik negara, Lokananta kini bertransformasi menjadi Lokananta Bloc yang memadukan museum arsip musik, panggung seni, dan ruang kuliner kreatif.',
        },
        culturalTip: { en: 'Just 6 minutes down Jalan Slamet Riyadi / Ahmad Yani from Hotel Alila Solo — wonderful for an evening visit.', id: 'Hanya ±6 menit dari Hotel Alila Solo, cocok dikunjungi pada sore atau malam hari.' },
        mapUrl: 'https://www.google.com/maps/search/?api=1&query=Lokananta+Bloc+Surakarta',
      },
      {
        id: 'dest-museum-keris',
        name: 'Museum Keris Nusantara Surakarta',
        shortName: 'Museum Keris',
        category: { en: 'UNESCO Intangible Heritage', id: 'Warisan Budaya UNESCO' },
        locationNote: 'Jl. Bhayangkara No. 2, Sriwedari, Laweyan, Surakarta',
        image: `${soloBase}/solo-museum-keris.jpg`,
        fallbackImage: createHeritageIllustrationDataUri('Museum Keris Nusantara', 'museum'),
        imageCaption: 'Foto: Museum Keris Nusantara Surakarta (Koleksi IOMU / Alila Solo)',
        googlePhotosUrl: 'https://www.google.com/search?tbm=isch&q=Museum+Keris+Nusantara+Solo',
        narrativeTitle: { en: 'Craftsmanship, Metallurgy & Symbolism of the Indonesian Kris', id: 'Seni Tempa Logam & Filosofi Keris Nusantara' },
        narrativeStory: {
          en: 'Housing over 400 historic kris blades, traditional smithing diorama tools, and royal court manuscripts, Museum Keris Nusantara celebrates the UNESCO-recognized heritage of Indonesian kris craftsmanship right beside Taman Sriwedari.',
          id: 'Menyimpan ratusan bilah keris bersejarah, diorama besalen pandai besi tradisional, dan naskah pustaka budaya, Museum Keris Nusantara di kawasan Sriwedari merawat warisan adiluhung yang diakui UNESCO.',
        },
        culturalTip: { en: 'Conveniently situated in central Solo along the Sriwedari cultural corridor.', id: 'Berada strategis di koridor budaya Sriwedari pusat kota Surakarta.' },
        mapUrl: 'https://www.google.com/maps/search/?api=1&query=Museum+Keris+Nusantara+Surakarta',
      },
      {
        id: 'dest-rumah-atsiri',
        name: 'Rumah Atsiri Indonesia (Tawangmangu)',
        shortName: 'Rumah Atsiri',
        category: { en: 'Botanical Heritage & Wellness', id: 'Eduwisata Aromatik & Kebugaran' },
        locationNote: 'Plumbon, Tawangmangu (~50 mins scenic drive)',
        image: `${soloBase}/solo-rumah-atsiri.jpg`,
        fallbackImage: createHeritageIllustrationDataUri('Rumah Atsiri Indonesia', 'pendopo'),
        imageCaption: 'Foto: Taman Aromatik Rumah Atsiri Indonesia (Koleksi IOMU / Alila Solo)',
        googlePhotosUrl: 'https://www.google.com/search?tbm=isch&q=Rumah+Atsiri+Indonesia+Tawangmangu',
        narrativeTitle: { en: 'Revitalized 1963 Essential-Oil Sanctuary in the Mount Lawu Foothills', id: 'Revitalisasi Kompleks Minyak Atsiri 1963 di Kaki Gunung Lawu' },
        narrativeStory: {
          en: 'Originally established in 1963 as an Indonesian-Bulgarian citronella research facility, Rumah Atsiri blends museum galleries, botanical gardens with over 80 aromatic plant species, and tranquil wellness dining overlooking Mount Lawu.',
          id: 'Berawal dari fasilitas riset minyak sereh wangi sejak 1963, Rumah Atsiri Indonesia menghadirkan museum interaktif, kebun botani puluhan tanaman aromatik, dan sajian kuliner berlatar sejuknya lereng Gunung Lawu.',
        },
        culturalTip: { en: 'A refreshing half-day highland excursion to the slopes of Mount Lawu after conference hours.', id: 'Pilihan wisata alam sejuk setengah hari menuju kawasan Tawangmangu di kaki Gunung Lawu.' },
        mapUrl: 'https://www.google.com/maps/search/?api=1&query=Rumah+Atsiri+Indonesia',
      },
      {
        id: 'dest-taman-rejosari',
        name: 'Taman Sehat Rejosari Wellness Park',
        shortName: 'Taman Rejosari',
        category: { en: 'Community Health & Herbal Garden', id: 'Taman Kebugaran & Tanaman Obat' },
        locationNote: 'Delanggu / Solo Raya Wellness Corridor',
        image: `${soloBase}/solo-taman-rejosari.jpg`,
        fallbackImage: createHeritageIllustrationDataUri('Taman Sehat Rejosari', 'pendopo'),
        imageCaption: 'Foto: Taman Sehat Rejosari Solo Raya (Koleksi IOMU / Alila Solo)',
        googlePhotosUrl: 'https://www.google.com/search?tbm=isch&q=Taman+Sehat+Rejosari+Solo',
        narrativeTitle: { en: 'Green Open Sanctuary Celebrating Javanese Herbal Traditions', id: 'Ruang Terbuka Hijau & Warisan Jamu Tradisional Jawa' },
        narrativeStory: {
          en: 'A serene botanical and community wellness retreat featuring open-air Javanese pavilions, medicinal herb beds, and educational workshops rooted in holistic Javanese health and relaxation.',
          id: 'Kawasan wisata kebugaran dan edukasi tanaman obat keluarga dengan pendopo asri serta nuansa alam pedesaan Jawa yang menenangkan.',
        },
        culturalTip: { en: 'Great morning stop for delegates interested in preventive community health and botanical gardens.', id: 'Cocok dikunjungi pagi hari bagi peserta yang tertarik pada tanaman herbal dan kebugaran alami.' },
        mapUrl: 'https://www.google.com/maps/search/?api=1&query=Taman+Sehat+Rejosari',
      },
    ],
    mainHotel: {
      id: 'alila-solo',
      name: 'Hotel Alila Solo',
      image: `${hotelBase}/alila-exterior.jpg`,
      photos: [
        { src: `${hotelBase}/alila-exterior.jpg`, label: 'Tower Exterior' },
        { src: `${hotelBase}/alila-ballroom.jpg`, label: 'Grand Ballroom' },
        { src: `${hotelBase}/alila-pool.jpg`, label: 'Largo Pool & Terrace' },
        { src: `${hotelBase}/alila-room.jpg`, label: 'Deluxe King Room' },
        { src: `${hotelBase}/alila-evening.jpg`, label: 'Evening View' },
        { src: `${hotelBase}/alila-skylounge.jpg`, label: 'Agra Sky Lounge' },
      ],
      tier: { en: 'Official Conference Venue & Main Hotel · 5-Star Luxury', id: 'Venue Resmi Konferensi & Hotel Utama · Bintang 5' },
      distanceFromAlila: { en: 'Official IOMU 2027 Venue · Jl. Slamet Riyadi Corridor', id: 'Lokasi Resmi IOMU 2027 · Koridor Jl. Slamet Riyadi' },
      address: 'Jl. Slamet Riyadi No. 562, Jajar, Kec. Laweyan, Kota Surakarta, Jawa Tengah 57144',
      summary: {
        en: 'Serving as the official venue and primary accommodation for IOMU 2027, Hotel Alila Solo rises above Slamet Riyadi Boulevard as Surakarta’s landmark five-star hotel—blending contemporary architectural elegance with authentic Javanese batik and wayang artistry.',
        id: 'Menjadi lokasi resmi sekaligus akomodasi utama IOMU 2027, Hotel Alila Solo berdiri megah di Jl. Slamet Riyadi sebagai hotel bintang lima ikonik Surakarta—memadukan kenyamanan arsitektur modern dengan karya seni batik dan wayang khas Jawa.',
      },
      highlights: {
        en: [
          'Official Conference Grand Ballroom & Breakout Workshop Suites under one roof',
          'Elevated Agra Rooftop Lounge overlooking Mount Merapi and Mount Lawu',
          'Épice Restaurant, Largo semi-Olympic pool, and Spa Alila wellness sanctuary',
          'Direct boulevard access (~15–20 mins from Adi Soemarmo International Airport)',
        ],
        id: [
          'Grand Ballroom Utama Konferensi & ruang-ruang Workshop dalam satu lokasi terpadu',
          'Agra Rooftop Lounge dengan panorama Gunung Merapi dan Gunung Lawu',
          'Restoran Épice, kolam renang Largo, serta fasilitas kebugaran Spa Alila',
          'Akses langsung boulevard utama (±15–20 menit dari Bandara Adi Soemarmo)',
        ],
      },
      bookingStatus: { en: 'Official Conference Venue · Delegate Room Block Rates Available', id: 'Venue Resmi Acara · Reservasi Kamar Delegasi Tersedia' },
      bookingUrl: 'https://event.perdoki.or.id/events/show/a3897522-8a63-47dc-bd5d-abf0a75e5cf7',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Alila+Solo',
      position: [-8.5, 0, -236],
      cameraFocusPos: [-1.5, 5.2, -225],
      cameraLookAt: [-8.5, 4.2, -236],
    },
    alternativeHotels: [
      { id: 'hotel-royal-heritage', name: 'The Royal Surakarta Heritage — Handwritten Collection', image: `${hotelBase}/hotel-royal-heritage.jpg`, tier: { en: '5-Star Heritage Luxury', id: 'Hotel Pusaka Bintang 5' }, distanceFromAlila: { en: '~15 mins east of Hotel Alila Solo (Gladag / Keraton area)', id: '±15 menit ke arah timur Hotel Alila Solo (Kawasan Gladag / Keraton)' }, address: 'Jl. Slamet Riyadi No. 6, Kp. Baru, Pasar Kliwon, Surakarta', summary: { en: 'Elegant Javanese-styled heritage hotel steps away from Gapura Gladag, Keraton Surakarta, and Pasar Gede.', id: 'Hotel bernuansa pusaka Jawa elegan tepat di dekat Gapura Gladag, Keraton Surakarta, dan Pasar Gede.' }, highlights: { en: ['Classic Javanese batik interiors', 'Walking distance to royal landmarks'], id: ['Interior batik klasik Jawa', 'Akses jalan kaki ke kawasan Keraton'] }, bookingStatus: { en: 'Nearby alternative · Independent booking', id: 'Alternatif sekitar · Pemesanan mandiri' }, mapUrl: 'https://www.google.com/maps/search/?api=1&query=The+Royal+Surakarta+Heritage' },
      { id: 'hotel-solia-zigna', name: 'SOLIA Zigna Kampung Batik Laweyan', image: `${hotelBase}/hotel-solia-zigna.jpg`, tier: { en: '4-Star Boutique Heritage', id: 'Hotel Butik Bintang 4' }, distanceFromAlila: { en: '~5 mins drive from Hotel Alila Solo (Laweyan Quarter)', id: '±5 menit berkendara dari Hotel Alila Solo (Kawasan Laweyan)' }, address: 'Jl. Dr. Rajiman No. 525, Laweyan, Surakarta', summary: { en: 'Contemporary boutique hotel celebrating Laweyan batik craftsmanship with vibrant cultural touches and rooftop pool.', id: 'Hotel butik kontemporer bernuansa kerajinan batik Laweyan lengkap dengan kolam renang rooftop.' }, highlights: { en: ['Adjacent to Kampung Batik Laweyan', 'Easy 5-min transfer to venue'], id: ['Bersebelahan dengan Kampung Batik Laweyan', 'Hanya ±5 menit ke venue utama'] }, bookingStatus: { en: 'Nearby alternative · Independent booking', id: 'Alternatif sekitar · Pemesanan mandiri' }, mapUrl: 'https://www.google.com/maps/search/?api=1&query=Solia+Zigna+Kampung+Batik+Solo' },
      { id: 'hotel-harris-solo', name: 'HARRIS Hotel & Conventions Solo', image: `${hotelBase}/hotel-harris-solo.jpg`, tier: { en: '4-Star Business & Convention', id: 'Hotel Bisnis Bintang 4' }, distanceFromAlila: { en: '~4 mins east of Hotel Alila Solo (Purwosari)', id: '±4 menit ke arah timur Hotel Alila Solo (Purwosari)' }, address: 'Jl. Slamet Riyadi No. 464, Purwosari, Laweyan, Surakarta', summary: { en: 'Modern business hotel positioned directly along Slamet Riyadi Boulevard near Purwosari Station.', id: 'Hotel bisnis modern tepat di tepi Jl. Slamet Riyadi dekat Stasiun Purwosari dan Hotel Alila Solo.' }, highlights: { en: ['4 minutes to Hotel Alila Solo', 'Spacious business rooms & lounges'], id: ['±4 menit menuju Hotel Alila Solo', 'Kamar bisnis lapang dan nyaman'] }, bookingStatus: { en: 'Nearby alternative · Independent booking', id: 'Alternatif sekitar · Pemesanan mandiri' }, mapUrl: 'https://www.google.com/maps/search/?api=1&query=HARRIS+Hotel+Solo' },
      { id: 'hotel-barelo-solo', name: 'Barelo Solo', image: `${hotelBase}/hotel-barelo-solo.jpg`, tier: { en: '4-Star Modern City Hotel & Dining', id: 'Hotel Kota Modern & Restoran Bintang 4' }, distanceFromAlila: { en: '~4 mins east of Hotel Alila Solo (Purwosari)', id: '±4 menit ke arah timur Hotel Alila Solo (Purwosari)' }, address: 'Jl. Brigjen Slamet Riyadi No. 437, Sondakan, Laweyan, Surakarta', summary: { en: 'Modern city stay featuring the iconic BaReLo restaurant, bar, and Joglo-inspired lounge near Purwosari Station and Hotel Alila Solo.', id: 'Akomodasi kota modern dilengkapi BaReLo (Bar, Restaurant & Lounge) bernuansa Joglo di dekat Stasiun Purwosari dan Hotel Alila Solo.' }, highlights: { en: ['Minutes from Purwosari Station', 'Signature BaReLo dining & skyline lounge'], id: ['Dekat Stasiun Purwosari', 'BaReLo dining & lounge dengan panorama kota'] }, bookingStatus: { en: 'Nearby alternative · Independent booking', id: 'Alternatif sekitar · Pemesanan mandiri' }, mapUrl: 'https://www.google.com/maps/search/?api=1&query=BaReLo+Solo+Surakarta' },
      { id: 'hotel-novotel-solo', name: 'Novotel Solo', image: `${hotelBase}/hotel-novotel-solo.jpg`, tier: { en: '4-Star International Business Hotel', id: 'Hotel Bisnis Internasional Bintang 4' }, distanceFromAlila: { en: '~10 mins east of Hotel Alila Solo (Timuran)', id: '±10 menit ke arah timur Hotel Alila Solo (Timuran)' }, address: 'Jl. Slamet Riyadi No. 272, Timuran, Banjarsari, Surakarta', summary: { en: 'Established international-standard hotel featuring tropical garden courtyards near Mangkunegaran and Ngarsopuro.', id: 'Hotel standar internasional dengan taman tropis yang asri di dekat Pura Mangkunegaran dan koridor Ngarsopuro.' }, highlights: { en: ['Central Solo location', 'Tropical courtyard pool & fitness'], id: ['Lokasi strategis pusat kota', 'Kolam taman tropis & pusat kebugaran'] }, bookingStatus: { en: 'Nearby alternative · Independent booking', id: 'Alternatif sekitar · Pemesanan mandiri' }, mapUrl: 'https://www.google.com/maps/search/?api=1&query=Novotel+Solo' },
      { id: 'hotel-swiss-belhotel', name: 'Swiss-Belhotel Solo', image: `${hotelBase}/hotel-swiss-belhotel.jpg`, tier: { en: '4-Star Upscale City Hotel', id: 'Hotel Kota Bintang 4' }, distanceFromAlila: { en: '~12 mins northeast of Hotel Alila Solo (Gilingan)', id: '±12 menit ke arah timur laut Hotel Alila Solo (Gilingan)' }, address: 'Jl. Ahmad Yani No. 45, Gilingan, Banjarsari, Surakarta', summary: { en: 'Modern upscale hotel located close to Solo Balapan Railway Station and Masjid Raya Sheikh Zayed.', id: 'Hotel modern berkelas dekat Stasiun Solo Balapan dan Masjid Raya Sheikh Zayed.' }, highlights: { en: ['Near Solo Balapan Station', 'Easy toll-road & airport access'], id: ['Dekat Stasiun Solo Balapan', 'Akses mudah ke jalan tol & bandara'] }, bookingStatus: { en: 'Nearby alternative · Independent booking', id: 'Alternatif sekitar · Pemesanan mandiri' }, mapUrl: 'https://www.google.com/maps/search/?api=1&query=Swiss-Belhotel+Solo' },
    ],
    conferencePillars: [
      { badge: { en: '19th Edition', id: 'Edisi ke-19' }, title: { en: 'About IOMU 2027', id: 'Tentang IOMU 2027' }, description: { en: 'Indonesian Occupational Medicine Updates (IOMU) is an annual scientific conference and workshop platform dedicated to advancing occupational health practice and evidence-based clinical standards.', id: 'Indonesian Occupational Medicine Updates (IOMU) adalah konferensi ilmiah dan workshop tahunan untuk memajukan praktik kesehatan kerja serta standar klinis berbasis bukti.' } },
      { badge: { en: 'Hotel Alila Solo', id: 'Hotel Alila Solo' }, title: { en: 'Conference Overview', id: 'Gambaran Konferensi' }, description: { en: 'Hosted at Hotel Alila Solo on May 7–9, 2027, IOMU 2027 brings together occupational medicine specialists, clinicians, researchers, and workplace health practitioners.', id: 'Diselenggarakan di Hotel Alila Solo pada 7–9 Mei 2027, mempertemukan dokter spesialis okupasi, klinisi, peneliti, dan praktisi kesehatan kerja.' } },
      { badge: { en: 'Draft Theme Focus', id: 'Fokus Tema Draf' }, title: { en: 'Event Objectives', id: 'Tujuan Acara' }, description: { en: 'Guided by the draft theme "From Global Evidence to Local Impact", the forum explores resilient, healthy, and sustainable workforce strategies.', id: 'Mengusung tema draf "From Global Evidence to Local Impact", forum ini mengkaji strategi mewujudkan tenaga kerja yang sehat, tangguh, dan berkelanjutan.' } },
      { badge: { en: 'Cross-Sector Dialogue', id: 'Dialog Lintas Sektor' }, title: { en: 'Professional Networking', id: 'Jejaring Profesional' }, description: { en: 'Facilitating meaningful exchange among PERDOKI members, international delegates, academic institutions, and industry medical teams.', id: 'Memfasilitasi pertukaran gagasan antara anggota PERDOKI, delegasi internasional, akademisi, dan tim medis perusahaan.' } },
      { badge: { en: 'Evidence & Practice', id: 'Bukti & Praktik' }, title: { en: 'Scientific Knowledge Exchange', id: 'Pertukaran Ilmu Pengetahuan' }, description: { en: 'Curated plenary symposia, hands-on clinical workshops, and scientific presentations designed to translate global occupational medicine research into practice.', id: 'Simposium pleno terkurasi, workshop klinis langsung, serta presentasi ilmiah yang menerjemahkan riset global ke praktik tempat kerja.' } },
    ],
    pavilions: [
      { id: 'pavilion-scientific-conference', category: 'Scientific Conference', shortTitle: { en: 'Scientific Conference', id: 'Konferensi Ilmiah' }, tagline: { en: 'Plenary & Symposium Category', id: 'Kategori Pleno & Simposium' }, summary: { en: 'Information hub for keynote lectures, international symposia, and state-of-the-art updates in occupational medicine.', id: 'Pusat informasi kuliah kunci, simposium internasional, serta pembaruan terkini bidang kedokteran okupasi.' }, position: [-9.5, 0, -100], cameraFocusPos: [-2.2, 4.2, -91.5], cameraLookAt: [-9.5, 2.2, -100], accentStyle: 'tajug' },
      { id: 'pavilion-workshops', category: 'Workshops', shortTitle: { en: 'Workshops', id: 'Workshop' }, tagline: { en: 'Hands-On Clinical & Technical Tracks', id: 'Jalur Praktik Klinis & Teknis' }, summary: { en: 'Information hub for practical skill-building workshops covering workplace hazard assessment, fitness-for-work, and clinical ergonomics.', id: 'Pusat informasi workshop keterampilan praktis mencakup penilaian pajanan kerja, kelaikan kerja, dan ergonomi klinis.' }, position: [9.5, 0, -102], cameraFocusPos: [2.2, 4.2, -93.5], cameraLookAt: [9.5, 2.2, -102], accentStyle: 'studio' },
      { id: 'pavilion-scientific-presentations', category: 'Scientific Presentations', shortTitle: { en: 'Scientific Presentations', id: 'Presentasi Ilmiah' }, tagline: { en: 'Oral & E-Poster Research Forum', id: 'Forum Riset Oral & E-Poster' }, summary: { en: 'Information hub for abstract submissions, peer-reviewed research presentations, and clinical case discussions.', id: 'Pusat informasi pengajuan abstrak, presentasi penelitian ilmiah, serta diskusi kasus kedokteran okupasi.' }, position: [-9.0, 0, -116], cameraFocusPos: [-2.0, 4.0, -107.5], cameraLookAt: [-9.0, 2.2, -116], accentStyle: 'rotunda' },
      { id: 'pavilion-networking', category: 'Professional Networking', shortTitle: { en: 'Professional Networking', id: 'Jejaring Profesional' }, tagline: { en: 'Collaboration & Institutional Exchange', id: 'Kolaborasi & Pertukaran Institusi' }, summary: { en: 'Information hub for colleague meetups, organizational dialogues, and heritage cultural hospitality sessions.', id: 'Pusat informasi temu sejawat, dialog organisasi, dan keramahtamahan budaya Surakarta.' }, position: [9.0, 0, -118], cameraFocusPos: [2.0, 4.0, -109.5], cameraLookAt: [9.0, 2.2, -118], accentStyle: 'pendopo' },
    ],
    programs: [
      { id: 'prog-ws-1', title: { en: 'Workshop 1: Human-in-the-Loop AI in Occupational Medicine', id: 'Workshop 1: Human-in-the-Loop AI dalam Kedokteran Okupasi' }, category: 'Workshops', description: { en: 'Hands-on workshop exploring practical AI-assisted clinical decision making, occupational health analytics, and human oversight.', id: 'Workshop praktik langsung mengenai pemanfaatan AI berbasis kendali manusia dalam pengambilan keputusan klinis kedokteran okupasi.' }, date: { en: 'Friday, May 7, 2027', id: 'Jumat, 7 Mei 2027' }, time: { en: 'May 7, 2027 · Workshop Day', id: '7 Mei 2027 · Hari Workshop' }, speaker: { en: 'Workshop Faculty (TBA)', id: 'Instruktur Workshop (TBA)' }, room: 'Hotel Alila Solo', registrationAvailability: { en: 'Book via event.perdoki.or.id', id: 'Reservasi di event.perdoki.or.id' }, status: 'Confirmed Date' },
      { id: 'prog-ws-2', title: { en: 'Workshop 2: Advanced Health Impact Assessment (HIA)', id: 'Workshop 2: Penilaian Dampak Kesehatan (HIA) Lanjut' }, category: 'Workshops', description: { en: 'Practical methodologies for assessing industrial and environmental health impacts on workforce and surrounding communities.', id: 'Metodologi praktis penilaian dampak kesehatan industri dan lingkungan terhadap pekerja dan masyarakat.' }, date: { en: 'Friday, May 7, 2027', id: 'Jumat, 7 Mei 2027' }, time: { en: 'May 7, 2027 · Workshop Day', id: '7 Mei 2027 · Hari Workshop' }, speaker: { en: 'Workshop Faculty (TBA)', id: 'Instruktur Workshop (TBA)' }, room: 'Hotel Alila Solo', registrationAvailability: { en: 'Book via event.perdoki.or.id', id: 'Reservasi di event.perdoki.or.id' }, status: 'Confirmed Date' },
      { id: 'prog-ws-3', title: { en: 'Workshop 3: Fatigue Risk Management in High-Risk Industries', id: 'Workshop 3: Manajemen Risiko Kelelahan di Industri Berisiko Tinggi' }, category: 'Workshops', description: { en: 'Evidence-based fatigue risk mitigation, shift-work scheduling, and alertness management across mining, oil & gas, and transport.', id: 'Mitigasi risiko kelelahan berbasis bukti, pengaturan kerja shift, serta manajemen kewaspadaan di sektor pertambangan, migas, dan transportasi.' }, date: { en: 'Friday, May 7, 2027', id: 'Jumat, 7 Mei 2027' }, time: { en: 'May 7, 2027 · Workshop Day', id: '7 Mei 2027 · Hari Workshop' }, speaker: { en: 'Workshop Faculty (TBA)', id: 'Instruktur Workshop (TBA)' }, room: 'Hotel Alila Solo', registrationAvailability: { en: 'Book via event.perdoki.or.id', id: 'Reservasi di event.perdoki.or.id' }, status: 'Confirmed Date' },
      { id: 'prog-ws-4', title: { en: 'Workshop 4: Work-Related Musculoskeletal Disorders & Etiologic Reasoning (Etiognosis)', id: 'Workshop 4: Gangguan Muskuloskeletal Akibat Kerja & Penalaran Etiologis (Etiognosis)' }, category: 'Workshops', description: { en: 'Two core clinical skill tracks: practical assessment of work-related musculoskeletal disorders and structured etiologic reasoning (etiognosis) for occupational disease recognition.', id: 'Dua jalur keterampilan klinis inti: penilaian gangguan muskuloskeletal akibat kerja serta penalaran etiologis (etiognosis) untuk diagnosis penyakit akibat kerja.' }, date: { en: 'Friday, May 7, 2027', id: 'Jumat, 7 Mei 2027' }, time: { en: 'May 7, 2027 · Workshop Day', id: '7 Mei 2027 · Hari Workshop' }, speaker: { en: 'Workshop Faculty (TBA)', id: 'Instruktur Workshop (TBA)' }, room: 'Hotel Alila Solo', registrationAvailability: { en: 'Book via event.perdoki.or.id', id: 'Reservasi di event.perdoki.or.id' }, status: 'Confirmed Date' },
      { id: 'prog-sc-1', title: { en: 'Conference (Symposium): Plenary & Concurrent Symposia', id: 'Konferensi (Simposium): Pleno & Simposium Paralel' }, category: 'Scientific Conference', description: { en: 'Symposium sessions on fitness for work & rehabilitation, metabolic disease, psychosocial risks & mental health, occupational disease recognition, ergonomics, and occupational health across construction, transportation, logistics, agriculture, mining, oil & gas, and informal enterprises.', id: 'Simposium tentang kelaikan kerja & rehabilitasi, penyakit metabolik, risiko psikososial & kesehatan mental, pengenalan penyakit akibat kerja, ergonomi, serta kesehatan kerja sektor konstruksi, transportasi, logistik, pertanian, pertambangan, migas, dan sektor informal.' }, date: { en: 'Saturday–Sunday, May 8–9, 2027', id: 'Sabtu–Minggu, 8–9 Mei 2027' }, time: { en: 'May 8–9, 2027 · Symposium Days', id: '8–9 Mei 2027 · Hari Simposium' }, speaker: { en: 'ILO, ICOH, IOMSC & National Experts', id: 'Pakar ILO, ICOH, IOMSC & Nasional' }, room: 'Hotel Alila Solo', registrationAvailability: { en: 'Book via event.perdoki.or.id', id: 'Reservasi di event.perdoki.or.id' }, status: 'Confirmed Date' },
      { id: 'prog-sp-1', title: { en: 'Oral & Poster Presentations + Professional Networking', id: 'Presentasi Oral & Poster + Jejaring Profesional' }, category: 'Scientific Presentations', description: { en: 'Share your research through oral and poster presentations and connect with 500–600 occupational health professionals while earning SKP credits.', id: 'Presentasikan riset Anda melalui sesi oral dan poster, bangun jejaring bersama 500–600 peserta, serta raih satuan kredit profesi (SKP).' }, date: { en: 'May 7–9, 2027', id: '7–9 Mei 2027' }, time: { en: 'Conference Schedule', id: 'Selama Konferensi' }, speaker: { en: 'Submitting Authors & Delegates', id: 'Penulis Terpilih & Delegasi' }, room: 'Hotel Alila Solo', registrationAvailability: { en: 'Submission Details Coming Soon', id: 'Panduan Abstrak Segera Hadir' }, status: 'Coming Soon' },
    ],
    workshopsAccordion: [
      {
        id: 'ws-1',
        badge: { en: 'Workshop 1 · May 7, 2027', id: 'Workshop 1 · 7 Mei 2027' },
        title: { en: 'Human-in-the-Loop AI in Occupational Medicine', id: 'Human-in-the-Loop AI dalam Kedokteran Okupasi' },
        overview: {
          en: 'Explore the practical synergy between artificial intelligence and clinical judgment in occupational health. While AI offers powerful tools for data analysis, risk prediction, and administrative efficiency, human expertise remains essential for ethical, accurate, and worker-centered decisions. This session examines how occupational medicine professionals can actively oversee, validate, and guide AI applications to ensure safety, reliability, and clinical relevance in the workplace.',
          id: 'Jelajahi sinergi praktis antara kecerdasan buatan (AI) dan penilaian klinis dalam kesehatan kerja. Meskipun AI menawarkan perangkat kuat untuk analisis data, prediksi risiko, dan efisiensi administratif, keahlian manusia tetap esensial demi keputusan yang etis, akurat, dan berpusat pada pekerja. Sesi ini membahas bagaimana profesional kedokteran okupasi secara aktif mengawasi, memvalidasi, dan memandu penerapan AI guna memastikan keamanan, keandalan, serta relevansi klinis di tempat kerja.',
        },
        participantsWill: {
          en: [
            'Understand the core principles of the Human-in-the-Loop (HITL) framework in AI-assisted occupational medicine',
            'Identify practical AI applications in health surveillance, risk assessment, and clinical documentation',
            'Learn how to critically evaluate AI outputs, recognize algorithmic limitations, and mitigate automation bias',
            'Apply clinical oversight to ensure ethical governance, data privacy, and safe integration of AI tools',
            'Strengthen decision-making processes that combine technological efficiency with human medical expertise',
          ],
          id: [
            'Memahami prinsip inti kerangka kerja Human-in-the-Loop (HITL) dalam kedokteran okupasi berbantuan AI',
            'Mengidentifikasi aplikasi praktis AI dalam surveilans kesehatan, penilaian risiko, dan dokumentasi klinis',
            'Mempelajari cara mengevaluasi keluaran AI secara kritis, mengenali keterbatasan algoritmik, serta memitigasi bias otomatisasi',
            'Menerapkan pengawasan klinis untuk memastikan tata kelola etis, privasi data, dan integrasi perangkat AI yang aman',
            'Memperkuat proses pengambilan keputusan yang memadukan efisiensi teknologi dengan keahlian medis manusia',
          ],
        },
        registerUrl: 'https://event.perdoki.or.id/events/show/a388a715-d7c6-40bc-8418-f45ab444d3b3',
        ctaLabel: { en: 'Register Conference + Workshop 1', id: 'Daftar Konferensi + Workshop 1' },
      },
      {
        id: 'ws-2',
        badge: { en: 'Workshop 2 · May 7, 2027', id: 'Workshop 2 · 7 Mei 2027' },
        title: { en: 'Advanced Health Impact Assessment', id: 'Penilaian Dampak Kesehatan (HIA) Lanjut' },
        overview: {
          en: 'Take your Health Impact Assessment (HIA) skills to the next level by diving into complex industrial, environmental, and community health scenarios. Moving beyond foundational concepts, this advanced workshop equips participants with rigorous methodologies to quantify, evaluate, and mitigate the health impacts of large-scale projects, industrial operations, and policy changes on both workers and surrounding populations.',
          id: 'Tingkatkan kompetensi Penilaian Dampak Kesehatan (HIA) Anda melalui studi skenario kompleks di bidang industri, lingkungan, dan kesehatan masyarakat. Melampaui konsep dasar, workshop tingkat lanjut ini membekali peserta dengan metodologi terukur untuk mengkuantifikasi, mengevaluasi, dan memitigasi dampak kesehatan dari proyek berskala besar, operasi industri, maupun perubahan kebijakan terhadap pekerja dan masyarakat sekitar.',
        },
        participantsWill: {
          en: [
            'Deepen their understanding of advanced quantitative and qualitative methodologies in HIA',
            'Evaluate complex, multi-factorial environmental and occupational exposures in industrial settings',
            'Learn how to integrate epidemiological data and exposure modeling into impact predictions',
            'Formulate defensible, evidence-based mitigation and monitoring plans for stakeholders',
            'Strengthen their role in advising policymakers and corporate leaders on sustainable development',
          ],
          id: [
            'Memperdalam pemahaman mengenai metodologi kuantitatif dan kualitatif tingkat lanjut dalam HIA',
            'Mengevaluasi pajanan lingkungan dan okupasi yang kompleks serta multifaktorial di lingkungan industri',
            'Mempelajari cara mengintegrasikan data epidemiologi dan pemodelan pajanan ke dalam prediksi dampak',
            'Merumuskan rencana mitigasi dan pemantauan berbasis bukti yang dapat dipertanggungjawabkan bagi pemangku kepentingan',
            'Memperkuat peran dalam memberikan saran kepada pembuat kebijakan dan pimpinan perusahaan terkait pembangunan berkelanjutan',
          ],
        },
        registerUrl: 'https://event.perdoki.or.id/events/show/a38917cd-7155-4bc8-9916-9668d224d5dc',
        ctaLabel: { en: 'Register Conference + Workshop 2', id: 'Daftar Konferensi + Workshop 2' },
      },
      {
        id: 'ws-3',
        badge: { en: 'Workshop 3 · May 7, 2027', id: 'Workshop 3 · 7 Mei 2027' },
        title: { en: 'Fatigue Risk Management', id: 'Manajemen Risiko Kelelahan (Fatigue Risk Management)' },
        overview: {
          en: 'Address one of the most pervasive yet often overlooked safety and health hazards in modern industries. This workshop provides a comprehensive, practical guide to implementing an effective Fatigue Risk Management System (FRMS). From understanding circadian physiology and shift-work stressors to deploying validated screening tools and operational controls, participants will learn how to protect worker alertness, prevent workplace accidents, and sustain long-term well-being.',
          id: 'Atasi salah satu bahaya keselamatan dan kesehatan kerja yang paling umum namun kerap terabaikan di industri modern. Workshop ini menyajikan panduan komprehensif dan praktis untuk menerapkan Sistem Manajemen Risiko Kelelahan (FRMS) yang efektif. Mulai dari pemahaman fisiologi sirkadian dan stresor kerja shift hingga penerapan alat skrining tervalidasi dan pengendalian operasional, peserta akan mempelajari cara menjaga kewaspadaan pekerja, mencegah kecelakaan kerja, dan mendukung kesejahteraan jangka panjang.',
        },
        participantsWill: {
          en: [
            'Understand the physiological and psychosocial mechanisms of work-related fatigue and circadian disruption',
            'Identify high-risk work schedules, shift patterns, and operational factors contributing to fatigue',
            'Learn how to assess and monitor worker fatigue using validated screening and measurement tools',
            'Design and implement a structured Fatigue Risk Management System (FRMS) tailored to workplace needs',
            'Develop practical administrative and engineering interventions to optimize recovery and workplace safety',
          ],
          id: [
            'Memahami mekanisme fisiologis dan psikososial kelelahan akibat kerja serta gangguan ritme sirkadian',
            'Mengidentifikasi jadwal kerja berisiko tinggi, pola shift, dan faktor operasional pemicu kelelahan',
            'Mempelajari cara menilai dan memantau kelelahan pekerja menggunakan alat skrining dan pengukuran tervalidasi',
            'Merancang dan menerapkan Sistem Manajemen Risiko Kelelahan (FRMS) terstruktur sesuai kebutuhan tempat kerja',
            'Mengembangkan intervensi administratif dan rekayasa praktis untuk mengoptimalkan pemulihan dan keselamatan kerja',
          ],
        },
        registerUrl: 'https://event.perdoki.or.id/events/show/a3892099-b7bd-43fe-ba1f-205cfc478195',
        ctaLabel: { en: 'Register Conference + Workshop 3', id: 'Daftar Konferensi + Workshop 3' },
      },
      {
        id: 'ws-4',
        badge: { en: 'Workshop 4 · May 7, 2027', id: 'Workshop 4 · 7 Mei 2027' },
        title: { en: 'Work-Related Musculoskeletal Disorders', id: 'Gangguan Muskuloskeletal Akibat Kerja (WRMSDs)' },
        overview: {
          en: 'Gain hands-on strategies for the prevention, assessment, and clinical management of Work-Related Musculoskeletal Disorders (WRMSDs). Focusing on both manual handling environments and evolving workstation demands, this session bridges ergonomic risk assessment with clinical evaluation—helping practitioners identify biomechanical hazards early, manage affected workers effectively, and guide successful return-to-work programs.',
          id: 'Dapatkan strategi praktis untuk pencegahan, penilaian, dan tata laksana klinis Gangguan Muskuloskeletal Akibat Kerja (WRMSDs). Berfokus pada lingkungan kerja manual maupun tuntutan stasiun kerja yang berkembang, sesi ini menjembatani penilaian risiko ergonomi dengan evaluasi klinis—membantu praktisi mengenali bahaya biomekanik sejak dini, menangani pekerja secara efektif, dan memandu program kembali bekerja yang sukses.',
        },
        participantsWill: {
          en: [
            'Understand the pathophysiology and occupational risk factors of common WRMSDs across industries',
            'Apply practical ergonomic assessment tools to identify biomechanical and postural hazards',
            'Improve clinical evaluation, early detection, and evidence-based management of musculoskeletal injuries',
            'Design targeted workplace modifications and engineering controls based on hierarchy of controls principles',
            'Formulate effective fitness-for-work and return-to-work plans for workers recovering from WRMSDs',
          ],
          id: [
            'Memahami patofisiologi dan faktor risiko okupasi WRMSDs yang umum di berbagai sektor industri',
            'Menerapkan instrumen penilaian ergonomi praktis untuk mengidentifikasi bahaya biomekanik dan postur kerja',
            'Meningkatkan evaluasi klinis, deteksi dini, dan tata laksana berbasis bukti cedera muskuloskeletal',
            'Merancang modifikasi tempat kerja dan pengendalian rekayasa tepat sasaran berdasarkan prinsip hierarki pengendalian',
            'Menyusun rencana kelaikan kerja (fitness-for-work) dan kembali bekerja (return-to-work) yang efektif bagi pekerja dalam pemulihan WRMSDs',
          ],
        },
        registerUrl: 'https://event.perdoki.or.id/events/show/a38922b7-2cbf-4d21-b511-17bf1ebe86d5',
        ctaLabel: { en: 'Register Conference + Workshop 4', id: 'Daftar Konferensi + Workshop 4' },
      },
      {
        id: 'ws-5',
        badge: { en: 'Workshop 5 · May 7, 2027 · Sp.Ok Only', id: 'Workshop 5 · 7 Mei 2027 · Khusus Sp.Ok' },
        title: { en: 'Etiologic Reasoning: Cognitive Bias and Noise (Sp.Ok only)', id: 'Penalaran Etiologis: Bias Kognitif dan Noise (Khusus Sp.Ok)' },
        overview: {
          en: 'Sharpen your diagnostic and medicolegal rigor in determining occupational disease causation. Exclusively designed for Occupational Medicine Specialists (Sp.Ok), this intensive workshop explores how cognitive biases and decision-making "noise" affect clinical judgment during etiologic assessments. Through structured case discussions, participants will learn strategies to minimize subjectivity, enhance inter-rater consistency, and produce objective, scientifically defensible causation analyses.',
          id: 'Pertajam ketajaman diagnostik dan medikolegal Anda dalam menentukan kausalitas penyakit akibat kerja. Dirancang khusus bagi Dokter Spesialis Kedokteran Okupasi (Sp.Ok), workshop intensif ini mengkaji bagaimana bias kognitif dan "noise" dalam pengambilan keputusan memengaruhi penilaian klinis selama evaluasi etiologis. Melalui diskusi kasus terstruktur, peserta akan mempelajari strategi meminimalkan subjektivitas, meningkatkan konsistensi antar-penilai, dan menyusun analisis kausalitas yang objektif serta kuat secara ilmiah.',
        },
        participantsWill: {
          en: [
            'Understand the principles of etiologic reasoning and evidence-based causation analysis in occupational medicine',
            'Identify common cognitive biases (such as anchoring, confirmation, and availability bias) in clinical diagnosis',
            'Recognize sources of "noise" and unwarranted variability in occupational disease determinations',
            'Apply structured, de-biasing frameworks to improve objectivity and diagnostic accuracy',
            'Strengthen the consistency, defensibility, and scientific rigor of occupational disease evaluations and reports',
          ],
          id: [
            'Memahami prinsip penalaran etiologis dan analisis kausalitas berbasis bukti dalam kedokteran okupasi',
            'Mengidentifikasi bias kognitif yang umum terjadi (seperti anchoring, confirmation, dan availability bias) dalam diagnosis klinis',
            'Mengenali sumber "noise" dan variabilitas yang tidak semestinya dalam penetapan penyakit akibat kerja',
            'Menerapkan kerangka de-biasing terstruktur untuk meningkatkan objektivitas dan akurasi diagnostik',
            'Memperkuat konsistensi, kekuatan argumen, dan ketepatan ilmiah dalam evaluasi serta laporan penyakit akibat kerja',
          ],
        },
        registerUrl: 'https://event.perdoki.or.id/events/show/a3893356-2acc-49e4-bbf2-42da34e8b09d',
        ctaLabel: { en: 'Register Conference + Workshop 5 (Sp.Ok Only)', id: 'Daftar Konferensi + Workshop 5 (Khusus Sp.Ok)' },
      },
    ],
    gallerySpeakers: [
      ...CONFERENCE_SPEAKERS.slice(0, 4),
      ...WORKSHOP_SPEAKERS.slice(0, 2),
    ].map((sp, i) => ({
      ...sp,
      position: GALLERY_COORDS[i],
      cameraFocusPos: [GALLERY_COORDS[i][0] < 0 ? -3.5 : 3.5, 3.2, GALLERY_COORDS[i][2] + 6],
      cameraLookAt: [GALLERY_COORDS[i][0], 2.3, GALLERY_COORDS[i][2]],
    })),
    workshopSpeakers: WORKSHOP_SPEAKERS,
    conferenceSpeakers: CONFERENCE_SPEAKERS,
    agendaDays: [
      { id: 'day-1', label: { en: 'Day 1 · Workshop', id: 'Hari 1 · Workshop' }, fullDate: { en: 'Friday, May 7, 2027', id: 'Jumat, 7 Mei 2027' }, headline: { en: 'Day 1 — Friday, May 7, 2027: Five Hands-On Workshops', id: 'Hari 1 — Jumat, 7 Mei 2027: Lima Workshop Praktik Langsung' }, summary: { en: 'Five hands-on workshops at Alila Solo: (1) Human-in-the-loop AI in occupational medicine, (2) Advanced health impact assessment, (3) Fatigue risk management in high-risk industries, (4) Work-related musculoskeletal disorders, and (5) Etiologic reasoning (etiognosis).', id: 'Lima workshop praktik langsung di Alila Solo: (1) Human-in-the-loop AI dalam kedokteran okupasi, (2) Health Impact Assessment lanjut, (3) Manajemen risiko kelelahan di industri berisiko tinggi, (4) Gangguan muskuloskeletal akibat kerja, dan (5) Penalaran etiologis (etiognosis).' }, status: 'Workshop Day', worldPosition: [-5.5, 0, -176], session: { id: 'day1-tba-1', timeRange: { en: 'May 7, 2027 · Workshop Tracks', id: '7 Mei 2027 · Jalur Workshop' }, category: { en: 'Hands-On Workshops', id: 'Workshop Praktik' }, title: { en: '5 Concurrent Occupational Medicine Workshops', id: '5 Workshop Kedokteran Okupasi' }, speaker: { en: '10 Workshop Faculty', id: '10 Instruktur Workshop' }, room: 'Hotel Alila Solo', description: { en: '1. Human-in-the-loop AI in occupational medicine · 2. Advanced health impact assessment · 3. Fatigue risk management in high-risk industries · 4. Work-related musculoskeletal disorders · 5. Etiologic reasoning (etiognosis). Detailed room & hour schedule to follow.', id: '1. Human-in-the-loop AI dalam kedokteran okupasi · 2. Penilaian dampak kesehatan (HIA) lanjut · 3. Manajemen risiko kelelahan di industri berisiko tinggi · 4. Gangguan muskuloskeletal akibat kerja · 5. Penalaran etiologis (etiognosis). Jadwal jam dan ruang rinci menyusul.' } } },
      { id: 'day-2', label: { en: 'Day 2 · Conference', id: 'Hari 2 · Konferensi' }, fullDate: { en: 'Saturday, May 8, 2027', id: 'Sabtu, 8 Mei 2027' }, headline: { en: 'Day 2 — Saturday, May 8, 2027: Conference & Symposium', id: 'Hari 2 — Sabtu, 8 Mei 2027: Konferensi & Simposium' }, summary: { en: 'Opening ceremony, plenary lectures with ILO, ICOH, and IOMSC experts, concurrent symposium sessions, and oral/poster presentations at Hotel Alila Solo.', id: 'Upacara pembukaan, kuliah pleno bersama pakar ILO, ICOH, dan IOMSC, simposium paralel, serta presentasi oral/poster di Hotel Alila Solo.' }, status: 'Conference Day 1', worldPosition: [0, 0, -184], session: { id: 'day2-tba-1', timeRange: { en: 'May 8, 2027 · Symposium Day 1', id: '8 Mei 2027 · Hari Simposium 1' }, category: { en: 'Plenary & Symposium', id: 'Pleno & Simposium' }, title: { en: 'Plenary Lectures, Symposia & Oral/Poster Presentations', id: 'Kuliah Pleno, Simposium & Presentasi Ilmiah' }, speaker: { en: 'International & National Faculty', id: 'Pakar Internasional & Nasional' }, room: 'Grand Ballroom, Hotel Alila Solo', description: { en: 'Topics cover occupational health systems, fitness for work & rehabilitation, metabolic disease, psychosocial risks & mental health, and occupational disease recognition across diverse industries.', id: 'Topik meliputi sistem kesehatan kerja, kelaikan kerja & rehabilitasi, penyakit metabolik, risiko psikososial & kesehatan mental, serta pengenalan penyakit akibat kerja.' } } },
      { id: 'day-3', label: { en: 'Day 3 · Conference', id: 'Hari 3 · Konferensi' }, fullDate: { en: 'Sunday, May 9, 2027', id: 'Minggu, 9 Mei 2027' }, headline: { en: 'Day 3 — Sunday, May 9, 2027: Conference & Closing', id: 'Hari 3 — Minggu, 9 Mei 2027: Konferensi & Penutupan' }, summary: { en: 'Parallel symposia across construction, transportation, logistics, agriculture, mining, oil & gas, and informal enterprises, policy dialogue, and closing ceremony.', id: 'Simposium paralel sektor konstruksi, transportasi, logistik, pertanian, pertambangan, migas, dan sektor informal, dialog kebijakan, serta penutupan acara.' }, status: 'Conference Day 2', worldPosition: [5.5, 0, -192], session: { id: 'day3-tba-1', timeRange: { en: 'May 9, 2027 · Symposium Day 2', id: '9 Mei 2027 · Hari Simposium 2' }, category: { en: 'Symposium & Closing', id: 'Simposium & Penutupan' }, title: { en: 'Industry-Specific Symposia, Awards & Closing', id: 'Simposium Lintas Sektor, Penghargaan & Penutupan' }, speaker: { en: 'Symposium Faculty & Organizing Committee', id: 'Pembicara Simposium & Panitia' }, room: 'Grand Ballroom, Hotel Alila Solo', description: { en: 'Industry-focused sessions, scientific presentation awards, and closing remarks for IOMU XIX at Hotel Alila Solo.', id: 'Sesi khusus sektor industri, penghargaan presentasi ilmiah, dan penutupan resmi IOMU XIX di Hotel Alila Solo.' } } },
    ],
  };

  const state = {
    lang: 'en',
    scrollProgress: 0,
    activeChapterIndex: 1,
    activeDayId: 'day-1',
    activeProgramFilter: 'All',
    activeWorkshopId: 'ws-1',
    speakerSearch: '',
    expandedSessionId: 'day1-tba-1',
    selectedItem: null,
    mobileMenuOpen: false,
    liteMode: false,
    prefersReducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    videoReady: false,
  };

  function L(val) {
    if (val && typeof val === 'object' && ('en' in val || 'id' in val)) {
      return val[state.lang] || val.en || val.id;
    }
    return val;
  }

  function t(key) {
    return (I18N[state.lang] && I18N[state.lang][key]) || I18N.en[key] || key;
  }

  // ===================================================================
  // SCROLL-DRIVEN VIDEO BACKGROUND ENGINE (WebP Frame Sequence + MP4 Fallback)
  // CORS-safe for file:// (uses Image() and <video>, zero fetch() calls)
  // ===================================================================
  const VIDEO_SCRUB_CONFIG = {
    frameBase: isFileProtocol ? './public/assets/brand/frames' : './assets/brand/frames',
    framePattern: (index) => `frame_${String(index).padStart(4, '0')}.webp`,
    // Total frames produced by ffmpeg (update after running extraction command)
    frameCount: 160,
    preloadStep: 5, // Preload frame 1 + every 5th frame first for instant scroll response
    smoothing: 0.12, // Inertia factor for smooth frame interpolation
    crossfadeEnd: 0.05, // #iomu-home-photo-bg fades from opacity 1 -> 0 across scroll 0..0.05
    maxDprMobile: 1.25,
    maxDprDesktop: 1.5,
  };

  // Interactive 2D waypoints aligned to scrollProgress (0..1).
  // Adjust `x` (%), `y` (%), `start`, `end`, and `focusProgress` to match the real objects in your video.
  const VIDEO_HOTSPOTS = [
    { id: 'gapura-gladag',           start: 0.12, end: 0.24, x: 50, y: 60, focusProgress: 0.17, kind: 'landmark' },
    { id: 'tugu-jam-pasar-gede',     start: 0.21, end: 0.34, x: 26, y: 46, focusProgress: 0.27, kind: 'landmark' },
    { id: 'keraton-surakarta',       start: 0.31, end: 0.44, x: 70, y: 52, focusProgress: 0.37, kind: 'landmark' },
    { id: 'panggung-sangga-buwana',  start: 0.40, end: 0.53, x: 74, y: 38, focusProgress: 0.46, kind: 'landmark' },
    { id: 'pendopo-mangkunegaran',   start: 0.49, end: 0.62, x: 30, y: 54, focusProgress: 0.55, kind: 'landmark' },
    { id: 'masjid-raya-sheikh-zayed',start: 0.60, end: 0.74, x: 28, y: 44, focusProgress: 0.67, kind: 'landmark' },
    { id: 'tugu-pamandengan',        start: 0.69, end: 0.81, x: 68, y: 48, focusProgress: 0.75, kind: 'landmark' },
    { id: 'alila-solo',              start: 0.75, end: 0.88, x: 52, y: 42, focusProgress: 0.82, kind: 'hotel' },
  ].map((wp) => {
    const data = wp.kind === 'hotel'
      ? EVENT_DATA.mainHotel
      : EVENT_DATA.landmarks.find((l) => l.id === wp.id);
    return {
      ...wp,
      label: data ? (data.name || wp.id) : wp.id,
      sublabel: data ? (data.sublabel || (wp.kind === 'hotel' ? 'Venue' : 'Landmark')) : '',
      payload: data ? { kind: wp.kind, data } : null,
    };
  }).filter((wp) => wp.payload !== null);

  const videoScrubRuntime = {
    hotspots: [],
    rafId: null,
    running: false,
    cleanup: null,
  };

  function scrollToVideoProgress(progress) {
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const targetY = Math.max(0, Math.min(1, progress)) * maxScroll;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  }

  function buildVideoHotspots() {
    const hsLayer = document.getElementById('iomu-hotspots-layer');
    if (!hsLayer) return;
    hsLayer.innerHTML = '';
    videoScrubRuntime.hotspots = [];

    VIDEO_HOTSPOTS.forEach((wp) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.dataset.videoHotspot = wp.id;
      btn.style.cssText = `position:absolute;left:${wp.x}%;top:${wp.y}%;transform:translate(-50%,-50%);opacity:0;pointer-events:none;transition:opacity 0.28s ease,transform 0.25s ease;`;
      btn.className = 'group inline-flex items-center gap-1.5 rounded-full border border-kawung-gold/80 bg-keraton/86 px-3 py-1.5 text-[11px] font-bold text-ivory shadow-keraton backdrop-blur-md hover:bg-kawung-gold hover:text-keraton';
      btn.innerHTML = `<span class="inline-block h-2 w-2 rounded-full bg-kawung-gold group-hover:bg-keraton"></span><span>${wp.label}</span>`;
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        selectItem(wp.payload);
      });
      hsLayer.appendChild(btn);
      videoScrubRuntime.hotspots.push({ ...wp, el: btn });
    });
  }

  function updateVideoHotspots(progress) {
    const hidden = state.liteMode || state.prefersReducedMotion || Boolean(state.selectedItem);
    videoScrubRuntime.hotspots.forEach((hs) => {
      if (!hs.el) return;
      if (hidden || progress < hs.start || progress > hs.end) {
        hs.el.style.opacity = '0';
        hs.el.style.pointerEvents = 'none';
        return;
      }
      const span = Math.max(0.01, hs.end - hs.start);
      const edge = Math.min(0.03, span * 0.28);
      const fadeIn = Math.min(1, (progress - hs.start) / edge);
      const fadeOut = Math.min(1, (hs.end - progress) / edge);
      const op = Math.max(0, Math.min(1, Math.min(fadeIn, fadeOut)));
      hs.el.style.opacity = op.toFixed(3);
      hs.el.style.pointerEvents = op > 0.2 ? 'auto' : 'none';
    });
  }

  function drawCoverMedia(ctx, media, cw, ch) {
    const mw = media.naturalWidth || media.videoWidth || 0;
    const mh = media.naturalHeight || media.videoHeight || 0;
    if (!mw || !mh || !cw || !ch) return false;
    const scale = Math.max(cw / mw, ch / mh);
    const dw = mw * scale;
    const dh = mh * scale;
    const dx = (cw - dw) * 0.5;
    const dy = (ch - dh) * 0.5;
    ctx.drawImage(media, dx, dy, dw, dh);
    return true;
  }

  function stopVideoScrubLoop() {
    videoScrubRuntime.running = false;
    if (videoScrubRuntime.rafId !== null) {
      cancelAnimationFrame(videoScrubRuntime.rafId);
      videoScrubRuntime.rafId = null;
    }
    if (typeof videoScrubRuntime.cleanup === 'function') {
      videoScrubRuntime.cleanup();
      videoScrubRuntime.cleanup = null;
    }
  }

  function initVideoScrubWorld() {
    stopVideoScrubLoop();
    const canvas = document.getElementById('iomu-video-scrub-canvas');
    const heroBg = document.getElementById('iomu-home-photo-bg');
    if (!canvas) {
      showFallbackBackdrop(true);
      return;
    }

    if (state.liteMode || state.prefersReducedMotion) {
      state.videoReady = false;
      showFallbackBackdrop(true);
      return;
    }

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) {
      showFallbackBackdrop(true);
      return;
    }

    buildVideoHotspots();

    const frameCount = Math.max(1, VIDEO_SCRUB_CONFIG.frameCount);
    const frames = new Array(frameCount);
    const loadedFlags = new Array(frameCount).fill(false);
    let mode = 'probing'; // 'frames' | 'mp4-fallback'
    let fallbackVideo = null;
    let lastDrawnIndex = -1;
    let currentFrame = 0;
    let pointerX = 0;
    let pointerY = 0;
    let smoothPx = 0;
    let smoothPy = 0;
    let lastMp4Seek = -1;
    let cssW = window.innerWidth || 1280;
    let cssH = window.innerHeight || 720;

    function resizeCanvas() {
      cssW = window.innerWidth || 1280;
      cssH = window.innerHeight || 720;
      const isMobile = cssW < 768;
      const maxDpr = isMobile ? VIDEO_SCRUB_CONFIG.maxDprMobile : VIDEO_SCRUB_CONFIG.maxDprDesktop;
      const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
      canvas.width = Math.round(cssW * dpr);
      canvas.height = Math.round(cssH * dpr);
      canvas.style.width = `${cssW}px`;
      canvas.style.height = `${cssH}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      lastDrawnIndex = -1;
    }

    function loadSingleFrame(idx) {
      if (idx < 0 || idx >= frameCount || frames[idx]) return;
      const img = new Image();
      img.decoding = 'async';
      img.onload = () => {
        loadedFlags[idx] = true;
        if (idx === 0 && mode === 'probing') {
          mode = 'frames';
          state.videoReady = true;
          showFallbackBackdrop(false);
          startProgressivePreload();
        }
        if (Math.abs(idx - Math.round(currentFrame)) <= 1) {
          lastDrawnIndex = -1;
        }
      };
      img.onerror = () => {
        if (idx === 0 && mode === 'probing') {
          activateMp4Fallback();
        }
      };
      img.src = `${VIDEO_SCRUB_CONFIG.frameBase}/${VIDEO_SCRUB_CONFIG.framePattern(idx + 1)}`;
      frames[idx] = img;
    }

    function startProgressivePreload() {
      const step = Math.max(1, VIDEO_SCRUB_CONFIG.preloadStep);
      // Priority pass: every Nth frame so initial scrubbing responds immediately
      for (let i = 0; i < frameCount; i += step) loadSingleFrame(i);
      // Background pass: fill remaining frames gently without stalling initial paint
      let nextIdx = 1;
      const loadRest = () => {
        if (mode !== 'frames' || !videoScrubRuntime.running) return;
        let count = 0;
        while (nextIdx < frameCount && count < 4) {
          if (!frames[nextIdx]) {
            loadSingleFrame(nextIdx);
            count += 1;
          }
          nextIdx += 1;
        }
        if (nextIdx < frameCount) {
          setTimeout(loadRest, 90);
        }
      };
      setTimeout(loadRest, 180);
    }

    function getNearestLoadedFrame(targetIdx) {
      if (loadedFlags[targetIdx] && frames[targetIdx].complete && frames[targetIdx].naturalWidth > 0) {
        return { img: frames[targetIdx], idx: targetIdx };
      }
      for (let offset = 1; offset < frameCount; offset += 1) {
        const down = targetIdx - offset;
        if (down >= 0 && loadedFlags[down] && frames[down].complete && frames[down].naturalWidth > 0) {
          return { img: frames[down], idx: down };
        }
        const up = targetIdx + offset;
        if (up < frameCount && loadedFlags[up] && frames[up].complete && frames[up].naturalWidth > 0) {
          return { img: frames[up], idx: up };
        }
      }
      return null;
    }

    function activateMp4Fallback() {
      if (mode === 'mp4-fallback') return;
      mode = 'mp4-fallback';
      const existing = document.getElementById('iomu-scrub-fallback-video');
      fallbackVideo = existing || document.createElement('video');
      if (!existing) {
        fallbackVideo.id = 'iomu-scrub-fallback-video';
        fallbackVideo.src = ASSETS.lawuTransitionVideo;
        fallbackVideo.muted = true;
        fallbackVideo.playsInline = true;
        fallbackVideo.preload = 'auto';
        fallbackVideo.setAttribute('playsinline', '');
        fallbackVideo.setAttribute('muted', '');
        fallbackVideo.style.cssText = 'position:fixed;inset:0;z-index:0;width:100%;height:100%;object-fit:cover;object-position:center;pointer-events:none;will-change:transform;transform-origin:center;background:#14302B;';
        // Insert directly before the vignette layer for hardware-accelerated compositing
        const vignette = document.getElementById('iomu-video-vignette');
        if (vignette && vignette.parentElement) {
          vignette.parentElement.insertBefore(fallbackVideo, vignette);
        } else {
          document.body.appendChild(fallbackVideo);
        }
      }
      // Hide 2D canvas so browser composites decoded video frames directly on GPU
      canvas.style.display = 'none';
      fallbackVideo.style.display = 'block';
      if (fallbackVideo.readyState >= 1) {
        fallbackVideo.pause();
        state.videoReady = true;
        showFallbackBackdrop(false);
        const initT = Math.max(0, Math.min(1, state.scrollProgress || 0)) * Math.max(0.01, fallbackVideo.duration - 0.04);
        if (!fallbackVideo.seeking) fallbackVideo.currentTime = initT;
      } else {
        fallbackVideo.addEventListener('loadedmetadata', () => {
          fallbackVideo.pause();
          state.videoReady = true;
          showFallbackBackdrop(false);
          const initT = Math.max(0, Math.min(1, state.scrollProgress || 0)) * Math.max(0.01, fallbackVideo.duration - 0.04);
          fallbackVideo.currentTime = initT;
        }, { once: true });
        fallbackVideo.addEventListener('error', () => {
          console.warn('Video scrub fallback unavailable; showing 2D Kawung backdrop.');
          fallbackVideo.style.display = 'none';
          state.videoReady = false;
          showFallbackBackdrop(true);
        }, { once: true });
      }
    }

    const onPointerMove = (e) => {
      if (e.pointerType === 'touch') return;
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      pointerX = (e.clientX / w - 0.5) * 2;
      pointerY = (e.clientY / h - 0.5) * 2;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    videoScrubRuntime.running = true;
    videoScrubRuntime.cleanup = () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('pointermove', onPointerMove);
    };

    // Kick off frame 0 probe (auto-upgrades to frames/ or falls back to MP4 video scrub)
    loadSingleFrame(0);
    state.videoReady = true;
    showFallbackBackdrop(false);

    let smoothProgress = Math.max(0, Math.min(1, state.scrollProgress || 0));

    function animate() {
      if (!videoScrubRuntime.running) return;
      videoScrubRuntime.rafId = requestAnimationFrame(animate);

      // Read scroll position directly each frame for zero-lag response
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const rawP = Math.max(0, Math.min(1, (window.scrollY || window.pageYOffset || 0) / maxScroll));
      state.scrollProgress = rawP;
      smoothProgress += (rawP - smoothProgress) * 0.1;

      // Crossfade #iomu-home-photo-bg cleanly over scrollProgress 0..crossfadeEnd
      if (heroBg) {
        const fade = Math.max(0, Math.min(1, 1 - rawP / VIDEO_SCRUB_CONFIG.crossfadeEnd));
        heroBg.style.opacity = fade.toFixed(3);
        heroBg.style.visibility = fade <= 0.01 ? 'hidden' : 'visible';
      }

      // Smooth cursor parallax transform on active visual layer
      const activeVisual = mode === 'mp4-fallback' && fallbackVideo ? fallbackVideo : canvas;
      if (!state.prefersReducedMotion) {
        smoothPx += (pointerX - smoothPx) * 0.08;
        smoothPy += (pointerY - smoothPy) * 0.08;
        const tx = (-smoothPx * 14).toFixed(2);
        const ty = (-smoothPy * 10).toFixed(2);
        activeVisual.style.transform = `scale(1.06) translate3d(${tx}px, ${ty}px, 0)`;
      } else {
        activeVisual.style.transform = 'none';
      }

      if (mode === 'frames') {
        const targetFrame = smoothProgress * (frameCount - 1);
        const targetIdx = Math.max(0, Math.min(frameCount - 1, Math.round(targetFrame)));
        const nearest = getNearestLoadedFrame(targetIdx);
        if (nearest && nearest.idx !== lastDrawnIndex) {
          if (drawCoverMedia(ctx, nearest.img, cssW, cssH)) {
            lastDrawnIndex = nearest.idx;
          }
        }
      } else if (mode === 'mp4-fallback' && fallbackVideo && fallbackVideo.duration > 0) {
        const dur = Math.max(0.01, fallbackVideo.duration - 0.04);
        const targetTime = smoothProgress * dur;
        const diff = targetTime - fallbackVideo.currentTime;

        if (diff > 0.03 && diff < 2.2) {
          // Sequential forward playback matches H.264 decoder smoothly (no seek stutter)
          const rate = Math.max(0.35, Math.min(4.0, diff * 4.5));
          if (Math.abs(fallbackVideo.playbackRate - rate) > 0.08) {
            fallbackVideo.playbackRate = rate;
          }
          if (fallbackVideo.paused) {
            const playP = fallbackVideo.play();
            if (playP && typeof playP.catch === 'function') playP.catch(() => {});
          }
        } else if (Math.abs(diff) <= 0.03) {
          if (!fallbackVideo.paused) fallbackVideo.pause();
        } else {
          // Backward scroll or large jump: pause & single in-flight seek
          if (!fallbackVideo.paused) fallbackVideo.pause();
          if (!fallbackVideo.seeking && Math.abs(targetTime - lastMp4Seek) > 0.04) {
            fallbackVideo.currentTime = targetTime;
            lastMp4Seek = targetTime;
          }
        }
      }

      updateVideoHotspots(rawP);
    }

    animate();
  }

  function refreshHotspotLabels() {
    videoScrubRuntime.hotspots.forEach((hs) => {
      if (hs.el) {
        const spans = hs.el.querySelectorAll('span');
        if (spans[1]) spans[1].textContent = L(hs.label);
      }
    });
  }

  function showFallbackBackdrop(visible) {
    const fb = document.getElementById('iomu-fallback-backdrop');
    const canvas = document.getElementById('iomu-video-scrub-canvas');
    const fbVideo = document.getElementById('iomu-scrub-fallback-video');
    const heroBg = document.getElementById('iomu-home-photo-bg');
    const hsLayer = document.getElementById('iomu-hotspots-layer');
    const vignette = document.getElementById('iomu-video-vignette');
    if (fb) fb.classList.toggle('hidden', !visible);
    if (canvas) canvas.classList.toggle('hidden', visible);
    if (fbVideo) fbVideo.style.display = visible ? 'none' : (canvas && canvas.style.display === 'none' ? 'block' : 'none');
    if (heroBg) heroBg.classList.toggle('hidden', visible);
    if (vignette) vignette.classList.toggle('hidden', visible);
    if (hsLayer) hsLayer.classList.toggle('hidden', visible);
  }

  function navigateToChapter(id) {
    closeDetailDrawer();
    const ch = EVENT_DATA.chapters.find((c) => c.id === id);
    if (ch) {
      state.activeChapterIndex = ch.index;
      updateHUD();
    }
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function selectItem(payload) {
    state.selectedItem = payload;
    const overlays = document.getElementById('iomu-chapters-wrapper');
    if (overlays) overlays.classList.add('opacity-10', 'pointer-events-none');
    if (payload && payload.kind === 'hotel' && payload.data && payload.data.id === 'alila-solo') {
      const alilaWp = VIDEO_HOTSPOTS.find((wp) => wp.id === 'alila-solo');
      if (alilaWp) scrollToVideoProgress(alilaWp.focusProgress);
    }
    renderDetailDrawer();
  }

  function closeDetailDrawer() {
    state.selectedItem = null;
    const overlays = document.getElementById('iomu-chapters-wrapper');
    if (overlays) overlays.classList.remove('opacity-10', 'pointer-events-none');
    renderDetailDrawer();
  }

  function closeSpeakerModal() {
    const modal = document.getElementById('iomu-speaker-modal');
    if (modal) modal.classList.add('hidden');
  }

  function openSpeakerModal(sp) {
    const modal = document.getElementById('iomu-speaker-modal');
    if (!modal || !sp) return;
    const photoHtml = sp.photo
      ? `<img src="${escapeHtml(sp.photo)}" alt="${escapeHtml(L(sp.fullName))}" class="h-full w-full object-cover" />`
      : `<div class="flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-emerald/80 to-keraton p-4 text-center"><span class="text-4xl">🩺</span><span class="mt-2 font-display text-[10px] font-extrabold uppercase tracking-wider text-kawung-gold">${t('photoTba')}</span></div>`;
    modal.innerHTML = `
      <div id="iomu-speaker-modal-card" class="iomu-modal-zoom relative w-full max-w-2xl overflow-hidden rounded-3xl border-2 border-kawung-gold bg-ivory text-keraton shadow-keraton">
        <div class="flex items-start justify-between gap-4 border-b border-kawung-gold/40 bg-keraton px-6 py-4 text-ivory">
          <div>
            <span class="inline-block rounded-full border border-kawung-gold/60 bg-emerald/80 px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-light-gold">${escapeHtml(L(sp.slotLabel))}</span>
            <h3 class="mt-1 font-display text-lg sm:text-xl font-extrabold text-ivory">${escapeHtml(L(sp.fullName))}</h3>
            <p class="text-xs font-semibold text-kawung-gold">${escapeHtml(L(sp.titles))}</p>
          </div>
          <button id="iomu-close-speaker-modal" type="button" aria-label="Close" class="rounded-full border border-kawung-gold/60 bg-emerald/80 px-3 py-1 text-xs font-bold text-ivory hover:bg-kawung-gold hover:text-keraton">✕</button>
        </div>
        <div class="grid gap-6 p-6 sm:grid-cols-12 max-h-[75vh] overflow-y-auto">
          <div class="sm:col-span-5 flex flex-col items-center">
            <div class="iomu-arch-frame h-60 w-48 overflow-hidden bg-keraton shadow-gold ring-2 ring-kawung-gold">
              ${photoHtml}
            </div>
            <span class="mt-3 rounded-full border border-dark-gold/40 bg-white px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-dark-gold">${escapeHtml(sp.status)}</span>
          </div>
          <div class="sm:col-span-7 space-y-3 text-xs">
            <div class="rounded-2xl border border-kawung-gold/45 bg-white/90 p-3.5">
              <span class="font-bold uppercase tracking-wider text-dark-gold">${t('roleTrackLabel')}</span>
              <p class="mt-1 font-display text-sm font-bold text-keraton">${escapeHtml(L(sp.positionTitle))}</p>
            </div>
            <div class="rounded-2xl border border-kawung-gold/45 bg-white/90 p-3.5">
              <span class="font-bold uppercase tracking-wider text-dark-gold">${t('institutionLabel')}</span>
              <p class="mt-1 font-semibold text-emerald">${escapeHtml(L(sp.institution))}</p>
            </div>
            <div class="rounded-2xl border border-kawung-gold/45 bg-white/90 p-3.5">
              <span class="font-bold uppercase tracking-wider text-dark-gold">${t('presentationLabel')}</span>
              <p class="mt-1 font-semibold text-keraton">${escapeHtml(L(sp.presentationTitle))}</p>
            </div>
            <div class="rounded-2xl border border-kawung-gold/45 bg-white/90 p-3.5">
              <span class="font-bold uppercase tracking-wider text-dark-gold">${t('bioLabel')}</span>
              <p class="mt-1 leading-relaxed text-emerald">${escapeHtml(L(sp.biography))}</p>
            </div>
          </div>
        </div>
      </div>
    `;
    modal.classList.remove('hidden');
    const closeBtn = document.getElementById('iomu-close-speaker-modal');
    if (closeBtn) closeBtn.onclick = closeSpeakerModal;
    modal.onclick = (ev) => {
      if (ev.target === modal) closeSpeakerModal();
    };
  }

  function renderDetailDrawer() {
    const drawer = document.getElementById('iomu-detail-drawer');
    if (!drawer) return;
    if (!state.selectedItem) {
      drawer.classList.add('hidden');
      drawer.innerHTML = '';
      return;
    }

    const { kind, data } = state.selectedItem;
    let badge = '';
    let title = '';
    let bodyHtml = '';

    if (kind === 'landmark') {
      badge = L(data.category);
      title = data.name;
      bodyHtml = `
        ${data.photo ? `<figure class="space-y-2"><div class="iomu-arch-frame mx-auto max-w-[240px] overflow-hidden bg-keraton"><img src="${data.photo}" alt="${data.name}" loading="lazy" data-fallback="${data.fallbackPhoto || ''}" onerror="if(this.dataset.fallback && this.src!==this.dataset.fallback){this.src=this.dataset.fallback;}" class="h-56 sm:h-64 w-full object-cover" /></div><figcaption class="text-center text-[11px] text-emerald">${data.photoCredit || ''}</figcaption></figure>` : ''}
        <p class="leading-relaxed text-keraton">${L(data.description)}</p>
        <div class="rounded-2xl border border-kawung-gold/40 bg-white/70 p-4"><p class="font-display text-xs font-bold uppercase tracking-wider text-dark-gold">${t('culturalHighlight')}</p><p class="mt-1 text-xs leading-relaxed text-emerald">${L(data.culturalHighlight)}</p></div>
        <p class="text-[11px] italic text-emerald/85">${L(data.stylizedNote)}</p>
        <a href="${data.mapUrl}" target="_blank" rel="noreferrer" class="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-keraton px-4 py-2.5 font-display text-xs font-bold uppercase tracking-wider text-ivory hover:bg-emerald">${t('openMapDirections')} ↗</a>
      `;
    } else if (kind === 'destination') {
      badge = L(data.category);
      title = data.name;
      const fallbackAttr = data.fallbackImage || '';
      const googlePhotoHref = data.googlePhotosUrl || `https://www.google.com/search?tbm=isch&q=${encodeURIComponent(data.name + ' Solo Surakarta')}`;
      bodyHtml = `
        <figure class="space-y-2"><div class="iomu-arch-frame mx-auto max-w-[280px] overflow-hidden bg-keraton"><img src="${data.image}" alt="${data.name}" loading="lazy" data-fallback="${fallbackAttr}" onerror="if(this.dataset.fallback && this.src!==this.dataset.fallback){this.src=this.dataset.fallback;}" class="h-56 sm:h-64 w-full object-cover" /></div><figcaption class="text-center text-[11px] text-emerald">${data.imageCaption}</figcaption></figure>
        ${data.secondaryImage && data.secondaryImage !== data.image ? `<div class="overflow-hidden rounded-2xl border border-kawung-gold/50 bg-keraton"><img src="${data.secondaryImage}" alt="${data.name} — Referensi" loading="lazy" data-fallback="${fallbackAttr}" onerror="this.closest('div').style.display='none'" class="h-36 w-full object-cover" /></div>` : ''}
        <div class="rounded-2xl border border-kawung-gold/50 bg-white/85 p-4 space-y-2"><p class="font-display text-xs font-bold uppercase tracking-wider text-dark-gold">${L(data.narrativeTitle)}</p><p class="text-xs leading-relaxed text-keraton">${L(data.narrativeStory)}</p></div>
        <div class="rounded-2xl border border-kawung-gold/40 bg-white/70 p-4"><p class="font-display text-xs font-bold uppercase tracking-wider text-dark-gold">${t('visitorTip')}</p><p class="mt-1 text-xs leading-relaxed text-emerald">${L(data.culturalTip)}</p><p class="mt-1.5 text-[11px] font-semibold text-keraton">${t('areaLabel')}: ${data.locationNote}</p></div>
        <div class="grid gap-2 sm:grid-cols-2">
          <a href="${data.mapUrl}" target="_blank" rel="noreferrer" class="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-keraton px-4 py-2.5 font-display text-xs font-bold uppercase tracking-wider text-ivory hover:bg-emerald">${t('viewGoogleMaps')} ↗</a>
          <a href="${googlePhotoHref}" target="_blank" rel="noreferrer" class="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border-2 border-kawung-gold bg-white px-4 py-2.5 font-display text-xs font-bold uppercase tracking-wider text-keraton hover:bg-ivory">📷 ${t('googlePhotos')} ↗</a>
        </div>
      `;
    } else if (kind === 'hotel') {
      badge = L(data.tier);
      title = data.name;
      const thumbStrip = Array.isArray(data.photos) && data.photos.length
        ? `<div class="grid grid-cols-3 gap-2 pt-1">${data.photos.slice(1, 4).map((p) => `<figure class="overflow-hidden rounded-xl border border-kawung-gold/45 bg-keraton"><img src="${p.src}" alt="${p.label}" loading="lazy" class="h-20 w-full object-cover" /><figcaption class="bg-ivory/86 px-1.5 py-1 text-center text-[10px] font-semibold text-keraton">${p.label}</figcaption></figure>`).join('')}</div>`
        : '';
      bodyHtml = `
        ${data.image ? `<div class="overflow-hidden rounded-2xl border-2 border-kawung-gold/60 bg-keraton"><img src="${data.image}" alt="${data.name}" loading="lazy" class="h-44 sm:h-52 w-full object-cover" /></div>` : ''}
        ${thumbStrip}
        <div class="rounded-2xl border border-kawung-gold/50 bg-keraton/88 backdrop-blur-sm iomu-kawung-accent p-4 text-ivory"><p class="font-display text-xs font-bold uppercase tracking-wider text-light-gold">${L(data.distanceFromAlila)}</p><p class="mt-2 text-xs leading-relaxed text-ivory/90">${data.address}</p></div>
        <p class="leading-relaxed text-keraton">${L(data.summary)}</p>
        <div class="rounded-2xl border border-kawung-gold/45 bg-white/85 p-4"><p class="font-display text-xs font-bold uppercase tracking-wider text-dark-gold">${t('highlightsTitle')}</p><ul class="mt-2 space-y-1.5 text-xs text-emerald list-disc list-inside">${L(data.highlights).map((h) => `<li>${h}</li>`).join('')}</ul><p class="mt-3 border-t border-kawung-gold/30 pt-2 text-[11px] font-semibold text-dark-gold">${L(data.bookingStatus)}</p></div>
        <div class="grid gap-2 sm:grid-cols-2">
          ${data.bookingUrl ? `<a href="${data.bookingUrl}" target="_blank" rel="noreferrer" class="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-kawung-gold px-4 py-2.5 font-display text-xs font-extrabold uppercase tracking-wider text-keraton hover:bg-light-gold">${state.lang === 'id' ? 'Reservasi Kamar' : 'Book Room'} ↗</a>` : ''}
          <a href="${data.mapUrl}" target="_blank" rel="noreferrer" class="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-keraton px-4 py-2.5 font-display text-xs font-bold uppercase tracking-wider text-ivory hover:bg-emerald">${t('viewGoogleMaps')} ↗</a>
        </div>
      `;
    } else if (kind === 'pavilion') {
      badge = L(data.tagline);
      title = L(data.shortTitle);
      const items = EVENT_DATA.programs.filter((p) => p.category === data.category);
      bodyHtml = `
        <p class="leading-relaxed text-keraton">${L(data.summary)}</p>
        <div class="space-y-3"><h4 class="font-display text-xs font-bold uppercase tracking-wider text-dark-gold">${t('programEntries')}</h4>
        ${items.map((prog) => `<div class="rounded-2xl border border-kawung-gold/50 bg-white/80 p-4 space-y-2"><div class="flex items-start justify-between gap-2"><h5 class="font-display text-sm font-bold text-keraton">${L(prog.title)}</h5><span class="shrink-0 rounded-full border border-dark-gold/40 bg-ivory px-2.5 py-0.5 text-[10px] font-bold text-dark-gold">${prog.status}</span></div><p class="text-xs leading-relaxed text-emerald">${L(prog.description)}</p><div class="text-[11px] text-keraton/85 space-y-1 pt-1"><div><strong>${t('dateLabel')}:</strong> ${L(prog.date)}</div><div><strong>${t('timeLabel')}:</strong> ${L(prog.time)}</div><div><strong>${t('speakerLabel')}:</strong> ${L(prog.speaker)}</div><div><strong>${t('roomLabel')}:</strong> ${prog.room}</div></div><p class="border-t border-kawung-gold/25 pt-2 text-[11px] font-semibold text-dark-gold">${L(prog.registrationAvailability)}</p></div>`).join('')}</div>
      `;
    } else if (kind === 'speaker') {
      badge = L(data.slotLabel);
      title = L(data.fullName);
      bodyHtml = `
        <div class="iomu-arch-frame mx-auto flex h-44 w-36 flex-col items-center justify-center bg-keraton p-4 text-center text-ivory"><span class="font-display text-xs font-bold uppercase tracking-wider text-light-gold">${data.status}</span></div>
        <div class="space-y-3 rounded-2xl border border-kawung-gold/45 bg-white/80 p-4 text-xs">
          <div><span class="font-bold uppercase tracking-wider text-dark-gold">${t('roleTrackLabel')}</span><p class="mt-0.5 font-semibold text-keraton">${L(data.positionTitle)}</p></div>
          <div><span class="font-bold uppercase tracking-wider text-dark-gold">${t('titlesLabel')}</span><p class="mt-0.5 text-keraton">${L(data.titles)}</p></div>
          <div><span class="font-bold uppercase tracking-wider text-dark-gold">${t('institutionLabel')}</span><p class="mt-0.5 text-keraton">${L(data.institution)}</p></div>
          <div><span class="font-bold uppercase tracking-wider text-dark-gold">${t('presentationLabel')}</span><p class="mt-0.5 text-keraton">${L(data.presentationTitle)}</p></div>
          <div><span class="font-bold uppercase tracking-wider text-dark-gold">${t('bioLabel')}</span><p class="mt-0.5 leading-relaxed text-emerald">${L(data.biography)}</p></div>
        </div>
      `;
    }

    drawer.classList.remove('hidden');
    drawer.innerHTML = `
      <div class="relative flex items-start justify-between gap-4 border-b border-kawung-gold/40 bg-ivory/86 px-6 py-4">
        <div><span class="inline-block rounded-full bg-emerald/10 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-dark-gold">${badge}</span><h3 class="mt-1 font-display text-lg font-extrabold text-keraton">${title}</h3></div>
        <button id="iomu-close-drawer" type="button" class="rounded-full border border-dark-gold/40 bg-white px-2.5 py-1 text-xs font-bold text-keraton hover:bg-kawung-gold">✕</button>
      </div>
      <div class="relative flex-1 space-y-4 overflow-y-auto px-6 py-5 text-sm">${bodyHtml}</div>
      <div class="relative border-t border-kawung-gold/40 bg-ivory/86 px-6 py-3"><button id="iomu-return-journey" type="button" class="w-full rounded-xl border border-keraton/25 bg-white py-2 font-display text-xs font-bold uppercase tracking-wider text-keraton hover:bg-kawung-gold">${t('returnJourney')}</button></div>
    `;
    document.getElementById('iomu-close-drawer').onclick = closeDetailDrawer;
    document.getElementById('iomu-return-journey').onclick = closeDetailDrawer;
  }

  function updateHUD() {
    const ch = EVENT_DATA.chapters.find((c) => c.index === state.activeChapterIndex) || EVENT_DATA.chapters[0];
    const titleEl = document.getElementById('iomu-hud-title');
    const barEl = document.getElementById('iomu-hud-bar');
    const pctEl = document.getElementById('iomu-hud-pct');
    const prevBtn = document.getElementById('iomu-hud-prev');
    const nextBtn = document.getElementById('iomu-hud-next');

    if (titleEl) titleEl.textContent = `${ch.code} — ${L(ch.title)}`;
    const pct = Math.round(state.scrollProgress * 100);
    if (barEl) barEl.style.width = `${Math.max(4, pct)}%`;
    if (pctEl) pctEl.textContent = `${pct}%`;
    if (prevBtn) prevBtn.disabled = ch.index <= 1;
    if (nextBtn) nextBtn.disabled = ch.index >= EVENT_DATA.chapters.length;

    const ribbonEl = document.getElementById('iomu-chapter-ribbon');
    document.querySelectorAll('[data-nav-chapter]').forEach((btn) => {
      const idx = Number(btn.getAttribute('data-nav-chapter'));
      btn.className = idx === ch.index
        ? 'shrink-0 whitespace-nowrap rounded-full px-3 py-1 font-sans text-[11px] sm:text-xs font-semibold tracking-wide transition bg-kawung-gold text-keraton shadow-sm'
        : 'shrink-0 whitespace-nowrap rounded-full px-3 py-1 font-sans text-[11px] sm:text-xs font-semibold tracking-wide transition text-ivory/90 hover:bg-emerald/70 hover:text-light-gold';
      if (idx === ch.index && ribbonEl && ribbonEl.scrollWidth > ribbonEl.clientWidth) {
        const targetLeft = btn.offsetLeft - ribbonEl.clientWidth / 2 + btn.clientWidth / 2;
        ribbonEl.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
      }
    });

    const mobileDrawer = document.getElementById('iomu-mobile-menu-drawer');
    if (mobileDrawer) {
      mobileDrawer.querySelectorAll('[data-scroll-target]').forEach((btn) => {
        const active = btn.getAttribute('data-scroll-target') === ch.id;
        btn.className = active
          ? 'rounded-xl border px-3 py-2 text-left text-xs font-semibold transition border-ivory bg-kawung-gold text-keraton'
          : 'rounded-xl border px-3 py-2 text-left text-xs font-semibold transition border-kawung-gold/35 bg-emerald/45 text-ivory hover:border-kawung-gold';
      });
    }
  }

  // ===================================================================
  // SCENE 05 — SPEAKER ARC CAROUSEL
  // Two full-bleed concave curved strips (15 workshop + 42 seminar speakers).
  // Cards are positioned on the inside of a cylinder (edges come closer and
  // tilt toward the centre). One rAF loop drives both rows: drag with momentum,
  // trackpad swipe, arrow buttons/keys, slow auto-drift that pauses on hover,
  // focus, search, an open profile drawer, or prefers-reduced-motion.
  // ===================================================================
  const ARC_ROWS = ['ws', 'sem'];
  const ARC_GEO = {
    ws: { W: 230, gap: 12 },
    sem: { W: 200, gap: 10 },
  };
  const ARC_HIDE_STEP = 5.5;
  const ARC_FADE_STEP = 4.2;
  const ARC_SEC_PER_CARD = 4.2; // auto-drift speed
  const ARC_ICON_PAUSE = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" style="width:16px;height:16px"><rect x="7" y="5.5" width="3.5" height="13" rx="1"></rect><rect x="13.5" y="5.5" width="3.5" height="13" rx="1"></rect></svg>';
  const ARC_ICON_PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" style="width:16px;height:16px"><path d="M8 5.5v13l10-6.5z"></path></svg>';
  const ARC_ICON_PREV = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"></path></svg>';
  const ARC_ICON_NEXT = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"></path></svg>';
  const ARC_ICON_DRAG = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="#C69C54" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m8 8-4 4 4 4"></path><path d="m16 8 4 4-4 4"></path><path d="M4 12h16"></path></svg>';
  const ARC_ICON_SEARCH = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="#C69C54" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"></circle><path d="m20 20-3.5-3.5"></path></svg>';
  const ARC_SILHOUETTE = '<svg viewBox="0 0 120 160" aria-hidden="true"><circle cx="60" cy="52" r="27" fill="#DDBE82" fill-opacity="0.28"></circle><path d="M8 160 C8 116 32 92 60 92 C88 92 112 116 112 160 Z" fill="#DDBE82" fill-opacity="0.22"></path></svg>';

  const ARC_CSS = `
.iomu-sp{position:relative;isolation:isolate;display:flex;flex-direction:column;gap:48px;color:#14302B;font-family:Inter,sans-serif}
.iomu-sp::before{content:"";position:absolute;left:0;right:0;top:-96px;bottom:-96px;z-index:-1;pointer-events:none;background:linear-gradient(180deg,rgba(244,233,215,0) 0%,rgba(244,233,215,.85) 14%,rgba(244,233,215,.85) 86%,rgba(244,233,215,0) 100%)}
.iomu-sp-head{width:100%;max-width:860px;margin:0 auto;box-sizing:border-box;padding:0 20px;display:flex;flex-direction:column;align-items:center;gap:10px;text-align:center}
.iomu-sp-pill{display:inline-flex;align-items:center;min-height:30px;padding:0 14px;border:1px solid rgba(138,102,44,.55);border-radius:999px;background:rgba(198,156,84,.18);font-family:Montserrat,sans-serif;font-size:11px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:#8A662C}
.iomu-sp-script{font-family:'Great Vibes',cursive;font-size:36px;line-height:1.1;color:#8A662C}
.iomu-sp-title{margin:0;font-family:Montserrat,sans-serif;font-size:clamp(32px,5vw,56px);font-weight:800;line-height:1.1;color:#14302B}
.iomu-sp-desc{margin:4px 0 0;max-width:620px;font-size:15px;line-height:1.6;color:#2B2B2B}
.iomu-sp-desc strong{color:#14302B}
.iomu-sp-search{position:relative;width:100%;max-width:360px;margin-top:8px}
.iomu-sp-search svg{position:absolute;left:15px;top:50%;width:16px;height:16px;transform:translateY(-50%);pointer-events:none}
.iomu-sp-search input{width:100%;height:44px;box-sizing:border-box;padding:0 16px 0 40px;border:1px solid rgba(138,102,44,.65);border-radius:999px;background:#FFFFFF;color:#14302B;font-family:Inter,sans-serif;font-size:13px}
.iomu-sp-search input::placeholder{color:rgba(43,43,43,.55)}
.iomu-sp-search input:focus{border-color:#14302B;outline:none}
.iomu-sp-search input:focus-visible{outline:2px solid #8A662C;outline-offset:2px}
.iomu-sp-row{display:flex;flex-direction:column;gap:8px}
.iomu-sp-rowhead,.iomu-sp-progress{width:100%;max-width:1280px;margin:0 auto;box-sizing:border-box;padding:0 20px}
.iomu-sp-rowhead{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:16px}
.iomu-sp-eyebrow{display:block;font-family:Montserrat,sans-serif;font-size:11px;font-weight:700;letter-spacing:.22em;text-transform:uppercase;color:#8A662C}
.iomu-sp-titleline{display:flex;flex-wrap:wrap;align-items:center;gap:12px;margin-top:6px}
.iomu-sp-rowtitle{margin:0;font-family:Montserrat,sans-serif;font-size:22px;font-weight:800;color:#14302B}
.iomu-sp-count{display:inline-flex;align-items:center;height:24px;padding:0 12px;border:1px solid rgba(138,102,44,.55);border-radius:999px;background:#FFFFFF;font-size:11px;font-weight:700;color:#8A662C}
.iomu-sp-controls{display:flex;align-items:center;gap:10px}
.iomu-sp-range{min-width:72px;text-align:right;font-family:Montserrat,sans-serif;font-size:13px;font-weight:700;font-variant-numeric:tabular-nums;color:#8A662C}
.iomu-sp-nav{width:44px;height:44px;display:inline-flex;align-items:center;justify-content:center;padding:0;border:1px solid #8A662C;border-radius:999px;background:#FFFFFF;color:#14302B;cursor:pointer;transition:background-color .2s ease,color .2s ease,border-color .2s ease}
.iomu-sp-nav--soft{border-color:rgba(138,102,44,.45);color:#8A662C}
.iomu-sp-nav:hover{background:#14302B;border-color:#14302B;color:#F4E9D7}
.iomu-sp-nav:focus-visible{outline:2px solid #DDBE82;outline-offset:2px}
.iomu-sp-nav[hidden]{display:none}
.iomu-sp-nav svg{width:18px;height:18px}
.iomu-arc-stage{position:relative;width:100%;overflow:hidden;overflow:clip;touch-action:pan-y;cursor:grab;-webkit-user-select:none;user-select:none}
.iomu-arc-stage[hidden]{display:none}
.iomu-arc-stage--ws{height:270px}
.iomu-arc-stage--sem{height:250px}
@media (min-width:640px){.iomu-arc-stage--ws{height:300px}.iomu-arc-stage--sem{height:270px}}
.iomu-arc-stage.is-dragging{cursor:grabbing}
.iomu-arc-stage.is-dragging .iomu-arc-card{pointer-events:none}
.iomu-arc-ring{position:relative;width:100%;height:100%;perspective:680px;transform-style:preserve-3d}
.iomu-arc-card{position:absolute;left:50%;top:18px;display:flex;flex-direction:column;padding:0;border:1.5px solid rgba(198,156,84,.55);border-radius:18px;overflow:hidden;background:#14302B;color:#F4E9D7;font:inherit;text-align:left;cursor:pointer;-webkit-backface-visibility:hidden;backface-visibility:hidden;will-change:transform,opacity;transform-origin:50% 50%;box-shadow:0 22px 44px -18px rgba(0,0,0,.85)}
.iomu-arc-card--ws{width:clamp(175px,48vw,230px);height:clamp(175px,48vw,230px)}
.iomu-arc-card--sem{width:clamp(160px,44vw,200px);height:clamp(160px,44vw,200px)}
.iomu-cf-caption{width:calc(100% - 32px);max-width:520px;box-sizing:border-box;margin:4px auto 10px;padding:14px 18px;border-radius:18px;border:1px solid rgba(198,156,84,.45);background:rgba(20,48,43,.92);backdrop-filter:blur(8px);text-align:center}
@media (max-width:639px){.iomu-sp-rowhead{flex-direction:column;align-items:center;text-align:center}.iomu-sp-titleline{justify-content:center}.iomu-sp-controls{justify-content:center}}
.iomu-arc-card:focus-visible{outline:2px solid #DDBE82;outline-offset:3px}
.iomu-arc-photo{position:relative;display:block;width:100%;height:100%;overflow:hidden;background:#14302B}
.iomu-arc-photo::after{content:"";position:absolute;inset:0;background-image:var(--iomu-kawung-accent-url);background-size:180px auto;opacity:.08;pointer-events:none}
.iomu-arc-card:hover,.iomu-arc-card:focus-visible{border-color:#DDBE82}
.iomu-arc-photo img,.iomu-arc-photo svg{transition:transform .7s cubic-bezier(.16,1,.3,1)}
.iomu-arc-photo img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.iomu-arc-photo svg{position:absolute;left:14%;top:14%;width:72%;height:auto}
.iomu-arc-card:hover .iomu-arc-photo img,.iomu-arc-card:hover .iomu-arc-photo svg{transform:scale(1.05)}
.iomu-arc-tone-a{background:linear-gradient(180deg,#2A5C52 0%,#1F4A42 48%,#14302B 100%)}
.iomu-arc-tone-b{background:linear-gradient(180deg,#3A5E48 0%,#22463B 50%,#132B26 100%)}
.iomu-arc-tone-c{background:linear-gradient(180deg,#2E5560 0%,#1D3F45 50%,#122B2A 100%)}
.iomu-arc-badge{position:absolute;left:10px;right:10px;bottom:10px;z-index:2;border-radius:10px;background:rgba(20,48,43,.86);border:1px solid rgba(198,156,84,.45);padding:6px 10px;backdrop-filter:blur(6px)}
.iomu-arc-label{display:block;font-family:Montserrat,sans-serif;font-size:9px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:#C69C54}
.iomu-arc-name{display:block;font-family:Montserrat,sans-serif;font-size:12px;font-weight:800;line-height:1.25;color:#F4E9D7;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.iomu-cf-caption{width:100%;max-width:520px;margin:4px auto 10px;padding:14px 20px;border-radius:18px;border:1px solid rgba(198,156,84,.45);background:rgba(20,48,43,.88);backdrop-filter:blur(8px);text-align:center}
.iomu-cf-caption h4{margin:0;font-family:Montserrat,sans-serif;font-size:16px;font-weight:800;color:#F4E9D7}
.iomu-cf-caption p{margin:4px 0 0;font-size:12px;font-weight:600;color:#DDBE82}
.iomu-cf-meta{margin:10px auto 0;max-width:420px;font-size:11px;border-top:1px solid rgba(198,156,84,.25);padding-top:8px;display:flex;flex-direction:column;gap:4px}
.iomu-cf-meta-row{display:flex;justify-content:space-between;gap:12px;text-align:left}
.iomu-cf-meta-row dt{color:rgba(244,233,215,.68);white-space:nowrap}
.iomu-cf-meta-row dd{margin:0;color:#F4E9D7;font-weight:600;text-align:right;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.iomu-cf-cta{margin-top:10px;display:inline-flex;align-items:center;gap:6px;border:1px solid #C69C54;border-radius:999px;background:#C69C54;color:#14302B;padding:5px 14px;font-family:Montserrat,sans-serif;font-size:11px;font-weight:800;cursor:pointer;transition:background-color .2s ease}
.iomu-cf-cta:hover{background:#DDBE82}
.iomu-sp-empty{width:calc(100% - 40px);max-width:1240px;margin:0 auto;box-sizing:border-box;padding:32px 16px;border:1px dashed rgba(198,156,84,.4);border-radius:18px;text-align:center;font-size:13px;color:rgba(244,233,215,.75)}
.iomu-sp-empty[hidden]{display:none}
.iomu-sp-progress{display:flex;align-items:center;gap:16px}
.iomu-sp-track{position:relative;flex:1 1 auto;height:2px;overflow:hidden;border-radius:2px;background:rgba(198,156,84,.22)}
.iomu-sp-bar{position:absolute;inset:0;display:block;background:#C69C54;transform-origin:left center;transform:scaleX(0);transition:transform .5s cubic-bezier(.16,1,.3,1)}
.iomu-sp-hint{display:inline-flex;align-items:center;gap:6px;white-space:nowrap;font-size:11px;color:#2B2B2B}
.iomu-sp-hint svg{width:14px;height:14px}
.iomu-sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}
@media (prefers-reduced-motion:reduce){.iomu-arc-photo,.iomu-arc-photo img,.iomu-arc-photo svg,.iomu-sp-bar,.iomu-sp-nav,.iomu-arc-name{transition:none}}
`;

  function createArcRowState() {
    return {
      pos: null,
      vel: 0,
      target: null,
      drag: null,
      center: -1,
      loop: true,
      force: true,
      lastN: -1,
      R: 800,
      stage: null,
      hover: false,
      focusIn: false,
      lastTouch: 0,
      paused: false,
      visible: true,
      observer: null,
    };
  }

  const arcState = { ws: createArcRowState(), sem: createArcRowState() };
  let arcLoopStarted = false;
  let arcLastFrame = 0;
  let arcLastPointer = 0;
  let arcDragEndAt = 0;
  let arcLastQuery = null;

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  }

  function pad2(n) {
    return String(n).padStart(2, '0');
  }

  function ensureArcStyles() {
    if (document.getElementById('iomu-arc-styles')) return;
    const style = document.createElement('style');
    style.id = 'iomu-arc-styles';
    style.textContent = ARC_CSS;
    document.head.appendChild(style);
  }

  function arcIsLoop(rowKey, n) {
    return n > 5;
  }

  function arcInitialPos(loop, n) {
    return loop ? 0 : Math.floor((n - 1) / 2);
  }

  // Coverflow 3D Carousel placement (rotate=44, depth=0.6, falloff=0.56, fade=0.1)
  function arcPlace(rowKey, n, pos, R) {
    const g = ARC_GEO[rowKey];
    const width = g.W;
    const pitch = width + g.gap;
    const loop = arcIsLoop(rowKey, n);
    const list = [];
    for (let i = 0; i < n; i++) {
      let offset = i - pos;
      if (loop) {
        offset = ((offset % n) + n) % n;
        if (offset > n / 2) offset -= n;
      }
      const distance = Math.abs(offset);
      if (distance > ARC_HIDE_STEP) {
        list.push(null);
        continue;
      }
      const ramp = Math.pow(distance, 0.56);
      const tilt = Math.min(44 * ramp, 82) * Math.sign(offset);
      const edge = loop ? Math.min(1, Math.max(0, n / 2 - distance)) : 1;
      const fadeOpacity = Math.max(0, 1 - 0.1 * distance) * edge;
      const fadeEdge = distance > ARC_FADE_STEP ? Math.max(0, (ARC_HIDE_STEP - distance) / (ARC_HIDE_STEP - ARC_FADE_STEP)) : 1;
      list.push({
        transform: `translateX(calc(-50% + ${(offset * pitch).toFixed(2)}px)) translateZ(${(-0.6 * width * ramp).toFixed(2)}px) rotateY(${(-tilt).toFixed(3)}deg)`,
        opacity: (fadeOpacity * fadeEdge).toFixed(3),
        zIndex: String(100 - Math.round(distance)),
      });
    }
    return { list, loop };
  }

  function arcMeasure(rowKey) {
    const r = arcState[rowKey];
    if (!r.stage) return;
    const w = r.stage.clientWidth;
    if (!w) return;
    const R = Math.round(Math.max(420, Math.min(800, w * 0.58)));
    if (R !== r.R) {
      r.R = R;
      r.force = true;
    }
  }

  function arcAutoRunning(rowKey) {
    const r = arcState[rowKey];
    if (state.prefersReducedMotion || r.paused || r.hover || r.focusIn || !r.visible) return false;
    if (state.selectedItem || state.speakerSearch.trim()) return false;
    if (Date.now() - r.lastTouch < 2500) return false;
    return !document.hidden;
  }

  function arcSyncToggle(rowKey) {
    const r = arcState[rowKey];
    const btn = document.getElementById(`iomu-arc-toggle-${rowKey}`);
    if (!btn) return;
    btn.hidden = !r.loop || state.prefersReducedMotion;
    const label = r.paused ? t('spAutoPlay') : t('spAutoPause');
    btn.setAttribute('aria-label', label);
    btn.title = label;
    btn.innerHTML = r.paused ? ARC_ICON_PLAY : ARC_ICON_PAUSE;
  }

  function arcApply(rowKey, cards, n) {
    const r = arcState[rowKey];
    const placed = arcPlace(rowKey, n, r.pos, r.R);
    for (let i = 0; i < n; i++) {
      const el = cards[i];
      const p = placed.list[i];
      if (!p) {
        el.style.visibility = 'hidden';
        el.style.opacity = '0';
        continue;
      }
      el.style.transform = p.transform;
      el.style.opacity = p.opacity;
      el.style.zIndex = p.zIndex;
      el.style.visibility = 'visible';
    }
    let center = Math.round(r.pos);
    center = placed.loop ? ((center % n) + n) % n : Math.max(0, Math.min(n - 1, center));
    if (center !== r.center) {
      r.center = center;
      const rangeEl = document.getElementById(`iomu-arc-range-${rowKey}`);
      const barEl = document.getElementById(`iomu-arc-bar-${rowKey}`);
      if (rangeEl) rangeEl.textContent = `${pad2(center + 1)} / ${pad2(n)}`;
      if (barEl) barEl.style.transform = `scaleX(${((center + 1) / n).toFixed(4)})`;
      const capEl = document.getElementById(`iomu-arc-caption-${rowKey}`);
      const activeCard = cards[center];
      if (capEl && activeCard) {
        const sp = findSpeakerById(activeCard.getAttribute('data-select-speaker'));
        if (sp) {
          capEl.hidden = false;
          capEl.innerHTML = `
            <h4>${escapeHtml(L(sp.fullName))}</h4>
            <p>${escapeHtml(L(sp.positionTitle))}</p>
            <dl class="iomu-cf-meta">
              <div class="iomu-cf-meta-row"><dt>${t('institutionLabel')}</dt><dd>${escapeHtml(L(sp.institution))}</dd></div>
              <div class="iomu-cf-meta-row"><dt>${t('spTopicLabel')}</dt><dd>${escapeHtml(L(sp.presentationTitle))}</dd></div>
            </dl>
            <button type="button" data-select-speaker="${sp.id}" class="iomu-cf-cta">${t('spViewProfile')} &rarr;</button>
          `;
          const cta = capEl.querySelector('[data-select-speaker]');
          if (cta) cta.onclick = () => openSpeakerModal(sp);
        }
      }
    }
  }

  function arcStep(rowKey, dt) {
    const r = arcState[rowKey];
    const stage = r.stage;
    if (!stage || !stage.isConnected) return;
    const cards = stage.querySelectorAll('.iomu-arc-card');
    const n = cards.length;
    if (!n) return;
    const loop = arcIsLoop(rowKey, n, r.R);
    if (loop !== r.loop) {
      r.loop = loop;
      arcSyncToggle(rowKey);
    }
    if (r.pos === null) {
      r.pos = arcInitialPos(loop, n);
      r.force = true;
    }
    const before = r.pos;
    if (r.drag && r.drag.moved) {
      // position follows the pointer (set in pointermove)
    } else if (r.target !== null) {
      const diff = r.target - r.pos;
      if (state.prefersReducedMotion || Math.abs(diff) < 0.001) {
        r.pos = r.target;
        r.target = null;
      } else {
        r.pos += diff * (1 - Math.exp(-dt * 7));
      }
    } else if (Math.abs(r.vel) > 0.01) {
      r.pos += r.vel * dt;
      r.vel *= Math.exp(-dt * 2.8);
      if (Math.abs(r.vel) < 0.05) r.vel = 0;
    } else if (loop && arcAutoRunning(rowKey)) {
      r.pos += dt / ARC_SEC_PER_CARD;
    }
    if (!loop) {
      const clamped = Math.max(0, Math.min(n - 1, r.pos));
      if (clamped !== r.pos) {
        r.pos = clamped;
        r.vel = 0;
      }
      if (r.target !== null) r.target = Math.max(0, Math.min(n - 1, r.target));
    } else if (!r.drag && r.target === null) {
      r.pos = ((r.pos % n) + n) % n;
    }
    if (r.force || r.pos !== before || r.lastN !== n) {
      if (!r.visible) {
        r.force = true; // repaint once the strip scrolls back into view
        return;
      }
      r.force = false;
      r.lastN = n;
      arcApply(rowKey, cards, n);
    }
  }

  function arcFrame(time) {
    requestAnimationFrame(arcFrame);
    const dt = arcLastFrame ? Math.min(0.05, Math.max(0, (time - arcLastFrame) / 1000)) : 0;
    arcLastFrame = time;
    ARC_ROWS.forEach((rowKey) => arcStep(rowKey, dt));
  }

  function ensureArcLoop() {
    if (arcLoopStarted) return;
    arcLoopStarted = true;
    requestAnimationFrame(arcFrame);
    window.addEventListener('resize', () => ARC_ROWS.forEach(arcMeasure), { passive: true });
  }

  function arcNudge(rowKey, dir) {
    const r = arcState[rowKey];
    if (r.pos === null) return;
    r.lastTouch = Date.now();
    r.vel = 0;
    const base = r.target !== null ? r.target : Math.round(r.pos);
    r.target = base + dir;
  }

  function arcToggle(rowKey) {
    const r = arcState[rowKey];
    r.paused = !r.paused;
    arcSyncToggle(rowKey);
  }

  function findSpeakerById(id) {
    return EVENT_DATA.workshopSpeakers.find((s) => s.id === id) || EVENT_DATA.conferenceSpeakers.find((s) => s.id === id);
  }

  function bindArcRow(rowKey) {
    const r = arcState[rowKey];
    const stage = document.getElementById(`iomu-arc-stage-${rowKey}`);
    const rowEl = document.getElementById(`iomu-arc-row-${rowKey}`);
    if (!stage) {
      r.stage = null;
      return;
    }
    if (stage.dataset.arcBound === '1') return;
    stage.dataset.arcBound = '1';
    r.stage = stage;
    r.force = true;
    r.center = -1;
    r.hover = false;
    r.focusIn = false;
    r.drag = null;
    arcMeasure(rowKey);

    if (r.observer) r.observer.disconnect();
    r.observer = null;
    r.visible = true;
    if ('IntersectionObserver' in window) {
      r.observer = new IntersectionObserver(
        (entries) => {
          r.visible = entries.some((entry) => entry.isIntersecting);
          if (r.visible) r.force = true;
        },
        { rootMargin: '200px 0px' }
      );
      r.observer.observe(stage);
    }

    const px = (ARC_GEO[rowKey].W + ARC_GEO[rowKey].gap) * 0.62;

    stage.addEventListener('pointerdown', (e) => {
      arcLastPointer = Date.now();
      r.lastTouch = Date.now();
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      if (r.pos === null) return;
      r.vel = 0;
      r.target = null;
      r.drag = { x: e.clientX, y: e.clientY, id: e.pointerId, startPos: r.pos, moved: false, lastX: e.clientX, lastT: performance.now(), v: 0 };
    });

    stage.addEventListener('pointermove', (e) => {
      const d = r.drag;
      if (!d) return;
      const dx = e.clientX - d.x;
      const dy = e.clientY - d.y;
      if (!d.moved) {
        if (Math.abs(dx) < 3 || Math.abs(dx) < Math.abs(dy)) return;
        d.moved = true;
        stage.classList.add('is-dragging');
        try {
          stage.setPointerCapture(d.id);
        } catch (err) {
          /* pointer already released */
        }
      }
      r.pos = d.startPos - dx / px;
      const now = performance.now();
      const ddt = (now - d.lastT) / 1000;
      if (ddt > 0) {
        const inst = -(e.clientX - d.lastX) / px / ddt;
        d.v = d.v * 0.5 + inst * 0.5;
      }
      d.lastX = e.clientX;
      d.lastT = now;
      r.lastTouch = Date.now();
      const cards = stage.querySelectorAll('.iomu-arc-card');
      if (cards.length) {
        r.force = false;
        arcApply(rowKey, cards, cards.length);
      }
    });

    const endDrag = () => {
      const d = r.drag;
      if (!d) return;
      r.drag = null;
      if (!d.moved) return;
      stage.classList.remove('is-dragging');
      try {
        stage.releasePointerCapture(d.id);
      } catch (err) {
        /* pointer already released */
      }
      arcDragEndAt = Date.now();
      r.lastTouch = Date.now();
      if (performance.now() - d.lastT > 120) d.v = 0;
      const vel = Math.max(-14, Math.min(14, d.v));
      const carried = Math.max(-3, Math.min(3, vel * 0.18));
      r.vel = 0;
      r.target = Math.round(r.pos + carried);
    };
    stage.addEventListener('pointerup', endDrag);
    stage.addEventListener('pointercancel', endDrag);
    stage.addEventListener('pointerleave', endDrag);

    stage.addEventListener(
      'wheel',
      (e) => {
        if (r.pos === null || Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
        r.target = null;
        r.vel = 0;
        r.pos += e.deltaX / px;
        r.lastTouch = Date.now();
      },
      { passive: true }
    );

    stage.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      e.preventDefault();
      arcNudge(rowKey, e.key === 'ArrowRight' ? 1 : -1);
      const cards = stage.querySelectorAll('.iomu-arc-card');
      const n = cards.length;
      if (!n || r.target === null) return;
      let idx = Math.round(r.target);
      idx = r.loop ? ((idx % n) + n) % n : Math.max(0, Math.min(n - 1, idx));
      const card = cards[idx];
      setTimeout(() => {
        try {
          card.focus({ preventScroll: true });
        } catch (err) {
          /* card removed */
        }
      }, 60);
    });

    // Keep the clipped stage from being scrolled by focus() on an edge card.
    stage.addEventListener('scroll', () => {
      if (stage.scrollLeft || stage.scrollTop) {
        stage.scrollLeft = 0;
        stage.scrollTop = 0;
      }
    });

    // Tabbing onto a card glides it to the centre.
    stage.addEventListener('focusin', (e) => {
      if (Date.now() - arcLastPointer < 600 || r.pos === null) return;
      const card = e.target.closest('.iomu-arc-card');
      if (!card) return;
      const i = Number(card.getAttribute('data-arc-index'));
      const n = stage.querySelectorAll('.iomu-arc-card').length;
      let diff = i - r.pos;
      if (r.loop) {
        diff = ((diff % n) + n) % n;
        if (diff >= n / 2) diff -= n;
      }
      r.vel = 0;
      r.target = r.pos + diff;
      r.lastTouch = Date.now();
    });

    stage.addEventListener('click', (e) => {
      const card = e.target.closest('[data-select-speaker]');
      if (!card || Date.now() - arcDragEndAt < 180) return;
      const sp = findSpeakerById(card.getAttribute('data-select-speaker'));
      if (sp) openSpeakerModal(sp);
    });

    if (rowEl) {
      rowEl.addEventListener('iomufx:in', () => {
        if (state.prefersReducedMotion || r.pos === null || r.drag) return;
        r.target = null;
        r.vel = 3.2;
      });
      rowEl.addEventListener('mouseenter', () => {
        r.hover = true;
      });
      rowEl.addEventListener('mouseleave', () => {
        r.hover = false;
      });
      rowEl.addEventListener('focusin', () => {
        r.focusIn = true;
      });
      rowEl.addEventListener('focusout', (e) => {
        if (!rowEl.contains(e.relatedTarget)) r.focusIn = false;
      });
    }
  }

  function arcCardHtml(rowKey, sp, i, placement) {
    const tone = ['a', 'b', 'c'][(i + (rowKey === 'sem' ? 1 : 0)) % 3];
    const name = L(sp.fullName);
    const role = L(sp.positionTitle);
    const num = (String(sp.id).match(/(\d+)$/) || [, pad2(i + 1)])[1];
    const photo = sp.photo ? `<img src="${escapeHtml(sp.photo)}" alt="" loading="lazy" draggable="false" />` : ARC_SILHOUETTE;
    const style = placement
      ? `transform:${placement.transform};opacity:${placement.opacity};z-index:${placement.zIndex};visibility:visible`
      : 'opacity:0;visibility:hidden';
    return `<button type="button" class="iomu-arc-card iomu-arc-card--${rowKey}" data-select-speaker="${sp.id}" data-arc-index="${i}" aria-label="${escapeHtml(`${t('spViewProfile')}: ${name}, ${role}`)}" style="${style}">
        <span class="iomu-arc-photo iomu-arc-tone-${tone}">${photo}</span>
        <span class="iomu-arc-badge">
          <span class="iomu-arc-label">${rowKey === 'ws' ? 'Workshop' : 'Symposium'} · ${escapeHtml(num)}</span>
          <span class="iomu-arc-name">${escapeHtml(name)}</span>
        </span>
      </button>`;
  }

  function arcRowHtml(rowKey) {
    const isWs = rowKey === 'ws';
    const title = isWs ? t('spWsTitle') : t('spSemTitle');
    return `
              <div id="iomu-arc-row-${rowKey}" class="iomu-sp-row">
                <div class="iomu-sp-rowhead">
                  <div>
                    <span class="iomu-sp-eyebrow">${isWs ? t('spWsEyebrow') : t('spSemEyebrow')}</span>
                    <div class="iomu-sp-titleline">
                      <h3 class="iomu-sp-rowtitle">${title}</h3>
                      <span id="iomu-arc-count-${rowKey}" class="iomu-sp-count"></span>
                    </div>
                  </div>
                  <div class="iomu-sp-controls">
                    <span id="iomu-arc-range-${rowKey}" class="iomu-sp-range"></span>
                    <button id="iomu-arc-toggle-${rowKey}" type="button" data-arc-toggle="${rowKey}" class="iomu-sp-nav iomu-sp-nav--soft"></button>
                    <button type="button" data-arc-nav="${rowKey}" data-arc-dir="-1" class="iomu-sp-nav" aria-label="${escapeHtml(`${t('spPrev')} — ${title}`)}">${ARC_ICON_PREV}</button>
                    <button type="button" data-arc-nav="${rowKey}" data-arc-dir="1" class="iomu-sp-nav" aria-label="${escapeHtml(`${t('spNext')} — ${title}`)}">${ARC_ICON_NEXT}</button>
                  </div>
                </div>
                <div id="iomu-arc-stage-${rowKey}" class="iomu-arc-stage iomu-arc-stage--${rowKey}" role="group" aria-roledescription="carousel" aria-label="${escapeHtml(title)}">
                  <div id="iomu-arc-ring-${rowKey}" class="iomu-arc-ring"></div>
                </div>
                <div id="iomu-arc-caption-${rowKey}" class="iomu-cf-caption" hidden></div>
                <p id="iomu-arc-empty-${rowKey}" class="iomu-sp-empty" hidden></p>
                <div class="iomu-sp-progress">
                  <div class="iomu-sp-track"><span id="iomu-arc-bar-${rowKey}" class="iomu-sp-bar"></span></div>
                  <span class="iomu-sp-hint">${ARC_ICON_DRAG}${t('spDragHint')}</span>
                </div>
              </div>`;
  }

  function renderSpeakersLists() {
    ensureArcStyles();
    const rawQuery = state.speakerSearch.trim();
    const q = rawQuery.toLowerCase();
    const matches = (s) =>
      !q ||
      [L(s.positionTitle), L(s.slotLabel), L(s.fullName), L(s.presentationTitle), L(s.institution)].some((v) =>
        String(v).toLowerCase().includes(q)
      );
    const lists = {
      ws: EVENT_DATA.workshopSpeakers.filter(matches),
      sem: EVENT_DATA.conferenceSpeakers.filter(matches),
    };
    const totals = { ws: EVENT_DATA.workshopSpeakers.length, sem: EVENT_DATA.conferenceSpeakers.length };
    const queryChanged = arcLastQuery !== null && q !== arcLastQuery;
    arcLastQuery = q;

    ARC_ROWS.forEach((rowKey) => {
      const list = lists[rowKey];
      const r = arcState[rowKey];
      const stage = document.getElementById(`iomu-arc-stage-${rowKey}`);
      const ringEl = document.getElementById(`iomu-arc-ring-${rowKey}`);
      const emptyEl = document.getElementById(`iomu-arc-empty-${rowKey}`);
      const countEl = document.getElementById(`iomu-arc-count-${rowKey}`);

      if (queryChanged) {
        r.pos = null;
        r.target = null;
        r.vel = 0;
        r.drag = null;
      }
      r.center = -1;
      r.force = true;

      if (countEl) {
        countEl.textContent = q ? `${list.length} ${t('spOf')} ${totals[rowKey]}` : `${totals[rowKey]} ${t('spPeople')}`;
      }
      if (emptyEl) {
        emptyEl.hidden = list.length > 0;
        emptyEl.textContent = list.length ? '' : `${t('spEmpty')} “${rawQuery}”.`;
      }
      if (stage) stage.hidden = list.length === 0;

      bindArcRow(rowKey);
      arcMeasure(rowKey);

      if (ringEl) {
        const loop = arcIsLoop(rowKey, list.length, r.R);
        const pos = r.pos === null ? arcInitialPos(loop, list.length) : r.pos;
        const placed = arcPlace(rowKey, list.length, pos, r.R);
        ringEl.innerHTML = list.map((sp, i) => arcCardHtml(rowKey, sp, i, placed.list[i])).join('');
        r.loop = loop;
      }

      const rangeEl = document.getElementById(`iomu-arc-range-${rowKey}`);
      const barEl = document.getElementById(`iomu-arc-bar-${rowKey}`);
      const capEl = document.getElementById(`iomu-arc-caption-${rowKey}`);
      if (!list.length) {
        if (rangeEl) rangeEl.textContent = '00 / 00';
        if (barEl) barEl.style.transform = 'scaleX(0)';
        if (capEl) capEl.hidden = true;
      }
      arcSyncToggle(rowKey);
    });

    ensureArcLoop();
  }

  // ===================================================================
  // SCENE 07 — HANGING POLAROID IMAGE CAROUSEL (EXPLORE SOLO)
  // ===================================================================
  const POLAROID_CSS = `
.pl-root{position:relative;width:100%;height:clamp(510px,70vh,640px);overflow:hidden;background:radial-gradient(circle at 50% 20%,#FAF3E6 0%,#F4E9D7 65%,#EADAC0 100%);color:#14302B;user-select:none;-webkit-user-select:none;touch-action:pan-y;outline:none;cursor:grab;border-radius:1.5rem}
.pl-root[data-drag='1']{cursor:grabbing}
.pl-root:focus-visible{box-shadow:inset 0 0 0 2px #8A662C}
.pl-string{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;overflow:visible}
.pl-card{position:absolute;left:0;top:0;width:var(--pl-cw,230px);transform-origin:50% 0;will-change:transform;cursor:pointer}
.pl-print{margin-top:10px;background:#fbfaf7;padding:10px 10px 0;border:1px solid rgba(198,156,84,.45);border-radius:4px;box-shadow:0 2px 4px rgba(20,48,43,.14),0 18px 30px -16px rgba(20,48,43,.42);transition:transform .5s cubic-bezier(.2,.7,.2,1),filter .5s ease}
.pl-card[data-on='0'] .pl-print{transform:scale(.9);filter:saturate(.72) brightness(.95)}
.pl-card[data-on='1'] .pl-print{box-shadow:0 4px 10px rgba(20,48,43,.18),0 24px 40px -14px rgba(20,48,43,.45)}
.pl-shot{position:relative;aspect-ratio:1;overflow:hidden;background:#14302B;border-radius:2px}
.pl-shot img{position:absolute;inset:0;width:100%;height:100%;max-width:none;object-fit:cover;display:block;pointer-events:none}
.pl-note{height:48px;display:flex;align-items:center;justify-content:center;padding:4px 8px;text-align:center;font:italic 600 12.5px/1.18 ui-serif,Georgia,'Times New Roman',serif;color:#14302B;overflow:hidden}
.pl-peg{position:absolute;left:50%;top:0;width:10px;height:26px;margin-left:-5px;border-radius:2px;background:linear-gradient(90deg,#b88940,#ddbe82 45%,#9a6e2b);box-shadow:0 2px 4px rgba(0,0,0,.28)}
.pl-peg::after{content:'';position:absolute;left:4px;top:8px;width:2px;height:7px;background:rgba(20,48,43,.5);border-radius:1px}
.pl-bar{position:absolute;left:clamp(14px,3vw,36px);right:clamp(14px,3vw,36px);bottom:clamp(14px,2.8vh,28px);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;cursor:default;background:rgba(255,252,246,.88);border:1px solid rgba(198,156,84,.55);border-radius:18px;padding:12px 16px;backdrop-filter:blur(8px);box-shadow:0 10px 25px -12px rgba(20,48,43,.25)}
.pl-cap{flex:1 1 220px;min-width:0;overflow:hidden}
.pl-cap>*{display:block;animation:pl-in .45s cubic-bezier(.2,.8,.2,1) both}
.pl-title{font-family:Montserrat,sans-serif;font-size:clamp(14px,1.8vw,18px);font-weight:800;line-height:1.2;color:#14302B;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pl-sub{margin-top:3px;font-size:12px;line-height:1.35;color:#1F4A42;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pl-actions{display:flex;flex-wrap:wrap;align-items:center;gap:8px}
.pl-count{font:700 12px/1 Montserrat,sans-serif;letter-spacing:.12em;color:#8A662C;margin-right:4px}
.pl-count b{color:#14302B;font-weight:800}
.pl-btn{appearance:none;width:36px;height:36px;border-radius:50%;border:1.5px solid #C69C54;background:#FFFFFF;color:#14302B;display:grid;place-items:center;cursor:pointer;transition:background .2s ease,color .2s ease}
.pl-btn:hover{background:#14302B;color:#F4E9D7;border-color:#14302B}
.pl-btn:focus-visible{outline:2px solid #8A662C;outline-offset:2px}
@keyframes pl-in{from{transform:translateY(8px);opacity:0}to{transform:none;opacity:1}}
@media (prefers-reduced-motion:reduce){.pl-cap>*{animation:none}.pl-print{transition:none}}
`;

  let polaroidDestroy = null;

  function ensurePolaroidStyles() {
    if (document.getElementById('iomu-polaroid-styles')) return;
    const style = document.createElement('style');
    style.id = 'iomu-polaroid-styles';
    style.textContent = POLAROID_CSS;
    document.head.appendChild(style);
  }

  function initPolaroidCarousel() {
    if (polaroidDestroy) {
      polaroidDestroy();
      polaroidDestroy = null;
    }
    ensurePolaroidStyles();
    const root = document.getElementById('iomu-polaroid-root');
    const pathEl = document.getElementById('iomu-polaroid-path');
    if (!root || !pathEl) return;

    const dests = EVENT_DATA.soloDestinations;
    const n = dests.length;
    const cardEls = Array.from(root.querySelectorAll('.pl-card'));
    const titleEl = document.getElementById('iomu-pl-title');
    const subEl = document.getElementById('iomu-pl-sub');
    const countEl = document.getElementById('iomu-pl-count');
    const storyBtn = document.getElementById('iomu-pl-story');
    const mapLink = document.getElementById('iomu-pl-map');
    const prevBtn = document.getElementById('iomu-pl-prev');
    const nextBtn = document.getElementById('iomu-pl-next');

    const clampNum = (v, a, b) => Math.min(b, Math.max(a, v));
    const stringY = (x, w, y0, sag) => {
      const u = clampNum(x / Math.max(1, w), 0, 1);
      return y0 + 4 * sag * u * (1 - u);
    };
    const springStep = (x, v, target, dt, k = 70) => {
      const c = 2 * Math.sqrt(k);
      const nv = v + (k * (target - x) - c * v) * dt;
      return [x + nv * dt, nv];
    };
    const swingStep = (a, w, lineVel, dt, gain) => {
      const nw = w + (-38 * a - 4.2 * w + lineVel * 0.0034 * gain) * dt;
      return [clampNum(a + nw * dt, -0.6, 0.6), nw];
    };

    const sim = { off: 0, vel: 0, target: 0, a: new Array(n).fill(0), w: new Array(n).fill(0) };
    let active = 0;
    let cw = 230;
    let rw = 1000;
    let rh = 560;
    let spacing = cw * 1.1;
    let drag = null;
    let lastTouch = 0;
    let visible = true;
    let raf = 0;
    let prevTime = performance.now();
    const sag = 32;

    function syncActiveUI(idx) {
      active = idx;
      const d = dests[idx];
      if (!d) return;
      cardEls.forEach((el, i) => el.setAttribute('data-on', i === idx ? '1' : '0'));
      if (titleEl) {
        titleEl.textContent = d.name;
        titleEl.style.animation = 'none';
        void titleEl.offsetWidth;
        titleEl.style.animation = '';
      }
      if (subEl) subEl.textContent = `${L(d.category)} · ${L(d.narrativeTitle)}`;
      if (countEl) countEl.innerHTML = `<b>${pad2(idx + 1)}</b> / ${pad2(n)}`;
      if (storyBtn) storyBtn.onclick = () => selectItem({ kind: 'destination', data: d });
      if (mapLink) mapLink.href = d.mapUrl;
    }

    function goTo(i) {
      const idx = clampNum(i, 0, n - 1);
      sim.target = idx * spacing;
      syncActiveUI(idx);
    }

    function measure() {
      const r = root.getBoundingClientRect();
      if (!r.width || !r.height) return;
      rw = r.width;
      rh = r.height;
      cw = Math.round(Math.max(145, Math.min(235, rw * 0.4, rh * 0.36)));
      spacing = cw * 1.1;
      root.style.setProperty('--pl-cw', `${cw}px`);
      sim.target = active * spacing;
      sim.off = active * spacing;
    }

    measure();
    syncActiveUI(0);

    const ro = 'ResizeObserver' in window ? new ResizeObserver(measure) : null;
    if (ro) ro.observe(root);

    const io = 'IntersectionObserver' in window
      ? new IntersectionObserver(([e]) => {
          visible = e.isIntersecting;
          if (visible && !raf) {
            prevTime = performance.now();
            raf = requestAnimationFrame(frame);
          }
        })
      : null;
    if (io) io.observe(root);

    function frame(now) {
      raf = 0;
      if (!visible || !root.isConnected) return;
      const dt = Math.min(0.033, Math.max(0.001, (now - prevTime) / 1000));
      prevTime = now;
      const y0 = Math.max(20, rh * 0.08);
      const gain = state.prefersReducedMotion ? 0 : 1;

      let lineVel = 0;
      if (drag && drag.moved) {
        lineVel = drag.v * 1000;
      } else {
        const before = sim.off;
        [sim.off, sim.vel] = springStep(sim.off, sim.vel, sim.target, dt);
        lineVel = -(sim.off - before) / dt;
      }

      const near = clampNum(Math.round(sim.off / spacing), 0, n - 1);
      for (let i = 0; i < n; i++) {
        const el = cardEls[i];
        if (!el) continue;
        const x = rw / 2 + i * spacing - sim.off;
        if (x < -cw * 1.5 || x > rw + cw * 1.5) {
          el.style.visibility = 'hidden';
          continue;
        }
        el.style.visibility = 'visible';
        let a = sim.a[i] || 0;
        let av = sim.w[i] || 0;
        [a, av] = swingStep(a, av, lineVel, dt, gain);
        if (gain) a += Math.sin(now / 1300 + i * 1.7) * 0.0009 * gain;
        sim.a[i] = a;
        sim.w[i] = av;
        const y = stringY(x, rw, y0, sag) - 6;
        el.style.transform = `translate(${(x - cw / 2).toFixed(1)}px,${y.toFixed(1)}px) rotate(${a.toFixed(4)}rad)`;
        el.style.zIndex = String(i === near ? n + 1 : n - Math.abs(i - near));
      }

      pathEl.setAttribute('d', `M0 ${y0} Q${rw / 2} ${y0 + 2 * sag} ${rw} ${y0}`);
      if (near !== active) syncActiveUI(near);
      raf = requestAnimationFrame(frame);
    }

    raf = requestAnimationFrame(frame);

    const autoTimer = window.setInterval(() => {
      if (document.hidden || drag || !visible || performance.now() - lastTouch < 5000) return;
      goTo(active >= n - 1 ? 0 : active + 1);
    }, 5200);

    const onDown = (e) => {
      if (e.target.closest('.pl-bar')) return;
      lastTouch = performance.now();
      drag = { x: e.clientX, off: sim.off, lx: e.clientX, lt: performance.now(), v: 0, moved: false };
    };
    const onMove = (e) => {
      if (!drag) return;
      const dx = e.clientX - drag.x;
      if (!drag.moved && Math.abs(dx) > 4) {
        drag.moved = true;
        root.setAttribute('data-drag', '1');
        try {
          root.setPointerCapture(e.pointerId);
        } catch (err) {
          /* ignore */
        }
      }
      if (!drag.moved) return;
      const now = performance.now();
      const dt = Math.max(1, now - drag.lt);
      drag.v = 0.7 * ((e.clientX - drag.lx) / dt) + 0.3 * drag.v;
      drag.lx = e.clientX;
      drag.lt = now;
      const max = (n - 1) * spacing;
      let off = drag.off - dx;
      if (off < 0) off *= 0.35;
      if (off > max) off = max + (off - max) * 0.35;
      sim.off = off;
    };
    const onUp = (e) => {
      const d = drag;
      drag = null;
      lastTouch = performance.now();
      if (!d) return;
      if (d.moved) {
        root.setAttribute('data-drag', '0');
        sim.vel = -d.v * 1000;
        goTo(clampNum(Math.round((sim.off - d.v * 180) / spacing), 0, n - 1));
        return;
      }
      const card = e.target.closest('[data-pl-i]');
      if (card) {
        const idx = Number(card.getAttribute('data-pl-i'));
        if (idx === active && dests[idx]) {
          selectItem({ kind: 'destination', data: dests[idx] });
        } else {
          goTo(idx);
        }
      }
    };
    const onKey = (e) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        lastTouch = performance.now();
        goTo(active + 1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        lastTouch = performance.now();
        goTo(active - 1);
      }
    };

    root.addEventListener('pointerdown', onDown);
    root.addEventListener('pointermove', onMove);
    root.addEventListener('pointerup', onUp);
    root.addEventListener('pointercancel', onUp);
    root.addEventListener('keydown', onKey);
    if (prevBtn) prevBtn.onclick = () => { lastTouch = performance.now(); goTo(active - 1); };
    if (nextBtn) nextBtn.onclick = () => { lastTouch = performance.now(); goTo(active + 1); };

    polaroidDestroy = () => {
      if (raf) cancelAnimationFrame(raf);
      window.clearInterval(autoTimer);
      if (ro) ro.disconnect();
      if (io) io.disconnect();
      root.removeEventListener('pointerdown', onDown);
      root.removeEventListener('pointermove', onMove);
      root.removeEventListener('pointerup', onUp);
      root.removeEventListener('pointercancel', onUp);
      root.removeEventListener('keydown', onKey);
    };
  }

  const WS_CSS = [
    '.iomu-ws-acc-list{display:flex;flex-direction:column;gap:12px}',
    '.iomu-ws-item{border:1px solid rgba(198,156,84,.48);border-radius:16px;background:rgba(255,255,255,.84);overflow:hidden;box-shadow:0 6px 18px rgba(20,48,43,.06);transition:border-color .2s ease,box-shadow .2s ease}',
    '.iomu-ws-item.is-open{border-color:#C69C54;background:#fff;box-shadow:0 12px 26px rgba(20,48,43,.1)}',
    '.iomu-ws-trigger{width:100%;display:flex;align-items:center;justify-content:space-between;gap:14px;padding:16px 20px;background:#1F4A42;color:#F4E9D7;border:0;text-align:left;cursor:pointer;transition:background-color .2s ease,color .2s ease}',
    '.iomu-ws-item.is-open .iomu-ws-trigger,.iomu-ws-trigger:hover{background:#14302B;color:#fff}',
    '.iomu-ws-trigger-meta{display:flex;flex-direction:column;gap:3px;min-width:0}',
    '.iomu-ws-badge{font-size:10px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:#DDBE82}',
    '.iomu-ws-title{font-family:Montserrat,sans-serif;font-size:clamp(14px,1.5vw,16.5px);font-weight:700;line-height:1.35;color:inherit}',
    '.iomu-ws-chevron{flex-shrink:0;width:28px;height:28px;border-radius:9999px;border:1px solid rgba(198,156,84,.55);display:grid;place-items:center;color:#DDBE82;transition:transform .25s ease,background-color .2s ease}',
    '.iomu-ws-item.is-open .iomu-ws-chevron{transform:rotate(180deg);background:#C69C54;color:#14302B;border-color:#C69C54}',
    '.iomu-ws-panel{padding:20px 22px 22px;border-top:1px solid rgba(198,156,84,.3);color:#2B2B2B}',
    '.iomu-ws-overview{font-size:13.5px;line-height:1.68;color:#2B2B2B}',
    '.iomu-ws-subhead{margin-top:14px;font-family:Montserrat,sans-serif;font-size:12.5px;font-weight:800;text-transform:uppercase;letter-spacing:.08em;color:#14302B}',
    '.iomu-ws-bullets{margin:8px 0 0;padding-left:18px;list-style:disc;display:flex;flex-direction:column;gap:6px;font-size:13px;line-height:1.58;color:#1F4A42}',
    '.iomu-ws-bullets li::marker{color:#8A662C}',
    '.iomu-ws-divider{margin:16px 0;border:0;border-top:1px solid rgba(198,156,84,.35)}',
    '.iomu-ws-cta{display:inline-flex;align-items:center;gap:8px;padding:10px 20px;border-radius:9999px;background:#C69C54;color:#14302B;font-family:Montserrat,sans-serif;font-size:12px;font-weight:800;letter-spacing:.04em;text-decoration:none;box-shadow:0 6px 16px rgba(198,156,84,.28);transition:background-color .2s ease,transform .2s ease}',
    '.iomu-ws-cta:hover{background:#DDBE82;transform:translateY(-1px)}',
    '.iomu-ws-side-card{border:1px solid rgba(198,156,84,.55);border-radius:20px;background:#fff;padding:22px;box-shadow:0 16px 36px rgba(20,48,43,.11);transition:box-shadow .25s ease}',
    '.iomu-ws-side-card:hover{box-shadow:0 22px 44px rgba(20,48,43,.16)}',
    '.iomu-ws-photo-wrap{position:relative;border-radius:14px;overflow:hidden;border:1px solid rgba(198,156,84,.45);background:#14302B;aspect-ratio:16/10}',
    '.iomu-ws-photo-wrap img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .5s ease}',
    '.iomu-ws-photo-wrap:hover img{transform:scale(1.04)}',
    '.iomu-ws-photo-badge{position:absolute;left:10px;bottom:10px;padding:4px 10px;border-radius:9999px;background:rgba(20,48,43,.88);border:1px solid rgba(198,156,84,.65);color:#F4E9D7;font-size:10px;font-weight:700;letter-spacing:.06em;backdrop-filter:blur(4px)}',
    '.iomu-ws-side-btn-primary{width:100%;display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:13px 18px;border-radius:12px;background:#C69C54;color:#14302B;font-family:Montserrat,sans-serif;font-size:12.5px;font-weight:800;text-transform:uppercase;letter-spacing:.06em;text-decoration:none;border:0;cursor:pointer;box-shadow:0 8px 20px rgba(198,156,84,.28);transition:background-color .2s ease,transform .2s ease}',
    '.iomu-ws-side-btn-primary:hover{background:#DDBE82;transform:translateY(-1px)}',
    '.iomu-ws-side-btn-secondary{margin-top:10px;width:100%;display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:11px 18px;border-radius:12px;background:#14302B;border:1px solid rgba(198,156,84,.55);color:#F4E9D7;font-family:Montserrat,sans-serif;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.06em;cursor:pointer;transition:background-color .2s ease}',
    '.iomu-ws-side-btn-secondary:hover{background:#1F4A42}',
    '.iomu-ws-menu-box{border:1px solid rgba(198,156,84,.5);border-radius:20px;background:rgba(255,255,255,.92);overflow:hidden;box-shadow:0 10px 28px rgba(20,48,43,.08)}',
    '.iomu-ws-menu-head{padding:14px 18px;background:#14302B;color:#C69C54;font-family:Montserrat,sans-serif;font-size:12px;font-weight:800;letter-spacing:.18em;text-transform:uppercase;border-bottom:2px solid #C69C54}',
    '.iomu-ws-menu-list{display:flex;flex-direction:column}',
    '.iomu-ws-menu-link{width:100%;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:12px 18px;border:0;border-bottom:1px solid rgba(198,156,84,.28);background:transparent;color:#14302B;font-size:13px;font-weight:600;text-align:left;cursor:pointer;transition:background-color .18s ease,color .18s ease,padding-left .18s ease}',
    '.iomu-ws-menu-link:last-child{border-bottom:0}',
    '.iomu-ws-menu-link:hover{background:rgba(244,233,215,.72);color:#8A662C;padding-left:22px}',
    '.iomu-ws-menu-link svg{width:14px;height:14px;flex-shrink:0;color:#8A662C}',
    '.iomu-prog-more-title{margin-top:20px;padding-bottom:8px;font-family:Montserrat,sans-serif;font-size:11px;font-weight:800;letter-spacing:.18em;text-transform:uppercase;color:#8A662C;border-bottom:2px solid rgba(198,156,84,.45)}',
    '.iomu-prog-more-list{display:flex;flex-direction:column}',
    '.iomu-prog-more-btn{width:100%;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:13px 6px;border:0;border-bottom:1px solid rgba(198,156,84,.32);background:transparent;color:#14302B;text-align:left;cursor:pointer;transition:background-color .18s ease,padding-left .2s ease,color .18s ease}',
    '.iomu-prog-more-btn:last-child{border-bottom:0}',
    '.iomu-prog-more-btn:hover{background:rgba(244,233,215,.55);padding-left:12px;color:#8A662C}',
    '.iomu-prog-more-left{display:flex;align-items:center;gap:10px;min-width:0}',
    '.iomu-prog-more-icon{flex-shrink:0;width:24px;height:24px;border-radius:9999px;background:rgba(20,48,43,.08);color:#14302B;display:grid;place-items:center;transition:background-color .18s ease,color .18s ease,transform .18s ease}',
    '.iomu-prog-more-btn:hover .iomu-prog-more-icon{background:#14302B;color:#C69C54;transform:translateX(2px)}',
    '.iomu-prog-more-name{font-family:Montserrat,sans-serif;font-size:14px;font-weight:700;color:inherit;display:block}',
    '.iomu-prog-more-sub{font-size:11px;color:#1F4A42;opacity:.85;display:block;margin-top:1px}',
    '.iomu-prog-more-pill{flex-shrink:0;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:#8A662C;background:rgba(244,233,215,.8);border:1px solid rgba(198,156,84,.5);padding:3px 9px;border-radius:9999px}',
    '.iomu-prog-modal-tabs{display:flex;flex-wrap:wrap;gap:6px;margin-top:12px}',
    '.iomu-prog-tab{padding:6px 13px;border-radius:9999px;border:1px solid rgba(198,156,84,.55);background:rgba(255,255,255,.12);color:#F4E9D7;font-family:Montserrat,sans-serif;font-size:11px;font-weight:700;cursor:pointer;transition:all .18s ease}',
    '.iomu-prog-tab:hover{background:rgba(198,156,84,.28)}',
    '.iomu-prog-tab.is-active{background:#C69C54;color:#14302B;border-color:#C69C54}',
    '.iomu-prog-table{width:100%;border-collapse:collapse;font-size:12px;border-radius:12px;overflow:hidden;border:1px solid rgba(198,156,84,.45)}',
    '.iomu-prog-table th{background:#14302B;color:#F4E9D7;padding:10px 12px;text-align:left;font-family:Montserrat,sans-serif;font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase}',
    '.iomu-prog-table td{padding:10px 12px;border-top:1px solid rgba(198,156,84,.28);color:#14302B;background:#fff}',
    '.iomu-prog-table tr:nth-child(even) td{background:rgba(244,233,215,.35)}',
    '@media (max-width:640px){.iomu-ws-trigger{padding:14px 15px}.iomu-ws-panel{padding:16px 15px 18px}.iomu-ws-side-card{padding:16px}}'
  ].join('\n');

  function ensureWorkshopStyles() {
    if (document.getElementById('iomu-ws-styles')) return;
    const style = document.createElement('style');
    style.id = 'iomu-ws-styles';
    style.textContent = WS_CSS;
    document.head.appendChild(style);
  }

  function renderWorkshopAccordion(containerId = 'iomu-modal-workshop-accordion') {
    ensureWorkshopStyles();
    const container = document.getElementById(containerId);
    if (!container) return;
    const items = EVENT_DATA.workshopsAccordion || [];
    container.innerHTML = items
      .map((ws) => {
        const isOpen = state.activeWorkshopId === ws.id;
        return `
        <article class="iomu-ws-item${isOpen ? ' is-open' : ''}">
          <button type="button" class="iomu-ws-trigger" data-ws-accordion-toggle="${ws.id}" aria-expanded="${isOpen ? 'true' : 'false'}">
            <span class="iomu-ws-trigger-meta">
              <span class="iomu-ws-badge">${L(ws.badge)}</span>
              <span class="iomu-ws-title">${L(ws.title)}</span>
            </span>
            <span class="iomu-ws-chevron" aria-hidden="true">
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="m4 6 4 4 4-4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </span>
          </button>
          ${
            isOpen
              ? `<div class="iomu-ws-panel">
                  <p class="iomu-ws-overview">${L(ws.overview)}</p>
                  <p class="iomu-ws-subhead">${t('wsParticipantsWill')}</p>
                  <ul class="iomu-ws-bullets">
                    ${L(ws.participantsWill).map((pt) => `<li>${pt}</li>`).join('')}
                  </ul>
                  <hr class="iomu-ws-divider" />
                  <a href="${ws.registerUrl || EVENT_DATA.reservationUrl}" target="_blank" rel="noreferrer" class="iomu-ws-cta">${L(ws.ctaLabel)} ↗</a>
                </div>`
              : ''
          }
        </article>`;
      })
      .join('');

    container.querySelectorAll('[data-ws-accordion-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-ws-accordion-toggle');
        state.activeWorkshopId = state.activeWorkshopId === id ? null : id;
        renderWorkshopAccordion(containerId);
      });
    });
  }

  function openAboutDetailModal(tabKey = 'grand-event') {
    ensureWorkshopStyles();
    const modal = document.getElementById('iomu-about-detail-modal');
    if (!modal) return;
    const isId = state.lang === 'id';
    const soloIntroLandmarks = EVENT_DATA.landmarks.filter((l) => l.chapterId === 'about');
    const tabs = [
      { id: 'grand-event', label: t('aboutMoreGrand') },
      { id: 'audience', label: t('aboutMoreAudience') },
      { id: 'solo', label: t('aboutMoreSolo') },
      { id: 'sponsors', label: t('aboutMoreSponsors') },
    ];
    const current = tabs.some((tb) => tb.id === tabKey) ? tabKey : 'grand-event';

    let bodyHtml = '';
    if (current === 'grand-event') {
      bodyHtml = `
        <div class="space-y-4">
          <div class="grid gap-4 sm:grid-cols-2">
            ${EVENT_DATA.grandEventSections
              .map(
                (item) => `
              <article class="rounded-2xl border border-kawung-gold/55 bg-white/90 p-5 shadow-sm">
                <span class="text-[10px] font-bold uppercase tracking-widest text-dark-gold">${L(item.subtitle)}</span>
                <h3 class="mt-1 font-display text-base font-extrabold text-keraton">${L(item.title)}</h3>
                <p class="mt-2 text-xs leading-relaxed text-emerald">${L(item.description)}</p>
              </article>`
              )
              .join('')}
          </div>
        </div>`;
    } else if (current === 'audience') {
      const targetGroups = isId
        ? [
            'Dokter Spesialis Kedokteran Okupasi (Sp.Ok) & Spesialis Terkait',
            'Peserta Program Pendidikan Dokter Spesialis Okupasi (PPDS)',
            'Mahasiswa Magister Kedokteran Kerja (MKK), K3 (MKKK) & IKM (MPH)',
            'Dokter Perusahaan & Dokter Layanan Primer',
            'Perawat & Paramedis Kesehatan Kerja',
            'Praktisi K3, Higiene Industri, HR & HSE dari Berbagai Industri',
          ]
        : [
            'Occupational Medicine Specialists (Sp.Ok) & Allied Medical Specialists',
            'Residents of the Occupational Medicine Specialist Program (PPDS)',
            'Graduate Students in MKK, MKKK (OHS), and Public Health (MPH)',
            'Company Physicians & Primary Care Doctors',
            'Occupational Health Nurses & Workplace Paramedics',
            'OHS, Industrial Hygiene, HR & HSE Professionals across Industries',
          ];
      bodyHtml = `
        <div class="space-y-5">
          <div>
            <span class="inline-block rounded-full border border-kawung-gold bg-ivory px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-dark-gold">
              ${isId ? 'Peserta & Mitra Internasional' : 'Target Disciplines & International Partners'}
            </span>
            <h3 class="mt-2 font-display text-xl font-extrabold text-keraton">
              ${isId ? 'Siapa yang Dirancang Mengikuti IOMU 2027?' : 'Who Should Attend & Global Collaborations'}
            </h3>
          </div>
          <div class="grid gap-2.5 sm:grid-cols-2">
            ${targetGroups.map((g, idx) => `<div class="rounded-xl border border-kawung-gold/45 bg-white/90 px-3.5 py-2.5 text-xs font-semibold text-keraton"><span class="mr-2 font-bold text-dark-gold">${pad2(idx + 1)}.</span>${g}</div>`).join('')}
          </div>
          <div class="rounded-2xl border border-kawung-gold/60 bg-keraton p-5 text-ivory">
            <p class="font-display text-xs font-extrabold uppercase tracking-wider text-kawung-gold">${t('associatesTitle')}</p>
            <div class="mt-3 flex flex-wrap gap-2.5">
              ${EVENT_DATA.associates.map((a) => `<span class="rounded-full border border-kawung-gold/65 bg-emerald/80 px-4 py-1.5 text-xs font-bold text-ivory">${a.name} — <span class="font-normal text-light-gold">${a.full}</span></span>`).join('')}
            </div>
          </div>
        </div>`;
    } else if (current === 'solo') {
      bodyHtml = `
        <div class="space-y-5">
          <div class="rounded-2xl border border-kawung-gold/65 bg-keraton p-5 text-ivory iomu-kawung-accent">
            <h3 class="font-display text-lg font-extrabold text-kawung-gold">${t('aboutSoloTitle')}</h3>
            <p class="mt-2 text-xs leading-relaxed text-ivory/90 sm:text-sm">${t('aboutSoloBody')}</p>
          </div>
          <div>
            <h4 class="font-display text-xs font-extrabold uppercase tracking-wider text-dark-gold">${t('aboutLandmarksTitle')}</h4>
            <div class="mt-3 grid gap-3 sm:grid-cols-2">
              ${soloIntroLandmarks
                .map(
                  (lm) => `
                <button type="button" data-modal-select-landmark="${lm.id}" class="rounded-2xl border border-kawung-gold/60 bg-white/90 p-4 text-left text-keraton shadow-sm transition hover:border-keraton hover:bg-white">
                  <span class="text-[10px] font-bold uppercase tracking-wider text-dark-gold">📍 ${L(lm.category)}</span>
                  <h5 class="mt-1 font-display text-sm font-extrabold text-keraton">${lm.name}</h5>
                  <p class="mt-1 text-xs leading-relaxed text-emerald">${L(lm.culturalHighlight)}</p>
                </button>`
                )
                .join('')}
            </div>
          </div>
        </div>`;
    } else {
      bodyHtml = `
        <div class="space-y-5">
          <div class="rounded-2xl border border-kawung-gold/60 bg-white/90 p-5 text-center text-keraton shadow-sm">
            <h3 class="font-display text-base font-extrabold uppercase tracking-wider text-keraton">${t('sponsorsTitle')}</h3>
            <p class="mt-1 text-xs text-dark-gold">${t('sponsorsSub')}</p>
            <div class="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <div class="rounded-xl border border-dashed border-kawung-gold/70 bg-ivory/60 py-5 text-xs font-bold text-emerald">Sponsor Slot 01</div>
              <div class="rounded-xl border border-dashed border-kawung-gold/70 bg-ivory/60 py-5 text-xs font-bold text-emerald">Sponsor Slot 02</div>
              <div class="rounded-xl border border-dashed border-kawung-gold/70 bg-ivory/60 py-5 text-xs font-bold text-emerald">Sponsor Slot 03</div>
              <div class="rounded-xl border border-dashed border-kawung-gold/70 bg-ivory/60 py-5 text-xs font-bold text-emerald">Sponsor Slot 04</div>
            </div>
          </div>
          <div class="rounded-2xl border border-kawung-gold/60 bg-keraton p-5 text-ivory">
            <h4 class="font-display text-sm font-extrabold uppercase tracking-wider text-kawung-gold">${t('contactHeading')}</h4>
            <p class="mt-1 text-xs text-ivory/85">${t('contactSub')}</p>
            <div class="mt-3 space-y-1.5 text-xs">
              ${EVENT_DATA.contacts.map((c) => `<p class="font-semibold text-light-gold">📞 ${c.name}: <a href="${c.wa}" target="_blank" rel="noreferrer" class="underline hover:text-ivory">${c.phone}</a></p>`).join('')}
              <p class="font-semibold text-ivory/90">✉ <a href="mailto:${EVENT_DATA.email}" class="underline hover:text-kawung-gold">${EVENT_DATA.email}</a></p>
            </div>
          </div>
        </div>`;
    }

    modal.innerHTML = `
      <div class="iomu-modal-zoom relative flex w-full max-w-4xl flex-col overflow-hidden rounded-3xl border-2 border-kawung-gold bg-ivory text-keraton shadow-keraton" style="max-height:88vh;">
        <div class="shrink-0 bg-keraton px-5 py-4 text-ivory sm:px-7">
          <div class="flex items-start justify-between gap-3">
            <div>
              <span class="text-[10px] font-bold uppercase tracking-[0.2em] text-kawung-gold">ABOUT IOMU 2027 · MORE DETAILS</span>
              <h2 class="mt-0.5 font-display text-base font-extrabold text-ivory sm:text-xl">${tabs.find((tb) => tb.id === current).label}</h2>
            </div>
            <button id="iomu-about-modal-close" type="button" class="rounded-full border border-kawung-gold/60 bg-emerald/80 px-3 py-1 text-xs font-bold text-ivory transition hover:bg-kawung-gold hover:text-keraton">✕</button>
          </div>
          <div class="iomu-prog-modal-tabs">
            ${tabs.map((tb) => `<button type="button" data-about-modal-tab="${tb.id}" class="iomu-prog-tab${tb.id === current ? ' is-active' : ''}">${tb.label}</button>`).join('')}
          </div>
        </div>
        <div class="overflow-y-auto p-5 sm:p-7">${bodyHtml}</div>
        <div class="flex shrink-0 flex-wrap items-center justify-start gap-3 border-t border-kawung-gold/40 bg-white/80 px-5 py-3.5 sm:px-7">
          <button id="iomu-about-modal-prog" type="button" class="rounded-full border border-keraton/40 bg-white px-4 py-2 font-display text-xs font-bold text-keraton hover:border-keraton hover:bg-ivory">${t('wsScript')} ↓</button>
        </div>
      </div>`;

    modal.classList.remove('hidden');
    const closeBtn = document.getElementById('iomu-about-modal-close');
    if (closeBtn) closeBtn.onclick = () => modal.classList.add('hidden');
    modal.onclick = (e) => {
      if (e.target === modal) modal.classList.add('hidden');
    };
    const progBtn = document.getElementById('iomu-about-modal-prog');
    if (progBtn) {
      progBtn.onclick = () => {
        modal.classList.add('hidden');
        navigateToChapter('workshops');
      };
    }
    modal.querySelectorAll('[data-about-modal-tab]').forEach((tabBtn) => {
      tabBtn.addEventListener('click', () => openAboutDetailModal(tabBtn.getAttribute('data-about-modal-tab')));
    });
    modal.querySelectorAll('[data-modal-select-landmark]').forEach((lmBtn) => {
      lmBtn.addEventListener('click', () => {
        const id = lmBtn.getAttribute('data-modal-select-landmark');
        const found = EVENT_DATA.landmarks.find((l) => l.id === id);
        if (found) {
          modal.classList.add('hidden');
          selectWorldItem({ type: 'landmark', data: found });
        }
      });
    });
  }

  function openPdfPreviewModal(pdfUrl, titleText) {
    const modal = document.getElementById('iomu-pdf-preview-modal');
    if (!modal) return;
    const isId = state.lang === 'id';
    const safeUrl = pdfUrl || ASSETS.callForAbstractsPdf;
    modal.innerHTML = `
      <div class="iomu-modal-zoom relative flex w-full max-w-5xl flex-col overflow-hidden rounded-3xl border-2 border-kawung-gold bg-ivory text-keraton shadow-keraton" style="height:90vh;max-height:92vh;">
        <div class="flex shrink-0 flex-wrap items-center justify-between gap-3 bg-keraton px-5 py-3.5 text-ivory sm:px-7">
          <div>
            <span class="text-[10px] font-bold uppercase tracking-[0.2em] text-kawung-gold">IOMU XIX SOLO 2027 · PDF</span>
            <h2 class="mt-0.5 font-display text-sm font-extrabold text-ivory sm:text-lg">${escapeHtml(titleText)}</h2>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <a href="${safeUrl}" target="_blank" rel="noreferrer" class="rounded-full border border-kawung-gold/70 bg-emerald/80 px-3 py-1.5 font-display text-[11px] font-bold text-ivory transition hover:bg-emerald">${isId ? 'Buka Tab Baru' : 'Open New Tab'} ↗</a>
            <a href="${safeUrl}" download="IOMU-2027-Call-for-Abstracts.pdf" class="rounded-full bg-kawung-gold px-3.5 py-1.5 font-display text-[11px] font-extrabold text-keraton transition hover:bg-light-gold">${isId ? 'Unduh PDF' : 'Download PDF'}</a>
            <button id="iomu-pdf-modal-close" type="button" class="rounded-full border border-kawung-gold/60 bg-emerald/80 px-3 py-1.5 text-xs font-bold text-ivory transition hover:bg-kawung-gold hover:text-keraton">✕</button>
          </div>
        </div>
        <div class="relative flex-1 bg-keraton/90" style="min-height:0;">
          <iframe src="${safeUrl}#view=FitH" title="${escapeHtml(titleText)}" class="h-full w-full bg-white" style="width:100%;height:100%;border:0;"></iframe>
        </div>
      </div>`;
    modal.classList.remove('hidden');
    const closeBtn = document.getElementById('iomu-pdf-modal-close');
    if (closeBtn) closeBtn.onclick = () => modal.classList.add('hidden');
    modal.onclick = (e) => {
      if (e.target === modal) modal.classList.add('hidden');
    };
  }

  function openProgramDetailModal(tabKey = 'conference') {
    ensureWorkshopStyles();
    const modal = document.getElementById('iomu-program-detail-modal');
    if (!modal) return;
    const isId = state.lang === 'id';
    const tabs = [
      { id: 'conference', label: t('wsMoreConf') },
      { id: 'workshop', label: t('wsMoreWorkshop') },
      { id: 'pricing', label: t('wsMorePricing') },
      { id: 'oral-poster', label: t('wsMoreOralPoster') },
      { id: 'rundown', label: isId ? 'Rundown Acara' : 'Event Rundown' },
    ];
    const current = tabs.some((tb) => tb.id === tabKey) ? tabKey : 'conference';

    const conferenceRegisterUrl = 'https://event.perdoki.or.id/events/show/a388a572-c85b-490f-a9ec-0504ad713c00';
    const symposiumTopics = isId
      ? [
          'Menjembatani Standar Kesehatan Kerja Global dengan Regulasi dan Praktik Tempat Kerja Lokal',
          'Human-in-the-Loop AI: Mengintegrasikan Teknologi dan Penilaian Klinis secara Aman',
          'Penilaian Dampak Kesehatan (HIA) Lanjut untuk Keberlanjutan Industri dan Masyarakat',
          'Sistem Manajemen Risiko Kelelahan (FRMS) untuk Industri Berisiko Tinggi dan Kerja Shift',
          'Pencegahan, Pengendalian Ergonomi, dan Strategi Return-to-Work untuk Gangguan Muskuloskeletal Akibat Kerja (WRMSDs)',
          'Penalaran Etiologis: Meminimalkan Bias Kognitif dan Noise dalam Diagnosis Penyakit Akibat Kerja',
          'Bahaya Kimia, Fisik, dan Biologis Baru pada Proses Industri Modern',
          'Manajemen Risiko Psikososial, Pencegahan Burnout, dan Ketahanan Kesehatan Mental',
          'Inovasi dalam Surveilans Kesehatan Kerja, Biomarker, dan Deteksi Dini',
          'Kelaikan Kerja (Fitness-for-Work) dan Manajemen Disabilitas pada Tenaga Kerja yang Menua dan Beragam',
          'Adaptasi Perubahan Iklim dan Manajemen Tekanan Panas bagi Pekerja Luar Ruang dan Industri',
          'Memperkuat Kolaborasi antara Dokter Kesehatan Kerja, Tim K3 (HSE), dan Manajemen',
          'Dan berbagai topik lainnya',
        ]
      : [
          'Bridging Global Occupational Health Standards with Local Workplace Regulations and Practice',
          'Human-in-the-Loop AI: Integrating Technology and Clinical Judgment Safely',
          'Advanced Health Impact Assessment (HIA) for Industrial and Community Sustainability',
          'Fatigue Risk Management Systems (FRMS) for High-Risk and Shift-Work Industries',
          'Prevention, Ergonomic Control, and Return-to-Work Strategies for Work-Related Musculoskeletal Disorders (WRMSDs)',
          'Etiologic Reasoning: Minimizing Cognitive Bias and Noise in Occupational Disease Diagnosis',
          'Emerging Chemical, Physical, and Biological Hazards in Modern Industrial Processes',
          'Psychosocial Risk Management, Burnout Prevention, and Mental Health Resilience',
          'Innovations in Occupational Health Surveillance, Biomarkers, and Early Detection',
          'Fitness-for-Work and Disability Management in an Aging and Diverse Workforce',
          'Climate Change Adaptation and Heat Stress Management for Outdoor and Industrial Workers',
          'Strengthening Collaboration Between Occupational Health Physicians, HSE Teams, and Management',
          'And many other topics',
        ];

    let bodyHtml = '';
    if (current === 'conference') {
      bodyHtml = `
        <div class="space-y-5">
          <div class="grid gap-5 lg:grid-cols-12 lg:items-center">
            <div class="lg:col-span-7 space-y-3">
              <span class="inline-block rounded-full border border-kawung-gold bg-ivory px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-dark-gold">
                ${isId ? 'Simposium · 8–9 Mei 2027' : 'Symposium · May 8–9, 2027'}
              </span>
              <h3 class="font-display text-lg font-extrabold leading-snug text-keraton sm:text-xl">
                ${
                  isId
                    ? 'Symposium: From Global Evidence to Local Impact: Advancing Occupational Medicine for Healthy, Resilient, and Sustainable Workforces'
                    : 'Symposium: From Global Evidence to Local Impact: Advancing Occupational Medicine for Healthy, Resilient, and Sustainable Workforces'
                }
              </h3>
              <p class="text-xs leading-relaxed text-emerald sm:text-sm">
                ${
                  isId
                    ? 'Konferensi ini mempertemukan dokter spesialis kedokteran okupasi, dokter layanan primer, praktisi K3, profesional sumber daya manusia, pembuat kebijakan, dan peneliti dengan tujuan bersama — menerjemahkan bukti ilmiah global menjadi dampak nyata di tingkat lokal.'
                    : 'This conference unites occupational medicine specialists, primary care doctors, safety practitioners, human resource professionals, policymakers, and researchers who share a common goal — translating global scientific evidence into tangible local impact.'
                }
              </p>
            </div>
            <div class="lg:col-span-5">
              <div class="overflow-hidden rounded-2xl border border-kawung-gold/60 bg-keraton shadow-sm">
                <img src="${galleryBase}/gallery-01.jpg" alt="IOMU Conference Plenary Hall" class="h-44 w-full object-cover" />
              </div>
            </div>
          </div>
          <div class="space-y-2.5 text-xs leading-relaxed text-keraton sm:text-sm">
            <p>
              ${
                isId
                  ? 'Dengan tema “From Global Evidence to Local Impact: Advancing Occupational Medicine for Healthy, Resilient, and Sustainable Workforces,” IOMU tahun ini menyoroti jembatan penting antara praktik terbaik internasional, riset mutakhir, dan realitas harian dunia kerja yang terus berkembang. Mulai dari kecerdasan buatan dan penilaian dampak lanjut hingga manajemen kelelahan serta kesehatan muskuloskeletal, simposium ini mendorong solusi berbasis bukti yang aplikatif sesuai kebutuhan tenaga kerja dan regulasi lokal.'
                  : 'With the theme “From Global Evidence to Local Impact: Advancing Occupational Medicine for Healthy, Resilient, and Sustainable Workforces,” this year’s IOMU highlights the critical bridge between international best practices, cutting-edge research, and the day-to-day realities of evolving workplaces. From artificial intelligence and advanced impact assessments to fatigue management and musculoskeletal health, the symposium encourages actionable, evidence-based solutions tailored to local workforce needs and regulatory contexts.'
              }
            </p>
            <p>
              ${
                isId
                  ? 'Acara ini berfokus pada pemberdayaan praktisi untuk mengadaptasi standar global ke dalam program kesehatan kerja praktis, memperkuat ketajaman diagnostik dan medikolegal, serta membangun kolaborasi lintas sektor yang inklusif guna melindungi dan meningkatkan kesehatan pekerja di berbagai industri.'
                  : 'The event focuses on empowering practitioners to adapt global standards into practical occupational health programs, strengthening diagnostic and medicolegal rigor, and fostering inclusive cross-sector collaboration to protect and promote worker health across industries.'
              }
            </p>
          </div>
          <div>
            <h4 class="font-display text-xs font-extrabold uppercase tracking-wider text-dark-gold">
              ${isId ? 'Kuliah dan sesi ilmiah akan membahas pembaruan utama dalam kedokteran okupasi, meliputi:' : 'Lectures and scientific sessions will cover key updates in occupational medicine, including:'}
            </h4>
            <ul class="mt-2.5 grid gap-2 sm:grid-cols-2">
              ${symposiumTopics.map((topic, idx) => `<li class="rounded-xl border border-kawung-gold/45 bg-white/90 px-3.5 py-2.5 text-xs font-semibold text-keraton"><span class="mr-2 font-bold text-dark-gold">${pad2(idx + 1)}.</span>${topic}</li>`).join('')}
            </ul>
          </div>
          <div class="pt-1">
            <a href="${conferenceRegisterUrl}" target="_blank" rel="noreferrer" class="inline-flex items-center gap-2 rounded-full bg-kawung-gold px-6 py-2.5 font-display text-xs font-extrabold uppercase tracking-wider text-keraton shadow-sm transition hover:bg-light-gold">
              ${isId ? 'Daftar Symposium' : 'Register Symposium'} ↗
            </a>
          </div>
        </div>`;
    } else if (current === 'workshop') {
      bodyHtml = `
        <div class="space-y-4">
          <div>
            <span class="inline-block rounded-full border border-kawung-gold bg-ivory px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-dark-gold">
              ${isId ? 'Hari Workshop · Jumat, 7 Mei 2027' : 'Workshop Day · Friday, May 7, 2027'}
            </span>
            <h3 class="mt-2 font-display text-xl font-extrabold text-keraton">
              ${isId ? 'Lima Workshop Praktik Kedokteran Okupasi' : 'Five Hands-On Occupational Medicine Workshops'}
            </h3>
            <p class="mt-1 text-xs leading-relaxed text-emerald sm:text-sm">
              ${
                isId
                  ? 'Klik setiap judul workshop di bawah untuk melihat ringkasan materi, tujuan pembelajaran, serta tautan pendaftaran.'
                  : 'Expand each workshop accordion below to inspect full learning objectives and package registration.'
              }
            </p>
          </div>
          <div id="iomu-modal-workshop-accordion" class="iomu-ws-acc-list"></div>
        </div>`;
    } else if (current === 'pricing') {
      const wsPricingLinks = [
        { code: 'WS 1', title: 'Human-in-the-Loop AI in Occupational Medicine', url: 'https://event.perdoki.or.id/events/show/a388a715-d7c6-40bc-8418-f45ab444d3b3' },
        { code: 'WS 2', title: 'Advanced Health Impact Assessment', url: 'https://event.perdoki.or.id/events/show/a38917cd-7155-4bc8-9916-9668d224d5dc' },
        { code: 'WS 3', title: 'Fatigue Risk Management', url: 'https://event.perdoki.or.id/events/show/a3892099-b7bd-43fe-ba1f-205cfc478195' },
        { code: 'WS 4', title: 'Work-Related Musculoskeletal Disorders', url: 'https://event.perdoki.or.id/events/show/a38922b7-2cbf-4d21-b511-17bf1ebe86d5' },
        { code: 'WS 5', title: 'Etiologic Reasoning: Cognitive Bias and Noise (Sp.Ok only)', url: 'https://event.perdoki.or.id/events/show/a3893356-2acc-49e4-bbf2-42da34e8b09d' },
      ];
      bodyHtml = `
        <div class="space-y-5">
          <div class="rounded-2xl border border-kawung-gold bg-white/90 p-4">
            <span class="inline-block rounded-full bg-keraton px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-kawung-gold">
              ${isId ? 'Early Bird: 24 Des 2026 – 14 Mar 2027' : 'Early Bird: 24 Dec 2026 – 14 Mar 2027'}
            </span>
            <h3 class="mt-2 font-display text-xl font-extrabold text-keraton">
              ${isId ? 'Biaya Registrasi Symposium & Workshop IOMU 2027' : 'IOMU 2027 Symposium & Workshop Registration Fees'}
            </h3>
            <p class="mt-1 text-xs leading-relaxed text-emerald sm:text-sm">
              ${
                isId
                  ? 'Tarif Early Bird berlaku 24 Desember 2026 hingga 14 Maret 2027. Harga normal dicoret sebagai pembanding. Pendaftaran dilakukan langsung melalui portal resmi event.perdoki.or.id.'
                  : 'Early Bird rates apply from 24 December 2026 to 14 March 2027. Regular rates are shown struck through for reference. Register directly via event.perdoki.or.id.'
              }
            </p>
          </div>
          <div class="space-y-5">
            <div class="space-y-2.5">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <h4 class="font-display text-xs font-extrabold uppercase tracking-wider text-dark-gold">
                  1. ${isId ? 'Symposium (8–9 Mei 2027)' : 'Symposium (May 8–9, 2027)'}
                </h4>
                <a href="${conferenceRegisterUrl}" target="_blank" rel="noreferrer" class="rounded-full bg-kawung-gold px-4 py-1.5 font-display text-[11px] font-extrabold text-keraton transition hover:bg-light-gold">
                  ${isId ? 'Daftar Symposium' : 'Register Symposium'} ↗
                </a>
              </div>
              <div class="grid gap-3 sm:grid-cols-3">
                <div class="rounded-2xl border border-kawung-gold/60 bg-white p-4 shadow-sm">
                  <p class="text-[11px] font-bold uppercase tracking-wider text-dark-gold">Member Price</p>
                  <p class="mt-1 text-xs font-semibold text-emerald/70 line-through" style="text-decoration:line-through;color:#c24141;">Rp 3.250.000</p>
                  <p class="font-display text-lg font-extrabold text-keraton">Rp 2.350.000</p>
                  <p class="mt-1 text-[10px] font-medium text-emerald">Early Bird · 24-12-2026 to 14-03-2027</p>
                </div>
                <div class="rounded-2xl border border-kawung-gold/60 bg-white p-4 shadow-sm">
                  <p class="text-[11px] font-bold uppercase tracking-wider text-dark-gold">Nationals Price</p>
                  <p class="mt-1 text-xs font-semibold" style="text-decoration:line-through;color:#c24141;">Rp 3.250.000</p>
                  <p class="font-display text-lg font-extrabold text-keraton">Rp 2.550.000</p>
                  <p class="mt-1 text-[10px] font-medium text-emerald">Early Bird · 24-12-2026 to 14-03-2027</p>
                </div>
                <div class="rounded-2xl border border-kawung-gold/60 bg-white p-4 shadow-sm">
                  <p class="text-[11px] font-bold uppercase tracking-wider text-dark-gold">International Price</p>
                  <p class="mt-1 text-xs font-semibold" style="text-decoration:line-through;color:#c24141;">Rp 5.600.000</p>
                  <p class="font-display text-lg font-extrabold text-keraton">Rp 4.900.000</p>
                  <p class="mt-1 text-[10px] font-medium text-emerald">Early Bird · 24-12-2026 to 14-03-2027</p>
                </div>
              </div>
            </div>

            <div class="space-y-2.5">
              <h4 class="font-display text-xs font-extrabold uppercase tracking-wider text-dark-gold">
                2. ${isId ? 'Symposium + Workshop 1–5 (7–9 Mei 2027)' : 'Symposium + Workshop 1–5 (May 7–9, 2027)'}
              </h4>
              <div class="grid gap-3 sm:grid-cols-3">
                <div class="rounded-2xl border border-kawung-gold/60 bg-white p-4 shadow-sm">
                  <p class="text-[11px] font-bold uppercase tracking-wider text-dark-gold">Member Price</p>
                  <p class="mt-1 text-xs font-semibold" style="text-decoration:line-through;color:#c24141;">Rp 4.600.000</p>
                  <p class="font-display text-lg font-extrabold text-keraton">Rp 3.950.000</p>
                  <p class="mt-1 text-[10px] font-medium text-emerald">Early Bird · 24-12-2026 to 14-03-2027</p>
                </div>
                <div class="rounded-2xl border border-kawung-gold/60 bg-white p-4 shadow-sm">
                  <p class="text-[11px] font-bold uppercase tracking-wider text-dark-gold">Nationals Price</p>
                  <p class="mt-1 text-xs font-semibold" style="text-decoration:line-through;color:#c24141;">Rp 4.600.000</p>
                  <p class="font-display text-lg font-extrabold text-keraton">Rp 4.150.000</p>
                  <p class="mt-1 text-[10px] font-medium text-emerald">Early Bird · 24-12-2026 to 14-03-2027</p>
                </div>
                <div class="rounded-2xl border border-kawung-gold/60 bg-white p-4 shadow-sm">
                  <p class="text-[11px] font-bold uppercase tracking-wider text-dark-gold">International Price</p>
                  <p class="mt-1 text-xs font-semibold" style="text-decoration:line-through;color:#c24141;">Rp 8.000.000</p>
                  <p class="font-display text-lg font-extrabold text-keraton">Rp 7.000.000</p>
                  <p class="mt-1 text-[10px] font-medium text-emerald">Early Bird · 24-12-2026 to 14-03-2027</p>
                </div>
              </div>
              <div class="overflow-x-auto pt-1">
                <table class="iomu-prog-table">
                  <thead><tr><th>${isId ? 'Paket Workshop' : 'Workshop Package'}</th><th>${isId ? 'Early Bird (Member / National / Int’l)' : 'Early Bird (Member / National / Int’l)'}</th><th>${isId ? 'Daftar' : 'Register'}</th></tr></thead>
                  <tbody>
                    ${wsPricingLinks
                      .map(
                        (w) => `<tr><td><strong>${w.code}:</strong> ${w.title}</td><td>Rp 3.950.000 / Rp 4.150.000 / Rp 7.000.000</td><td><a href="${w.url}" target="_blank" rel="noreferrer" class="font-bold text-dark-gold hover:underline">${isId ? 'Daftar' : 'Register'} ↗</a></td></tr>`
                      )
                      .join('')}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>`;
    } else if (current === 'rundown') {
      bodyHtml = `
        <div class="space-y-4">
          <div>
            <span class="inline-block rounded-full border border-kawung-gold bg-ivory px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-dark-gold">
              ${isId ? 'Ringkasan Jadwal 3 Hari · 7–9 Mei 2027' : 'Three-Day Event Rundown · May 7–9, 2027'}
            </span>
            <h3 class="mt-2 font-display text-xl font-extrabold text-keraton">
              ${isId ? 'Linimasa Workshop & Konferensi IOMU XIX' : 'IOMU XIX Workshop & Conference Timeline'}
            </h3>
          </div>
          <div class="space-y-3">
            ${EVENT_DATA.agendaDays
              .map(
                (day) => `
              <article class="rounded-2xl border border-kawung-gold/60 bg-white/95 p-5 shadow-sm">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <span class="rounded-full bg-keraton px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-kawung-gold">${L(day.label)}</span>
                  <span class="text-xs font-bold text-dark-gold">${L(day.fullDate)}</span>
                </div>
                <h4 class="mt-2 font-display text-base font-extrabold text-keraton">${L(day.headline)}</h4>
                <p class="mt-1.5 text-xs leading-relaxed text-emerald sm:text-sm">${L(day.summary)}</p>
                <p class="mt-2.5 border-t border-kawung-gold/30 pt-2 text-[11px] font-semibold text-keraton">📍 ${day.session.room}</p>
              </article>`
              )
              .join('')}
          </div>
        </div>`;
    } else {
      const cfaPdfUrl = ASSETS.callForAbstractsPdf;
      bodyHtml = `
        <div class="space-y-5">
          <div class="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
            <div>
              <span class="inline-block rounded-full border border-kawung-gold bg-ivory px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-dark-gold">
                ${isId ? 'Call for Abstracts · Dibuka 28 Des 2026' : 'Call for Abstracts · Opens 28 Dec 2026'}
              </span>
              <h3 class="mt-2 font-display text-xl font-extrabold text-keraton sm:text-2xl">
                ${isId ? 'Presentasi Oral & E-Poster — IOMU XIX Solo 2027' : 'Oral and Poster Presentations — IOMU XIX Solo 2027'}
              </h3>
              <p class="mt-1.5 text-xs leading-relaxed text-emerald sm:text-sm">
                ${
                  isId
                    ? 'Bagikan riset asli, tinjauan ilmiah, laporan kasus, atau evaluasi program kesehatan kerja bersama sejawat dan pakar di Hotel Alila Solo. Abstrak terpilih akan dipublikasikan sebagai prosiding di OEMJI.'
                    : 'Present your original research, review, case report, or program evaluation at Hotel Alila Solo. Accepted and presented abstracts will be published as proceedings in OEMJI.'
                }
              </p>
            </div>
          </div>

          <div class="flex flex-wrap items-center gap-2.5 rounded-2xl border-2 border-kawung-gold bg-keraton p-4 text-ivory shadow-sm">
            <button id="iomu-open-cfa-pdf" type="button" class="inline-flex items-center gap-2 rounded-full bg-kawung-gold px-5 py-2.5 font-display text-xs font-extrabold uppercase tracking-wider text-keraton shadow-sm transition hover:bg-light-gold">
              📄 ${isId ? 'Lihat Call for Abstracts (PDF)' : 'View Call for Abstracts (PDF)'}
            </button>
            <a href="${cfaPdfUrl}" download="IOMU-2027-Call-for-Abstracts.pdf" class="inline-flex items-center gap-1.5 rounded-full border border-kawung-gold/70 bg-emerald/80 px-4 py-2.5 font-display text-xs font-bold text-ivory transition hover:bg-emerald">
              ↓ ${isId ? 'Unduh PDF' : 'Download PDF'}
            </a>
            <a href="https://scholarhub.ui.ac.id/oemji" target="_blank" rel="noreferrer" class="inline-flex items-center gap-1.5 rounded-full border border-kawung-gold/50 px-4 py-2.5 font-display text-xs font-bold text-light-gold transition hover:bg-white/10">
              ${isId ? 'Submit via OEMJI' : 'Submit via OEMJI'} ↗
            </a>
          </div>

          <div class="grid gap-4 sm:grid-cols-2">
            <div class="rounded-2xl border border-kawung-gold/60 bg-white/90 p-5">
              <span class="text-[10px] font-bold uppercase tracking-widest text-dark-gold">Top 12 Accepted</span>
              <h4 class="mt-1 font-display text-base font-extrabold text-keraton">${isId ? 'Presentasi Oral' : 'Oral Presentation'}</h4>
              <p class="mt-2 text-xs leading-relaxed text-emerald">
                ${
                  isId
                    ? '12 abstrak terbaik dipilih untuk pemaparan langsung disertai diskusi bersama Dewan Ilmiah pada sesi konferensi.'
                    : 'The top 12 accepted abstracts are selected for live podium presentation followed by scientific panel discussion.'
                }
              </p>
            </div>
            <div class="rounded-2xl border border-kawung-gold/60 bg-white/90 p-5">
              <span class="text-[10px] font-bold uppercase tracking-widest text-dark-gold">40 Accepted</span>
              <h4 class="mt-1 font-display text-base font-extrabold text-keraton">${isId ? 'Presentasi E-Poster' : 'E-Poster Presentation'}</h4>
              <p class="mt-2 text-xs leading-relaxed text-emerald">
                ${
                  isId
                    ? 'Dari total 52 abstrak terbaik yang diterima, kategori ditentukan dalam Letter of Acceptance (1 abstrak per presenter).'
                    : 'Out of 52 best abstracts accepted, category assignment is announced in the Letter of Acceptance (1 abstract per presenting author).'
                }
              </p>
            </div>
          </div>

          <div class="rounded-2xl border border-kawung-gold/50 bg-white/85 p-4 text-xs text-keraton">
            <p class="font-display text-xs font-extrabold uppercase tracking-wider text-dark-gold">
              ${isId ? 'Tanggal Penting Call for Abstracts' : 'Important Dates — Call for Abstracts'}
            </p>
            <ul class="mt-2.5 grid gap-1.5 sm:grid-cols-2">
              <li>• <strong>28 Dec 2026:</strong> ${isId ? 'Pembukaan pengajuan abstrak' : 'Abstract submission opens'}</li>
              <li>• <strong>23 Mar 2027:</strong> ${isId ? 'Batas akhir pengajuan abstrak' : 'Abstract submission deadline'}</li>
              <li>• <strong>7 Apr 2027:</strong> ${isId ? 'Pengumuman penerimaan & kategori' : 'Acceptance & category notification'}</li>
              <li>• <strong>16 Apr 2027:</strong> ${isId ? 'Batas registrasi & pembayaran presenter' : 'Presenter registration & payment deadline'}</li>
              <li>• <strong>30 Apr 2027:</strong> ${isId ? 'Unggah slide oral & file poster' : 'Oral slides and poster file upload'}</li>
              <li>• <strong>7–9 May 2027:</strong> ${isId ? 'Presentasi & penjurian di Alila Solo' : 'Presentation and judging at Alila Solo'}</li>
            </ul>
            <p class="mt-3 border-t border-kawung-gold/30 pt-2.5 text-[11px] text-emerald">
              <strong>${isId ? 'Narahubung Abstrak:' : 'Contact Persons:'}</strong>
              Aditia Rizka Rahadi (+62 851-5651-0918) · A. Paska Da Lopez (+62 817-0149-900) ·
              <span class="font-semibold text-keraton">Document Type: Supplement Issue</span>
            </p>
          </div>
        </div>`;
    }

    modal.innerHTML = `
      <div class="iomu-modal-zoom relative flex w-full max-w-4xl flex-col overflow-hidden rounded-3xl border-2 border-kawung-gold bg-ivory text-keraton shadow-keraton" style="max-height:88vh;">
        <div class="shrink-0 bg-keraton px-5 py-4 text-ivory sm:px-7">
          <div class="flex items-start justify-between gap-3">
            <div>
              <span class="text-[10px] font-bold uppercase tracking-[0.2em] text-kawung-gold">IOMU XIX SOLO 2027 · MORE DETAILS</span>
              <h2 class="mt-0.5 font-display text-base font-extrabold text-ivory sm:text-xl">${tabs.find((tb) => tb.id === current).label}</h2>
            </div>
            <button id="iomu-prog-modal-close" type="button" class="rounded-full border border-kawung-gold/60 bg-emerald/80 px-3 py-1 text-xs font-bold text-ivory transition hover:bg-kawung-gold hover:text-keraton">✕</button>
          </div>
          <div class="iomu-prog-modal-tabs">
            ${tabs.map((tb) => `<button type="button" data-prog-modal-tab="${tb.id}" class="iomu-prog-tab${tb.id === current ? ' is-active' : ''}">${tb.label}</button>`).join('')}
          </div>
        </div>
        <div class="overflow-y-auto p-5 sm:p-7">${bodyHtml}</div>
        <div class="flex shrink-0 flex-wrap items-center justify-start gap-3 border-t border-kawung-gold/40 bg-white/80 px-5 py-3.5 sm:px-7">
          <button id="iomu-prog-modal-rundown" type="button" class="rounded-full border border-keraton/40 bg-white px-4 py-2 font-display text-xs font-bold text-keraton hover:border-keraton hover:bg-ivory">${t('wsAccessRundownHero')}</button>
        </div>
      </div>`;

    modal.classList.remove('hidden');
    if (current === 'workshop') renderWorkshopAccordion('iomu-modal-workshop-accordion');
    const cfaBtn = document.getElementById('iomu-open-cfa-pdf');
    if (cfaBtn) {
      cfaBtn.onclick = () => {
        openPdfPreviewModal(
          ASSETS.callForAbstractsPdf,
          'Call for Abstracts — IOMU XIX Solo 2027'
        );
      };
    }

    const closeBtn = document.getElementById('iomu-prog-modal-close');
    if (closeBtn) closeBtn.onclick = () => modal.classList.add('hidden');
    modal.onclick = (e) => {
      if (e.target === modal) modal.classList.add('hidden');
    };
    const rundownBtn = document.getElementById('iomu-prog-modal-rundown');
    if (rundownBtn) {
      rundownBtn.onclick = () => openProgramDetailModal('rundown');
    }
    modal.querySelectorAll('[data-prog-modal-tab]').forEach((tabBtn) => {
      tabBtn.addEventListener('click', () => openProgramDetailModal(tabBtn.getAttribute('data-prog-modal-tab')));
    });
  }

  function renderProgramGrid() {
    const container = document.getElementById('iomu-program-grid');
    if (!container) return;
    const filtered = EVENT_DATA.programs.filter((p) => state.activeProgramFilter === 'All' || p.category === state.activeProgramFilter);
    // Home Ivory Glass Theme Cards
    container.innerHTML = filtered
      .map(
        (prog) => `
      <article class="rounded-2xl border border-kawung-gold/60 bg-white/80 p-5 text-keraton shadow-sm backdrop-blur-sm">
        <div class="flex items-start justify-between gap-2">
          <span class="text-[11px] font-bold uppercase tracking-wider text-dark-gold">${prog.category}</span>
          <span class="rounded-full border border-dark-gold/40 bg-ivory px-2.5 py-0.5 text-[10px] font-bold text-dark-gold">${t('statusPrefix')}: ${prog.status}</span>
        </div>
        <h3 class="mt-1.5 font-display text-base font-bold text-keraton">${L(prog.title)}</h3>
        <p class="mt-1.5 text-xs leading-relaxed text-emerald">${L(prog.description)}</p>
        <dl class="mt-3 grid grid-cols-2 gap-2 border-t border-kawung-gold/25 pt-3 text-[11px] text-keraton">
          <div><dt class="font-bold text-dark-gold">${t('dateLabel')}</dt><dd>${L(prog.date)}</dd></div>
          <div><dt class="font-bold text-dark-gold">${t('timeLabel')}</dt><dd>${L(prog.time)}</dd></div>
          <div><dt class="font-bold text-dark-gold">${t('speakerLabel')}</dt><dd>${L(prog.speaker)}</dd></div>
          <div><dt class="font-bold text-dark-gold">${t('roomLabel')}</dt><dd>${prog.room} · ${L(prog.registrationAvailability)}</dd></div>
        </dl>
      </article>`
      )
      .join('');
  }

  function renderAgendaPanel() {
    const day = EVENT_DATA.agendaDays.find((d) => d.id === state.activeDayId) || EVENT_DATA.agendaDays[0];
    document.querySelectorAll('[data-day-tab]').forEach((btn) => {
      const selected = btn.getAttribute('data-day-tab') === day.id;
      btn.className = `rounded-2xl border-2 p-4 text-left transition ${selected ? 'border-keraton bg-keraton text-ivory shadow-md' : 'border-kawung-gold/60 bg-white/85 text-keraton hover:border-keraton'}`;
    });
    const box = document.getElementById('iomu-agenda-content');
    if (!box) return;
    const isExp = state.expandedSessionId === day.session.id;
    box.innerHTML = `
      <div class="rounded-2xl border border-kawung-gold/50 bg-white/90 p-5">
        <div class="flex flex-wrap items-center justify-between gap-2"><h3 class="font-display text-base font-extrabold text-keraton">${L(day.headline)}</h3><span class="rounded-full border border-dark-gold/40 bg-ivory px-3 py-0.5 text-[11px] font-bold text-dark-gold">${day.status}</span></div>
        <p class="mt-1.5 text-xs text-emerald">${L(day.summary)}</p>
      </div>
      <div class="overflow-hidden rounded-2xl border border-kawung-gold/50 bg-white">
        <button id="iomu-toggle-session" type="button" class="flex w-full items-center justify-between gap-4 px-5 py-4 text-left hover:bg-ivory/50">
          <div><span class="text-[11px] font-bold uppercase tracking-wider text-dark-gold">${L(day.session.timeRange)} · ${L(day.session.category)}</span><h4 class="mt-0.5 font-display text-base font-bold text-keraton">${L(day.session.title)}</h4></div>
          <span class="text-sm font-bold text-dark-gold">${isExp ? '▲' : '▼'}</span>
        </button>
        ${isExp ? `<div class="border-t border-kawung-gold/30 bg-ivory/40 px-5 py-4 text-xs text-emerald space-y-1.5"><p>${L(day.session.description)}</p><p class="font-semibold text-keraton">${t('speakerLabel')}: ${L(day.session.speaker)} · ${t('agLocationPrefix')}: ${day.session.room}</p></div>` : ''}
      </div>
    `;
    document.getElementById('iomu-toggle-session').onclick = () => {
      state.expandedSessionId = state.expandedSessionId === day.session.id ? null : day.session.id;
      renderAgendaPanel();
    };
  }

  function ensureCanvasLayers() {
    const root = document.getElementById('root');
    if (!root) return null;
    if (!document.getElementById('iomu-video-scrub-canvas')) {
      root.innerHTML = `
        <canvas id="iomu-video-scrub-canvas" class="fixed inset-0 z-0 h-full w-full" style="will-change:transform;transform-origin:center;"></canvas>
        <div id="iomu-video-vignette" class="pointer-events-none fixed inset-0 z-[1]" style="background:radial-gradient(circle at 50% 42%, rgba(20,48,43,0.12) 0%, rgba(12,30,27,0.44) 72%, rgba(12,30,27,0.68) 100%), linear-gradient(180deg, rgba(20,48,43,0.28) 0%, rgba(20,48,43,0.08) 50%, rgba(138,102,44,0.18) 100%);"></div>
        <div id="iomu-hotspots-layer" class="pointer-events-none fixed inset-0 z-[5] overflow-hidden"></div>
        <div id="iomu-home-photo-bg" class="pointer-events-none fixed inset-0 overflow-hidden" style="z-index:6;transition:opacity 0.2s linear;background:#14302B;">
          <video id="iomu-home-hero-video" src="${ASSETS.homeHeroVideo}" autoplay muted loop playsinline preload="auto" style="width:100%;height:100%;object-fit:cover;object-position:center;display:block;background:#14302B;filter:brightness(0.88) contrast(1.06);"></video>
          <div class="pointer-events-none absolute inset-0" style="background:radial-gradient(circle at 50% 35%, rgba(20,48,43,0.14) 0%, rgba(12,30,27,0.5) 72%, rgba(20,48,43,0.7) 100%), linear-gradient(180deg, rgba(12,30,27,0.38) 0%, rgba(20,48,43,0.14) 58%, rgba(20,48,43,0.42) 100%);"></div>
        </div>
        <div id="iomu-fallback-backdrop" class="hidden fixed inset-0 z-0 overflow-hidden bg-keraton">
          <img src="${ASSETS.delegates2026OverlayPhoto}" alt="" class="pointer-events-none absolute inset-0 h-full w-full object-cover object-center" style="width:100%;height:100%;object-fit:cover;object-position:center;opacity:0.45;" />
          <div class="pointer-events-none absolute inset-0 opacity-20" style="background-image:url('${ASSETS.kawungGold}');background-size:360px auto;background-repeat:repeat;"></div>
          <div class="pointer-events-none absolute inset-0" style="background:linear-gradient(180deg, rgba(20,48,43,0.55) 0%, rgba(20,48,43,0.38) 50%, rgba(244,233,215,0.88) 100%);"></div>
          <img src="${ASSETS.gununganGold}" alt="" class="pointer-events-none absolute right-[-6%] top-20 h-[70vh] opacity-15 object-contain" />
          <img src="${ASSETS.skylineCream}" alt="" class="pointer-events-none absolute bottom-0 left-0 w-full opacity-20 object-cover" />
        </div>
        <div id="iomu-ui-root"></div>
      `;
    }
    return document.getElementById('iomu-ui-root');
  }

  // ===================================================================
  // SCROLL FX — panels enter on scroll and react to scroll position.
  //  • Entrance (replays when you scroll back up past a panel):
  //      rise · zoom · left/right (3D swing) · tilt (rises out of the 3D world) · clip (wipe)
  //  • Zoom on scroll: panels grow to full size as they reach the viewport,
  //    settle back slightly as they leave; the hero band zooms through & fades.
  //  • Staggered contents: headings, cards, tabs and form rows cascade in.
  //  • Gold underline draws under section headings.
  //  • Parallax photos inside frames; cursor-follow 3D tilt + gold glare on cards.
  // Uses independent CSS `translate` / `rotate` / `scale` so it never fights
  // existing `transform`s (diagonal hero band, Tailwind hover lifts).
  // Disabled entirely under prefers-reduced-motion.
  // ===================================================================
  const FX_PLAN = [
    { sel: '#home .iomu-diagonal-band', fx: 'zoom', minScale: 0.84, exit: 'zoomfade' },
    { sel: '#home article', fx: 'alt', stagger: 160 },
    { sel: '#about > .pointer-events-auto', fx: 'container-scroll' },
    { sel: '#workshops > .pointer-events-auto', fx: 'container-scroll' },
    { sel: '#speakers .iomu-sp-head', fx: 'rise', noScale: true },
    { sel: '#speakers .iomu-sp-row', fx: 'rise', noScale: true, stagger: 140 },
    { sel: '#gallery > .pointer-events-auto', fx: 'container-scroll' },
    { sel: '#explore-solo > .pointer-events-auto', fx: 'rise', noScale: true },
    { sel: '#accommodation > .pointer-events-auto', fx: 'container-scroll' },
    { sel: '#registration > .pointer-events-auto', fx: 'container-scroll' },
  ];
  const FX_CARD_SEL = 'article, figure, form > div, .grid > div, .grid > button, .grid > article';
  const FX_HEAD_SEL = '.font-script, h2, .iomu-sp-pill, .iomu-sp-script, .iomu-sp-desc, .iomu-sp-search';
  const FX_TILT_SEL = 'article, figure, .grid > button';
  const FX_EASE = 'cubic-bezier(.16,1,.3,1)';

  const FX_CSS = `
.iomu-fx-stage{perspective:1600px}
.iomu-fx{transition:opacity .9s ${FX_EASE},translate 1.1s ${FX_EASE},rotate 1.1s ${FX_EASE},clip-path 1.2s ${FX_EASE};transition-delay:calc(var(--fx-d,0) * 1ms)}
.iomu-fx:not(.is-in){opacity:0;transition-delay:0ms}
.iomu-fx--rise:not(.is-in){translate:0 80px}
.iomu-fx--zoom:not(.is-in){translate:0 48px}
.iomu-fx--left:not(.is-in){translate:-110px 0;rotate:y 14deg}
.iomu-fx--right:not(.is-in){translate:110px 0;rotate:y -14deg}
@media (max-width:1023px){.iomu-fx--left:not(.is-in),.iomu-fx--right:not(.is-in){translate:0 32px;rotate:none}}
#iomu-scroll-main,#iomu-chapters-wrapper,#iomu-chapters-wrapper > section{max-width:100%;overflow-x:clip}
#iomu-chapters-wrapper .pointer-events-auto{max-width:100%;overflow-wrap:break-word}
.iomu-fx--tilt{transform-origin:50% 100%}
.iomu-fx--tilt:not(.is-in){translate:0 90px;rotate:x 22deg}
.iomu-fx--container-scroll{transform-origin:50% 50%;will-change:transform,opacity}
@keyframes iomuZoomIn{from{opacity:0;transform:scale(.82)}to{opacity:1;transform:scale(1)}}
.iomu-modal-zoom{animation:iomuZoomIn .32s cubic-bezier(.16,1,.3,1) both}
@keyframes iomuFlyInLeft{from{opacity:0;transform:translate3d(-44px,0,0)}to{opacity:1;transform:translate3d(0,0,0)}}
@keyframes iomuFlyInRight{from{opacity:0;transform:translate3d(44px,0,0)}to{opacity:1;transform:translate3d(0,0,0)}}
@keyframes iomuFlyInUp{from{opacity:0;transform:translate3d(0,28px,0)}to{opacity:1;transform:translate3d(0,0,0)}}
.iomu-fx:not(.is-in) .iomu-fly-left{opacity:0;transform:translate3d(-44px,0,0)}
.iomu-fx:not(.is-in) .iomu-fly-right{opacity:0;transform:translate3d(44px,0,0)}
.iomu-fx:not(.is-in) .iomu-fly-up{opacity:0;transform:translate3d(0,28px,0)}
.iomu-fx.is-in .iomu-fly-left{animation:iomuFlyInLeft .75s ${FX_EASE} both;animation-delay:calc(var(--fly-i,0) * 85ms)}
.iomu-fx.is-in .iomu-fly-right{animation:iomuFlyInRight .75s ${FX_EASE} both;animation-delay:calc(var(--fly-i,0) * 85ms)}
.iomu-fx.is-in .iomu-fly-up{animation:iomuFlyInUp .72s ${FX_EASE} both;animation-delay:calc(var(--fly-i,0) * 85ms)}
@media (max-width:1023px){
  .iomu-fx:not(.is-in) .iomu-fly-left,.iomu-fx:not(.is-in) .iomu-fly-right{transform:translate3d(0,24px,0)}
  .iomu-fx.is-in .iomu-fly-left,.iomu-fx.is-in .iomu-fly-right{animation-name:iomuFlyInUp}
}
@media (prefers-reduced-motion:reduce){
  .iomu-fly-left,.iomu-fly-right,.iomu-fly-up{opacity:1!important;transform:none!important;animation:none!important}
}
.iomu-fx--clip{clip-path:inset(-80px round 24px)}
.iomu-fx--clip:not(.is-in){clip-path:inset(18% 26% round 24px)}
.iomu-fx.is-in{opacity:1;translate:0 0;rotate:none}
.iomu-fx:not(.is-in) .iomu-fx-child{opacity:0}
.iomu-fx.is-in .iomu-fx-child{animation:iomuFxChildIn .9s ${FX_EASE} backwards;animation-delay:calc(var(--fx-d,0) * 1ms + 180ms + var(--fx-i,0) * 75ms)}
@keyframes iomuFxChildIn{from{opacity:0;translate:0 26px}to{opacity:1;translate:0 0}}
.iomu-fx-title::after{content:"";display:block;width:64px;height:2px;margin-top:12px;border-radius:2px;background:linear-gradient(90deg,#C69C54,#DDBE82);transform-origin:0 50%;scale:0 1;transition:scale 1.1s ${FX_EASE}}
.iomu-fx-title--center::after{margin-left:auto;margin-right:auto;transform-origin:50% 50%}
.iomu-fx.is-in .iomu-fx-title::after{scale:1 1;transition-delay:calc(var(--fx-d,0) * 1ms + 520ms)}
.iomu-fx-parallax{scale:1.14}
.iomu-tilt-group{perspective:1100px}
.iomu-tilt:not(.absolute):not(.fixed){position:relative}
.iomu-tilt::after{content:"";position:absolute;inset:0;z-index:3;border-radius:inherit;pointer-events:none;background:radial-gradient(360px circle at var(--mx,50%) var(--my,50%),rgba(221,190,130,.24),rgba(221,190,130,0) 55%);opacity:0;transition:opacity .35s ease}
.iomu-tilt.is-tilting::after{opacity:1}
.iomu-fx-instant .iomu-fx,.iomu-fx-instant .iomu-fx *{transition:none!important;animation:none!important}
@media (prefers-reduced-motion:reduce){.iomu-fx,.iomu-fx-child,.iomu-fx-parallax{transition:none!important;animation:none!important;opacity:1!important;translate:none!important;rotate:none!important;scale:none!important;clip-path:none!important;filter:none!important}}
`;

  let fxDestroy = null;
  let fxInitCount = 0;

  function ensureFxStyles() {
    if (document.getElementById('iomu-fx-styles')) return;
    const style = document.createElement('style');
    style.id = 'iomu-fx-styles';
    style.textContent = FX_CSS;
    document.head.appendChild(style);
  }

  function initScrollFx(root, options = {}) {
    if (!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};
    ensureFxStyles();

    const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
    const easeOut = (v) => 1 - Math.pow(1 - v, 3);
    const items = [];
    const parallax = [];
    const cleanups = [];
    const touched = new Set();
    const canTilt = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    const addClass = (el, ...cls) => {
      el.classList.add(...cls);
      touched.add(el);
    };

    FX_PLAN.forEach((plan) => {
      const els = Array.from(root.querySelectorAll(plan.sel));
      els.forEach((el, idx) => {
        if (items.some((it) => it.el === el)) return;
        let fx = plan.fx;
        if (fx === 'alt') fx = idx % 2 === 0 ? 'left' : 'right';
        addClass(el, 'iomu-fx', `iomu-fx--${fx}`);
        if (el.parentElement && /^(left|right|tilt|container-scroll)$/.test(fx)) addClass(el.parentElement, 'iomu-fx-stage');
        el.style.setProperty('--fx-d', String(idx * (plan.stagger || 0)));

        // Cards (outermost wins over nested cards) and headings cascade in.
        const cardCands = Array.from(el.querySelectorAll(FX_CARD_SEL));
        const cards = cardCands.filter((c) => !cardCands.some((o) => o !== c && c.contains(o)));
        const heads = Array.from(el.querySelectorAll(FX_HEAD_SEL)).filter((h) => !cards.some((c) => c.contains(h)));
        const kids = cards.concat(heads).sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
        kids.forEach((kid, k) => {
          addClass(kid, 'iomu-fx-child');
          kid.style.setProperty('--fx-i', String(Math.min(k, 12)));
        });

        // Gold underline under the section heading.
        el.querySelectorAll('h2').forEach((h) => {
          const cls = h.className || '';
          if (!/sm:text-3xl|sm:text-4xl|text-3xl|iomu-sp-title/.test(cls)) return;
          addClass(h, 'iomu-fx-title');
          if (window.getComputedStyle(h).textAlign === 'center') addClass(h, 'iomu-fx-title--center');
        });

        el.querySelectorAll('figure img, .iomu-arch-frame img').forEach((img) => {
          addClass(img, 'iomu-fx-parallax');
          parallax.push(img);
        });

        if (canTilt) {
          cards
            .filter((c) => c.matches(FX_TILT_SEL) && !c.closest('form') && !c.closest('#program'))
            .forEach((card) => bindTilt(card));
        }

        items.push({
          el,
          fx,
          in: false,
          noScale: !!plan.noScale,
          minScale: plan.minScale || 0.94,
          exit: plan.exit || '',
        });
      });
    });

    function bindTilt(card) {
      if (card.classList.contains('iomu-fx')) return;
      addClass(card, 'iomu-tilt');
      if (card.parentElement) addClass(card.parentElement, 'iomu-tilt-group');
      const onMove = (e) => {
        if (e.pointerType !== 'mouse') return;
        const r = card.getBoundingClientRect();
        if (!r.width || !r.height) return;
        const px = clamp01((e.clientX - r.left) / r.width);
        const py = clamp01((e.clientY - r.top) / r.height);
        const max = Math.max(2, Math.min(7, (7 * 320) / r.width));
        const rx = (0.5 - py) * 2 * max;
        const ry = (px - 0.5) * 2 * max;
        const angle = Math.hypot(rx, ry);
        card.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
        card.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
        card.classList.add('is-tilting');
        card.style.rotate = angle < 0.01 ? '' : `${(rx / angle).toFixed(4)} ${(ry / angle).toFixed(4)} 0 ${angle.toFixed(2)}deg`;
      };
      const onLeave = () => {
        card.classList.remove('is-tilting');
        const from = card.style.rotate;
        card.style.rotate = '';
        if (from && card.animate) card.animate([{ rotate: from }, { rotate: '0 1 0 0deg' }], { duration: 450, easing: FX_EASE });
      };
      card.addEventListener('pointermove', onMove);
      card.addEventListener('pointerleave', onLeave);
      cleanups.push(() => {
        card.removeEventListener('pointermove', onMove);
        card.removeEventListener('pointerleave', onLeave);
        card.style.rotate = '';
      });
    }

    function setIn(it, on) {
      if (it.in === on) return;
      it.in = on;
      it.el.classList.toggle('is-in', on);
      if (on) it.el.dispatchEvent(new CustomEvent('iomufx:in', { bubbles: false }));
    }

    // Layout position (ignores our own translate/rotate/scale, so a panel that is
    // still offset by its entrance pose is measured where it will land).
    const layoutRect = (el, scrollY) => {
      let y = 0;
      for (let n = el; n; n = n.offsetParent) y += n.offsetTop;
      const top = y - scrollY;
      return { top, bottom: top + el.offsetHeight, height: el.offsetHeight };
    };

    let raf = 0;
    function update() {
      raf = 0;
      const vh = window.innerHeight || 1;
      const sy = window.scrollY || window.pageYOffset || 0;
      const rects = items.map((it) => layoutRect(it.el, sy));
      const imgRects = parallax.map((img) => (img.parentElement || img).getBoundingClientRect());
      items.forEach((it, k) => {
        const r = rects[k];
        if (!it.in && r.top < vh * 0.88 && r.bottom > vh * 0.06) setIn(it, true);
        else if (it.in && r.top > vh * 1.02) setIn(it, false);
        if (it.fx === 'container-scroll') {
          // Container Scroll Animation (Manu Arora): rotateX(20deg -> 0deg), scale(1.05 -> 1 / 0.88 -> 1)
          const p = clamp01((vh - r.top) / (vh * 0.72));
          const ease = easeOut(p);
          const rotX = 20 * (1 - ease);
          const isMob = window.innerWidth <= 768;
          const scStart = isMob ? 0.88 : 1.05;
          const sc = scStart + (1 - scStart) * ease;
          const ty = (1 - ease) * 32;
          it.el.style.transform = `perspective(1000px) rotateX(${rotX.toFixed(2)}deg) translateY(${ty.toFixed(1)}px) scale(${sc.toFixed(4)})`;
          return;
        }
        if (it.noScale) return;
        const enter = easeOut(clamp01((vh - r.top) / (vh * 0.7)));
        let s = it.minScale + (1 - it.minScale) * enter;
        if (it.exit === 'zoomfade') {
          const e = clamp01((vh * 0.45 - (r.top + r.height / 2)) / (vh * 0.55));
          s *= 1 + 0.1 * e;
          it.el.style.filter = e > 0.001 ? `opacity(${(1 - 0.75 * e).toFixed(3)})` : '';
        } else {
          const exit = clamp01((vh * 0.3 - r.bottom) / (vh * 0.3));
          s *= 1 - 0.04 * exit;
        }
        it.el.style.scale = s.toFixed(4);
      });
      parallax.forEach((img, k) => {
        const r = imgRects[k];
        const offset = r.top + r.height / 2 - vh / 2;
        const y = Math.max(-22, Math.min(22, -offset * 0.06));
        img.style.translate = `0 ${y.toFixed(1)}px`;
      });
    }
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    // Keyboard users never land on an invisible panel.
    const onFocusIn = (e) => {
      const it = items.find((i) => i.el.contains(e.target));
      if (it) setIn(it, true);
    };

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    root.addEventListener('focusin', onFocusIn);

    if (options.instant) {
      // Re-render (e.g. language switch): show what is already on screen without replaying.
      root.classList.add('iomu-fx-instant');
      update();
      void root.offsetHeight;
      requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove('iomu-fx-instant')));
    } else {
      update();
    }

    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      root.removeEventListener('focusin', onFocusIn);
      cleanups.forEach((fn) => fn());
      touched.forEach((el) => {
        el.classList.remove('iomu-fx', 'is-in', 'iomu-fx-child', 'iomu-fx-title', 'iomu-fx-title--center', 'iomu-fx-parallax', 'iomu-fx-stage', 'iomu-tilt', 'iomu-tilt-group', 'is-tilting');
        Array.from(el.classList).filter((c) => c.startsWith('iomu-fx--')).forEach((c) => el.classList.remove(c));
        ['scale', 'translate', 'filter', '--fx-d', '--fx-i', '--mx', '--my'].forEach((p) => el.style.removeProperty(p));
      });
    };
  }

  function refreshScrollFx() {
    if (fxDestroy) fxDestroy();
    fxDestroy = initScrollFx(document.getElementById('iomu-chapters-wrapper'), { instant: fxInitCount > 0 });
    fxInitCount += 1;
  }

  function renderCobrandPill(variant, size) {
    const isDark = variant === 'dark';
    const isCompact = size === 'sm';
    const iomuLogo = isDark ? ASSETS.logoDarkBg : ASSETS.logoLightBg;
    const emblemSize = isCompact ? 'h-6 w-6 sm:h-7 sm:w-7' : 'h-7 w-7 sm:h-8 sm:w-8';
    const iomuSize = isCompact ? 'h-6 sm:h-7' : 'h-7 sm:h-9';
    const divHeight = isCompact ? 'h-5 sm:h-6' : 'h-6 sm:h-7';
    const pxEmblem = isCompact ? '24px' : '28px';
    const pxIomu = isCompact ? '24px' : '30px';
    const pxDiv = isCompact ? '20px' : '24px';
    return `
      <span class="inline-flex items-center gap-1.5 sm:gap-2 rounded-full border-2 border-kawung-gold px-2.5 py-1 sm:px-3.5 sm:py-1" style="display:inline-flex;align-items:center;gap:6px;border-radius:9999px;border:2px solid #C69C54;padding:4px 12px;background:transparent;max-width:100%;">
        <img src="${ASSETS.logoPerdoki}" alt="PERDOKI" class="${emblemSize} shrink-0 rounded-full object-contain" style="height:${pxEmblem};width:${pxEmblem};object-fit:contain;display:block;flex-shrink:0;" />
        <img src="${ASSETS.logoIdi}" alt="IDI" class="${emblemSize} shrink-0 rounded-full object-contain" style="height:${pxEmblem};width:${pxEmblem};object-fit:contain;display:block;flex-shrink:0;" />
        <span aria-hidden="true" class="${divHeight} shrink-0" style="width:1.5px;height:${pxDiv};background-color:#C69C54;flex-shrink:0;display:inline-block;"></span>
        <img src="${iomuLogo}" alt="IOMU Solo 2027" class="${iomuSize} w-auto object-contain" style="height:${pxIomu};width:auto;max-width:130px;object-fit:contain;display:block;" />
      </span>`;
  }

  function renderUI() {
    const uiRoot = ensureCanvasLayers();
    if (!uiRoot) return;
    const soloIntroLandmarks = EVENT_DATA.landmarks.filter((l) => l.chapterId === 'about');

    uiRoot.innerHTML = `
      <header class="fixed inset-x-0 top-0 z-40 max-w-full overflow-x-clip border-b border-kawung-gold/30 bg-keraton/88 backdrop-blur-md iomu-kawung-accent">
        <!-- Top Bar: Email, Social Icons (YouTube, Instagram), Search -->
        <div class="border-b border-kawung-gold/20 bg-keraton/88 px-3 py-1 text-[11px] text-ivory/85 sm:px-6">
          <div class="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-2">
            <div class="flex items-center gap-3">
              <a href="mailto:${EVENT_DATA.email}" class="inline-flex items-center gap-1.5 font-medium text-light-gold hover:text-ivory">
                <span>✉</span>
                <span>${EVENT_DATA.email}</span>
              </a>
            </div>
            <div class="flex items-center gap-3">
              <a href="https://www.youtube.com/@perdoki" target="_blank" rel="noreferrer" aria-label="YouTube Perdoki Pusat" class="inline-flex items-center gap-1 text-ivory/80 hover:text-kawung-gold transition">
                <svg class="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z"/></svg>
                <span class="hidden sm:inline">YouTube</span>
              </a>
              <a href="https://instagram.com/iomu.official" target="_blank" rel="noreferrer" aria-label="Instagram @iomu.official" class="inline-flex items-center gap-1 text-ivory/80 hover:text-kawung-gold transition">
                <svg class="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24"><path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2Zm-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.4 5.6 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.6 18.4 4 16.4 4H7.6Zm9.65 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z"/></svg>
                <span class="hidden sm:inline">Instagram</span>
              </a>
              <button id="iomu-top-search-btn" type="button" aria-label="Search Speakers & Topics" class="inline-flex items-center gap-1 text-ivory/80 hover:text-kawung-gold transition">
                <span>🔍</span>
                <span class="hidden sm:inline">Search</span>
              </button>
            </div>
          </div>
        </div>

        <!-- Row 1: Official Co-Branding Pill (Transparent Gold Border) + Utility Controls + Buy Ticket CTA -->
        <div class="mx-auto flex max-w-[1440px] items-center justify-between gap-2 px-3 py-2 sm:px-6">
          <a href="#home" data-scroll-target="home" aria-label="IOMU 2027 Home — Co-branded PERDOKI, IDI, and IOMU" class="inline-flex shrink-0 items-center transition hover:opacity-95">
            ${renderCobrandPill('dark', 'sm')}
          </a>

          <div class="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <!-- Bilingual EN / ID Language Switcher -->
            <div role="group" aria-label="Language selection" class="inline-flex items-center rounded-full border border-kawung-gold/70 bg-keraton/90 p-0.5 text-[10px] sm:text-[11px] font-bold">
              <button type="button" data-set-lang="en" class="rounded-full px-2 py-0.5 sm:px-2.5 sm:py-1 transition ${state.lang === 'en' ? 'bg-kawung-gold text-keraton' : 'text-ivory/80 hover:text-light-gold'}">EN</button>
              <button type="button" data-set-lang="id" class="rounded-full px-2 py-0.5 sm:px-2.5 sm:py-1 transition ${state.lang === 'id' ? 'bg-kawung-gold text-keraton' : 'text-ivory/80 hover:text-light-gold'}">ID</button>
            </div>
            <button id="iomu-btn-map" type="button" class="hidden sm:inline-flex items-center rounded-full border border-kawung-gold/70 bg-emerald/70 px-3 py-1.5 text-xs font-semibold text-ivory hover:bg-emerald"><span>${t('journeyMap')}</span></button>
            <button id="iomu-btn-lite" type="button" class="hidden md:inline-flex items-center gap-1 rounded-full border border-kawung-gold/50 bg-keraton/80 px-3 py-1.5 text-xs font-medium text-light-gold hover:bg-emerald"><span>${state.liteMode ? t('mode3d') : t('mode2d')}</span></button>
            <button id="iomu-btn-mobile-menu" type="button" aria-expanded="${state.mobileMenuOpen}" class="inline-flex lg:hidden items-center gap-1 rounded-full border border-kawung-gold/70 bg-emerald/80 px-2.5 py-1.5 text-[11px] font-bold text-ivory hover:bg-emerald">☰ <span class="hidden sm:inline">${t('menuBtn')}</span></button>
          </div>
        </div>

        <!-- Row 2: Full-Width Unclipped Chapter Ribbon (Desktop Only; Mobile/Tablet uses clean Drawer) -->
        <div class="hidden lg:block border-t border-kawung-gold/25 bg-keraton/35">
          <nav id="iomu-chapter-ribbon" aria-label="Main navigation" class="mx-auto flex max-w-[1440px] flex-wrap items-center justify-center gap-1.5 px-6 py-1.5">
            ${EVENT_DATA.chapters.map((c) => `<button type="button" data-nav-chapter="${c.index}" data-scroll-target="${c.id}" class="shrink-0 whitespace-nowrap rounded-full px-3 py-1 font-sans text-xs font-semibold tracking-wide transition text-ivory/90 hover:bg-emerald/70">${L(c.menuLabelObj || c.menuLabel)}</button>`).join('')}
          </nav>
        </div>

        <!-- Expandable Tablet / Phone Drawer -->
        <div id="iomu-mobile-menu-drawer" class="${state.mobileMenuOpen ? '' : 'hidden '}border-t border-kawung-gold/30 bg-keraton/88 px-4 py-3 lg:hidden max-h-[70vh] overflow-y-auto">
          <div class="grid grid-cols-2 gap-2 sm:grid-cols-3">
            ${EVENT_DATA.chapters.map((c) => `<button type="button" data-scroll-target="${c.id}" class="rounded-xl border px-3 py-2 text-left text-xs font-semibold transition ${state.activeChapterIndex === c.index ? 'border-ivory bg-kawung-gold text-keraton' : 'border-kawung-gold/35 bg-emerald/45 text-ivory hover:border-kawung-gold'}"><span class="block text-[10px] opacity-75">${c.code}</span><span>${L(c.menuLabelObj || c.menuLabel)}</span></button>`).join('')}
          </div>
          <div class="mt-3 flex flex-wrap gap-2 border-t border-kawung-gold/25 pt-3 sm:hidden">
            <button id="iomu-btn-map-mobile" type="button" class="flex-1 rounded-xl border border-kawung-gold/70 bg-emerald/70 px-3 py-2 text-xs font-semibold text-ivory">${t('journeyMap')}</button>
            <button id="iomu-btn-lite-mobile" type="button" class="flex-1 rounded-xl border border-kawung-gold/50 bg-keraton/80 px-3 py-2 text-xs font-semibold text-light-gold">${state.liteMode ? t('mode3d') : t('mode2d')}</button>
          </div>
        </div>
      </header>

      <main id="iomu-scroll-main" class="relative w-full max-w-full" style="overflow-x:clip;">
        <div id="iomu-chapters-wrapper" class="relative z-10 pointer-events-none transition-opacity duration-300 ${state.selectedItem ? 'opacity-10' : ''}">

          <!-- SCENE 01 — HOME (HERO WITH IOMU 2026 BG + ASSOCIATES + TWO WELCOME MESSAGES) -->
          <section id="home" class="relative flex lg:min-h-[120vh] flex-col justify-center px-4 sm:px-8 pb-16 sm:pb-24 pt-28 sm:pt-36">
            <div class="pointer-events-auto mx-auto w-full max-w-6xl space-y-6 sm:space-y-10">
              <div class="flex flex-wrap items-center justify-between gap-2 sm:gap-3">
                <span class="inline-flex items-center gap-2 rounded-full border border-kawung-gold/70 bg-keraton/85 px-3 sm:px-4 py-1.5 text-[11px] sm:text-xs font-semibold tracking-wider text-light-gold backdrop-blur-md">${t('heroTag')}</span>
                <button type="button" data-scroll-target="about" class="inline-flex items-center gap-1.5 rounded-full border border-kawung-gold/60 bg-keraton/85 px-3 sm:px-4 py-1.5 text-[11px] sm:text-xs font-semibold text-ivory hover:bg-emerald">${t('skipIntro')} ⏭</button>
              </div>
              <!-- Open Editorial Hero (Future Work Series APAC style) + Interactive 3D Foil IOMU Logo + Title + Live Countdown -->
              <div class="iomu-hero-open mx-auto flex w-full max-w-6xl flex-col items-center px-3 py-6 text-center text-ivory sm:px-6 sm:py-10">
                <div id="iomu-hero-logo-stage" class="iomu-logo-tilt-stage" role="img" aria-label="IOMU 2027 — Indonesian Occupational Medicine Updates XIX">
                  <div id="iomu-hero-logo-card" class="iomu-logo-tilt-card">
                    <img src="${ASSETS.logoDarkBg}" alt="IOMU 2027 — Indonesian Occupational Medicine Updates XIX" draggable="false" class="iomu-hero-logo" />
                    <div id="iomu-hero-logo-foil" aria-hidden="true" class="iomu-logo-foil" style="-webkit-mask-image:url('${ASSETS.logoDarkBg}');mask-image:url('${ASSETS.logoDarkBg}');"></div>
                    <div id="iomu-hero-logo-glare" aria-hidden="true" class="iomu-logo-glare" style="-webkit-mask-image:url('${ASSETS.logoDarkBg}');mask-image:url('${ASSETS.logoDarkBg}');"></div>
                  </div>
                </div>
                <p class="iomu-hero-meta">${state.lang === 'id' ? '7–9 MEI 2027 · HOTEL ALILA SOLO, SURAKARTA' : '7–9 MAY 2027 · HOTEL ALILA SOLO, SURAKARTA'}</p>
                <h1 class="iomu-hero-title">
                  <span class="iomu-hero-title-main">Indonesian Occupational Medicine Updates XIX</span>
                  <span class="iomu-hero-title-sub">(IOMU)</span>
                </h1>
                <p class="iomu-hero-theme">
                  &ldquo;${EVENT_DATA.theme}&rdquo;
                </p>

                <!-- Live Countdown Timer to May 7, 2027 08:00 WIB -->
                <div id="iomu-hero-countdown" class="iomu-countdown" role="timer" aria-live="off" aria-label="${state.lang === 'id' ? 'Hitung mundur menuju IOMU 2027' : 'Countdown to IOMU 2027'}">
                  <div class="iomu-cd-box">
                    <span id="iomu-cd-days" class="iomu-cd-num">000</span>
                    <span class="iomu-cd-lbl">${state.lang === 'id' ? 'HARI' : 'DAYS'}</span>
                  </div>
                  <span class="iomu-cd-sep" aria-hidden="true">:</span>
                  <div class="iomu-cd-box">
                    <span id="iomu-cd-hours" class="iomu-cd-num">00</span>
                    <span class="iomu-cd-lbl">${state.lang === 'id' ? 'JAM' : 'HOURS'}</span>
                  </div>
                  <span class="iomu-cd-sep" aria-hidden="true">:</span>
                  <div class="iomu-cd-box">
                    <span id="iomu-cd-mins" class="iomu-cd-num">00</span>
                    <span class="iomu-cd-lbl">${state.lang === 'id' ? 'MENIT' : 'MINUTES'}</span>
                  </div>
                  <span class="iomu-cd-sep" aria-hidden="true">:</span>
                  <div class="iomu-cd-box">
                    <span id="iomu-cd-secs" class="iomu-cd-num">00</span>
                    <span class="iomu-cd-lbl">${state.lang === 'id' ? 'DETIK' : 'SECONDS'}</span>
                  </div>
                </div>
              </div>

              <!-- TWO WELCOME MESSAGES -->
              <div class="grid gap-6 lg:grid-cols-2">
                ${EVENT_DATA.welcomeMessages
                  .map(
                    (msg) => `
                  <article class="rounded-3xl border-2 border-kawung-gold/75 bg-keraton/86 p-6 text-ivory shadow-keraton backdrop-blur-md iomu-kawung-accent sm:p-7">
                    <div class="flex items-start gap-4 border-b border-kawung-gold/30 pb-4">
                      <div class="iomu-arch-frame flex h-20 w-16 shrink-0 flex-col items-center justify-center bg-emerald/75 p-2 text-center">
                        <span class="text-[9px] font-bold uppercase tracking-wider text-kawung-gold">${t('photoTba')}</span>
                      </div>
                      <div>
                        <span class="inline-block rounded-full border border-kawung-gold/60 bg-emerald px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-light-gold">${t('welcomeMsgBadge')}</span>
                        <h2 class="mt-1.5 font-display text-base font-extrabold text-ivory sm:text-lg">${L(msg.role)}</h2>
                        <p class="text-xs font-medium text-light-gold">${L(msg.organization)}</p>
                        <p class="mt-0.5 text-[11px] text-ivory/75">${L(msg.name)}</p>
                      </div>
                    </div>
                    <div class="mt-4 space-y-2.5 text-xs leading-relaxed text-ivory/90 sm:text-sm">
                      <p class="font-semibold text-light-gold">${L(msg.greeting)}</p>
                      ${L(msg.paragraphs).map((p) => `<p>${p}</p>`).join('')}
                      <p class="pt-1 font-script text-2xl text-kawung-gold">${L(msg.closing)}</p>
                    </div>
                  </article>`
                  )
                  .join('')}
              </div>
            </div>
          </section>

          <!-- SCENE 02 — ABOUT US (MATCHING iomu.perdoki.or.id/program/ LAYOUT + MORE DETAILS POPUP) -->
          <section id="about" class="flex lg:min-h-[100vh] items-center px-4 py-16 sm:px-8 sm:py-24">
            <div class="pointer-events-auto mx-auto w-full max-w-6xl rounded-3xl border-2 border-kawung-gold bg-ivory/86 p-6 text-keraton shadow-keraton backdrop-blur-md sm:p-10">
              <!-- Centered Title Strip matching reference layout -->
              <div class="border-b border-kawung-gold/40 pb-6 text-center">
                <span class="iomu-fly-up block font-script text-3xl text-dark-gold" style="--fly-i:0">${t('aboutScript')}</span>
                <p class="iomu-fly-up font-display text-xs font-bold uppercase tracking-[0.2em] text-dark-gold" style="--fly-i:1">${t('aboutTag')}</p>
                <h2 class="iomu-fly-up mt-1 font-display text-2xl font-extrabold uppercase tracking-wide text-keraton sm:text-4xl" style="--fly-i:2">${t('aboutHeading')}</h2>
                <p class="iomu-fly-up mx-auto mt-2 max-w-2xl text-xs leading-relaxed text-emerald sm:text-sm" style="--fly-i:3">${t('aboutDesc')}</p>
              </div>

              <!-- 2-Column Layout: Left Introduction & Community Photo, Right Floating Register + More Details Card -->
              <div class="mt-8 grid gap-8 lg:grid-cols-12 lg:items-center">
                <div class="lg:col-span-7 space-y-4">
                  <div class="iomu-fly-left space-y-0.5 text-sm font-extrabold text-keraton sm:text-base" style="--fly-i:1">
                    <p>${t('aboutEventTitle')}</p>
                    <p class="text-emerald">${t('aboutEventOrg')}</p>
                    <p class="text-dark-gold">${t('aboutEventDateLoc')}</p>
                  </div>

                  <p class="iomu-fly-left text-xs leading-relaxed text-keraton sm:text-sm" style="--fly-i:2">
                    ${t('aboutIntroPara')}
                  </p>

                  <p class="iomu-fly-left text-xs font-semibold leading-relaxed text-emerald sm:text-sm" style="--fly-i:3">
                    ${t('aboutCollabLead')}
                  </p>

                  <ul class="space-y-1.5 pl-5 text-xs font-semibold text-keraton list-disc sm:text-sm">
                    ${t('aboutBullets')
                      .map(
                        (item, idx) => `<li class="iomu-fly-left" style="--fly-i:${Math.min(idx + 4, 10)}">${item}</li>`
                      )
                      .join('')}
                  </ul>

                  <p class="iomu-fly-left text-xs leading-relaxed text-emerald sm:text-sm" style="--fly-i:9">
                    ${t('aboutPointerPara')}
                  </p>

                  <div class="iomu-fly-up pt-2" style="--fly-i:10">
                    <figure class="overflow-hidden rounded-2xl border-2 border-kawung-gold/65 bg-keraton shadow-md">
                      <img src="${ASSETS.delegates2026OverlayPhoto}" alt="Occupational medicine delegates at IOMU" class="h-56 w-full object-cover sm:h-64" />
                    </figure>
                  </div>
                </div>

                <!-- Right Column: Vertically Centered White Floating Card (MORE DETAILS list) -->
                <aside class="lg:col-span-5">
                  <div class="iomu-ws-side-card iomu-fly-right" style="--fly-i:3">
                    <p class="iomu-prog-more-title">${t('wsMoreDetailsTitle')}</p>
                    <div class="iomu-prog-more-list">
                      ${[
                        { key: 'grand-event', title: t('aboutMoreGrand'), sub: t('aboutMoreGrandSub') },
                        { key: 'audience', title: t('aboutMoreAudience'), sub: t('aboutMoreAudienceSub') },
                        { key: 'solo', title: t('aboutMoreSolo'), sub: t('aboutMoreSoloSub') },
                        { key: 'sponsors', title: t('aboutMoreSponsors'), sub: t('aboutMoreSponsorsSub') },
                      ]
                        .map(
                          (item, idx) => `
                        <button type="button" data-open-about-detail="${item.key}" class="iomu-prog-more-btn iomu-fly-right" style="--fly-i:${idx + 4}">
                          <span class="iomu-prog-more-left">
                            <span class="iomu-prog-more-icon" aria-hidden="true">
                              <svg width="13" height="13" viewBox="0 0 16 16" fill="none"><path d="m6 3 5 5-5 5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
                            </span>
                            <span>
                              <span class="iomu-prog-more-name">${item.title}</span>
                              <span class="iomu-prog-more-sub">${item.sub}</span>
                            </span>
                          </span>
                          <span class="iomu-prog-more-pill">${t('wsClickInspect')}</span>
                        </button>`
                        )
                        .join('')}
                    </div>
                  </div>
                </aside>
              </div>
            </div>
          </section>

          <!-- SCENE 03 — PROGRAM AT A GLANCE + MORE DETAILS MODAL CARDS -->
          <section id="workshops" class="flex lg:min-h-[100vh] items-center px-4 py-16 sm:px-8 sm:py-24">
            <div class="pointer-events-auto mx-auto w-full max-w-6xl rounded-3xl border-2 border-kawung-gold bg-ivory/86 p-6 text-keraton shadow-keraton backdrop-blur-md sm:p-10">
              <!-- Centered Title Strip matching reference PROGRAM AT A GLANCE -->
              <div class="border-b border-kawung-gold/40 pb-6 text-center">
                <span class="iomu-fly-up block font-script text-3xl text-dark-gold" style="--fly-i:0">${t('wsScript')}</span>
                <p class="iomu-fly-up font-display text-xs font-bold uppercase tracking-[0.2em] text-dark-gold" style="--fly-i:1">${t('wsTag')}</p>
                <h2 class="iomu-fly-up mt-1 font-display text-2xl font-extrabold uppercase tracking-wide text-keraton sm:text-4xl" style="--fly-i:2">${t('wsHeading')}</h2>
                <p class="iomu-fly-up mx-auto mt-2 max-w-2xl text-xs leading-relaxed text-emerald sm:text-sm" style="--fly-i:3">${t('wsDesc')}</p>
              </div>

              <!-- 2-Column Layout: Left Program at a Glance + Event Photo, Right Floating Action & More Details -->
              <div class="mt-8 grid gap-8 lg:grid-cols-12 lg:items-center">
                <!-- Left Column: Stacked Event Details, Overview, 6 Components & Group Photo -->
                <div class="lg:col-span-7 space-y-4">
                  <div class="iomu-fly-left space-y-0.5 text-sm font-extrabold text-keraton sm:text-base" style="--fly-i:1">
                    <p>${t('wsEventTitle')}</p>
                    <p class="text-emerald">${t('wsEventVenue')}</p>
                    <p class="text-dark-gold">${t('wsEventDate')}</p>
                  </div>

                  <p class="iomu-fly-left text-xs leading-relaxed text-keraton sm:text-sm" style="--fly-i:2">
                    ${t('wsOverviewPara')}
                  </p>

                  <p class="iomu-fly-left text-xs font-semibold leading-relaxed text-emerald sm:text-sm" style="--fly-i:3">
                    ${t('wsThemeLead')}
                  </p>

                  <ul class="space-y-1.5 pl-5 text-xs font-semibold text-keraton list-disc sm:text-sm">
                    ${t('wsBullets')
                      .map(
                        (item, idx) => `<li class="iomu-fly-left" style="--fly-i:${Math.min(idx + 4, 10)}">${item}</li>`
                      )
                      .join('')}
                  </ul>

                  <p class="iomu-fly-left text-xs leading-relaxed text-emerald sm:text-sm" style="--fly-i:9">
                    ${t('wsSchedulePointer')}
                  </p>

                  <div class="iomu-fly-up pt-2" style="--fly-i:10">
                    <figure class="overflow-hidden rounded-2xl border-2 border-kawung-gold/65 bg-keraton shadow-md">
                      <img src="${galleryBase}/gallery-10.jpg" alt="IOMU Community Scientific Session" class="h-56 w-full object-cover sm:h-64" />
                    </figure>
                  </div>
                </div>

                <!-- Right Column: Floating White Elevated Card (Access Event Rundown + MORE DETAILS list) -->
                <aside class="lg:col-span-5">
                  <div class="iomu-ws-side-card iomu-fly-right" style="--fly-i:3">
                    <button id="iomu-ws-rundown-btn" type="button" class="iomu-ws-side-btn-primary">
                      ${t('wsAccessRundownHero')} ↓
                    </button>

                    <p class="iomu-prog-more-title">${t('wsMoreDetailsTitle')}</p>
                    <div class="iomu-prog-more-list">
                      ${[
                        { key: 'conference', title: t('wsMoreConf'), sub: t('wsMoreConfSub') },
                        { key: 'workshop', title: t('wsMoreWorkshop'), sub: t('wsMoreWorkshopSub') },
                        { key: 'pricing', title: t('wsMorePricing'), sub: t('wsMorePricingSub') },
                        { key: 'oral-poster', title: t('wsMoreOralPoster'), sub: t('wsMoreOralPosterSub') },
                      ]
                        .map(
                          (item, idx) => `
                        <button type="button" data-open-program-detail="${item.key}" class="iomu-prog-more-btn iomu-fly-right" style="--fly-i:${idx + 4}">
                          <span class="iomu-prog-more-left">
                            <span class="iomu-prog-more-icon" aria-hidden="true">
                              <svg width="13" height="13" viewBox="0 0 16 16" fill="none"><path d="m6 3 5 5-5 5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
                            </span>
                            <span>
                              <span class="iomu-prog-more-name">${item.title}</span>
                              <span class="iomu-prog-more-sub">${item.sub}</span>
                            </span>
                          </span>
                          <span class="iomu-prog-more-pill">${t('wsClickInspect')}</span>
                        </button>`
                        )
                        .join('')}
                    </div>
                  </div>
                </aside>
              </div>
            </div>
          </section>

          <!-- SCENE 05 — SPEAKERS & EXPERTS (full-bleed curved carousels, no panel box) -->
          <section id="speakers" class="flex lg:min-h-[115vh] items-center py-16 sm:py-24">
            <div class="iomu-sp pointer-events-auto w-full">
              <div class="iomu-sp-head">
                <span class="iomu-sp-pill">${t('spTag')}</span>
                <span class="iomu-sp-script">${t('spScript')}</span>
                <h2 class="iomu-sp-title">${t('spHeading')}</h2>
                <p class="iomu-sp-desc">${t('spDesc')}</p>
                <div class="iomu-sp-search">
                  <label for="iomu-speaker-search" class="iomu-sr-only">${t('spSearchLabel')}</label>
                  ${ARC_ICON_SEARCH}
                  <input id="iomu-speaker-search" type="search" autocomplete="off" value="${escapeHtml(state.speakerSearch)}" placeholder="${t('spSearchPlaceholder')}" />
                </div>
              </div>
${arcRowHtml('ws')}
${arcRowHtml('sem')}
            </div>
          </section>

          <!-- SCENE 05 — GALLERY (POST MOMENTS) -->
          <section id="gallery" class="flex lg:min-h-[100vh] items-center px-4 py-16 sm:px-8 sm:py-24">
            <div class="pointer-events-auto mx-auto w-full max-w-6xl rounded-3xl border border-kawung-gold/70 bg-keraton/86 p-5 text-ivory shadow-keraton backdrop-blur-md iomu-kawung-accent sm:p-10">
              <div class="flex flex-col justify-between gap-3 border-b border-kawung-gold/30 pb-5 sm:flex-row sm:items-end">
                <div>
                  <span class="font-script text-3xl text-light-gold">${t('galleryScript')}</span>
                  <p class="font-display text-xs font-bold uppercase tracking-[0.2em] text-kawung-gold">${t('galleryTag')}</p>
                  <h2 class="mt-1 font-display text-2xl font-extrabold text-ivory sm:text-3xl">${t('galleryHeading')}</h2>
                  <p class="mt-2 max-w-2xl text-xs leading-relaxed text-ivory/85 sm:text-sm">${t('galleryDesc')}</p>
                </div>
                <span class="w-fit rounded-full border border-kawung-gold/60 bg-emerald/70 px-3.5 py-1 text-[11px] font-bold text-light-gold">${EVENT_DATA.gallery2026.length} Photos</span>
              </div>
              <div class="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
                ${EVENT_DATA.gallery2026
                  .map(
                    (g, idx) => `
                  <button type="button" data-open-gallery="${idx}" class="group relative overflow-hidden rounded-2xl border border-kawung-gold/55 bg-emerald/45 text-left shadow-md transition hover:-translate-y-1 hover:border-kawung-gold focus:outline-none focus-visible:ring-2 focus-visible:ring-kawung-gold">
                    <img src="${g.image}" alt="${L(g.title)}" loading="lazy" class="h-36 sm:h-44 w-full object-cover transition duration-300 group-hover:scale-105" style="height:160px;width:100%;object-fit:cover;display:block;" />
                    <div class="iomu-photo-overlay absolute inset-0 flex flex-col justify-end p-3 opacity-90 group-hover:opacity-100">
                      <span class="font-display text-[9px] font-bold uppercase tracking-wider text-kawung-gold">${pad2(idx + 1)} / ${pad2(EVENT_DATA.gallery2026.length)}</span>
                      <h3 class="mt-0.5 line-clamp-1 font-display text-xs font-extrabold text-ivory">${L(g.title)}</h3>
                    </div>
                  </button>`
                  )
                  .join('')}
              </div>
            </div>
          </section>

          <!-- SCENE 06 — EXPLORE SOLO (HANGING POLAROID IMAGE CAROUSEL) -->
          <section id="explore-solo" class="relative px-4 py-16 sm:px-8 sm:py-24">
            <div class="pointer-events-auto mx-auto w-full max-w-7xl overflow-hidden rounded-3xl border-2 border-kawung-gold bg-keraton/88 text-ivory shadow-keraton backdrop-blur-md iomu-kawung-accent">
              <!-- Header Block -->
              <div class="flex flex-col justify-between gap-4 border-b border-kawung-gold/30 p-6 md:flex-row md:items-end sm:p-10">
                <div>
                  <span class="font-script text-3xl text-light-gold">${t('exScript')}</span>
                  <p class="mt-1 font-display text-xs font-bold uppercase tracking-[0.2em] text-kawung-gold">${t('exTag')}</p>
                  <h2 class="mt-1 font-display text-2xl font-extrabold text-ivory sm:text-4xl">${t('exHeading')}</h2>
                  <p class="mt-2 max-w-2xl text-xs leading-relaxed text-ivory/85 sm:text-sm">${t('exDesc')}</p>
                </div>
              </div>

              <!-- Hanging Polaroid Line Stage -->
              <div class="p-3 sm:p-5">
                <div id="iomu-polaroid-root" class="pl-root border border-kawung-gold/50" data-drag="0" role="region" aria-roledescription="carousel" aria-label="${t('exHeading')}" tabindex="0">
                  <svg class="pl-string" aria-hidden="true">
                    <path id="iomu-polaroid-path" fill="none" stroke="#8A662C" stroke-width="2" stroke-linecap="round" />
                  </svg>
                  ${EVENT_DATA.soloDestinations
                    .map(
                      (dest, idx) => `
                    <div class="pl-card" data-pl-i="${idx}" data-on="${idx === 0 ? '1' : '0'}">
                      <div class="pl-print">
                        <div class="pl-shot">
                          <img src="${dest.image}" alt="${dest.name}" loading="lazy" draggable="false" data-fallback="${dest.fallbackImage || ''}" onerror="if(this.dataset.fallback && this.src!==this.dataset.fallback){this.src=this.dataset.fallback;}" />
                        </div>
                        <div class="pl-note">${dest.shortName || dest.name}</div>
                      </div>
                      <div class="pl-peg"></div>
                    </div>`
                    )
                    .join('')}
                  <div class="pl-bar">
                    <div class="pl-cap">
                      <span id="iomu-pl-title" class="pl-title">${EVENT_DATA.soloDestinations[0].name}</span>
                      <span id="iomu-pl-sub" class="pl-sub">${L(EVENT_DATA.soloDestinations[0].category)}</span>
                    </div>
                    <div class="pl-actions">
                      <button id="iomu-pl-story" type="button" class="rounded-full bg-kawung-gold px-3.5 py-1.5 font-display text-[11px] font-bold text-keraton transition hover:bg-light-gold">${t('readStory')}</button>
                      <a id="iomu-pl-map" href="${EVENT_DATA.soloDestinations[0].mapUrl}" target="_blank" rel="noreferrer" class="rounded-full border border-kawung-gold bg-white px-3 py-1.5 font-display text-[11px] font-semibold text-keraton transition hover:bg-ivory">${t('openMap')} ↗</a>
                      <span id="iomu-pl-count" class="pl-count"><b>01</b> / ${pad2(EVENT_DATA.soloDestinations.length)}</span>
                      <button id="iomu-pl-prev" type="button" class="pl-btn" aria-label="Previous destination">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M10 3 5 8l5 5" stroke="currentColor" stroke-width="1.6"/></svg>
                      </button>
                      <button id="iomu-pl-next" type="button" class="pl-btn" aria-label="Next destination">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="m6 3 5 5-5 5" stroke="currentColor" stroke-width="1.6"/></svg>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <!-- SCENE 08 — ACCOMMODATION (VENUE: HOTEL ALILA SOLO) -->
          <section id="accommodation" class="flex lg:min-h-[100vh] items-center px-4 py-16 sm:px-8 sm:py-24">
            <div class="pointer-events-auto mx-auto w-full max-w-7xl space-y-6 rounded-3xl border-2 border-kawung-gold bg-ivory/86 p-6 text-keraton shadow-keraton backdrop-blur-md sm:p-10">
              <div class="flex flex-col justify-between gap-4 border-b border-kawung-gold/40 pb-6 md:flex-row md:items-end">
                <div>
                  <span class="font-script text-3xl text-dark-gold">${t('accScript')}</span>
                  <p class="font-display text-xs font-bold uppercase tracking-[0.2em] text-dark-gold">${t('accTag')}</p>
                  <h2 class="mt-1 font-display text-2xl font-extrabold text-keraton sm:text-3xl">${t('accHeading')}</h2>
                  <p class="mt-2 max-w-2xl text-xs leading-relaxed text-emerald sm:text-sm">${t('accDesc')}</p>
                </div>
              </div>

              <article class="rounded-3xl border-2 border-kawung-gold bg-keraton/88 p-6 text-ivory shadow-gold backdrop-blur-md iomu-kawung-accent sm:p-8">
                <div class="grid gap-6 lg:grid-cols-12 lg:items-center">
                  <div class="space-y-4 lg:col-span-6">
                    <span class="inline-block rounded-full border border-kawung-gold bg-emerald px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-light-gold">${L(EVENT_DATA.mainHotel.tier)}</span>
                    <h3 class="font-display text-2xl font-extrabold text-ivory sm:text-3xl">${EVENT_DATA.mainHotel.name}</h3>
                    <p class="text-xs font-semibold text-kawung-gold">${EVENT_DATA.mainHotel.address}</p>
                    <p class="text-sm leading-relaxed text-ivory/90">${L(EVENT_DATA.mainHotel.summary)}</p>
                    <div class="rounded-2xl border border-kawung-gold/45 bg-emerald/60 p-4 backdrop-blur-sm">
                      <p class="font-display text-[11px] font-bold uppercase tracking-wider text-light-gold">${t('highlightsTitle')}</p>
                      <ul class="mt-2 space-y-1.5 text-xs text-ivory/90 list-disc list-inside">${L(EVENT_DATA.mainHotel.highlights).map((h) => `<li>${h}</li>`).join('')}</ul>
                      <p class="mt-3 border-t border-kawung-gold/30 pt-2.5 text-[11px] font-semibold text-kawung-gold">${L(EVENT_DATA.mainHotel.bookingStatus)}</p>
                    </div>
                    <div class="flex flex-wrap gap-3 pt-1">
                      <a href="${EVENT_DATA.mainHotel.bookingUrl}" target="_blank" rel="noreferrer" class="rounded-full bg-kawung-gold px-5 py-2 font-display text-xs font-extrabold uppercase tracking-wider text-keraton hover:bg-light-gold">${state.lang === 'id' ? 'Reservasi Alila Solo' : 'Book Alila Solo'} ↗</a>
                      <button type="button" data-select-hotel="alila-solo" class="rounded-full border border-kawung-gold/70 px-5 py-2 font-display text-xs font-bold uppercase tracking-wider text-ivory hover:bg-emerald">${t('inspectDetails')}</button>
                      <a href="${EVENT_DATA.mainHotel.mapUrl}" target="_blank" rel="noreferrer" class="rounded-full border border-kawung-gold/70 px-5 py-2 text-xs font-semibold text-ivory hover:bg-emerald">${t('viewGoogleMaps')} ↗</a>
                    </div>
                  </div>
                  <div class="space-y-3 lg:col-span-6">
                    <div class="overflow-hidden rounded-2xl border-2 border-kawung-gold/70 bg-emerald shadow-md">
                      <img src="${EVENT_DATA.mainHotel.image}" alt="Hotel Alila Solo Exterior" loading="lazy" class="h-56 w-full object-cover sm:h-64" />
                    </div>
                    <div class="grid grid-cols-3 gap-2.5">
                      ${EVENT_DATA.mainHotel.photos
                        .slice(1, 4)
                        .map(
                          (ph) => `
                        <figure class="overflow-hidden rounded-xl border border-kawung-gold/55 bg-emerald/75">
                          <img src="${ph.src}" alt="Hotel Alila Solo — ${ph.label}" loading="lazy" class="h-20 w-full object-cover sm:h-24" />
                          <figcaption class="px-2 py-1 text-center text-[10px] font-semibold text-light-gold">${ph.label}</figcaption>
                        </figure>`
                        )
                        .join('')}
                    </div>
                  </div>
                </div>
              </article>

              <div>
                <h3 class="font-display text-base font-extrabold text-keraton sm:text-lg">${t('altHotelsTitle')}</h3>
                <p class="mt-0.5 text-xs text-emerald">${t('altHotelsSub')}</p>
                <div class="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  ${EVENT_DATA.alternativeHotels
                    .map(
                      (h) => `
                    <article class="flex flex-col justify-between overflow-hidden rounded-2xl border border-kawung-gold/55 bg-white/90 shadow-sm">
                      <div>
                        <div class="overflow-hidden border-b border-kawung-gold/30 bg-keraton">
                          <img src="${h.image}" alt="${h.name}" loading="lazy" class="h-44 w-full object-cover transition duration-300 hover:scale-105" />
                        </div>
                        <div class="p-5 pb-3">
                          <span class="text-[10px] font-bold uppercase tracking-wider text-dark-gold">${L(h.tier)}</span>
                          <h4 class="mt-1 font-display text-sm font-extrabold text-keraton">${h.name}</h4>
                          <p class="mt-1 text-[11px] font-semibold text-emerald">${L(h.distanceFromAlila)}</p>
                          <p class="mt-2 text-xs leading-relaxed text-keraton/85">${L(h.summary)}</p>
                        </div>
                      </div>
                      <div class="flex items-center justify-between gap-2 border-t border-kawung-gold/25 px-5 py-3">
                        <button type="button" data-select-hotel="${h.id}" class="text-xs font-bold text-dark-gold hover:underline">${t('detailsBtn')}</button>
                        <a href="${h.mapUrl}" target="_blank" rel="noreferrer" class="rounded-full border border-keraton/25 px-3 py-1 text-[11px] font-semibold text-keraton hover:bg-ivory">${t('openMap')} ↗</a>
                      </div>
                    </article>`
                    )
                    .join('')}
                </div>
              </div>
            </div>
          </section>

          <!-- SCENE 08 — FAQ & CONTACT US (MATCHING iomu.perdoki.or.id/contact-us/) -->
          <section id="registration" class="flex lg:min-h-[95vh] items-center px-4 pb-20 pt-16 sm:px-8 sm:pb-28 sm:pt-24">
            <div class="pointer-events-auto mx-auto w-full max-w-6xl overflow-hidden rounded-3xl border-2 border-kawung-gold bg-ivory text-keraton shadow-keraton backdrop-blur-md">
              <!-- Centered Title Banner -->
              <div class="border-b border-kawung-gold/40 bg-ivory px-6 py-8 text-center sm:px-10 sm:py-10">
                <p class="font-display text-xs font-bold uppercase tracking-[0.2em] text-dark-gold">${t('regTag')}</p>
                <h2 class="mt-1 font-display text-3xl font-extrabold text-keraton sm:text-4xl">${state.lang === 'id' ? 'FAQ & Hubungi Kami' : 'FAQ & Contact Us'}</h2>
              </div>

              <!-- Main 2-Column Asymmetric Content Area (7:5) -->
              <div class="grid gap-8 bg-white p-6 lg:grid-cols-12 sm:p-10">
                <!-- Left Column (7 cols): Frequently Asked Questions -->
                <div class="space-y-6 lg:col-span-7">
                  <div>
                    <h3 class="font-display text-2xl font-extrabold text-keraton">${state.lang === 'id' ? 'Pertanyaan yang Sering Diajukan' : 'Frequently Asked Questions'}</h3>
                    <div class="iomu-faq-underline"></div>
                  </div>

                  <div id="iomu-faq-accordion" class="iomu-faq-list"></div>

                  <p class="text-xs leading-relaxed text-emerald sm:text-sm">
                    ${
                      state.lang === 'id'
                        ? 'Temukan jawaban atas pertanyaan umum seputar registrasi symposium dan workshop, termasuk proses pendaftaran, metode pembayaran, kebijakan pembatalan, dan detail acara IOMU 2027.'
                        : 'Find answers to common questions about symposium and workshop registration, including topics like registration process, payment methods, cancellation policies, and event details. Get the information you need to ensure a smooth registration experience.'
                    }
                  </p>

                  <!-- Official Contact Persons Strip -->
                  <div class="rounded-2xl border border-kawung-gold/60 bg-ivory p-4">
                    <h4 class="font-display text-xs font-extrabold uppercase tracking-wider text-dark-gold">${t('contactHeading')}</h4>
                    <div class="mt-2 space-y-1 text-xs text-keraton">
                      ${EVENT_DATA.contacts.map((c) => `<p class="font-semibold">📞 ${c.name}: <a href="${c.wa}" target="_blank" rel="noreferrer" class="text-dark-gold underline hover:text-keraton">${c.phone}</a></p>`).join('')}
                      <p class="font-semibold">✉ <a href="mailto:${EVENT_DATA.email}" class="text-dark-gold underline hover:text-keraton">${EVENT_DATA.email}</a></p>
                    </div>
                  </div>
                </div>

                <!-- Right Column (5 cols): Contact Us For Further Information Form Card -->
                <div class="lg:col-span-5">
                  <div class="iomu-contact-card">
                    <h3 class="font-display text-xl font-extrabold text-keraton">${state.lang === 'id' ? 'Hubungi Kami Untuk Informasi Lebih Lanjut' : 'Contact Us For Further Information'}</h3>

                    <form id="iomu-contact-form" class="mt-4 space-y-3" novalidate>
                      <div>
                        <label for="cf-subject" class="iomu-cf-label">${state.lang === 'id' ? 'Subjek' : 'Subject'} <span class="iomu-cf-req">*</span></label>
                        <input id="cf-subject" name="subject" type="text" required class="iomu-cf-input" placeholder="${state.lang === 'id' ? 'Contoh: Pertanyaan Registrasi Workshop' : 'e.g., Workshop Registration Inquiry'}" />
                      </div>
                      <div>
                        <label for="cf-name" class="iomu-cf-label">${state.lang === 'id' ? 'Nama Lengkap' : 'Name'} <span class="iomu-cf-req">*</span></label>
                        <input id="cf-name" name="name" type="text" required class="iomu-cf-input" placeholder="${state.lang === 'id' ? 'Nama lengkap Anda' : 'Your full name'}" />
                      </div>
                      <div>
                        <label for="cf-company" class="iomu-cf-label">${state.lang === 'id' ? 'Perusahaan / Institusi' : 'Company / Institution'} <span class="iomu-cf-req">*</span></label>
                        <input id="cf-company" name="company" type="text" required class="iomu-cf-input" placeholder="${state.lang === 'id' ? 'Nama rumah sakit / perusahaan' : 'Hospital / company name'}" />
                      </div>
                      <div>
                        <label for="cf-email" class="iomu-cf-label">${state.lang === 'id' ? 'Email Kerja' : 'Work Email'} <span class="iomu-cf-req">*</span></label>
                        <input id="cf-email" name="email" type="email" required class="iomu-cf-input" placeholder="name@institution.org" />
                      </div>
                      <div>
                        <label for="cf-phone" class="iomu-cf-label">${state.lang === 'id' ? 'Nomor Telepon / WhatsApp' : 'Mobile Phone Number'} <span class="iomu-cf-req">*</span></label>
                        <input id="cf-phone" name="phone" type="tel" required class="iomu-cf-input" placeholder="+62 8xx-xxxx-xxxx" />
                      </div>
                      <div>
                        <label for="cf-country" class="iomu-cf-label">${state.lang === 'id' ? 'Negara' : 'Country'} <span class="iomu-cf-req">*</span></label>
                        <input id="cf-country" name="country" type="text" required class="iomu-cf-input" placeholder="Indonesia" />
                      </div>
                      <div>
                        <label for="cf-message" class="iomu-cf-label">${state.lang === 'id' ? 'Pesan' : 'Message'} <span class="iomu-cf-req">*</span></label>
                        <textarea id="cf-message" name="message" rows="4" required class="iomu-cf-input iomu-cf-textarea" placeholder="${state.lang === 'id' ? 'Tuliskan pertanyaan atau pesan Anda...' : 'Write your question or message...'}"></textarea>
                      </div>
                      <button type="submit" class="iomu-cf-submit">${state.lang === 'id' ? 'Kirim' : 'Submit'}</button>
                      <p id="iomu-contact-status" class="hidden text-xs font-semibold text-emerald" role="status"></p>
                    </form>

                    <div class="iomu-cf-divider"></div>
                    <div class="flex items-center gap-3">
                      <a href="https://instagram.com/iomu.official" target="_blank" rel="noreferrer" aria-label="Instagram @iomu.official" title="Instagram: @iomu.official" class="iomu-cf-social">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
                      </a>
                      <a href="https://id.linkedin.com/in/iomuperdoki" target="_blank" rel="noreferrer" aria-label="LinkedIn" title="LinkedIn: IOMU PERDOKI" class="iomu-cf-social">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
                      </a>
                      <a href="https://www.youtube.com/@perdoki" target="_blank" rel="noreferrer" aria-label="YouTube Perdoki Pusat" title="YouTube: Perdoki Pusat" class="iomu-cf-social">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/></svg>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>

      <footer class="relative z-20 overflow-hidden border-t border-kawung-gold/40 bg-keraton text-ivory">
        <!-- Swipe In / Swipe Out Full-Bleed Video Banner with White IOMU Logo on Left -->
        <div class="relative w-full">
          <div id="iomu-footer-banner" class="iomu-swipe-banner is-out relative w-full overflow-hidden bg-keraton" style="height:clamp(280px,42vw,520px);">
            <!-- Looping Video Background -->
            <video src="${ASSETS.footerBannerVideo}" autoplay muted loop playsinline preload="auto" style="width:100%;height:100%;object-fit:cover;object-position:center;display:block;background:#14302B;"></video>
            <!-- Soft Left Gradient Vignette for optimal white logo contrast -->
            <div class="absolute inset-0 pointer-events-none" style="background:linear-gradient(90deg, rgba(12,30,27,0.72) 0%, rgba(12,30,27,0.34) 40%, rgba(12,30,27,0.04) 75%, rgba(12,30,27,0) 100%);"></div>
            <!-- White IOMU 2027 Logo positioned on the left (open area) -->
            <div class="absolute inset-0 flex items-center justify-start pointer-events-none" style="padding:1.5rem clamp(2rem,7vw,6.5rem);">
              <img src="${ASSETS.logoFooterWhite}" alt="IOMU SOLO 2027" class="iomu-banner-logo object-contain drop-shadow-[0_4px_18px_rgba(0,0,0,0.85)]" style="width:clamp(190px,30vw,390px);max-width:48%;height:auto;" />
            </div>
          </div>
        </div>
        <div class="relative border-t-2 border-kawung-gold bg-ivory text-keraton">
          <div class="mx-auto grid max-w-7xl gap-8 px-4 py-8 text-center sm:px-6 md:grid-cols-12 md:text-left">
            <!-- Partner Logos & Event Info -->
            <div class="flex flex-col items-center space-y-3 md:col-span-5 md:items-start">
              ${renderCobrandPill('light', 'sm')}
              <p class="max-w-sm text-xs leading-relaxed text-emerald">
                <strong>IOMU 2027</strong> — The 19th Indonesian Occupational Medicine Updates, organized by PERDOKI / IOMA. May 7–9, 2027 at Alila Solo, Surakarta.
              </p>
              <div class="flex flex-wrap justify-center gap-1.5 md:justify-start">${EVENT_DATA.hashtags.map((tag) => `<span class="rounded-full border border-kawung-gold/60 bg-white/80 px-2.5 py-0.5 text-[10px] font-semibold text-dark-gold">${tag}</span>`).join('')}</div>
            </div>

            <!-- Quick Links -->
            <div class="space-y-2 md:col-span-2">
              <h4 class="font-display text-xs font-extrabold uppercase tracking-wider text-dark-gold">${t('quickLinks')}</h4>
              <ul class="space-y-1.5 text-xs font-semibold text-keraton">
                <li><button type="button" data-scroll-target="about" class="hover:text-dark-gold">About Us</button></li>
                <li><button type="button" data-scroll-target="accommodation" class="hover:text-dark-gold">Accommodation</button></li>
                <li><button type="button" data-scroll-target="explore-solo" class="hover:text-dark-gold">Explore Solo</button></li>
              </ul>
            </div>

            <!-- Other Pages -->
            <div class="space-y-2 md:col-span-2">
              <h4 class="font-display text-xs font-extrabold uppercase tracking-wider text-dark-gold">${t('otherPages')}</h4>
              <ul class="space-y-1.5 text-xs font-semibold text-keraton">
                <li><button type="button" data-scroll-target="registration" class="hover:text-dark-gold">Contact Us</button></li>
                <li><button type="button" data-scroll-target="workshops" class="hover:text-dark-gold">Program</button></li>
                <li><button type="button" data-scroll-target="gallery" class="hover:text-dark-gold">Gallery</button></li>
              </ul>
            </div>

            <!-- Social Media & Website (Icons Only) -->
            <div class="space-y-2.5 md:col-span-3">
              <h4 class="font-display text-xs font-extrabold uppercase tracking-wider text-dark-gold">${t('followUs')}</h4>
              <div class="flex items-center justify-center gap-3 pt-1 md:justify-start">
                <a href="https://instagram.com/iomu.official" target="_blank" rel="noreferrer" aria-label="Instagram @iomu.official" title="Instagram: @iomu.official" class="inline-flex h-10 w-10 items-center justify-center rounded-full border border-kawung-gold/70 bg-white text-keraton shadow-sm transition hover:bg-keraton hover:text-kawung-gold">
                  <svg class="h-5 w-5 fill-current" viewBox="0 0 24 24"><path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2Zm-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.4 5.6 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.6 18.4 4 16.4 4H7.6Zm9.65 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z"/></svg>
                </a>
                <a href="https://www.youtube.com/@perdoki" target="_blank" rel="noreferrer" aria-label="YouTube Perdoki Pusat" title="YouTube: Perdoki Pusat" class="inline-flex h-10 w-10 items-center justify-center rounded-full border border-kawung-gold/70 bg-white text-keraton shadow-sm transition hover:bg-keraton hover:text-kawung-gold">
                  <svg class="h-5 w-5 fill-current" viewBox="0 0 24 24"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z"/></svg>
                </a>
                <a href="#home" data-scroll-target="home" aria-label="IOMU 2027 Website Home" title="IOMU 2027 — Home" class="inline-flex h-10 w-10 items-center justify-center rounded-full border border-kawung-gold/70 bg-white text-keraton shadow-sm transition hover:bg-keraton hover:text-kawung-gold">
                  <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
                </a>
              </div>
            </div>
          </div>
          <div class="border-t border-kawung-gold/30 bg-white/60 px-4 pt-3 pb-24 sm:pb-20 text-[11px] text-emerald">
            <div class="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 text-center sm:flex-row sm:text-left">
              <span>© 2027 IOMU – PERDOKI · ${t('footerVenue')} · Photo Credit: Herusutimbul (CC BY-SA 4.0)</span>
              <div class="flex items-center gap-3 font-semibold text-dark-gold">
                <button type="button" data-open-policy="privacy" class="hover:underline">${t('privacyPolicy')}</button>
                <span>&middot;</span>
                <button type="button" data-open-policy="transaction" class="hover:underline">${t('transactionPolicy')}</button>
              </div>
            </div>
          </div>
        </div>
      </footer>

      <div id="iomu-speaker-modal" role="dialog" aria-modal="true" class="hidden fixed inset-0 z-50 flex items-center justify-center bg-keraton/80 p-4 backdrop-blur-sm"></div>

      <div id="iomu-gallery-modal" role="dialog" aria-modal="true" class="hidden fixed inset-0 z-50 flex items-center justify-center bg-keraton/85 p-3 sm:p-6 backdrop-blur-sm"></div>

      <div id="iomu-about-detail-modal" role="dialog" aria-modal="true" class="hidden fixed inset-0 z-50 flex items-center justify-center bg-keraton/80 p-3 sm:p-6 backdrop-blur-sm"></div>

      <div id="iomu-program-detail-modal" role="dialog" aria-modal="true" class="hidden fixed inset-0 z-50 flex items-center justify-center bg-keraton/80 p-3 sm:p-6 backdrop-blur-sm"></div>

      <div id="iomu-pdf-preview-modal" role="dialog" aria-modal="true" class="hidden fixed inset-0 flex items-center justify-center bg-keraton/85 p-3 sm:p-6 backdrop-blur-sm" style="z-index:60;"></div>

      <div id="iomu-policy-modal" role="dialog" aria-modal="true" class="hidden fixed inset-0 z-50 flex items-center justify-center bg-keraton/80 p-4 backdrop-blur-sm">
        <div class="relative w-full max-w-lg rounded-3xl border-2 border-kawung-gold bg-ivory p-6 text-keraton shadow-keraton">
          <div class="flex items-center justify-between border-b border-kawung-gold/40 pb-3">
            <h3 id="iomu-policy-title" class="font-display text-base font-extrabold text-keraton">${t('policyPlaceholderTitle')}</h3>
            <button id="iomu-close-policy" type="button" class="rounded-full border border-dark-gold/40 bg-white px-2.5 py-1 text-xs font-bold hover:bg-kawung-gold">✕</button>
          </div>
          <p class="mt-4 text-xs leading-relaxed text-emerald">${t('policyPlaceholderBody')}</p>
        </div>
      </div>

      <div id="iomu-detail-drawer" role="dialog" aria-modal="true" class="hidden fixed inset-x-3 bottom-16 top-28 sm:inset-x-auto sm:bottom-20 sm:right-4 sm:top-28 z-40 flex w-auto sm:w-[calc(100%-2rem)] max-w-md flex-col overflow-hidden rounded-2xl sm:rounded-3xl border-2 border-kawung-gold bg-ivory text-keraton shadow-keraton"></div>

      <div id="iomu-map-modal" role="dialog" aria-modal="true" class="hidden fixed inset-0 z-50 flex items-center justify-center bg-keraton/80 p-3 sm:p-4 backdrop-blur-sm">
        <div class="relative flex max-h-[85vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border-2 border-kawung-gold bg-ivory text-keraton shadow-keraton">
          <div class="flex shrink-0 items-center justify-between border-b border-kawung-gold/40 px-4 py-3 sm:px-6 sm:py-4">
            <div><p class="font-script text-2xl text-dark-gold">${t('mapScript')}</p><h2 class="font-display text-base sm:text-lg font-extrabold text-keraton">${t('mapHeading')}</h2></div>
            <button id="iomu-close-map" type="button" class="rounded-full border border-dark-gold/40 bg-white px-3 py-1 text-xs font-bold hover:bg-kawung-gold">✕</button>
          </div>
          <div class="grid gap-3 overflow-y-auto p-4 sm:p-6 sm:grid-cols-2">${EVENT_DATA.chapters.map((c) => `<button type="button" data-map-target="${c.id}" class="flex items-start gap-3 rounded-2xl border border-kawung-gold/50 bg-white/80 p-3.5 text-left hover:border-keraton hover:bg-white"><span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald/15 font-display text-xs font-bold text-emerald">0${c.index}</span><div><span class="block font-display text-sm font-bold text-keraton">${L(c.title)}</span><span class="text-xs text-emerald">${L(c.subtitle)}</span></div></button>`).join('')}</div>
        </div>
      </div>

      <aside class="fixed bottom-2.5 left-2.5 right-2.5 sm:bottom-4 sm:left-4 sm:right-4 z-30 mx-auto flex max-w-4xl items-center justify-between gap-2 sm:gap-3 rounded-2xl border border-kawung-gold/40 bg-keraton/90 px-3 py-2 sm:px-4 sm:py-2.5 shadow-keraton backdrop-blur-md iomu-kawung-accent">
        <div class="flex min-w-0 items-center gap-2.5 sm:gap-3">
          <img src="${ASSETS.pinGoldIcon}" alt="" class="h-5 w-5 sm:h-6 sm:w-6 shrink-0 object-contain" />
          <div class="min-w-0"><p id="iomu-hud-title" class="truncate font-display text-[11px] font-bold tracking-wider text-light-gold sm:text-sm"></p><div class="mt-1 flex items-center gap-2"><div class="h-1.5 w-24 overflow-hidden rounded-full bg-emerald sm:w-44"><div id="iomu-hud-bar" class="h-full rounded-full bg-kawung-gold" style="width:4%"></div></div><span id="iomu-hud-pct" class="text-[10px] sm:text-[11px] font-medium text-ivory/75">0%</span></div></div>
        </div>
        <div class="flex shrink-0 items-center gap-1 sm:gap-1.5">
          <button id="iomu-hud-prev" type="button" class="inline-flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full border border-kawung-gold/50 bg-emerald/60 text-xs font-bold text-ivory hover:bg-emerald disabled:opacity-35">◀</button>
          <button id="iomu-hud-next" type="button" class="inline-flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full border border-kawung-gold/50 bg-emerald/60 text-xs font-bold text-ivory hover:bg-emerald disabled:opacity-35">▶</button>
        </div>
      </aside>
    `;

    bindUIEvents();
    ensureWorkshopStyles();
    initHeroCountdown();
    initHeroLogoTilt();
    initFaqAndContact();
    renderSpeakersLists();
    renderProgramGrid();
    initPolaroidCarousel();
    renderDetailDrawer();
    updateHUD();
    refreshScrollFx();
  }

  let heroCountdownTimer = null;
  function initHeroCountdown() {
    if (!document.getElementById('iomu-hero-styles')) {
      const style = document.createElement('style');
      style.id = 'iomu-hero-styles';
      style.textContent = `
        .iomu-hero-open{text-shadow:0 4px 22px rgba(10,24,21,.78)}
        .iomu-logo-tilt-stage{perspective:1000px;touch-action:pan-y;user-select:none;-webkit-user-select:none;margin-bottom:18px;cursor:grab;display:inline-flex;align-items:center;justify-content:center;width:clamp(240px,36vw,430px);max-width:88%}
        .iomu-logo-tilt-stage:active{cursor:grabbing}
        .iomu-logo-tilt-card{position:relative;width:100%;transform-style:preserve-3d;will-change:transform,filter}
        .iomu-hero-logo{display:block;width:100%;height:auto;object-fit:contain;pointer-events:none;user-select:none;-webkit-user-drag:none}
        .iomu-logo-foil{position:absolute;inset:0;pointer-events:none;mix-blend-mode:screen;background-image:linear-gradient(115deg,transparent 36%,#efe3c6 43%,#ffffff 48%,#DDBE82 53%,#e4dac6 58%,transparent 65%);background-size:260% 260%;background-position:50% 50%;opacity:0;-webkit-mask-size:contain;mask-size:contain;-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat;-webkit-mask-position:center;mask-position:center}
        .iomu-logo-glare{position:absolute;inset:0;pointer-events:none;mix-blend-mode:overlay;opacity:0;-webkit-mask-size:contain;mask-size:contain;-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat;-webkit-mask-position:center;mask-position:center}
        .iomu-hero-meta{font:700 clamp(12px,1.5vw,16px)/1.3 'Plus Jakarta Sans',system-ui,sans-serif;letter-spacing:.28em;text-transform:uppercase;color:#DDBE82;margin:0 0 14px}
        .iomu-hero-title{display:flex;flex-direction:column;align-items:center;gap:6px;margin:0;width:100%;max-width:100%}
        .iomu-hero-title-main{display:block;font:800 clamp(20px,3.6vw,50px)/1.12 'Plus Jakarta Sans',system-ui,sans-serif;color:#F4E9D7;letter-spacing:-.015em;white-space:nowrap}
        .iomu-hero-title-sub{display:block;font:800 clamp(26px,4.4vw,56px)/1.08 'Plus Jakarta Sans',system-ui,sans-serif;color:#C69C54;letter-spacing:.04em}
        @media (max-width:760px){.iomu-hero-title-main{white-space:normal;font-size:clamp(22px,6vw,30px)}}
        .iomu-hero-theme{margin:18px auto 0;max-width:52rem;font:500 italic clamp(15px,1.8vw,22px)/1.55 'Plus Jakarta Sans',system-ui,sans-serif;color:rgba(244,233,215,.94)}
        .iomu-countdown{display:inline-flex;align-items:center;justify-content:center;gap:clamp(8px,1.6vw,18px);margin-top:30px;flex-wrap:nowrap}
        .iomu-cd-box{display:flex;flex-direction:column;align-items:center;justify-content:center;min-width:clamp(68px,15vw,112px);padding:clamp(12px,2vw,20px) clamp(10px,1.8vw,18px);border-radius:16px;background:rgba(16,38,34,.7);border:1.5px solid rgba(198,156,84,.72);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);box-shadow:0 12px 32px rgba(0,0,0,.38)}
        .iomu-cd-num{font:800 clamp(24px,4vw,46px)/1 'Plus Jakarta Sans',ui-sans-serif,system-ui,sans-serif;color:#F4E9D7;font-variant-numeric:tabular-nums;text-shadow:none}
        .iomu-cd-lbl{margin-top:7px;font:700 clamp(9.5px,1.1vw,12px)/1 'Plus Jakarta Sans',system-ui,sans-serif;letter-spacing:.18em;color:#DDBE82;text-shadow:none}
        .iomu-cd-sep{font:800 clamp(20px,3vw,34px)/1 'Plus Jakarta Sans',system-ui,sans-serif;color:#C69C54;transform:translateY(-8px)}
      `;
      document.head.appendChild(style);
    }

    const targetMs = new Date('2027-05-07T08:00:00+07:00').getTime();
    function tick() {
      const dEl = document.getElementById('iomu-cd-days');
      const hEl = document.getElementById('iomu-cd-hours');
      const mEl = document.getElementById('iomu-cd-mins');
      const sEl = document.getElementById('iomu-cd-secs');
      if (!dEl || !hEl || !mEl || !sEl) return;
      const diff = Math.max(0, targetMs - Date.now());
      const days = Math.floor(diff / 86400000);
      const hours = Math.floor((diff % 86400000) / 3600000);
      const mins = Math.floor((diff % 3600000) / 60000);
      const secs = Math.floor((diff % 60000) / 1000);
      dEl.textContent = String(days);
      hEl.textContent = String(hours).padStart(2, '0');
      mEl.textContent = String(mins).padStart(2, '0');
      sEl.textContent = String(secs).padStart(2, '0');
    }

    if (heroCountdownTimer) clearInterval(heroCountdownTimer);
    tick();
    heroCountdownTimer = setInterval(tick, 1000);
  }

  let heroLogoRaf = null;
  function initHeroLogoTilt() {
    const stage = document.getElementById('iomu-hero-logo-stage');
    const card = document.getElementById('iomu-hero-logo-card');
    const foil = document.getElementById('iomu-hero-logo-foil');
    const glare = document.getElementById('iomu-hero-logo-glare');
    if (!stage || !card) return;
    if (heroLogoRaf) {
      cancelAnimationFrame(heroLogoRaf);
      heroLogoRaf = null;
    }

    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      card.style.filter = 'drop-shadow(0 12px 28px rgba(0,0,0,.55))';
      return;
    }

    // Spring physics matching Prestige MembershipCard (MAX_TILT ~14deg, stiffness 170, damping 20, mass 0.6)
    const MAX_TILT = 14;
    const K = 170;
    const D = 20;
    const M = 0.6;
    let tx = 0.5, ty = 0.5;
    let sx = 0.5, sy = 0.5;
    let vx = 0, vy = 0;
    let introActive = true;
    let introStart = performance.now() + 260;
    let prev = performance.now();
    let hovering = false;

    const onMove = (e) => {
      introActive = false;
      hovering = true;
      const r = stage.getBoundingClientRect();
      if (!r.width || !r.height) return;
      tx = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
      ty = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
    };
    const onRest = () => {
      hovering = false;
      tx = 0.5;
      ty = 0.5;
    };

    stage.addEventListener('pointermove', onMove);
    stage.addEventListener('pointerleave', onRest);
    stage.addEventListener('pointercancel', onRest);
    stage.addEventListener('pointerup', (e) => {
      if (e.pointerType !== 'mouse') onRest();
    });

    function frame(now) {
      const dt = Math.min(0.032, Math.max(0.001, (now - prev) / 1000));
      prev = now;

      // One-time slow light sweep on initial view, identical feel to MembershipCard intro
      if (introActive && now >= introStart) {
        const elapsed = (now - introStart) / 2200;
        if (elapsed >= 1) {
          introActive = false;
          tx = 0.5;
          ty = 0.5;
        } else if (elapsed < 0.7) {
          const u = elapsed / 0.7;
          const ease = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
          tx = 0.08 + (0.92 - 0.08) * ease;
          ty = 0.35 + (0.6 - 0.35) * ease;
        } else {
          const u = (elapsed - 0.7) / 0.3;
          const ease = 1 - Math.pow(1 - u, 2);
          tx = 0.92 + (0.5 - 0.92) * ease;
          ty = 0.6 + (0.5 - 0.6) * ease;
        }
      }

      const ax = (K * (tx - sx) - D * vx) / M;
      const ay = (K * (ty - sy) - D * vy) / M;
      vx += ax * dt;
      vy += ay * dt;
      sx += vx * dt;
      sy += vy * dt;

      const rotY = (sx - 0.5) * 2 * MAX_TILT;
      const rotX = (0.5 - sy) * 2 * (MAX_TILT * 0.8);
      const shX = (0.5 - sx) * 20;
      const shY = 14 + (1 - sy) * 14;
      const dist = Math.min(1, Math.hypot(sx - 0.5, sy - 0.5) * 2.2);

      card.style.transform = `rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateZ(0)`;
      card.style.filter = `drop-shadow(${shX.toFixed(1)}px ${shY.toFixed(1)}px 28px rgba(0,0,0,0.58))`;

      if (foil) {
        const fx = (0.82 - sx * 0.74) * 100;
        const fy = (0.82 - sy * 0.74) * 100;
        foil.style.backgroundPosition = `${fx.toFixed(1)}% ${fy.toFixed(1)}%`;
        foil.style.opacity = (hovering || introActive ? 0.68 : dist * 0.48).toFixed(2);
      }
      if (glare) {
        const gx = (sx * 100).toFixed(1);
        const gy = (sy * 100).toFixed(1);
        glare.style.backgroundImage = `radial-gradient(circle at ${gx}% ${gy}%, rgba(255,248,225,0.45), transparent 58%)`;
        glare.style.opacity = (hovering || introActive ? 0.9 : dist * 0.6).toFixed(2);
      }

      heroLogoRaf = requestAnimationFrame(frame);
    }

    heroLogoRaf = requestAnimationFrame(frame);
  }

  function initFaqAndContact() {
    if (!document.getElementById('iomu-faq-contact-styles')) {
      const style = document.createElement('style');
      style.id = 'iomu-faq-contact-styles';
      style.textContent = `
        .iomu-faq-underline{width:72px;height:3px;background:#C69C54;border-radius:999px;margin-top:10px}
        .iomu-faq-list{border-top:1px solid rgba(20,48,43,.16)}
        .iomu-faq-item{border-bottom:1px solid rgba(20,48,43,.16);transition:background .2s ease}
        .iomu-faq-item.is-open{background:#f4efe4;border-top:2px solid #14302B;margin-top:-1px}
        .iomu-faq-btn{width:100%;display:flex;align-items:flex-start;gap:12px;padding:15px 14px;text-align:left;background:transparent;border:0;cursor:pointer;color:#14302B;font:700 14px/1.45 'Plus Jakarta Sans',system-ui,sans-serif}
        .iomu-faq-btn:hover{background:rgba(198,156,84,.08)}
        .iomu-faq-chev{flex-shrink:0;margin-top:3px;transition:transform .2s ease;color:#8A662C}
        .iomu-faq-item.is-open .iomu-faq-chev{transform:rotate(180deg);color:#14302B}
        .iomu-faq-panel{display:none;padding:0 14px 16px 38px}
        .iomu-faq-item.is-open .iomu-faq-panel{display:block}
        .iomu-faq-table{width:100%;border-collapse:collapse;background:#fff;border:1px solid rgba(198,156,84,.45);border-radius:10px;overflow:hidden;font-size:12.5px}
        .iomu-faq-table td{padding:9px 12px;border-bottom:1px solid rgba(20,48,43,.1);vertical-align:top;line-height:1.55}
        .iomu-faq-table tr:last-child td{border-bottom:0}
        .iomu-faq-table td:first-child{width:140px;font-weight:700;color:#8A662C;background:#fbf8f2}
        .iomu-contact-card{background:#fff;border:2px solid rgba(198,156,84,.55);border-radius:18px;padding:24px;box-shadow:0 8px 24px rgba(20,48,43,.07);transition:box-shadow .25s ease}
        .iomu-contact-card:hover{box-shadow:0 14px 32px rgba(20,48,43,.12)}
        .iomu-cf-label{display:block;font-size:12px;font-weight:700;color:#14302B;margin-bottom:4px}
        .iomu-cf-req{color:#dc2626}
        .iomu-cf-input{width:100%;border:1px solid rgba(20,48,43,.24);border-radius:8px;padding:9px 12px;font-size:13px;color:#14302B;background:#fff;outline:none;transition:border-color .15s ease,box-shadow .15s ease;box-sizing:border-box}
        .iomu-cf-input:focus{border-color:#C69C54;box-shadow:0 0 0 3px rgba(198,156,84,.18)}
        .iomu-cf-textarea{resize:vertical;min-height:96px}
        .iomu-cf-submit{display:inline-flex;align-items:center;justify-content:center;background:#14302B;color:#F4E9D7;border:0;border-radius:999px;padding:10px 28px;font:700 13px/1 'Plus Jakarta Sans',system-ui,sans-serif;letter-spacing:.04em;cursor:pointer;transition:background .2s ease}
        .iomu-cf-submit:hover{background:#1F4A42}
        .iomu-cf-divider{width:100%;height:1px;background:rgba(20,48,43,.14);margin:18px 0 14px}
        .iomu-cf-social{width:34px;height:34px;border-radius:999px;border:1.5px solid rgba(20,48,43,.32);display:inline-flex;align-items:center;justify-content:center;color:#14302B;transition:all .2s ease}
        .iomu-cf-social:hover{border-color:#C69C54;background:#C69C54;color:#14302B}
      `;
      document.head.appendChild(style);
    }

    const faqWrap = document.getElementById('iomu-faq-accordion');
    if (faqWrap) {
      const isId = state.lang === 'id';
      const faqItems = isId
        ? [
            {
              q: 'Apakah saya bisa mengikuti workshop tanpa menghadiri sesi symposium IOMU 2027?',
              a: 'Paket pendaftaran resmi IOMU 2027 tersedia dalam dua pilihan: Symposium saja (8–9 Mei 2027) atau paket Symposium + Workshop (7–9 Mei 2027). Untuk informasi ketersediaan kursi khusus workshop, silakan hubungi panitia registrasi.',
            },
            {
              q: 'Di mana saya bisa mendapatkan invoice tiket yang sudah dibayarkan untuk IOMU 2027?',
              a: 'Invoice dan bukti pendaftaran resmi dapat diakses langsung melalui akun Anda di portal registrasi event.perdoki.or.id setelah pembayaran terverifikasi.',
            },
            {
              q: 'Bagaimana prosedur untuk mendapatkan surat keterangan Non-PKP untuk IOMU 2027?',
              a: 'Panitia IOMU 2027 tidak menerbitkan faktur pajak (PPN). Apabila institusi memerlukan surat keterangan Non-PKP, PERDOKI dapat menerbitkan surat pernyataan status Non-PKP berdasarkan permintaan melalui email event@iomu.perdoki.or.id.',
            },
            {
              q: 'Apa konsekuensi jika saya membatalkan keikutsertaan di IOMU 2027? Apakah bisa refund?',
              a: 'Ketentuan pembatalan dan pengembalian dana mengikuti kebijakan transaksi resmi PERDOKI. Silakan tinjau halaman Transaction Policy atau hubungi tim registrasi sebelum melakukan pembatalan.',
            },
            {
              q: 'Apakah nama peserta yang sudah terdaftar bisa diganti ke peserta lain?',
              a: 'Permohonan penggantian nama peserta harus diajukan secara tertulis melalui email resmi event@iomu.perdoki.or.id dengan menyertakan bukti pendaftaran serta data lengkap peserta pengganti untuk diverifikasi panitia.',
            },
          ]
        : [
            {
              q: 'Can I attend the workshop without attending the IOMU 2027 symposium session?',
              a: 'Official IOMU 2027 registration packages are offered as Symposium only (May 8–9, 2027) or Symposium + Workshop (May 7–9, 2027). For special workshop-only inquiries, please reach out to our registration committee.',
            },
            {
              q: 'Where can I find the ticket invoice that I have paid for attending IOMU 2027?',
              a: 'Your official invoice and registration confirmation are available directly inside your account on the event.perdoki.or.id portal once your payment has been verified.',
            },
            {
              q: 'What is the procedure to obtain the non-PKP letter for IOMU 2027?',
              a: 'The IOMU 2027 Committee does not issue tax invoices (VAT/PPN). At the participant’s request, PERDOKI can provide a formal statement confirming its Non-PKP status via event@iomu.perdoki.or.id.',
            },
            {
              q: 'What are the consequences if I cancel my participation in IOMU 2027? Can I get a refund?',
              a: 'Cancellation and refund terms follow the official PERDOKI Transaction Policy. Please review the Transaction Policy link in the footer or contact our registration committee for details.',
            },
            {
              q: 'Can I change my registered name to another participant after registering for IOMU 2027?',
              a: 'Name substitution requests must be submitted in writing to event@iomu.perdoki.or.id along with your registration proof and the replacement participant’s details for committee verification.',
            },
          ];

      faqWrap.innerHTML = faqItems
        .map(
          (item, idx) => `
        <div class="iomu-faq-item${idx === 2 ? ' is-open' : ''}">
          <button type="button" class="iomu-faq-btn" aria-expanded="${idx === 2 ? 'true' : 'false'}">
            <svg class="iomu-faq-chev" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>
            <span>${item.q}</span>
          </button>
          <div class="iomu-faq-panel">
            <table class="iomu-faq-table">
              <tr><td>${isId ? 'Komite Terkait' : 'Related Committee'}</td><td>Registration</td></tr>
              <tr><td>${isId ? 'Jawaban' : 'Answer'}</td><td>${item.a}</td></tr>
            </table>
          </div>
        </div>`
        )
        .join('');

      const rows = Array.from(faqWrap.querySelectorAll('.iomu-faq-item'));
      rows.forEach((row) => {
        const btn = row.querySelector('.iomu-faq-btn');
        if (!btn) return;
        btn.addEventListener('click', () => {
          const wasOpen = row.classList.contains('is-open');
          rows.forEach((r) => {
            r.classList.remove('is-open');
            const b = r.querySelector('.iomu-faq-btn');
            if (b) b.setAttribute('aria-expanded', 'false');
          });
          if (!wasOpen) {
            row.classList.add('is-open');
            btn.setAttribute('aria-expanded', 'true');
          }
        });
      });
    }

    const form = document.getElementById('iomu-contact-form');
    const statusEl = document.getElementById('iomu-contact-status');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!form.reportValidity()) return;
        const fd = new FormData(form);
        const subject = `[IOMU 2027 Inquiry] ${fd.get('subject') || ''}`.trim();
        const body = [
          `Name: ${fd.get('name') || ''}`,
          `Company / Institution: ${fd.get('company') || ''}`,
          `Work Email: ${fd.get('email') || ''}`,
          `Mobile Phone Number: ${fd.get('phone') || ''}`,
          `Country: ${fd.get('country') || ''}`,
          '',
          `Message:`,
          `${fd.get('message') || ''}`,
        ].join('\n');
        const mailto = `mailto:${EVENT_DATA.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        window.location.href = mailto;
        if (statusEl) {
          statusEl.textContent =
            state.lang === 'id'
              ? 'Aplikasi email Anda dibuka untuk mengirim pesan ke event@iomu.perdoki.or.id.'
              : 'Your email client has been opened to send your inquiry to event@iomu.perdoki.or.id.';
          statusEl.classList.remove('hidden');
        }
      });
    }
  }

  function bindUIEvents() {
    document.querySelectorAll('[data-set-lang]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextLang = btn.getAttribute('data-set-lang');
        if (nextLang !== state.lang) {
          state.lang = nextLang;
          refreshHotspotLabels();
          renderUI();
          setupScrollSync();
        }
      });
    });

    const mobileMenuBtn = document.getElementById('iomu-btn-mobile-menu');
    const mobileDrawer = document.getElementById('iomu-mobile-menu-drawer');
    if (mobileMenuBtn && mobileDrawer) {
      mobileMenuBtn.addEventListener('click', () => {
        state.mobileMenuOpen = !state.mobileMenuOpen;
        mobileDrawer.classList.toggle('hidden', !state.mobileMenuOpen);
        mobileMenuBtn.setAttribute('aria-expanded', String(state.mobileMenuOpen));
      });
    }

    document.querySelectorAll('[data-scroll-target]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        if (state.mobileMenuOpen) {
          state.mobileMenuOpen = false;
          const drawer = document.getElementById('iomu-mobile-menu-drawer');
          const menuBtn = document.getElementById('iomu-btn-mobile-menu');
          if (drawer) drawer.classList.add('hidden');
          if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
        }
        navigateToChapter(el.getAttribute('data-scroll-target'));
      });
    });

    document.querySelectorAll('[data-select-landmark]').forEach((el) => {
      el.addEventListener('click', () => {
        const lm = EVENT_DATA.landmarks.find((l) => l.id === el.getAttribute('data-select-landmark'));
        if (lm) selectItem({ kind: 'landmark', data: lm });
      });
    });

    document.querySelectorAll('[data-select-pavilion]').forEach((el) => {
      el.addEventListener('click', () => {
        const pav = EVENT_DATA.pavilions.find((p) => p.id === el.getAttribute('data-select-pavilion'));
        if (pav) selectItem({ kind: 'pavilion', data: pav });
      });
    });

    document.querySelectorAll('[data-select-destination]').forEach((el) => {
      el.addEventListener('click', () => {
        const dest = EVENT_DATA.soloDestinations.find((d) => d.id === el.getAttribute('data-select-destination'));
        if (dest) selectItem({ kind: 'destination', data: dest });
      });
    });

    document.querySelectorAll('[data-select-hotel]').forEach((el) => {
      el.addEventListener('click', () => {
        const hid = el.getAttribute('data-select-hotel');
        const hotel = hid === EVENT_DATA.mainHotel.id ? EVENT_DATA.mainHotel : EVENT_DATA.alternativeHotels.find((h) => h.id === hid);
        if (hotel) selectItem({ kind: 'hotel', data: hotel });
      });
    });

    const speakerSearchEl = document.getElementById('iomu-speaker-search');
    if (speakerSearchEl) {
      speakerSearchEl.addEventListener('input', (e) => {
        state.speakerSearch = e.target.value;
        renderSpeakersLists();
      });
    }

    document.querySelectorAll('[data-arc-nav]').forEach((btn) => {
      btn.addEventListener('click', () => {
        arcNudge(btn.getAttribute('data-arc-nav'), Number(btn.getAttribute('data-arc-dir')) * 2);
      });
    });

    document.querySelectorAll('[data-arc-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => arcToggle(btn.getAttribute('data-arc-toggle')));
    });

    document.querySelectorAll('[data-program-filter]').forEach((el) => {
      el.addEventListener('click', () => {
        state.activeProgramFilter = el.getAttribute('data-program-filter');
        document.querySelectorAll('[data-program-filter]').forEach((b) => {
          const active = b.getAttribute('data-program-filter') === state.activeProgramFilter;
          b.className = `rounded-full border px-3 py-1 text-xs font-semibold transition ${active ? 'border-keraton bg-keraton text-ivory shadow-sm' : 'border-kawung-gold/60 bg-white/80 text-keraton hover:bg-white'}`;
        });
        renderProgramGrid();
      });
    });

    const wsRundownBtn = document.getElementById('iomu-ws-rundown-btn');
    if (wsRundownBtn) {
      wsRundownBtn.addEventListener('click', () => openProgramDetailModal('rundown'));
    }

    document.querySelectorAll('[data-open-about-detail]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openAboutDetailModal(btn.getAttribute('data-open-about-detail') || 'grand-event');
      });
    });

    document.querySelectorAll('[data-open-program-detail]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openProgramDetailModal(btn.getAttribute('data-open-program-detail') || 'conference');
      });
    });

    document.querySelectorAll('[data-ws-menu-nav]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-ws-menu-nav');
        if (target) navigateToChapter(target);
      });
    });

    document.querySelectorAll('[data-day-tab]').forEach((el) => {
      el.addEventListener('click', () => {
        state.activeDayId = el.getAttribute('data-day-tab');
        renderAgendaPanel();
      });
    });

    const topSearchBtn = document.getElementById('iomu-top-search-btn');
    if (topSearchBtn) {
      topSearchBtn.onclick = () => {
        navigateToChapter('speakers');
        setTimeout(() => {
          const inp = document.getElementById('iomu-speaker-search');
          if (inp) inp.focus();
        }, 450);
      };
    }

    const policyModal = document.getElementById('iomu-policy-modal');
    const policyTitle = document.getElementById('iomu-policy-title');
    const closePolicy = document.getElementById('iomu-close-policy');
    if (policyModal && closePolicy) {
      document.querySelectorAll('[data-open-policy]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const kind = btn.getAttribute('data-open-policy');
          if (policyTitle) policyTitle.textContent = kind === 'transaction' ? t('transactionPolicy') : t('privacyPolicy');
          policyModal.classList.remove('hidden');
        });
      });
      closePolicy.onclick = () => policyModal.classList.add('hidden');
    }

    const galModal = document.getElementById('iomu-gallery-modal');
    let activeGalIdx = 0;
    const renderGalModal = (idx) => {
      if (!galModal) return;
      const list = EVENT_DATA.gallery2026;
      activeGalIdx = ((idx % list.length) + list.length) % list.length;
      const item = list[activeGalIdx];
      galModal.innerHTML = `
        <div class="iomu-modal-zoom relative w-full max-w-4xl overflow-hidden rounded-3xl border-2 border-kawung-gold bg-keraton text-ivory shadow-keraton">
          <div class="flex items-center justify-between border-b border-kawung-gold/35 px-4 py-3 sm:px-6">
            <div>
              <span class="font-display text-[10px] font-bold uppercase tracking-widest text-kawung-gold">${pad2(activeGalIdx + 1)} / ${pad2(list.length)}</span>
              <h3 class="font-display text-sm sm:text-base font-extrabold text-ivory">${escapeHtml(L(item.title))}</h3>
            </div>
            <button id="iomu-gal-close" type="button" class="rounded-full border border-kawung-gold/60 bg-emerald/80 px-3 py-1 text-xs font-bold text-ivory hover:bg-kawung-gold hover:text-keraton">✕</button>
          </div>
          <div class="relative bg-keraton flex items-center justify-center p-2 sm:p-4">
            <img src="${item.image}" alt="${escapeHtml(L(item.title))}" class="max-h-[70vh] w-auto rounded-xl object-contain" style="max-height:70vh;max-width:100%;object-fit:contain;" />
            <button id="iomu-gal-prev" type="button" aria-label="Previous photo" class="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 rounded-full border border-kawung-gold bg-keraton/85 px-3 py-2 text-sm font-bold text-ivory hover:bg-kawung-gold hover:text-keraton">◀</button>
            <button id="iomu-gal-next" type="button" aria-label="Next photo" class="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 rounded-full border border-kawung-gold bg-keraton/85 px-3 py-2 text-sm font-bold text-ivory hover:bg-kawung-gold hover:text-keraton">▶</button>
          </div>
          <p class="border-t border-kawung-gold/30 bg-keraton/88 px-4 py-3 text-center text-xs text-light-gold">${escapeHtml(L(item.caption))}</p>
        </div>
      `;
      galModal.classList.remove('hidden');
      document.getElementById('iomu-gal-close').onclick = () => galModal.classList.add('hidden');
      document.getElementById('iomu-gal-prev').onclick = (e) => { e.stopPropagation(); renderGalModal(activeGalIdx - 1); };
      document.getElementById('iomu-gal-next').onclick = (e) => { e.stopPropagation(); renderGalModal(activeGalIdx + 1); };
      galModal.onclick = (e) => { if (e.target === galModal) galModal.classList.add('hidden'); };
    };
    document.querySelectorAll('[data-open-gallery]').forEach((btn) => {
      btn.addEventListener('click', () => renderGalModal(Number(btn.getAttribute('data-open-gallery'))));
    });

    document.getElementById('iomu-btn-map').onclick = () => document.getElementById('iomu-map-modal').classList.remove('hidden');
    const mobMapBtn = document.getElementById('iomu-btn-map-mobile');
    if (mobMapBtn) {
      mobMapBtn.onclick = () => {
        state.mobileMenuOpen = false;
        const dr = document.getElementById('iomu-mobile-menu-drawer');
        if (dr) dr.classList.add('hidden');
        document.getElementById('iomu-map-modal').classList.remove('hidden');
      };
    }
    document.getElementById('iomu-close-map').onclick = () => document.getElementById('iomu-map-modal').classList.add('hidden');
    document.querySelectorAll('[data-map-target]').forEach((el) => {
      el.addEventListener('click', () => {
        document.getElementById('iomu-map-modal').classList.add('hidden');
        navigateToChapter(el.getAttribute('data-map-target'));
      });
    });

    const liteBtn = document.getElementById('iomu-btn-lite');
    const mobLiteBtn = document.getElementById('iomu-btn-lite-mobile');
    const toggleLite = () => {
      state.liteMode = !state.liteMode;
      const label = state.liteMode ? t('mode3d') : t('mode2d');
      if (liteBtn) liteBtn.innerHTML = `<span>${label}</span>`;
      if (mobLiteBtn) mobLiteBtn.textContent = label;
      if (state.liteMode || state.prefersReducedMotion) {
        stopVideoScrubLoop();
        showFallbackBackdrop(true);
      } else {
        showFallbackBackdrop(false);
        initVideoScrubWorld();
      }
    };
    if (liteBtn) liteBtn.onclick = toggleLite;
    if (mobLiteBtn) mobLiteBtn.onclick = toggleLite;

    document.getElementById('iomu-hud-prev').onclick = () => {
      const prev = EVENT_DATA.chapters.find((c) => c.index === state.activeChapterIndex - 1);
      if (prev) navigateToChapter(prev.id);
    };
    document.getElementById('iomu-hud-next').onclick = () => {
      const next = EVENT_DATA.chapters.find((c) => c.index === state.activeChapterIndex + 1);
      if (next) navigateToChapter(next.id);
    };
  }

  let activeScrollTrigger = null;
  let activeFooterTrigger = null;
  let lastScrollY = typeof window !== 'undefined' ? (window.scrollY || 0) : 0;

  function updateHomePhotoOnScroll() {
    // Hero video crossfade (scrollProgress 0..0.05) is handled smoothly inside initVideoScrubWorld().
    if (state.liteMode || state.prefersReducedMotion) {
      const bg = document.getElementById('iomu-home-photo-bg');
      if (bg) {
        bg.style.opacity = '0';
        bg.style.visibility = 'hidden';
      }
    }
  }

  function updateFooterSwipeOnScroll() {
    updateHomePhotoOnScroll();
    const banner = document.getElementById('iomu-footer-banner');
    if (!banner) return;
    const currentY = window.scrollY || window.pageYOffset || 0;
    const delta = currentY - lastScrollY;
    lastScrollY = currentY;

    const rect = banner.getBoundingClientRect();
    const inTriggerZone = rect.top < window.innerHeight * 0.95 && rect.bottom > 0;

    if (inTriggerZone) {
      if (delta >= 0) {
        // Scrolling down -> Swipe In
        banner.classList.remove('is-out');
        banner.classList.add('is-in');
      } else if (delta < -6) {
        // Scrolling back up -> Swipe Out
        banner.classList.remove('is-in');
        banner.classList.add('is-out');
      }
    } else {
      // Scrolled past/above trigger zone -> Reset to is-out
      banner.classList.remove('is-in');
      banner.classList.add('is-out');
    }
  }

  function detectActiveChapterFromDOM() {
    const pivot = (window.innerHeight || 800) * 0.36;
    let chosen = EVENT_DATA.chapters[0];
    let bestDist = Infinity;
    for (let i = 0; i < EVENT_DATA.chapters.length; i += 1) {
      const ch = EVENT_DATA.chapters[i];
      const sec = document.getElementById(ch.id);
      if (!sec) continue;
      const r = sec.getBoundingClientRect();
      if (r.top <= pivot && r.bottom >= pivot) return ch;
      const dist = r.top > pivot ? r.top - pivot : pivot - r.bottom;
      if (dist < bestDist) {
        bestDist = dist;
        chosen = ch;
      }
    }
    return chosen;
  }

  function setupScrollSync() {
    const main = document.getElementById('iomu-scroll-main');
    const footerBanner = document.getElementById('iomu-footer-banner');
    if (activeScrollTrigger) {
      activeScrollTrigger.kill();
      activeScrollTrigger = null;
    }
    if (activeFooterTrigger) {
      activeFooterTrigger.kill();
      activeFooterTrigger = null;
    }
    if (window.gsap && window.ScrollTrigger && main) {
      window.gsap.registerPlugin(window.ScrollTrigger);
      activeScrollTrigger = window.ScrollTrigger.create({
        trigger: main,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
        onUpdate: (self) => {
          state.scrollProgress = self.progress;
          const ch = detectActiveChapterFromDOM();
          state.activeChapterIndex = ch.index;
          updateHUD();
        },
      });

      if (footerBanner) {
        activeFooterTrigger = window.ScrollTrigger.create({
          trigger: footerBanner,
          start: 'top 95%',
          end: 'bottom top',
          onUpdate: (self) => {
            if (self.direction === 1) {
              footerBanner.classList.remove('is-out');
              footerBanner.classList.add('is-in');
            } else if (self.direction === -1) {
              footerBanner.classList.remove('is-in');
              footerBanner.classList.add('is-out');
            }
          },
          onLeaveBack: () => {
            footerBanner.classList.remove('is-in');
            footerBanner.classList.add('is-out');
          },
        });
      }
    } else {
      window.onscroll = () => {
        const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        state.scrollProgress = Math.max(0, Math.min(1, window.scrollY / max));
        const ch = detectActiveChapterFromDOM();
        state.activeChapterIndex = ch.index;
        updateHUD();
        updateFooterSwipeOnScroll();
      };
    }

    const activeNow = detectActiveChapterFromDOM();
    if (activeNow) {
      state.activeChapterIndex = activeNow.index;
      updateHUD();
    }

    window.removeEventListener('scroll', updateFooterSwipeOnScroll);
    window.addEventListener('scroll', updateFooterSwipeOnScroll, { passive: true });
    updateHomePhotoOnScroll();
  }

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const pdfModal = document.getElementById('iomu-pdf-preview-modal');
      if (pdfModal && !pdfModal.classList.contains('hidden')) {
        pdfModal.classList.add('hidden');
        return;
      }
      closeDetailDrawer();
      closeSpeakerModal();
      const modal = document.getElementById('iomu-map-modal');
      if (modal) modal.classList.add('hidden');
      const pol = document.getElementById('iomu-policy-modal');
      if (pol) pol.classList.add('hidden');
      const gal = document.getElementById('iomu-gallery-modal');
      if (gal) gal.classList.add('hidden');
      const aboutModal = document.getElementById('iomu-about-detail-modal');
      if (aboutModal) aboutModal.classList.add('hidden');
      const progModal = document.getElementById('iomu-program-detail-modal');
      if (progModal) progModal.classList.add('hidden');
    }
  });

  document.addEventListener('DOMContentLoaded', () => {
    ensureCanvasLayers();
    renderUI();
    setupScrollSync();
    initVideoScrubWorld();
  });
})();
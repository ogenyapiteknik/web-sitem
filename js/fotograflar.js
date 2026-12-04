/* =====================================================================
   OGEN YAPI TEKNİK - FOTOĞRAF LİSTESİ (tek merkez)
   ---------------------------------------------------------------------
   Anasayfadaki slider, Referanslar sayfasındaki "Referanslarımız" ve
   "Projeler" bölümleri fotoğrafları BU dosyadan alır.

   Fotoğraf dosyaları: assets/slider/slider-XX.jpg  (XX = no)

   YENİ FOTOĞRAF EKLEMEK:
     1) Dosyayı assets/slider/ klasörüne slider-XXX.jpg adıyla yükleyin.
     2) Aşağıdaki FOTOLAR listesine bir satır ekleyin:
          { no: 460, kat: 'Betonarme', proje: 'halkali', slider: true },

   SATIRDAKİ ALANLAR:
     no      : Fotoğraf numarası (zorunlu, her numara bir kez yazılır).
     kat     : Referanslarımız kategorisi (aşağıdaki KATEGORİLER'deki id).
               İki kategoriye girecekse liste yazın: kat: ['Çelik İmalat', 'Çatı ve Cephe Kaplama']
               Yazılmazsa Referanslarımız'da görünmez.
     proje   : Projeler bölümünde görünecek proje (PROJELER'deki id). Boşsa hiçbir projede görünmez.
     slider  : true yazılırsa anasayfa sliderında görünür. Yazılmazsa görünmez.
               Slider sırası, satırların bu listedeki sırasıdır.

   SLIDERDAN FOTOĞRAF ÇIKARMAK: satırdaki  slider: true  ifadesini silin (dosyaya dokunmayın).
   Hatalı bir id yazarsanız tarayıcı konsolunda (F12) uyarı görürsünüz.
   Dosyanın sonunda fotoğraflarda sağ tık ve sürüklemeyi engelleyen bir blok vardır.
   ===================================================================== */
(function (w) {
    'use strict';

    /* ---------- 1) PROJELER ----------
       id    : FOTOLAR satırlarında "proje" alanına yazılan kısa ad
       kapak : kart üzerinde görünecek fotoğrafın numarası; null ise projenin ilk fotoğrafı */
    var PROJELER = [
        { id: 'ekolojik',    ad: 'Ekolojik Enerji 33 mW Biyokütle Enerji Santrali',                                  il: 'Tekirdağ',   kapak: null },
        { id: 'halkali',     ad: 'Halkalı-Kapıkule Demiryolu Hattı-Lüleburgaz Sanat Yapıları',                       il: 'Kırklareli', kapak: null },
        { id: 'meram',       ad: 'Meram Biyogaz Enerji Santrali',                                                    il: 'Konya',      kapak: null },
        { id: 'iga-otopark', ad: 'İstanbul Havalimanı-İGA Çok Katlı Otopark Projesi',                                il: 'İstanbul',   kapak: null },
        { id: 'thy-b',       ad: 'İstanbul Havalimanı-THY Destek Binaları-B Zone-Kargo Tesisleri',                   il: 'İstanbul',   kapak: null },
        { id: 'thy-c',       ad: 'İstanbul Havalimanı-THY Destek Binaları-C Zone-Su Deposu ve Yangın Pompa Merkezi', il: 'İstanbul',   kapak: null },
        { id: 'thy-d',       ad: 'İstanbul Havalimanı-THY Destek Binaları-D Zone-Uçak İçi İkram Hizmetleri Binası',  il: 'İstanbul',   kapak: null },
        { id: 'odayeri',     ad: 'Kuzey Marmara Otoyolu-Odayeri Bağlantı Yolları Sanat Yapıları İnşaatı',            il: 'İstanbul',   kapak: null },
        { id: 'cimsa',       ad: 'Çimsa-Afyon Çimento Fabrikası İnşaatı',                                            il: 'Afyon',      kapak: null }
    ];

    /* ---------- 2) KATEGORİLER (Referanslarımız filtreleri) ----------
       Alt kategorilerin "id" değerleri FOTOLAR'daki "kat" alanında kullanılır. */
    var KATEGORILER = [
        { ad: 'Kaba İnşaat İşleri', kisa: 'Kaba İnşaat', alt: [
            { id: 'Betonarme',      ad: 'Betonarme Yapı İmalatları',        kisa: 'Betonarme' },
            { id: 'Duvar Örme',     ad: 'Duvar Örme-Sıva-Boya İşleri',      kisa: 'Duvar Örme, Sıva, Boya' },
            { id: 'Beton Tamiratı', ad: 'Yapısal Beton Tamiratı İşleri',    kisa: 'Beton Tamiratı' }
        ] },
        { ad: 'İnce İnşaat (Bitirme) İşleri', kisa: 'İnce İnşaat', alt: [
            { id: 'Giydirme Cephe',    ad: 'Alüminyum Kompozit ve Cam Giydirme Cephe Sistemleri', kisa: 'Giydirme Cephe' },
            { id: 'Cam Bölme',         ad: 'Cam Bölme Sistemleri',            kisa: 'Cam Bölme' },
            { id: 'Seramik ve Fayans', ad: 'Seramik ve Fayans Kaplama İşleri', kisa: 'Seramik ve Fayans' },
            { id: 'Sıva-Boya',         ad: 'Sıva-Boya İşleri',                kisa: 'Sıva ve Boya' }
        ] },
        { ad: 'Çelik ve Metal İşleri, Çatı ve Cephe Kaplama', kisa: 'Çelik Yapılar, Cephe Kaplama', alt: [
            { id: 'Çelik İmalat',           ad: 'Yapısal Çelik İmalat ve Montajı',                   kisa: 'Çelik İmalat ve Montaj' },
            { id: 'Çatı ve Cephe Kaplama',  ad: 'Çatı ve Cephe Kaplama',                             kisa: 'Çatı ve Cephe Kaplama' },
            { id: 'Kapı-Merdiven-Korkuluk', ad: 'Metal Kapı, Merdiven, Korkuluk ve Platform İşleri', kisa: 'Kapı, Merdiven, Korkuluk' }
        ] },
        { ad: 'Saha ve Çevre Düzenleme İşleri', kisa: 'Saha ve Çevre', alt: [
            { id: 'Saha Betonları',  ad: 'Saha Betonları',               kisa: 'Saha Betonları' },
            { id: 'Tel Örgü ve Çit', ad: 'Tel Örgü ve Panel Çit Yapımı', kisa: 'Tel Örgü ve Çit' }
        ] },
        { ad: 'İzolasyon ve Yüzey Kaplama İşleri', kisa: 'İzolasyon ve Kaplama', alt: [
            { id: 'Su Yalıtımı', ad: 'Bitümlü Membran Su Yalıtımı',    kisa: 'Su Yalıtımı' },
            { id: 'Epoksi',      ad: 'Epoksi Esaslı Yüzey Kaplama',    kisa: 'Epoksi Kaplama' },
            { id: 'Polyurea',    ad: 'Polyurea Esaslı Yüzey Kaplama',  kisa: 'Polyurea Kaplama' }
        ] }
    ];

    /* ---------- 3) FOTOĞRAFLAR ---------- */
    var FOTOLAR = [
        /* --- ESKİ FOTOĞRAFLAR (1-78): sayfalardaki eski durum aynen korunmuştur. Hepsi sliderda görünür. --- */
        { no: 1, kat: 'Kapı-Merdiven-Korkuluk', slider: true },
        { no: 2, kat: 'Kapı-Merdiven-Korkuluk', slider: true },
        { no: 3, kat: 'Polyurea', slider: true },
        { no: 4, kat: 'Giydirme Cephe', slider: true },
        { no: 5, kat: 'Giydirme Cephe', slider: true },
        { no: 6, kat: 'Giydirme Cephe', slider: true },
        { no: 7, kat: 'Çatı ve Cephe Kaplama', slider: true },
        { no: 8, kat: 'Su Yalıtımı', slider: true },
        { no: 9, kat: 'Betonarme', slider: true },
        { no: 10, kat: 'Betonarme', slider: true },
        { no: 11, kat: 'Su Yalıtımı', slider: true },
        { no: 12, kat: 'Betonarme', slider: true },
        { no: 13, kat: 'Duvar Örme', slider: true },
        { no: 14, kat: 'Kapı-Merdiven-Korkuluk', slider: true },
        { no: 15, kat: 'Sıva-Boya', slider: true },
        { no: 16, kat: 'Polyurea', slider: true },
        { no: 17, kat: 'Giydirme Cephe', slider: true },
        { no: 18, kat: 'Betonarme', slider: true },
        { no: 19, kat: 'Kapı-Merdiven-Korkuluk', slider: true },
        { no: 20, kat: 'Betonarme', slider: true },
        { no: 21, slider: true },  /* kategorisiz: Referanslarımız'da görünmez, sadece sliderda */
        { no: 22, kat: 'Betonarme', slider: true },
        { no: 23, kat: 'Betonarme', slider: true },
        { no: 24, kat: 'Betonarme', slider: true },
        { no: 25, kat: 'Betonarme', slider: true },
        { no: 26, kat: 'Betonarme', slider: true },
        { no: 27, kat: 'Çelik İmalat', slider: true },
        { no: 28, kat: 'Beton Tamiratı', slider: true },
        { no: 29, kat: 'Betonarme', slider: true },
        { no: 30, kat: 'Tel Örgü ve Çit', slider: true },
        { no: 31, kat: 'Betonarme', slider: true },
        { no: 32, kat: 'Betonarme', slider: true },
        { no: 33, kat: 'Beton Tamiratı', slider: true },
        { no: 34, kat: 'Betonarme', slider: true },
        { no: 35, kat: 'Su Yalıtımı', slider: true },
        { no: 36, slider: true },  /* kategorisiz: Referanslarımız'da görünmez, sadece sliderda */
        { no: 37, kat: 'Tel Örgü ve Çit', slider: true },
        { no: 38, kat: 'Çatı ve Cephe Kaplama', slider: true },
        { no: 39, kat: 'Giydirme Cephe', slider: true },
        { no: 40, kat: 'Sıva-Boya', slider: true },
        { no: 41, kat: 'Su Yalıtımı', slider: true },
        { no: 42, kat: 'Betonarme', slider: true },
        { no: 43, slider: true },  /* kategorisiz: Referanslarımız'da görünmez, sadece sliderda */
        { no: 44, kat: 'Betonarme', slider: true },
        { no: 45, slider: true },  /* kategorisiz: Referanslarımız'da görünmez, sadece sliderda */
        { no: 46, kat: 'Çatı ve Cephe Kaplama', slider: true },
        { no: 47, kat: 'Tel Örgü ve Çit', slider: true },
        { no: 48, kat: 'Çatı ve Cephe Kaplama', slider: true },
        { no: 49, kat: 'Duvar Örme', slider: true },
        { no: 50, kat: 'Beton Tamiratı', slider: true },
        { no: 51, kat: 'Beton Tamiratı', slider: true },
        { no: 52, kat: 'Betonarme', slider: true },
        { no: 53, kat: 'Seramik ve Fayans', slider: true },
        { no: 54, kat: 'Çatı ve Cephe Kaplama', slider: true },
        { no: 55, kat: 'Kapı-Merdiven-Korkuluk', slider: true },
        { no: 56, kat: 'Cam Bölme', slider: true },
        { no: 57, slider: true },  /* kategorisiz: Referanslarımız'da görünmez, sadece sliderda */
        { no: 58, kat: 'Epoksi', slider: true },
        { no: 59, kat: 'Kapı-Merdiven-Korkuluk', slider: true },
        { no: 60, kat: 'Çatı ve Cephe Kaplama', slider: true },
        { no: 61, kat: 'Betonarme', slider: true },
        { no: 62, kat: 'Saha Betonları', slider: true },
        { no: 63, kat: 'Betonarme', slider: true },
        { no: 64, kat: 'Beton Tamiratı', slider: true },
        { no: 65, kat: 'Çatı ve Cephe Kaplama', slider: true },
        { no: 66, kat: 'Tel Örgü ve Çit', slider: true },
        { no: 67, kat: 'Çatı ve Cephe Kaplama', slider: true },
        { no: 68, kat: 'Duvar Örme', slider: true },
        { no: 69, kat: 'Betonarme', slider: true },
        { no: 70, kat: 'Beton Tamiratı', slider: true },
        { no: 71, kat: 'Çatı ve Cephe Kaplama', slider: true },
        { no: 72, kat: 'Saha Betonları', slider: true },
        { no: 73, slider: true },  /* kategorisiz: Referanslarımız'da görünmez, sadece sliderda */
        { no: 74, kat: 'Giydirme Cephe', slider: true },
        { no: 75, slider: true },  /* kategorisiz: Referanslarımız'da görünmez, sadece sliderda */
        { no: 76, kat: 'Betonarme', slider: true },
        { no: 77, kat: 'Tel Örgü ve Çit', slider: true },
        { no: 78, kat: 'Çelik İmalat', slider: true },

        /* --- Çimsa-Afyon Çimento Fabrikası İnşaatı --- */
        { no: 201, kat: 'Betonarme', proje: 'cimsa' },
        { no: 202, kat: 'Betonarme', proje: 'cimsa' },
        { no: 203, kat: 'Betonarme', proje: 'cimsa' },
        { no: 204, kat: 'Betonarme', proje: 'cimsa' },
        { no: 205, kat: 'Betonarme', proje: 'cimsa', slider: true },
        { no: 206, kat: 'Betonarme', proje: 'cimsa' },
        { no: 207, kat: 'Betonarme', proje: 'cimsa', slider: true },
        { no: 208, kat: 'Betonarme', proje: 'cimsa', slider: true },
        { no: 209, kat: 'Sıva-Boya', proje: 'cimsa' },
        { no: 210, kat: 'Betonarme', proje: 'cimsa', slider: true },
        { no: 211, kat: 'Betonarme', proje: 'cimsa', slider: true },
        { no: 212, kat: 'Çelik İmalat', proje: 'cimsa' },
        { no: 213, kat: 'Sıva-Boya', proje: 'cimsa', slider: true },
        { no: 214, kat: 'Betonarme', proje: 'cimsa', slider: true },
        { no: 215, kat: ['Çelik İmalat', 'Çatı ve Cephe Kaplama'], proje: 'cimsa', slider: true },
        { no: 216, kat: 'Çelik İmalat', proje: 'cimsa', slider: true },
        { no: 217, kat: 'Çatı ve Cephe Kaplama', proje: 'cimsa', slider: true },
        { no: 221, kat: 'Betonarme', proje: 'cimsa' },
        { no: 222, kat: 'Betonarme', proje: 'cimsa' },
        { no: 224, kat: 'Kapı-Merdiven-Korkuluk', proje: 'cimsa' },

        /* --- İstanbul Havalimanı-THY Destek Binaları-B Zone-Kargo Tesisleri --- */
        { no: 251, kat: 'Saha Betonları', proje: 'thy-b', slider: true },
        { no: 252, kat: 'Saha Betonları', proje: 'thy-b' },
        { no: 253, kat: 'Saha Betonları', proje: 'thy-b' },
        { no: 254, kat: 'Epoksi', proje: 'thy-b', slider: true },
        { no: 255, kat: 'Epoksi', proje: 'thy-b' },
        { no: 258, kat: 'Epoksi', proje: 'thy-b', slider: true },

        /* --- İstanbul Havalimanı-THY Destek Binaları-C Zone-Su Deposu ve Yangın Pompa Merkezi --- */
        { no: 300, kat: 'Betonarme', proje: 'thy-c' },
        { no: 301, kat: 'Betonarme', proje: 'thy-c' },
        { no: 302, kat: 'Betonarme', proje: 'thy-c' },
        { no: 303, kat: 'Betonarme', proje: 'thy-c' },
        { no: 304, kat: 'Betonarme', proje: 'thy-c', slider: true },
        { no: 305, kat: 'Betonarme', proje: 'thy-c', slider: true },
        { no: 306, kat: 'Betonarme', proje: 'thy-c' },
        { no: 307, kat: 'Betonarme', proje: 'thy-c' },
        { no: 308, kat: 'Betonarme', proje: 'thy-c', slider: true },
        { no: 309, kat: 'Betonarme', proje: 'thy-c' },
        { no: 310, kat: 'Betonarme', proje: 'thy-c' },
        { no: 311, kat: 'Betonarme', proje: 'thy-c' },
        { no: 312, kat: 'Su Yalıtımı', proje: 'thy-c' },
        { no: 313, kat: 'Betonarme', proje: 'thy-c', slider: true },
        { no: 314, kat: 'Betonarme', proje: 'thy-c' },
        { no: 315, kat: 'Betonarme', proje: 'thy-c' },

        /* --- İstanbul Havalimanı-THY Destek Binaları-D Zone-Uçak İçi İkram Hizmetleri Binası --- */
        { no: 350, kat: 'Betonarme', proje: 'thy-d', slider: true },
        { no: 351, kat: 'Betonarme', proje: 'thy-d' },
        { no: 352, kat: 'Betonarme', proje: 'thy-d', slider: true },
        { no: 353, kat: 'Betonarme', proje: 'thy-d' },
        { no: 354, kat: 'Betonarme', proje: 'thy-d' },
        { no: 355, kat: 'Betonarme', proje: 'thy-d', slider: true },

        /* --- İstanbul Havalimanı-İGA Çok Katlı Otopark Projesi --- */
        { no: 400, kat: 'Betonarme', proje: 'iga-otopark' },
        { no: 402, kat: 'Betonarme', proje: 'iga-otopark' },
        { no: 404, kat: 'Saha Betonları', proje: 'iga-otopark' },
        { no: 405, kat: 'Sıva-Boya', proje: 'iga-otopark' },
        { no: 406, kat: 'Sıva-Boya', proje: 'iga-otopark' },
        { no: 407, kat: 'Betonarme', proje: 'iga-otopark' },
        { no: 408, kat: 'Saha Betonları', proje: 'iga-otopark', slider: true },
        { no: 409, kat: 'Betonarme', proje: 'iga-otopark' },
        { no: 410, kat: 'Betonarme', proje: 'iga-otopark' },

        /* --- Halkalı-Kapıkule Demiryolu Hattı-Lüleburgaz Sanat Yapıları --- */
        { no: 450, kat: 'Betonarme', proje: 'halkali' },
        { no: 451, kat: 'Betonarme', proje: 'halkali' },
        { no: 452, kat: 'Betonarme', proje: 'halkali' },
        { no: 453, kat: 'Betonarme', proje: 'halkali' },
        { no: 454, kat: 'Betonarme', proje: 'halkali', slider: true },
        { no: 455, kat: 'Betonarme', proje: 'halkali' },
        { no: 456, kat: 'Betonarme', proje: 'halkali' },

        /* Kuzey Marmara Otoyolu-Odayeri Bağlantı Yolları: henüz fotoğraf yok. Eklenince proje: 'odayeri' yazın. */
    ];

    /* =====================================================================
       Aşağısı otomatik çalışır, değiştirmeyin.
       ===================================================================== */
    function yol(no) { return 'assets/slider/slider-' + String(no).padStart(2, '0') + '.jpg'; }
    function liste(v) { return v == null ? [] : (Array.isArray(v) ? v : [v]); }
    function uyar(m) { if (w.console && console.warn) console.warn('[fotograflar.js] ' + m); }

    var altById = {}, projeById = {}, gorulen = {};
    KATEGORILER.forEach(function (k) {
        k.alt.forEach(function (a) { a.foto = []; altById[a.id] = a; });
    });
    PROJELER.forEach(function (p) { p.foto = []; projeById[p.id] = p; });

    FOTOLAR.forEach(function (f) {
        if (gorulen[f.no]) { uyar('Numara birden fazla yazılmış, ilki geçerli: ' + f.no); return; }
        gorulen[f.no] = f;
        liste(f.kat).forEach(function (id) {
            if (altById[id]) altById[id].foto.push(f.no);
            else uyar('Bilinmeyen kategori "' + id + '" (fotoğraf ' + f.no + ')');
        });
        liste(f.proje).forEach(function (id) {
            if (projeById[id]) projeById[id].foto.push(f.no);
            else uyar('Bilinmeyen proje "' + id + '" (fotoğraf ' + f.no + ')');
        });
    });

    var SLIDER = FOTOLAR.filter(function (f) { return f.slider && gorulen[f.no] === f; }).map(function (f) {
        var alt = liste(f.kat).map(function (id) { return altById[id]; }).filter(Boolean)[0];
        var pr = liste(f.proje).map(function (id) { return projeById[id]; }).filter(Boolean)[0];
        var baslik = 'Ogen Yapı Teknik proje görseli ' + f.no;
        if (f.no === 7) baslik = 'Alüminyum Kompozit ve Cam Giydirme Cephe Sistemleri';
        else if (alt) baslik = alt.ad + (pr ? ' - ' + pr.ad : '');
        return { no: f.no, src: yol(f.no), title: baslik };
    });

    w.OGEN = { yol: yol, FOTOLAR: FOTOLAR, KATEGORILER: KATEGORILER, PROJELER: PROJELER, SLIDER: SLIDER };

    /* =====================================================================
       FOTOĞRAF KORUMA (caydırıcı)
       Fotoğraflarda sağ tık menüsünü ve sürükleyip bırakmayı engeller.
       Ekran görüntüsünü ve geliştirici araçlarını engelleyemez.
       Kapatmak için bu bloğun tamamını silin.
       ===================================================================== */
    var doc = w.document;
    doc.addEventListener('contextmenu', function (e) {
        if (e.target && e.target.tagName === 'IMG') e.preventDefault();
    });
    doc.addEventListener('dragstart', function (e) {
        if (e.target && e.target.tagName === 'IMG') e.preventDefault();
    });
    var st = doc.createElement('style');
    st.textContent = 'img{-webkit-user-drag:none;-webkit-touch-callout:none}';
    (doc.head || doc.documentElement).appendChild(st);
})(window);

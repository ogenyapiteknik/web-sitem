/* =====================================================================
   OGEN YAPI TEKNİK - FOTOĞRAF LİSTESİ (tek merkez)
   ---------------------------------------------------------------------
   Anasayfadaki slider, Referanslar sayfasındaki "Referanslarımız" ve
   "Projeler" bölümleri fotoğrafları BU dosyadan alır.

   Fotoğraflar assets/slider/ altında açıklayıcı dosya adlarıyla tutulur.
   Dosya adı eşlemesi FOTO_DOSYALARI tablosundadır; dosya adları fotoğraf numarasından türetilmez.

   YENİ FOTOĞRAF EKLEMEK:
     1) Dosyayı assets/slider/ klasörüne yeni dosya adıyla yükleyin.
     2) FOTO_DOSYALARI tablosuna numara -> dosya adı eşlemesini ekleyin.
     3) Aşağıdaki FOTOLAR listesine bir satır ekleyin:
          { no: 460, kat: 'Betonarme', proje: 'halkali', slider: true  },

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
        /* --- ESKİ FOTOĞRAFLAR (1-78) --- */
        { no: 1, kat: 'Kapı-Merdiven-Korkuluk', slider: true, proje: 'meram' },
        { no: 2, kat: 'Kapı-Merdiven-Korkuluk', slider: true, proje: 'meram' },
        { no: 3, kat: 'Polyurea', slider: true, proje: 'meram' },
        { no: 4, kat: 'Giydirme Cephe', slider: true, proje: 'meram' },
        { no: 5, kat: 'Giydirme Cephe', proje: 'meram' },
        { no: 6, kat: 'Giydirme Cephe', slider: true, proje: 'meram' },
        { no: 7, kat: 'Çatı ve Cephe Kaplama', slider: true, proje: 'meram' },
        { no: 8, kat: 'Su Yalıtımı', slider: true, proje: 'meram' },
        { no: 9, kat: 'Betonarme', slider: true, proje: 'meram' },
        { no: 10, kat: 'Betonarme', slider: true, proje: 'meram' },
        { no: 11, kat: 'Su Yalıtımı', proje: 'meram' },
        { no: 12, kat: 'Betonarme', proje: 'meram' },
        { no: 13, kat: 'Duvar Örme', slider: true, proje: 'meram' },
        { no: 14, kat: 'Kapı-Merdiven-Korkuluk', slider: true, proje: 'meram' },
        { no: 15, kat: 'Sıva-Boya', slider: true, proje: 'meram' },
        { no: 16, kat: 'Polyurea', slider: true, proje: 'meram' },
        { no: 17, kat: 'Giydirme Cephe', slider: true, proje: 'meram' },
        { no: 18, kat: 'Betonarme', slider: true, proje: 'meram' },
        { no: 19, kat: 'Kapı-Merdiven-Korkuluk', slider: true, proje: 'meram' },
        { no: 20, kat: 'Betonarme', slider: true, proje: 'meram' },
        { no: 21  },  /* kategorisiz: Referanslarımız'da görünmez, sadece sliderda */
        { no: 22, kat: 'Betonarme', slider: true, proje: 'meram' },
        { no: 23, kat: 'Betonarme', proje: 'meram' },
        { no: 24, kat: 'Betonarme', slider: true, proje: 'meram' },
        { no: 25, kat: 'Betonarme', proje: 'meram' },
        { no: 26, kat: 'Betonarme', slider: true, proje: 'meram' },
        { no: 27, kat: 'Çelik İmalat', slider: true, proje: 'meram' },
        { no: 28, kat: 'Beton Tamiratı', proje: 'meram' },
        { no: 29, kat: 'Betonarme', proje: 'meram' },
        { no: 30, kat: 'Tel Örgü ve Çit', proje: 'meram' },
        { no: 31, kat: 'Betonarme', slider: true, proje: 'meram' },
        { no: 32, kat: 'Betonarme', slider: true, proje: 'meram' },
        { no: 33, kat: 'Beton Tamiratı', proje: 'meram' },
        { no: 34, kat: 'Betonarme', slider: true, proje: 'meram' },
        { no: 35, kat: 'Su Yalıtımı', slider: true, proje: 'meram' },
        { no: 36  },  /* kategorisiz: Referanslarımız'da görünmez, sadece sliderda */
        { no: 37, kat: 'Tel Örgü ve Çit', proje: 'meram' },
        { no: 38, kat: 'Çatı ve Cephe Kaplama', slider: true, proje: 'meram' },
        { no: 39, kat: 'Giydirme Cephe', slider: true, proje: 'meram' },
        { no: 40, kat: 'Sıva-Boya', proje: 'meram' },
        { no: 41, kat: 'Su Yalıtımı', slider: true, proje: 'meram' },
        { no: 42, kat: 'Betonarme', slider: true, proje: 'meram' },
        { no: 43  },  /* kategorisiz: Referanslarımız'da görünmez, sadece sliderda */
        { no: 44, kat: 'Betonarme', slider: true, proje: 'meram' },
        { no: 45  },  /* kategorisiz: Referanslarımız'da görünmez, sadece sliderda */
        { no: 46, kat: 'Çatı ve Cephe Kaplama', slider: true, proje: 'meram' },
        { no: 47, kat: 'Tel Örgü ve Çit', proje: 'meram' },
        { no: 48, kat: 'Çatı ve Cephe Kaplama', proje: 'meram' },
        { no: 49, kat: 'Duvar Örme', slider: true, proje: 'meram' },
        { no: 50, kat: 'Beton Tamiratı', proje: 'meram' },
        { no: 51, kat: 'Beton Tamiratı', proje: 'meram' },
        { no: 52, kat: 'Betonarme', slider: true, proje: 'meram' },
        { no: 53, kat: 'Seramik ve Fayans', proje: 'meram' },
        { no: 54, kat: 'Çatı ve Cephe Kaplama', slider: true, proje: 'meram' },
        { no: 55, kat: 'Kapı-Merdiven-Korkuluk', slider: true, proje: 'meram' },
        { no: 56, kat: 'Cam Bölme', proje: 'meram' },
        { no: 57  },  /* kategorisiz: Referanslarımız'da görünmez, sadece sliderda */
        { no: 58, kat: 'Epoksi', slider: true, proje: 'meram' },
        { no: 59, kat: 'Kapı-Merdiven-Korkuluk', proje: 'meram' },
        { no: 60, kat: 'Çatı ve Cephe Kaplama', slider: true, proje: 'meram' },
        { no: 61, kat: 'Betonarme', slider: true, proje: 'meram' },
        { no: 62, kat: 'Saha Betonları', slider: true, proje: 'meram' },
        { no: 63, kat: 'Betonarme', proje: 'meram' },
        { no: 64, kat: 'Beton Tamiratı', slider: true, proje: 'meram' },
        { no: 65, kat: 'Çatı ve Cephe Kaplama', slider: true, proje: 'meram' },
        { no: 66, kat: 'Tel Örgü ve Çit', proje: 'meram' },
        { no: 67, kat: 'Çatı ve Cephe Kaplama', proje: 'meram' },
        { no: 68, kat: 'Duvar Örme', slider: true, proje: 'meram' },
        { no: 69, kat: 'Betonarme', proje: 'meram' },
        { no: 70, kat: 'Beton Tamiratı', proje: 'meram' },
        { no: 71, kat: 'Çatı ve Cephe Kaplama', slider: true, proje: 'meram' },
        { no: 72, kat: 'Saha Betonları', slider: true, proje: 'meram' },
        { no: 73  },  /* kategorisiz: Referanslarımız'da görünmez, sadece sliderda */
        { no: 74, kat: 'Giydirme Cephe', proje: 'meram' },
        { no: 75  },  /* kategorisiz: Referanslarımız'da görünmez, sadece sliderda */
        { no: 76, kat: 'Betonarme', proje: 'meram' },
        { no: 77, kat: 'Tel Örgü ve Çit', proje: 'meram' },
        { no: 78, kat: 'Çelik İmalat', proje: 'meram' },

        /* --- Çimsa-Afyon Çimento Fabrikası İnşaatı --- */
        { no: 201, kat: 'Betonarme', proje: 'cimsa'  },
        { no: 202, kat: 'Betonarme', proje: 'cimsa'  },
        { no: 203, kat: 'Betonarme', proje: 'cimsa'  },
        { no: 204, kat: 'Betonarme', proje: 'cimsa', slider: true  },
        { no: 205, kat: 'Betonarme', proje: 'cimsa'  },
        { no: 206, kat: 'Betonarme', proje: 'cimsa'  },
        { no: 207, kat: 'Betonarme', proje: 'cimsa', slider: true  },
        { no: 208, kat: 'Betonarme', proje: 'cimsa', slider: true  },
        { no: 209, kat: 'Sıva-Boya', proje: 'cimsa'  },
        { no: 210, kat: 'Betonarme', proje: 'cimsa'  },
        { no: 211, kat: 'Betonarme', proje: 'cimsa'  },
        { no: 212, kat: 'Çelik İmalat', proje: 'cimsa'  },
        { no: 213, kat: 'Sıva-Boya', proje: 'cimsa'  },
        { no: 214, kat: 'Betonarme', proje: 'cimsa'  },
        { no: 215, kat: ['Çelik İmalat', 'Çatı ve Cephe Kaplama'], proje: 'cimsa', slider: true  },
        { no: 216, kat: 'Çelik İmalat', proje: 'cimsa', slider: true  },
        { no: 217, kat: 'Çatı ve Cephe Kaplama', proje: 'cimsa', slider: true  },
        { no: 221, kat: 'Betonarme', proje: 'cimsa'  },
        { no: 222, kat: 'Betonarme', proje: 'cimsa'  },
        { no: 224, kat: 'Kapı-Merdiven-Korkuluk', proje: 'cimsa'  },

        /* --- İstanbul Havalimanı-THY Destek Binaları-B Zone-Kargo Tesisleri --- */
        { no: 251, kat: 'Saha Betonları', proje: 'thy-b', slider: true  },
        { no: 252, kat: 'Saha Betonları', proje: 'thy-b'  },
        { no: 253, kat: 'Saha Betonları', proje: 'thy-b'  },
        { no: 254, kat: 'Epoksi', proje: 'thy-b', slider: true  },
        { no: 255, kat: 'Epoksi', proje: 'thy-b'  },
        { no: 258, kat: 'Epoksi', proje: 'thy-b', slider: true  },

        /* --- İstanbul Havalimanı-THY Destek Binaları-C Zone-Su Deposu ve Yangın Pompa Merkezi --- */
        { no: 300, kat: 'Betonarme', proje: 'thy-c'  },
        { no: 301, kat: 'Betonarme', proje: 'thy-c'  },
        { no: 302, kat: 'Betonarme', proje: 'thy-c'  },
        { no: 303, kat: 'Betonarme', proje: 'thy-c'  },
        { no: 304, kat: 'Betonarme', proje: 'thy-c'  },
        { no: 305, kat: 'Betonarme', proje: 'thy-c', slider: true  },
        { no: 306, kat: 'Betonarme', proje: 'thy-c'  },
        { no: 307, kat: 'Betonarme', proje: 'thy-c', slider: true  },
        { no: 308, kat: 'Betonarme', proje: 'thy-c', slider: true  },
        { no: 309, kat: 'Betonarme', proje: 'thy-c', slider: true  },
        { no: 310, kat: 'Betonarme', proje: 'thy-c', slider: true  },
        { no: 311, kat: 'Betonarme', proje: 'thy-c'  },
        { no: 312, kat: 'Su Yalıtımı', proje: 'thy-c'  },
        { no: 313, kat: 'Betonarme', proje: 'thy-c', slider: true  },
        { no: 314, kat: 'Betonarme', proje: 'thy-c'  },
        { no: 315, kat: 'Betonarme', proje: 'thy-c', slider: true  },

        /* --- İstanbul Havalimanı-THY Destek Binaları-D Zone-Uçak İçi İkram Hizmetleri Binası --- */
        { no: 350, kat: 'Betonarme', proje: 'thy-d', slider: true  },
        { no: 351, kat: 'Betonarme', proje: 'thy-d'  },
        { no: 352, kat: 'Betonarme', proje: 'thy-d'  },
        { no: 353, kat: 'Betonarme', proje: 'thy-d'  },
        { no: 354, kat: 'Betonarme', proje: 'thy-d'  },
        { no: 355, kat: 'Betonarme', proje: 'thy-d', slider: true  },

        /* --- İstanbul Havalimanı-İGA Çok Katlı Otopark Projesi --- */
        { no: 400, kat: 'Betonarme', proje: 'iga-otopark'  },
        { no: 402, kat: 'Betonarme', proje: 'iga-otopark', slider: true  },
        { no: 404, kat: 'Saha Betonları', proje: 'iga-otopark'  },
        { no: 405, kat: 'Sıva-Boya', proje: 'iga-otopark'  },
        { no: 406, kat: 'Sıva-Boya', proje: 'iga-otopark'  },
        { no: 407, kat: 'Betonarme', proje: 'iga-otopark', slider: true  },
        { no: 408, kat: 'Saha Betonları', proje: 'iga-otopark', slider: true  },
        { no: 409, kat: 'Betonarme', proje: 'iga-otopark'  },
        { no: 410, kat: 'Betonarme', proje: 'iga-otopark', slider: true  },

        /* --- Halkalı-Kapıkule Demiryolu Hattı-Lüleburgaz Sanat Yapıları --- */
        { no: 450, kat: 'Betonarme', proje: 'halkali'  },
        { no: 451, kat: 'Betonarme', proje: 'halkali'  },
        { no: 452, kat: 'Betonarme', proje: 'halkali'  },
        { no: 453, kat: 'Betonarme', proje: 'halkali'  },
        { no: 454, kat: 'Betonarme', proje: 'halkali', slider: true  },
        { no: 455, kat: 'Betonarme', proje: 'halkali', slider: true  },
        { no: 456, kat: 'Betonarme', proje: 'halkali'  },

        /* Kuzey Marmara Otoyolu-Odayeri Bağlantı Yolları: henüz fotoğraf yok. Eklenince proje: 'odayeri' yazın. */
    ];

    /* =====================================================================
       Aşağısı otomatik çalışır, değiştirmeyin.
       ===================================================================== */
    /* Eski fotoğraf numarası -> Excel'de belirlenen yeni dosya adı. */
    var FOTO_DOSYALARI = {
        1: 'corlu-celik-insaat-01.jpg',
        2: 'tekirdag-celik-insaat-02.jpg',
        3: 'trakya-izolasyon-polyurea-epoksi-01.jpg',
        4: 'corlu-ince-isler-cephe-giydirme-aluminyum-kompozit-01.jpg',
        5: 'corlu-ince-isler-cephe-giydirme-cam-bolme-firmasi-01.jpg',
        6: 'tekirdag-ince-isler-cephe-giydirme-aluminyum-silikon-01.jpg',
        7: 'corlu-celik-taseron-yuklenici-01.jpg',
        8: 'corlu-izolasyon-yalitim-membran-01.jpg',
        9: 'corlu-beton-dokum-kalip-taseron-insaat-01.jpg',
        10: 'tekirdag-beton-insaat-kalip-taseron-02.jpg',
        11: 'tekirdag-izolasyon-yalitim-membran-01.jpg',
        12: 'corlu-beton-taseron-yuklenici-anahtar-teslim-01.jpg',
        13: 'tekirdag-trakya-celik-insaat-yapan-firma-taseron-01.jpg',
        14: 'corlu-celik-insaat-yapan-firma-taseron-01.jpg',
        15: 'corlu-ince-isler-cephe-giydirme-aluminyum-silikon-01.jpg',
        16: 'tekirdag-izolasyon-polyurea-epoksi-01.jpg',
        17: 'cerkezkoy-ince-isler-cephe-giydirme-kompozit-taseron-01.jpg',
        18: 'corlu-beton-insaat-yapan-firma-taseron-fabrika-endustriyel-01.jpg',
        19: 'corlu-celik-insaat-anahtar-teslim-01.jpg',
        20: 'corlu-beton-insaat-muteahhit-taseron-yuklenici-01.jpg',
        22: 'corlu-beton-kaba-insaat-firmasi-tesis-kamu-binalari-01.jpg',
        23: 'cerkezkoy-kaba-insaat-endustriyel-tesis-fabrika-01.jpg',
        24: 'tekirdag-kaba-beton-insaat-kalip-demir-fabrika-01.jpg',
        25: 'corlu-demir-kalip-beton-taseronu-yuklenici-01.jpg',
        26: 'tekirdag-demir-kalip-beton-taseronu-yuklenici-firma-01.jpg',
        27: 'corlu-celik-insaat-endustriyel-tesis-fabrika-01.jpg',
        28: 'tekirdag-beton-tamirat-taseron-muteahhit-insaat-01.jpg',
        29: 'tekirdag-osman-guner-anahtar-teslim-insaat-beton-01.jpg',
        30: 'corlu-cerkezkoy-peyzaj-saha-telcit-cit-firmasi-taseron-01.jpg',
        31: 'corlu-osman-guner-fabrika-insaat-beton-01.jpg',
        32: 'tekirdag-taseron-muteahhit-insaat-beton-01.jpg',
        33: 'corlu-cerkezkoy-beton-tamir-tamirat-01.jpg',
        34: 'tekirdag-osman-guner-taseron-muteahhit-insaat-beton-01.jpg',
        35: 'corlu-izolasyon-surme-firca-boya-epoksi-01.jpg',
        37: 'corlu-cerkezkoy-peyzaj-saha-duzenleme-santiye-taseron-01.jpg',
        38: 'cerkezkoy-celik-insaat-endustriyel-tesis-fabrika-01.jpg',
        39: 'kirklareli-taseron-cephe-giydirme-aluminyum-taseron-01.jpg',
        40: 'tekirdag-ince-isler-cephe-giydirme-siva-boya-firmasi-01.jpg',
        41: 'tekirdag-izolasyon-surme-firca-boya-malzemeli-epoksi-01.jpg',
        42: 'corlu-osman-guner-fabrika-muteahhit-insaat-beton-01.jpg',
        44: 'tekirdag-osman-guner-fabrika-muteahhit-insaat-beton-01.jpg',
        46: 'tekirdag-celik-insaat-sandvic-panel-fabrika-01.jpg',
        47: 'tekirdag-tel-cit-telcit-peyzaj-taseronu-yuklenici-01.jpg',
        48: 'corlu-celik-taseronu-yuklenici-01.jpg',
        49: 'corlu-gazbeton-tugla-duvar-siva-boya-taseron-insaat-01.jpg',
        50: 'corlu-beton-dokum-tamir-tamirat-taseron-insaat-01.jpg',
        51: 'tekirdag-beton-tamirat-insaat-kalip-taseron-02.jpg',
        52: 'tekirdag-demir-kalip-beton-taseronu-yuklenici-osman-guner-01.jpg',
        53: 'corlu-ince-isler-cephe-giydirme-seramik-fayans-01.jpg',
        54: 'tekirdag-celik-taseronu-yuklenici-trapez-01.jpg',
        55: 'tekirdag-celik-cephe-kaplama-trapez-merdiven-01.jpg',
        56: 'corlu-ince-isler-cephe-giydirme-cam-bolme-ofis-yapan-01.jpg',
        58: 'corlu-izolasyon-surme-firca-boya-malzemeli-epoksi-01.jpg',
        59: 'corlu-celik-cephe-kaplama-trapez-merdiven-01.jpg',
        60: 'tekirdag-celik-cephe-kaplama-trapez-cati-01.jpg',
        61: 'corlu-temel-kalip-beton-taseronu-yuklenici-01.jpg',
        62: 'tekirdag-saha-betonu-firmasi-01.jpg',
        63: 'tekirdag-temel-beton-insaat-kalip-demir-fabrika-01.jpg',
        64: 'tekirdag-beton-tamiri-firmasi-poliuretan-epoksi-01.jpg',
        65: 'corlu-celik-cephe-kaplama-trapez-cati-01.jpg',
        66: 'velimese-velikoy-corlu-tel-cit-telcit-peyzaj-01.jpg',
        67: 'corlu-celik-cephe-kaplama-trapez-taseron-01.jpg',
        68: 'corlu-cerkezkoy-duvar-orme-iscilik-taseron-firma-01.jpg',
        69: 'cerkezkoy-kaba-insaat-firmasi-osman-guner-01.jpg',
        70: 'corlu-velimese-beton-tamiri-firmasi-poliuretan-epoksi-01.jpg',
        71: 'corlu-celik-cephe-kaplama-sandvic-taseron-01.jpg',
        72: 'corlu-cerkezkoy-saha-betonu-firmasi-01.jpg',
        74: 'osman-guner-ince-kirklareli-cephe-giydirme-aluminyum-silikon-01.jpg',
        76: 'corlu-beton-kaba-insaat-firmasi-01.jpg',
        77: 'velimese-corlu-osman-guner-tel-cit-telcit-montaj-01.jpg',
        78: 'trakya-celik-cephe-kaplama-trapez-taseron-01.jpg',
        201: 'corlu-beton-kaba-insaat-tamirat-firmasi-tekirdag-01.jpg',
        202: 'cerkezkoy-kaba-insaat-tamirat-osman-guner-01.jpg',
        203: 'tekirdag-demir-kalip-beton-taseronu-yuklenici-tamirat-01.jpg',
        204: 'edirne-demir-kalip-beton-firmasi-01.jpg',
        205: 'kirklareli-demir-kalip-beton-firmasi-01.jpg',
        206: 'edirne-demir-kalip-beton-firmasi-02.jpg',
        207: 'kirklareli-demir-kalip-beton-firmasi-02.jpg',
        208: 'velimese-corlu-trakya-demir-kalip-beton-firmasi-01.jpg',
        209: 'osman-guner-insaat-tekirdag-boya-siva-anahtar-teslim-01.jpg',
        210: 'corlu-insaat-taseronu-01.jpg',
        211: 'corlu-fabrika-yapan-insaat-firmasi-01.jpg',
        212: 'trakya-celik-cephe-kaplama-sandvic-taseron-fabrika-01.jpg',
        213: 'osman-guner-insaat-corlu-taseron-uygulama-ince-isler-01.jpg',
        214: 'cerkezkoy-fabrika-yapan-insaat-firmasi-01.jpg',
        215: 'trakya-celik-cephe-kaplama-panel-taseron-01.jpg',
        216: 'trakya-celik-cephe-kaplama-sandvic-01.jpg',
        217: 'trakya-celik-cephe-kaplama-trapez-01.jpg',
        221: 'tekirdag-temel-kalip-demir-isi-01.jpg',
        222: 'trakya-fabrika-insaat-taseronu-01.jpg',
        224: 'kirklareli-celik-cephe-kaplama-trapez-01.jpg',
        251: 'tekirdag-saha-betonu-taseron-helikopter-01.jpg',
        252: 'corlu-tekirdag-saha-betonu-taseron-helikopter-01.jpg',
        253: 'cerkezkoy-saha-betonu-dokum-helikopter-mastar-01.jpg',
        254: 'kirklareli-izolasyon-insaat-fabrika-boya-malzemeli-epoksi-01.jpg',
        255: 'kirklareli-izolasyon-surme-boyama-boya-fabrika-insaat-01.jpg',
        258: 'corlu-izolasyon-surme-anahtar-teslim-malzemeli-epoksi-01.jpg',
        300: 'cerkezkoy-beton-dokum-taseronu-01.jpg',
        301: 'corlu-insaat-usta-ekibi-01.jpg',
        302: 'corlu-depo-fabrika-insaat-taseronu-01.jpg',
        303: 'corlu-kalip-demir-taseronu-01.jpg',
        304: 'corlu-kalipci-demirci-insaat-firmasi-01.jpg',
        305: 'corlu-insaat-taseronu-osman-guner-01.jpg',
        306: 'tekirdag-insaat-taseronu-osman-guner-01.jpg',
        307: 'corlu-anahtar-teslim-fabrika-insaati-01.jpg',
        308: 'tekirdag-anahtar-teslim-fabrika-insaati-01.jpg',
        309: 'cerkezkoy-anahtar-teslim-fabrika-insaati-01.jpg',
        310: 'cerkezkoy-kamu-binasi-kaba-insaat-01.jpg',
        311: 'tekirdag-sanayi-yapisi-insaat-taseronu-01.jpg',
        312: 'tekirdag-izolasyon-polyurea-epoksi-taseron-anahtar-teslim-01.jpg',
        313: 'cerkezkoy-kaba-insaat-firmasi-01.jpg',
        314: 'corlu-kaba-insaat-firmasi-01.jpg',
        315: 'osman-guner-kaba-insaat-firmasi-01.jpg',
        350: 'osman-guner-kaba-insaat-taseronu-01.jpg',
        351: 'osman-guner-kaba-insaat-kalip-demir-beton-01.jpg',
        352: 'corlu-kamu-binasi-insaat-taseronu-01.jpg',
        353: 'tekirdag-kamu-binasi-insaat-taseronu-01.jpg',
        354: 'corlu-temel-ve-fabrika-insaati-01.jpg',
        355: 'tekirdag-fabrika-insaati-01.jpg',
        400: 'corlu-fabrika-insaati-01.jpg',
        402: 'cerkezkoy-fabrika-insaati-01.jpg',
        404: 'corlu-tekirdag-saha-betonu-muteahhit-osman-guner-01.jpg',
        405: 'osman-guner-corlu-fabrika-taseron-yapan-firma-01.jpg',
        406: 'osman-guner-tekirdag-cephe-giydirme-duvar-siva-boya-01.jpg',
        407: 'edirne-fabrika-insaati-01.jpg',
        408: 'tekirdag-osman-guner-saha-betonu-firmasi-01.jpg',
        409: 'kirklareli-fabrika-insaati-01.jpg',
        410: 'kirklareli-kaba-insaat-firmasi-01.jpg',
        450: 'trakya-kaba-insaat-firmasi-01.jpg',
        451: 'edirne-kaba-insaat-firmasi-01.jpg',
        452: 'velimese-kaba-insaat-firmasi-01.jpg',
        453: 'trakya-kaba-insaat-firmasi-demir-kalip-beton-01.jpg',
        454: 'corlu-kaba-insaat-firmasi-demir-kalip-beton-01.jpg',
        455: 'cerkezkoy-kaba-insaat-firmasi-demir-kalip-beton-01.jpg',
        456: 'tekirdag-kaba-insaat-firmasi-demir-kalip-beton-01.jpg'
    };

    function yol(no) {
        var ad = FOTO_DOSYALARI[no];
        return 'assets/slider/' + (ad || ('slider-' + String(no).padStart(2, '0') + '.jpg'));
    }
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

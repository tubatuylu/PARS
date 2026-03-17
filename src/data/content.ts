import { BookOpen, Map, Globe2, Compass, Mountain, Droplets, Users, Factory, Leaf, Sun, Wind, Zap, Building2, Landmark, ShieldAlert, Recycle } from 'lucide-react';

export const contentMap: Record<number, any[]> = {
  9: [
    { 
      title: 'Doğa ve İnsan', 
      desc: 'Coğrafyanın konusu, bölümleri, gelişimi ve insan-doğa etkileşimi.', 
      icon: Leaf, 
      color: 'emerald', 
      videoId: 'K4TOrB7at0Y', // Example educational video ID
      topics: [
        { title: 'Coğrafyanın Bölümleri', content: 'Coğrafya, fiziki ve beşeri coğrafya olmak üzere iki ana bölüme ayrılır. Fiziki coğrafya doğal çevreyi incelerken, beşeri coğrafya insan faaliyetlerinin mekana etkisini inceler.' },
        { title: 'Muhteşem Dörtlü', content: 'Doğal çevreyi oluşturan dört temel unsur: Litosfer (Taş Küre), Atmosfer (Hava Küre), Hidrosfer (Su Küre) ve Biyosfer (Canlılar Küresi). Bu dörtlü sürekli bir etkileşim halindedir.' },
        { title: 'Coğrafyanın Tarihsel Gelişimi', content: 'İlk Çağ\'da Eratosthenes, Batlamyus; Orta Çağ\'da İbn-i Sina, Biruni; Yeni Çağ\'da Piri Reis, Katip Çelebi; Yakın Çağ\'da ise Alexander von Humboldt ve Carl Ritter coğrafyaya önemli katkılar sağlamıştır.' }
      ],
      questions: [
        { q: 'Aşağıdakilerden hangisi fiziki coğrafyanın alt dallarından biri değildir?', options: ['Jeomorfoloji', 'Klimatoloji', 'Nüfus Coğrafyası', 'Hidrografya', 'Biyocoğrafya'], answer: 2 },
        { q: 'Doğal çevreyi oluşturan "Muhteşem Dörtlü" arasında aşağıdakilerden hangisi yer almaz?', options: ['Litosfer', 'Atmosfer', 'Hidrosfer', 'Biyosfer', 'Stratosfer'], answer: 4 },
        { q: 'Modern coğrafyanın kurucularından kabul edilen ve fiziki coğrafyanın öncüsü olan bilim insanı kimdir?', options: ['Alexander von Humboldt', 'Carl Ritter', 'Piri Reis', 'Batlamyus', 'Eratosthenes'], answer: 0 }
      ]
    },
    { 
      title: 'Dünya\'nın Şekli ve Hareketleri', 
      desc: 'Dünya\'nın boyutu, günlük ve yıllık hareketlerinin sonuçları.', 
      icon: Globe2, 
      color: 'blue', 
      videoId: 'vP-1IGgL53Y',
      topics: [
        { title: 'Geoit Şekil', content: 'Dünya\'nın kutuplardan basık, Ekvator\'dan şişkin olan bu özel şekline geoit denir. Bu şeklin sonucu olarak Ekvator\'dan kutuplara gidildikçe yerçekimi artar.' },
        { title: 'Günlük Hareket', content: 'Dünya\'nın kendi ekseni etrafında batıdan doğuya doğru dönmesiyle gece-gündüz ardalanır, yerel saat farkları oluşur, meltem rüzgarları ve okyanus akıntılarında sapmalar meydana gelir.' },
        { title: 'Yıllık Hareket ve Eksen Eğikliği', content: 'Dünya\'nın Güneş etrafında elips bir yörüngede dönmesi ve 23° 27\'lık eksen eğikliği sonucunda mevsimler oluşur, gece-gündüz süreleri değişir ve güneş ışınlarının geliş açısı yıl içinde farklılık gösterir.' }
      ],
      questions: [
        { q: 'Aşağıdakilerden hangisi Dünya\'nın geoit şeklinin bir sonucudur?', options: ['Gece ve gündüzün ardalanması', 'Mevsimlerin oluşması', 'Ekvator\'dan kutuplara gidildikçe yerçekiminin artması', 'Yerel saat farklarının oluşması', 'Güneş ışınlarının geliş açısının değişmesi'], answer: 2 },
        { q: 'Dünya\'nın kendi ekseni etrafındaki dönüş yönü aşağıdakilerden hangisidir?', options: ['Doğudan batıya', 'Batıdan doğuya', 'Kuzeyden güneye', 'Güneyden kuzeye', 'Kuzeydoğudan güneybatıya'], answer: 1 },
        { q: 'Aşağıdakilerden hangisi eksen eğikliğinin sonuçlarından biri değildir?', options: ['Mevsimlerin oluşması', 'Gece-gündüz sürelerinin değişmesi', 'Güneş ışınlarının geliş açısının değişmesi', 'Dinamik basınç kuşaklarının oluşması', 'Matematik iklim kuşaklarının oluşması'], answer: 3 }
      ]
    },
    { 
      title: 'Coğrafi Koordinat Sistemi', 
      desc: 'Enlem, boylam, paralel, meridyen ve yerel saat hesaplamaları.', 
      icon: Compass, 
      color: 'indigo', 
      videoId: '8v2_k3y5_1A',
      topics: [
        { title: 'Paralel ve Meridyenler', content: 'Ekvator\'a paralel çizildiği varsayılan çemberlere paralel, bir kutuptan diğerine uzanan yarım çemberlere meridyen denir. 180 paralel, 360 meridyen yayı vardır.' },
        { title: 'Mutlak ve Göreceli Konum', content: 'Mutlak (Matematik) konum, bir yerin Ekvator\'a ve Başlangıç Meridyeni\'ne göre yeridir. Göreceli (Özel) konum ise kıtalara, denizlere, ticaret yollarına ve komşulara göre yeridir.' },
        { title: 'Yerel Saatler', content: 'İki meridyen arası zaman farkı 4 dakikadır. Doğuda yerel saat her zaman daha ileridir. Güneş\'in ufuk düzlemindeki en yüksek noktaya ulaştığı an yerel saat 12:00 kabul edilir.' }
      ],
      questions: [
        { q: 'Aşağıdakilerden hangisi paralellerin özelliklerinden biri değildir?', options: ['Ekvator en büyük paralel dairesidir.', 'Kutuplara doğru boyları kısalır.', 'Aralarındaki uzaklık her yerde yaklaşık 111 km\'dir.', 'Toplam 360 adet paralel dairesi vardır.', 'Doğu-batı doğrultusunda uzanırlar.'], answer: 3 },
        { q: 'Türkiye\'nin mutlak konumu aşağıdakilerden hangisinde doğru verilmiştir?', options: ['36°-42° Kuzey paralelleri, 26°-45° Doğu meridyenleri', '36°-42° Güney paralelleri, 26°-45° Batı meridyenleri', '26°-45° Kuzey paralelleri, 36°-42° Doğu meridyenleri', '26°-45° Güney paralelleri, 36°-42° Batı meridyenleri', '36°-45° Kuzey paralelleri, 26°-42° Doğu meridyenleri'], answer: 0 },
        { q: 'Aralarında 15 meridyen fark bulunan iki merkez arasındaki yerel saat farkı kaç dakikadır?', options: ['15', '30', '45', '60', '75'], answer: 3 }
      ]
    },
    { 
      title: 'Harita Bilgisi', 
      desc: 'Projeksiyonlar, ölçekler, harita okuma ve izohipsler.', 
      icon: Map, 
      color: 'amber', 
      videoId: 'vP-1IGgL53Y',
      topics: [
        { title: 'Projeksiyon Yöntemleri', content: 'Dünya\'nın küresel şeklini düzleme aktarırken oluşan hataları en aza indirmek için silindirik (Ekvator çevresi), konik (orta enlemler) ve düzlem (kutuplar) projeksiyonlar kullanılır.' },
        { title: 'Ölçek Türleri', content: 'Haritalardaki küçültme oranına ölçek denir. Kesir ölçek (1/100.000) ve çizgi ölçek olmak üzere ikiye ayrılır. Büyük ölçekli haritalarda ayrıntı fazladır.' },
        { title: 'İzohips (Eş Yükselti) Eğrileri', content: 'Aynı yükseltiye sahip noktaların birleştirilmesiyle elde edilen kapalı eğrilerdir. İzohipslerin sıklaştığı yerlerde eğim fazladır. Tepe, boyun, vadi, sırt gibi yer şekilleri izohipslerle gösterilir.' }
      ],
      questions: [
        { q: 'Ekvator ve çevresini en az hata ile gösteren projeksiyon yöntemi aşağıdakilerden hangisidir?', options: ['Konik Projeksiyon', 'Düzlem Projeksiyon', 'Silindirik Projeksiyon', 'Eş Alanlı Projeksiyon', 'Eş Açılı Projeksiyon'], answer: 2 },
        { q: 'Aşağıdaki ölçeklerden hangisi en büyük ölçeklidir?', options: ['1/10.000', '1/50.000', '1/100.000', '1/500.000', '1/1.000.000'], answer: 0 },
        { q: 'İzohips eğrilerinin birbirine çok yaklaştığı (sıklaştığı) bir yer için aşağıdakilerden hangisi kesin olarak söylenebilir?', options: ['Yükselti fazladır.', 'Eğim fazladır.', 'Bitki örtüsü gürdür.', 'Akarsu ağı sıktır.', 'Nüfus yoğundur.'], answer: 1 }
      ]
    },
    { 
      title: 'Atmosfer ve İklim', 
      desc: 'Atmosferin katmanları, sıcaklık, basınç, rüzgarlar, nem ve yağış.', 
      icon: Sun, 
      color: 'orange', 
      videoId: '8v2_k3y5_1A',
      topics: [
        { title: 'Atmosferin Katmanları', content: 'Troposfer (iklim olayları), Stratosfer (ozon tabakası), Mezosfer (meteorların parçalanması), Termosfer (auroralar ve radyo dalgaları) ve Ekzosfer (en dış katman).' },
        { title: 'İklim Elemanları', content: 'Sıcaklık, basınç, rüzgarlar, nem ve yağış iklimi oluşturan temel elemanlardır. Sıcaklık; enlem, yükselti, karasallık-denizellik ve okyanus akıntılarından etkilenir.' },
        { title: 'Büyük İklim Tipleri (Makroklima)', content: 'Ekvatoral, Savan, Çöl, Muson, Akdeniz, Okyanusal, Karasal, Tundra ve Kutup iklimleri dünya üzerinde görülen başlıca makroklima tipleridir.' }
      ],
      questions: [
        { q: 'İklim olaylarının (yağış, rüzgar vb.) tamamının gerçekleştiği atmosfer katmanı aşağıdakilerden hangisidir?', options: ['Troposfer', 'Stratosfer', 'Mezosfer', 'Termosfer', 'Ekzosfer'], answer: 0 },
        { q: 'Aşağıdakilerden hangisi sıcaklığı etkileyen faktörlerden biri değildir?', options: ['Enlem', 'Yükselti', 'Boylam', 'Okyanus akıntıları', 'Karasallık-denizellik'], answer: 2 },
        { q: 'Yazları sıcak ve kurak, kışları ılıman ve yağışlı geçen iklim tipi aşağıdakilerden hangisidir?', options: ['Ekvatoral İklim', 'Muson İklimi', 'Akdeniz İklimi', 'Okyanusal İklim', 'Karasal İklim'], answer: 2 }
      ]
    },
    { 
      title: 'Türkiye\'nin İklimi', 
      desc: 'Türkiye\'yi etkileyen iklim tipleri, basınç merkezleri ve bitki örtüsü.', 
      icon: Wind, 
      color: 'teal', 
      videoId: 'vP-1IGgL53Y',
      topics: [
        { title: 'Türkiye\'nin İklim Tipleri', content: 'Türkiye\'de Akdeniz, Karadeniz ve Karasal iklim olmak üzere üç ana iklim tipi görülür. Yer şekillerinin çeşitliliği nedeniyle kısa mesafelerde iklim değişiklikleri yaşanır.' },
        { title: 'Türkiye\'nin Bitki Örtüsü', content: 'Akdeniz iklim bölgesinde maki, Karadeniz iklim bölgesinde orman, Karasal iklim bölgesinde ise bozkır (step) bitki örtüsü hakimdir.' },
        { title: 'Mikroklima Alanları', content: 'Çevresine göre farklı iklim özellikleri gösteren dar alanlara mikroklima denir. Rize\'de turunçgil, Iğdır\'da pamuk, Artvin Çoruh Vadisi\'nde zeytin yetişmesi mikroklima örnekleridir.' }
      ],
      questions: [
        { q: 'Türkiye\'de en geniş alanda görülen iklim tipi aşağıdakilerden hangisidir?', options: ['Akdeniz İklimi', 'Karadeniz İklimi', 'Karasal İklim', 'Sert Karasal İklim', 'Marmara Geçiş İklimi'], answer: 2 },
        { q: 'Aşağıdaki bitki türlerinden hangisi Akdeniz ikliminin karakteristik bitki örtüsü olan makiler arasında yer almaz?', options: ['Zeytin', 'Zakkum', 'Defne', 'Sarıçam', 'Kocayemiş'], answer: 3 },
        { q: 'Iğdır Ovası\'nda pamuk yetiştirilebilmesi aşağıdakilerden hangisine örnektir?', options: ['Makroklima', 'Mikroklima', 'Karasallık', 'Enlem etkisi', 'Bakı etkisi'], answer: 1 }
      ]
    },
    { 
      title: 'Yerleşmeler', 
      desc: 'Yerleşmelerin gelişimi, dokuları, tipleri ve dağılışını etkileyen faktörler.', 
      icon: Building2, 
      color: 'rose', 
      videoId: '8v2_k3y5_1A',
      topics: [
        { title: 'Kır ve Kent Yerleşmeleri', content: 'Nüfusu az, ekonomik faaliyetleri tarım ve hayvancılığa dayalı yerleşmelere kır; nüfusu fazla, sanayi ve hizmet sektörünün ön planda olduğu yerleşmelere kent denir.' },
        { title: 'Yerleşme Dokuları', content: 'Su kaynaklarının kısıtlı, yer şekillerinin düz olduğu yerlerde toplu yerleşmeler; su kaynaklarının bol, yer şekillerinin engebeli olduğu yerlerde dağınık yerleşmeler görülür.' },
        { title: 'Mesken Tipleri', content: 'Doğal çevre şartlarına bağlı olarak kırsal kesimde ahşap (Karadeniz), kerpiç (İç Anadolu), taş (Akdeniz) ve hımış mesken tipleri yaygındır.' }
      ],
      questions: [
        { q: 'Aşağıdakilerden hangisi kır yerleşmelerinin özelliklerinden biri değildir?', options: ['Nüfus yoğunluğu azdır.', 'Ekonomik faaliyetler tarım ve hayvancılığa dayanır.', 'Mesleki uzmanlaşma belirgindir.', 'Geleneksel yaşam tarzı hakimdir.', 'Doğal çevreye bağımlılık fazladır.'], answer: 2 },
        { q: 'Türkiye\'de dağınık yerleşmelerin en yaygın olduğu bölge aşağıdakilerden hangisidir?', options: ['İç Anadolu', 'Güneydoğu Anadolu', 'Marmara', 'Karadeniz', 'Ege'], answer: 3 },
        { q: 'Kurak ve yarı kurak iklim bölgelerinde kırsal kesimde en çok kullanılan yapı malzemesi aşağıdakilerden hangisidir?', options: ['Ahşap', 'Taş', 'Kerpiç', 'Betonarme', 'Tuğla'], answer: 2 }
      ]
    },
    { 
      title: 'Bölgeler ve Ülkeler', 
      desc: 'Bölge kavramı, türleri ve sınırlarının belirlenmesi.', 
      icon: Map, 
      color: 'purple', 
      videoId: 'vP-1IGgL53Y',
      topics: [
        { title: 'Şekilsel Bölgeler', content: 'Doğal (iklim, yer şekilleri, bitki örtüsü) veya beşeri (nüfus, tarım, sanayi) özelliklerine göre oluşturulan, türdeş özellikler gösteren bölgelerdir.' },
        { title: 'İşlevsel Bölgeler', content: 'Bir merkez ve bu merkeze bağlı olarak gelişen etki alanından oluşan bölgelerdir. Hizmet, yönetim, istatistik ve planlama bölgeleri bu gruba girer.' },
        { title: 'Bölge Sınırlarının Değişimi', content: 'Doğal özelliklere göre oluşturulan bölge sınırları (iklim, dağlık bölge) çok uzun yıllar değişmezken, beşeri ve ekonomik özelliklere göre oluşturulan bölge sınırları kısa sürede değişebilir.' }
      ],
      questions: [
        { q: 'Aşağıdakilerden hangisi doğal şekilsel bölgelere örnek olarak gösterilemez?', options: ['Akdeniz İklim Bölgesi', 'Himalaya Dağlık Bölgesi', 'Amazon Ormanları Bölgesi', 'Batı Avrupa Sanayi Bölgesi', 'Sahra Çölü Bölgesi'], answer: 3 },
        { q: 'Aşağıdaki bölge türlerinden hangisinin sınırlarının diğerlerine göre daha kısa sürede değişmesi beklenir?', options: ['İklim bölgesi', 'Yer şekilleri bölgesi', 'Bitki örtüsü bölgesi', 'Toprak türü bölgesi', 'Serbest ticaret bölgesi'], answer: 4 },
        { q: 'Türkiye İstatistik Kurumu (TÜİK) tarafından oluşturulan İstatistiki Bölge Birimleri (İBBS) hangi bölge türüne örnektir?', options: ['Doğal şekilsel bölge', 'Beşeri şekilsel bölge', 'İşlevsel yönetim bölgesi', 'İşlevsel istatistik bölgesi', 'İşlevsel planlama bölgesi'], answer: 3 }
      ]
    }
  ],
  10: [
    { 
      title: 'Dünya\'nın Tektonik Oluşumu', 
      desc: 'Dünya\'nın iç yapısı, kıtaların kayması ve levha tektoniği.', 
      icon: Globe2, 
      color: 'amber', 
      videoId: '8v2_k3y5_1A',
      topics: [
        { title: 'Dünya\'nın Katmanları', content: 'Dünya içten dışa doğru Çekirdek (İç ve Dış), Manto ve Yer Kabuğu (Litosfer) olmak üzere üç ana katmandan oluşur. Manto, hacim olarak en büyük katmandır ve konveksiyonel akımların merkezidir.' },
        { title: 'Jeolojik Zamanlar', content: 'Dünya\'nın oluşumundan günümüze kadar geçen süre jeolojik zamanlara ayrılır: İlkel Zaman (Prekambriyen), Birinci Zaman (Paleozoik), İkinci Zaman (Mezozoik), Üçüncü Zaman (Tersiyer) ve Dördüncü Zaman (Kuvaterner).' },
        { title: 'Levha Tektoniği', content: 'Yer kabuğu tek parça değil, levha adı verilen parçalardan oluşur. Mantodaki konveksiyonel akımların etkisiyle levhalar hareket eder (uzaklaşma, yakınlaşma, yanal yer değiştirme). Bu hareketler deprem, volkanizma ve dağ oluşumuna neden olur.' }
      ],
      questions: [
        { q: 'Dünya\'nın katmanları arasında hacim olarak en büyük paya sahip olan ve tektonik hareketlerin kaynağını oluşturan katman aşağıdakilerden hangisidir?', options: ['İç Çekirdek', 'Dış Çekirdek', 'Alt Manto', 'Üst Manto (Astenosfer)', 'Yer Kabuğu (Litosfer)'], answer: 3 },
        { q: 'Aşağıdakilerden hangisi levha hareketlerinin sonuçlarından biri değildir?', options: ['Depremlerin meydana gelmesi', 'Volkanik faaliyetlerin oluşması', 'Okyanus hendeklerinin oluşması', 'Kıvrım ve kırık dağların oluşması', 'Mevsimlerin oluşması'], answer: 4 },
        { q: 'Türkiye\'nin büyük bir bölümünün oluştuğu ve Alp-Himalaya kıvrım sisteminin meydana geldiği jeolojik zaman aşağıdakilerden hangisidir?', options: ['İlkel Zaman (Prekambriyen)', 'Birinci Zaman (Paleozoik)', 'İkinci Zaman (Mezozoik)', 'Üçüncü Zaman (Tersiyer)', 'Dördüncü Zaman (Kuvaterner)'], answer: 3 }
      ]
    },
    // Adding placeholders for the rest of 10th grade to keep file size manageable
    { title: 'İç ve Dış Kuvvetler', desc: 'Depremler, volkanizma, akarsular, rüzgarlar, buzullar ve dalgalar.', icon: Mountain, color: 'stone', videoId: 'vP-1IGgL53Y', topics: [{ title: 'Orojenez ve Epirojenez', content: 'Dağ oluşumu ve kıta oluşumu.' }], questions: [{ q: 'Örnek Soru?', options: ['A', 'B', 'C', 'D', 'E'], answer: 0 }] },
    { title: 'Su Kaynakları', desc: 'Okyanuslar, denizler, göller, yeraltı suları ve akarsular.', icon: Droplets, color: 'blue', videoId: '8v2_k3y5_1A', topics: [{ title: 'Dünya Su Dağılımı', content: 'Tatlı ve tuzlu sular.' }], questions: [{ q: 'Örnek Soru?', options: ['A', 'B', 'C', 'D', 'E'], answer: 0 }] },
    { title: 'Topraklar ve Bitkiler', desc: 'Toprak oluşumu, tipleri ve dünyadaki bitki formasyonları.', icon: Leaf, color: 'emerald', videoId: 'vP-1IGgL53Y', topics: [{ title: 'Toprak Oluşumu', content: 'Fiziksel ve kimyasal çözünme.' }], questions: [{ q: 'Örnek Soru?', options: ['A', 'B', 'C', 'D', 'E'], answer: 0 }] },
    { title: 'Nüfus', desc: 'Dünya nüfusunun tarihsel gelişimi, dağılışı ve nüfus piramitleri.', icon: Users, color: 'indigo', videoId: '8v2_k3y5_1A', topics: [{ title: 'Nüfus Piramitleri', content: 'Gelişmişlik seviyesi ve nüfus.' }], questions: [{ q: 'Örnek Soru?', options: ['A', 'B', 'C', 'D', 'E'], answer: 0 }] },
    { title: 'Göçler', desc: 'Göçün nedenleri, sonuçları, türleri ve mekansal etkileri.', icon: Compass, color: 'rose', videoId: 'vP-1IGgL53Y', topics: [{ title: 'İç ve Dış Göçler', content: 'Göç türleri.' }], questions: [{ q: 'Örnek Soru?', options: ['A', 'B', 'C', 'D', 'E'], answer: 0 }] },
    { title: 'Ekonomik Faaliyetler', desc: 'Tarım, sanayi ve hizmet sektörlerinin sınıflandırılması.', icon: Factory, color: 'slate', videoId: '8v2_k3y5_1A', topics: [{ title: 'Sektörler', content: 'Birincil, ikincil, üçüncül.' }], questions: [{ q: 'Örnek Soru?', options: ['A', 'B', 'C', 'D', 'E'], answer: 0 }] },
    { title: 'Afetler', desc: 'Doğal ve beşeri afetler, afet yönetimi ve korunma yolları.', icon: ShieldAlert, color: 'red', videoId: 'vP-1IGgL53Y', topics: [{ title: 'Deprem ve Tsunami', content: 'Tektonik afetler.' }], questions: [{ q: 'Örnek Soru?', options: ['A', 'B', 'C', 'D', 'E'], answer: 0 }] }
  ],
  11: [
    { title: 'Biyoçeşitlilik', desc: 'Ekosistemler, madde döngüleri, biyomlar ve enerji akışı.', icon: Leaf, color: 'emerald', videoId: '8v2_k3y5_1A', topics: [{ title: 'Biyomlar', content: 'Karasal ve sucul biyomlar.' }], questions: [{ q: 'Örnek Soru?', options: ['A', 'B', 'C', 'D', 'E'], answer: 0 }] },
    { title: 'Şehirlerin Fonksiyonları', desc: 'Şehirlerin gelişimi, etki alanları ve kır yerleşmeleri.', icon: Building2, color: 'indigo', videoId: 'vP-1IGgL53Y', topics: [{ title: 'Küresel Şehirler', content: 'Etki alanları.' }], questions: [{ q: 'Örnek Soru?', options: ['A', 'B', 'C', 'D', 'E'], answer: 0 }] },
    { title: 'Üretim, Dağıtım ve Tüketim', desc: 'Ekonomik faaliyetlerin unsurları ve birbirleriyle etkileşimi.', icon: Factory, color: 'blue', videoId: '8v2_k3y5_1A', topics: [{ title: 'Ekonomik Unsurlar', content: 'Üretim, dağıtım, tüketim.' }], questions: [{ q: 'Örnek Soru?', options: ['A', 'B', 'C', 'D', 'E'], answer: 0 }] },
    { title: 'Türkiye\'nin Ekonomi Politikaları', desc: 'Türkiye\'de uygulanan ekonomi politikaları ve mekansal gelişim projeleri.', icon: Landmark, color: 'rose', videoId: 'vP-1IGgL53Y', topics: [{ title: 'Bölgesel Kalkınma', content: 'GAP, KOP, DOKAP.' }], questions: [{ q: 'Örnek Soru?', options: ['A', 'B', 'C', 'D', 'E'], answer: 0 }] },
    { title: 'Madenler ve Enerji Kaynakları', desc: 'Türkiye\'de madenlerin dağılışı ve enerji üretimi.', icon: Zap, color: 'amber', videoId: '8v2_k3y5_1A', topics: [{ title: 'Enerji Kaynakları', content: 'Yenilenebilir ve fosil.' }], questions: [{ q: 'Örnek Soru?', options: ['A', 'B', 'C', 'D', 'E'], answer: 0 }] },
    { title: 'Türkiye\'de Sanayi', desc: 'Sanayi tesislerinin dağılışı ve sanayiyi etkileyen faktörler.', icon: Factory, color: 'slate', videoId: 'vP-1IGgL53Y', topics: [{ title: 'Kuruluş Yeri Seçimi', content: 'Hammadde, pazar, ulaşım.' }], questions: [{ q: 'Örnek Soru?', options: ['A', 'B', 'C', 'D', 'E'], answer: 0 }] },
    { title: 'Kültür Bölgeleri', desc: 'Türk kültürü, medeniyetlerin beşiği Anadolu ve küresel kültürler.', icon: Globe2, color: 'purple', videoId: '8v2_k3y5_1A', topics: [{ title: 'Türk Kültürü', content: 'Özellikleri ve yayılışı.' }], questions: [{ q: 'Örnek Soru?', options: ['A', 'B', 'C', 'D', 'E'], answer: 0 }] },
    { title: 'Küresel Ticaret', desc: 'Dünya ticaret merkezleri, hammadde, üretim ve pazar alanları.', icon: Compass, color: 'teal', videoId: 'vP-1IGgL53Y', topics: [{ title: 'Ticaret Ağları', content: 'Küresel ticaret merkezleri.' }], questions: [{ q: 'Örnek Soru?', options: ['A', 'B', 'C', 'D', 'E'], answer: 0 }] }
  ],
  12: [
    { title: 'Ekstrem Doğa Olayları', desc: 'Sıra dışı doğa olayları, oluşum nedenleri ve etkileri.', icon: ShieldAlert, color: 'red', videoId: '8v2_k3y5_1A', topics: [{ title: 'Klimatolojik Ekstremler', content: 'Aşırı sıcak, soğuk, fırtına.' }], questions: [{ q: 'Örnek Soru?', options: ['A', 'B', 'C', 'D', 'E'], answer: 0 }] },
    { title: 'Küresel İklim Değişimi', desc: 'İklim değişikliğinin nedenleri, sonuçları ve çözüm önerileri.', icon: Sun, color: 'orange', videoId: 'vP-1IGgL53Y', topics: [{ title: 'Sera Etkisi', content: 'Küresel ısınma nedenleri.' }], questions: [{ q: 'Örnek Soru?', options: ['A', 'B', 'C', 'D', 'E'], answer: 0 }] },
    { title: 'Çevre Sorunları', desc: 'Çevre kirliliği, atık yönetimi, geri dönüşüm ve sürdürülebilirlik.', icon: Recycle, color: 'emerald', videoId: '8v2_k3y5_1A', topics: [{ title: 'Sürdürülebilirlik', content: 'Gelecek nesiller için çevre.' }], questions: [{ q: 'Örnek Soru?', options: ['A', 'B', 'C', 'D', 'E'], answer: 0 }] },
    { title: 'Jeopolitik Konum', desc: 'Türkiye\'nin jeopolitik önemi, bölgesel ve küresel etkileri.', icon: Map, color: 'indigo', videoId: 'vP-1IGgL53Y', topics: [{ title: 'Türkiye\'nin Jeopolitiği', content: 'Boğazlar, komşular, enerji koridoru.' }], questions: [{ q: 'Örnek Soru?', options: ['A', 'B', 'C', 'D', 'E'], answer: 0 }] },
    { title: 'Küresel Örgütler', desc: 'BM, NATO, AB, OPEC gibi uluslararası kuruluşlar ve Türkiye\'nin yeri.', icon: Globe2, color: 'blue', videoId: '8v2_k3y5_1A', topics: [{ title: 'Siyasi Örgütler', content: 'Birleşmiş Milletler, NATO.' }], questions: [{ q: 'Örnek Soru?', options: ['A', 'B', 'C', 'D', 'E'], answer: 0 }] },
    { title: 'Türkiye\'nin Turizm Potansiyeli', desc: 'Türkiye\'deki turizm mekanları, turizm politikaları ve ekonomiye etkisi.', icon: Landmark, color: 'rose', videoId: 'vP-1IGgL53Y', topics: [{ title: 'Turizm Değerleri', content: 'Doğal ve tarihi güzellikler.' }], questions: [{ q: 'Örnek Soru?', options: ['A', 'B', 'C', 'D', 'E'], answer: 0 }] },
    { title: 'Teknolojik Gelişmeler ve Çevre', desc: 'Teknolojinin doğaya ve insana etkileri, geleceğin dünyası.', icon: Zap, color: 'purple', videoId: '8v2_k3y5_1A', topics: [{ title: 'Yapay Zeka ve Coğrafya', content: 'CBS ve uzaktan algılama.' }], questions: [{ q: 'Örnek Soru?', options: ['A', 'B', 'C', 'D', 'E'], answer: 0 }] },
    { title: 'Gelişmişlik Seviyeleri', desc: 'Ülkelerin gelişmişlik düzeyleri ve bunu belirleyen kriterler.', icon: Building2, color: 'slate', videoId: 'vP-1IGgL53Y', topics: [{ title: 'İnsani Gelişme Endeksi', content: 'Eğitim, sağlık, gelir.' }], questions: [{ q: 'Örnek Soru?', options: ['A', 'B', 'C', 'D', 'E'], answer: 0 }] }
  ]
};

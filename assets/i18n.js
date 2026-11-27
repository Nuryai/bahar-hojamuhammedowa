/* Переводы сайта «В эфире»: русский (исходный), туркменский, английский.
   Статичный текст переводится по совпадению: русский innerHTML элемента → перевод.
   Туркменский перевод сделан Claude — перед публикацией попросить носителя языка проверить. */
(function(){
const q=document.documentElement.dataset.lang||new URLSearchParams(location.search).get('lang');
let saved=null;try{saved=localStorage.getItem('bahar-lang')}catch(e){}
const lang=['ru','tk','en'].includes(q)?q:(['ru','tk','en'].includes(saved)?saved:'ru');

const dict={tk:{},en:{}};
const add=(ru,tk,en)=>{dict.tk[ru]=tk;dict.en[ru]=en};

/* ---------- интро и первый экран ---------- */
add('[ пропустить ]','[ geçmek ]','[ skip ]');
add('<i></i>В ЭФИРЕ С 1997 ГОДА','<i></i>1997-NJI ÝYLDAN BÄRI EFIRDE','<i></i>ON AIR SINCE 1997');
add('<span>Бахар</span><span><em>Ходжамухаммедова</em></span>','<span>Bahar</span><span><em>Hojamuhammedowa</em></span>','<span>Bahar</span><span><em>Hojamuhammedova</em></span>');
add('Журналист из Ашхабада. Берёт интервью у тех, кто строит бизнес, создаёт моду и двигает культуру Туркменистана. Главный редактор женского журнала ÝYLDYZ.',
 'Aşgabatly žurnalist. Türkmenistanda öz işini gurýan, moda döredýän we medeniýeti öňe alyp barýan adamlardan interwýu alýar. ÝYLDYZ zenanlar žurnalynyň baş redaktory.',
 'A journalist from Ashgabat. She interviews the people who build businesses, create fashion and move Turkmenistan’s culture forward. Editor-in-chief of ÝYLDYZ women’s magazine.');
add('Написать Бахар →','Bahara ýazmak →','Message Bahar →');
add('Смотреть интервью','Interwýulary görmek','Watch interviews');
add('<b>Бахар Ходжамухаммедова</b>журналист · Ашхабад','<b>Bahar Hojamuhammedowa</b>žurnalist · Aşgabat','<b>Bahar Hojamuhammedova</b>journalist · Ashgabat');

/* ---------- (01) журналист ---------- */
add('лет в профессии','ýyl hünärde','years in journalism');
add('видеоинтервью и репортажей','wideo interwýu we reportaž','video interviews and reports');
add('рубрик в журнале ÝYLDYZ','ÝYLDYZ žurnalynda bölüm','sections in ÝYLDYZ magazine');
add('тем в её школе журналистики','onuň žurnalistika mekdebinde tema','topics in her journalism school');
add('Мастер-класс · Русский дом · 2026','Ussatlyk sapagy · Rus öýi · 2026','Master class · Russian House · 2026');
add('<span class="no">(01)</span> Журналист','<span class="no">(01)</span> Žurnalist','<span class="no">(01)</span> Journalist');
add('Журналист, который <em>умеет слушать</em>','Diňlemegi <em>başarýan</em> žurnalist','A journalist who <em>knows how to listen</em>');
add('Бахар окончила Туркменский национальный институт мировых языков имени Азади. Работала в государственном информационном агентстве ТДХ, на Tm Live и в Turkmenportal, писала для газеты «Золотой век», была редактором в Maslahat Media.',
 'Bahar Döwletmämmet Azady adyndaky Türkmen milli dünýä dilleri institutyny tamamlady. TDH döwlet habarlar gullugynda, Tm Live-da we Turkmenportalda işledi, «Altyn asyr» gazeti üçin ýazdy, Maslahat Media-da redaktor boldy.',
 'Bahar graduated from the Azadi Turkmen National Institute of World Languages. She worked at the state news agency TDH, at Tm Live and Turkmenportal, wrote for the Golden Age newspaper and was an editor at Maslahat Media.');
add('В 2024 году основала ÝYLDYZ — женский онлайн-журнал о моде, бизнесе, семье, здоровье и культуре. Сама ведёт интервью, снимает репортажи и пишет тексты. В 2026 году начала учить молодых журналистов в Русском доме в Ашхабаде.',
 '2024-nji ýylda ÝYLDYZ — moda, iş, maşgala, saglyk we medeniýet barada zenanlar onlaýn žurnalyny açdy. Interwýulary özi alyp barýar, reportaž düşürýär we tekst ýazýar. 2026-njy ýylda Aşgabatdaky Rus öýünde ýaş žurnalistleri okadyp başlady.',
 'In 2024 she launched ÝYLDYZ, an online women’s magazine about fashion, business, family, health and culture. She hosts the interviews, shoots the reports and writes the texts herself. In 2026 she began teaching young journalists at the Russian House in Ashgabat.');
add('«Искусство интервью: как разговорить любого собеседника» — так называется одно из её занятий. Этим она занимается всю жизнь.',
 '«Interwýu sungaty: islendik söhbetdeşi nädip gürletmeli» — onuň sapaklarynyň biri şeýle atlandyrylýar. Ol bu işi bütin ömri boýy edýär.',
 '“The art of the interview: how to get anyone talking” is the name of one of her classes. It is what she has done all her life.');

/* ---------- (02) досье ---------- */
add('<span class="no">(02)</span> Досье','<span class="no">(02)</span> Dosýe','<span class="no">(02)</span> Dossier');
add('Тридцать лет <em>одной строкой</em>','Otuz ýyl <em>bir setirde</em>','Thirty years <em>line by line</em>');
add('Как сводки в редакции: каждая строка её пути печатается, когда вы до неё доходите.','Redaksiýadaky habarlar ýaly: onuň ýolunyň her setiri siz oňa ýetende çap edilýär.','Like a newsroom wire: each line of her path is typed out as you reach it.');

/* ---------- (03) интервьюер ---------- */
add('<span class="no">(03)</span> Интервьюер','<span class="no">(03)</span> Interwýu alyjy','<span class="no">(03)</span> Interviewer');
add('Люди, которые <em>согласились говорить</em>','Gürrüň bermäge <em>razy bolan</em> adamlar','People who <em>agreed to talk</em>');
add('Предприниматели, юристы, дизайнеры, спортсмены и музыканты. Каждое интервью — отдельная история, снятая для канала ÝYLDYZ.','Telekeçiler, ýuristler, dizaýnerler, türgenler we sazandalar. Her interwýu ÝYLDYZ kanaly üçin düşürilen aýratyn hekaýa.','Entrepreneurs, lawyers, designers, athletes and musicians. Each interview is a separate story filmed for the ÝYLDYZ channel.');
add('Весь канал на YouTube','YouTube-daky ähli kanal','Full channel on YouTube');
add('Все','Hemmesi','All');add('Бизнес','Iş','Business');add('Мода и культура','Moda we medeniýet','Fashion & culture');add('Спорт','Sport','Sport');add('Репортажи','Reportažlar','Reports');
add('ÝYLDYZ в <em>коротких видео</em>','ÝYLDYZ <em>gysga wideolarda</em>','ÝYLDYZ in <em>short videos</em>');
add('Все Shorts на YouTube','YouTube-daky ähli Shorts','All Shorts on YouTube');

/* ---------- (04) редактор ---------- */
add('<span class="no">(04)</span> Главный редактор','<span class="no">(04)</span> Baş redaktor','<span class="no">(04)</span> Editor-in-chief');
add('ÝYLDYZ — <em>журнал о женщинах</em> Туркменистана','ÝYLDYZ — Türkmenistanyň <em>zenanlary barada žurnal</em>','ÝYLDYZ — <em>a magazine about the women</em> of Turkmenistan');
add('Бахар придумала журнал, ведёт его и снимает. Полистайте номер.','Bahar žurnaly döretdi, ony alyp barýar we özi düşürýär. Žurnalyň sanyny sahypalap görüň.','Bahar founded the magazine, runs it and films it herself. Leaf through the issue.');
add('← листайте страницы пальцем →','← sahypalary barmagyňyz bilen öwrüň →','← swipe through the pages →');
add('← Назад','← Yza','← Back');add('Листать →','Öwrmek →','Next →');

/* ---------- (05) преподаватель ---------- */
add('<span class="no">(05)</span> Преподаватель · Русский дом в Ашхабаде · 2026','<span class="no">(05)</span> Mugallym · Aşgabatdaky Rus öýi · 2026','<span class="no">(05)</span> Teacher · Russian House in Ashgabat · 2026');
add('Школа журналистики <em>с Бахар</em>','Bahar bilen <em>žurnalistika mekdebi</em>','Journalism school <em>with Bahar</em>');
add('Осенью 2026 года Русский дом в Ашхабаде пригласил Бахар вести мастер-классы для будущих журналистов и блогеров. Первое занятие планировали на час, а длилось оно почти два: слушатели не отпускали.',
 '2026-njy ýylyň güýzünde Aşgabatdaky Rus öýi Bahary geljekki žurnalistler we blogerler üçin ussatlyk sapaklaryny geçirmäge çagyrdy. Ilkinji sapak bir sagada meýilleşdirilipdi, ýöne iki sagada golaý dowam etdi: diňleýjiler goýbermediler.',
 'In autumn 2026 the Russian House in Ashgabat invited Bahar to give master classes for future journalists and bloggers. The first session was planned for an hour but lasted almost two: the audience would not let her go.');
add('Практика интервью','Interwýu tejribesi','Interview practice');add('Мастер-класс','Ussatlyk sapagy','Master class');add('Искусство интервью','Interwýu sungaty','The art of the interview');
add('Лекция','Leksiýa','Lecture');add('Перед камерой','Kameranyň öňünde','On camera');add('Выпуск сентября','Sentýabr uçurymlary','September graduates');
add('Как находить истории','Hekaýalary nädip tapmaly','How to find stories');add('Текст от идеи до готового материала','Pikirden taýýar materiala çenli tekst','Writing: from idea to finished piece');
add('Соцсети, фото, видео и личный бренд','Sosial ulgamlar, surat, wideo we şahsy brend','Social media, photo, video and personal brand');add('Уверенность перед камерой','Kameranyň öňünde ynam','Confidence on camera');add('Человек и ИИ: кто напишет лучше','Adam we emeli aň: kim gowy ýazar','Human vs AI: who writes better');

/* ---------- (06) площадки ---------- */
add('<span class="no">(06)</span> Где её знают','<span class="no">(06)</span> Ony nirede tanaýarlar','<span class="no">(06)</span> Where she is known');
add('Площадки и <em>партнёры</em>','Meýdançalar we <em>hyzmatdaşlar</em>','Platforms and <em>partners</em>');
add('2023 · Ашхабад','2023 · Aşgabat','2023 · Ashgabat');add('2025 · Ташкент','2025 · Daşkent','2025 · Tashkent');add('2026 · Ашхабад','2026 · Aşgabat','2026 · Ashgabat');
add('Узбекистан','Özbegistan','Uzbekistan');add('Туркменистан','Türkmenistan','Turkmenistan');add('Международная организация','Halkara gurama','International organisation');
add('Представительство ЕС в Туркменистане','ÝB-niň Türkmenistandaky wekilhanasy','EU Delegation to Turkmenistan');
add('Член жюри студенческих дебатов в Институте международных отношений МИД — как представитель СМИ.','DIM-iň Halkara gatnaşyklary institutynda talyplaryň debatlarynyň emin agzasy — KHBS-iň wekili hökmünde.','Jury member at student debates held at the Foreign Ministry’s Institute of International Relations, representing the media.');
add('Фонд SHARQ AYOLI','SHARQ AYOLI gaznasy','SHARQ AYOLI Foundation');
add('Встреча с предпринимательницами Туркменистана: электронная торговля и международные выставки.','Türkmenistanyň telekeçi zenanlary bilen duşuşyk: elektron söwda we halkara sergiler.','A meeting with women entrepreneurs from Turkmenistan: e-commerce and international exhibitions.');
add('Русский дом','Rus öýi','Russian House');
add('Ведёт школу журналистики для будущих журналистов, блогеров и PR-специалистов.','Geljekki žurnalistler, blogerler we PR hünärmenleri üçin žurnalistika mekdebini alyp barýar.','Runs a journalism school for future journalists, bloggers and PR specialists.');
add('Маркетинговая ассоциация Узбекистана','Özbegistanyň marketing assosiasiýasy','Marketing Association of Uzbekistan');
add('Международный эксперт ассоциации.','Assosiasiýanyň halkara bilermeni.','International expert of the association.');
add('Торгово-промышленная палата','Söwda-senagat edarasy','Chamber of Commerce and Industry');
add('Член ТПП. Освещает деловые форумы — туркмено-российский и «Туркменистан — ОАЭ».','SSE-niň agzasy. Işewür forumlary barada habar berýär: türkmen-rus we «Türkmenistan — BAE» forumlary.','Member of the Chamber. She covers business forums, including the Turkmen-Russian and Turkmenistan–UAE forums.');
add('«Женщина третьего тысячелетия»','«Üçünji müňýyllygyň zenany»','“Woman of the Third Millennium”');
add('Вместе с модельером Шекер Акыниязовой представляет организацию в Туркменистане.','Moda dizaýneri Şeker Akynyýazowa bilen bilelikde guramanyň Türkmenistandaky wekili.','Together with fashion designer Sheker Akyniyazova she represents the organisation in Turkmenistan.');

/* ---------- (07–10) новые разделы ---------- */
add('Что пишут о Бахар','Bahar barada näme ýazýarlar','What they write about Bahar');
add('О ней <em>пишут другие</em>','Ol barada <em>başgalar ýazýar</em>','Others <em>write about her</em>');
add('Публикации','Neşirler','Publications');
add('Тексты <em>с её подписью</em>','Onuň <em>goly bilen</em> tekstler','Texts <em>under her byline</em>');
add('А ещё — больше 30 видеоинтервью и репортажей на канале ÝYLDYZ.','Mundan başga-da — ÝYLDYZ kanalynda 30-dan gowrak wideo interwýu we reportaž.','Plus more than 30 video interviews and reports on the ÝYLDYZ channel.');
add('Сотрудничество','Hyzmatdaşlyk','Collaboration');
add('Что можно <em>сделать вместе</em>','Bilelikde <em>näme edip bolar</em>','What we can <em>do together</em>');
add('Форматы, в которых Бахар уже работала. Условия — по запросу.','Baharyň eýýäm işlän formatlary. Şertler — haýyş boýunça.','Formats Bahar has already worked in. Terms on request.');
add('Пресс-кит','Metbugat toplumy','Press kit');
add('Для организаторов <em>и редакций</em>','Guramaçylar <em>we redaksiýalar üçin</em>','For organisers <em>and editors</em>');
add('Готовая биография для афиши, пресс-релиза или подводки ведущего. Выберите длину и скопируйте одной кнопкой.','Afişa, metbugat beýanaty ýa-da alyp baryjynyň girişi üçin taýýar terjimehal. Göwrümini saýlaň we bir düwme bilen göçüriň.','A ready-made bio for a poster, press release or host’s introduction. Choose the length and copy it with one click.');
add('Коротко','Gysga','Short');add('Средне','Orta','Medium');add('Подробно','Giňişleýin','Full');add('Скопировать','Göçürmek','Copy');
add('Как представлять','Nädip tanyşdyrmaly','How to introduce');
add('Бахар Ходжамухаммедова, журналист, главный редактор женского журнала ÝYLDYZ','Bahar Hojamuhammedowa, žurnalist, ÝYLDYZ zenanlar žurnalynyň baş redaktory','Bahar Hojamuhammedova, journalist, editor-in-chief of ÝYLDYZ women’s magazine');
add('Город','Şäher','City');add('Ашхабад, Туркменистан','Aşgabat, Türkmenistan','Ashgabat, Turkmenistan');
add('В профессии','Hünärde','In journalism');add('с 1997 года','1997-nji ýyldan bäri','since 1997');add('Связь','Habarlaşmak','Contact');
add('Скачать портрет','Portreti ýükläp almak','Download portrait');add('Логотип ÝYLDYZ','ÝYLDYZ nyşany','ÝYLDYZ logo');

/* ---------- контакты, подвал, титр ---------- */
add('<i></i>ПРЯМАЯ ЛИНИЯ','<i></i>GÖNI ARAGATNAŞYK','<i></i>DIRECT LINE');
add('Есть история, которую <em>стоит рассказать?</em>','Gürrüň bermäge <em>degjek hekaýaňyz barmy?</em>','Have a story <em>worth telling?</em>');
add('Интервью, репортаж, мастер-класс или сотрудничество с журналом ÝYLDYZ. Напишите Бахар напрямую.','Interwýu, reportaž, ussatlyk sapagy ýa-da ÝYLDYZ žurnaly bilen hyzmatdaşlyk. Bahara göni ýazyň.','An interview, a report, a master class or a collaboration with ÝYLDYZ. Write to Bahar directly.');
add('Instagram журналиста','Žurnalistiň Instagramy','Journalist’s Instagram');
add('© 2026 Бахар Ходжамухаммедова','© 2026 Bahar Hojamuhammedowa','© 2026 Bahar Hojamuhammedova');
add('Женский журнал ÝYLDYZ · Ашхабад','ÝYLDYZ zenanlar žurnaly · Aşgabat','ÝYLDYZ women’s magazine · Ashgabat');
add('<i></i>ЭФИР','<i></i>EFIR','<i></i>LIVE');
add('БАХАР ХОДЖАМУХАММЕДОВА','BAHAR HOJAMUHAMMEDOWA','BAHAR HOJAMUHAMMEDOVA');
add('Журналист','Žurnalist','Journalist');add('Досье','Dosýe','Dossier');add('Интервьюер','Interwýu','Interviewer');add('Редактор ÝYLDYZ','ÝYLDYZ redaktory','ÝYLDYZ editor');
add('Преподаватель','Mugallym','Teacher');add('Площадки','Meýdançalar','Platforms');add('Пресса','Metbugat','Press');add('Пресс-кит','Metbugat toplumy','Press kit');add('Связаться','Habarlaşmak','Contact');

/* ---------- новые факты от Бахар (20.11.2026) ---------- */
add('Журналист в третьем поколении из Ашхабада. Берёт интервью у тех, кто строит бизнес, создаёт моду и двигает культуру Туркменистана. Основатель женского медиапроекта ÝYLDYZ.',
 'Aşgabatly üçünji nesil žurnalist. Türkmenistanda öz işini gurýan, moda döredýän we medeniýeti öňe alyp barýan adamlardan interwýu alýar. ÝYLDYZ zenanlar media taslamasynyň esaslandyryjysy.',
 'A third-generation journalist from Ashgabat. She interviews the people who build businesses, create fashion and move Turkmenistan’s culture forward. Founder of the ÝYLDYZ women’s media project.');
add('поколения журналистов в её семье','nesil žurnalistler onuň maşgalasynda','generations of journalists in her family');
add('Бахар — журналист в третьем поколении: журналистами были её дедушка и родители. Она мама четверых детей и бабушка троих внуков.',
 'Bahar üçünji nesil žurnalist: onuň atasy we ene-atasy hem žurnalist bolupdyr. Ol dört çaganyň ejesi we üç agtygyň mamasy.',
 'Bahar is a third-generation journalist: her grandfather and her parents were journalists too. She is a mother of four and a grandmother of three.');
add('В 2020 году она запустила первый в Туркменистане подкаст и сегодня ведёт авторский блог.',
 '2020-nji ýylda ol Türkmenistanda ilkinji podkasty açdy we häzir awtorlyk blogyny alyp barýar.',
 'In 2020 she launched Turkmenistan’s first podcast, and today she also runs her own blog.');
add('«Видеть за каждым событием человека, а за каждой историей — возможность для развития и вдохновения» — профессиональный принцип Бахар.',
 '«Her bir wakanyň aňyrsynda adamy, her bir hekaýanyň aňyrsynda bolsa ösüş we ylham üçin mümkinçiligi görmek» — Baharyň hünär ýörelgesi.',
 '“To see a person behind every event, and behind every story a chance for growth and inspiration” — Bahar’s professional principle.');
add('<span class="no">“ ”</span> Своими словами','<span class="no">“ ”</span> Öz sözleri bilen','<span class="no">“ ”</span> In her own words');
add('Бахар <em>о профессии</em>','Bahar <em>hünär barada</em>','Bahar <em>on her profession</em>');
add('«Журналистика в нашей стране давно не является мужской профессией».',
 '«Biziň ýurdumyzda žurnalistika eýýäm köpden bäri erkek hünäri däl».',
 '“In our country journalism has long stopped being a man’s profession.”');
add('«Мне, как женщине, гораздо легче вызвать на откровенный разговор, нежели мужчине, — всё-таки сказывается восточное воспитание».',
 '«Zenan hökmünde maňa erkek kişä garanyňda adamy açyk söhbetdeşlige çekmek has aňsat — gündogar terbiýesi öz täsirini ýetirýär».',
 '“As a woman, I find it much easier than a man would to draw people into a candid conversation — our Eastern upbringing plays its part.”');
add('«В новичке должно быть любопытство, должна быть коммуникабельность, но самое главное — это желание помочь словом, текстом, видео: помочь человеку, обществу, стране, миру».',
 '«Täze başlaýan žurnalistde bilesigelijilik we adamlar bilen gürleşip bilmek ukyby bolmaly, ýöne iň esasy — söz, tekst, wideo arkaly kömek etmek islegi: adama, jemgyýete, ýurda, dünýä kömek etmek».',
 '“A newcomer needs curiosity and the ability to connect with people, but the most important thing is the wish to help with words, texts and video: to help a person, society, the country, the world.”');
add('Бахар Ходжамухаммедова','Bahar Hojamuhammedowa','Bahar Hojamuhammedova');
add('Международный эксперт и амбассадор ассоциации.','Assosiasiýanyň halkara bilermeni we ilçisi.','International expert and ambassador of the association.');
add('Центральная Азия','Merkezi Aziýa','Central Asia');
add('Центральноазиатская коалиция женщин-журналистов','Merkezi Aziýanyň zenan žurnalistleriniň koalisiýasy','Central Asian Coalition of Women Journalists');
add('Региональный представитель коалиции.','Koalisiýanyň sebit wekili.','Regional representative of the coalition.');
add('Ассамблея народов мира','Dünýä halklarynyň assambleýasy','Assembly of the Peoples of the World');
add('Член ассамблеи. Спикер пленарной секции «Медиа в служении человечеству» на Первой Всемирной ассамблее.',
 'Assambleýanyň agzasy. Birinji Bütindünýä assambleýasynda «Adamzada hyzmat edýän media» plenar bölüminiň çykyş edijisi.',
 'Member of the Assembly. Speaker at the plenary session “Media in the service of humanity” at the First World Assembly.');
add('Ташкент','Daşkent','Tashkent');
add('Премия «Бренд года»','«Ýylyň brendi» baýragy','“Brand of the Year” award');
add('Амбассадор международной премии.','Halkara baýragyň ilçisi.','Ambassador of the international award.');
add('Дубай','Dubaý','Dubai');
add('Партнёр международного творческого проекта.','Halkara döredijilik taslamasynyň hyzmatdaşy.','Partner of the international creative project.');
add('«Достижения молодых Туркменистана»','«Türkmenistanyň ýaşlarynyň üstünlikleri»','“Achievements of Young Turkmenistan”');
add('Член общественного объединения.','Jemgyýetçilik birleşiginiň agzasy.','Member of the public association.');
add('Бахар Ходжамухаммедова, журналист, основатель и главный редактор женского медиапроекта ÝYLDYZ',
 'Bahar Hojamuhammedowa, žurnalist, ÝYLDYZ zenanlar media taslamasynyň esaslandyryjysy we baş redaktory',
 'Bahar Hojamuhammedova, journalist, founder and editor-in-chief of the ÝYLDYZ women’s media project');

/* ---------- моменты, письмо, меню (20.11.2026) ---------- */
add('<span class="no">✦</span> Моменты','<span class="no">✦</span> Pursatlar','<span class="no">✦</span> Moments');
add('Моменты <em>в кадре</em>','Kadrdaky <em>pursatlar</em>','Moments <em>on camera</em>');
add('Интервью, показы, форумы и занятия — несколько кадров из её работы.','Interwýular, görkezilişler, forumlar we sapaklar — onuň işinden birnäçe kadr.','Interviews, shows, forums and classes — a few frames from her work.');
add('Дизайн и разработка','Dizaýn we işläp düzüş','Design & development');
add('Журналист · главный редактор ÝYLDYZ','Žurnalist · ÝYLDYZ žurnalynyň baş redaktory','Journalist · Editor-in-chief of ÝYLDYZ');
add('Дни культуры Азербайджана в Туркменистане · 2026','Türkmenistanda Azerbaýjan Respublikasynyň medeniýet günleri · 2026','Days of Azerbaijani Culture in Turkmenistan · 2026');
add('Панель «Медиа в служении человечеству»','«Media adamzadyň hyzmatynda» paneli','Panel «Media in the service of humanity»');
add('Выступление на панельной сессии','Panel maslahatynda çykyş','Speaking at a panel session');
add('Конференция женщин-медиапрофессионалов Центральной Азии · Ташкент · 2026','Merkezi Aziýanyň zenan media hünärmenleriniň halkara konferensiýasy · Daşkent · 2026','Central Asian International Conference of Women Media Professionals · Tashkent · 2026');
add('На международной конференции','Halkara konferensiýada','At an international conference');
add('Интервью на показе мод','Moda görkezilişinde interwýu','Interview at a fashion show');
add('Бизнес-форум «Туркменистан — ОАЭ»','«Türkmenistan — BAE» işewür forumy','Turkmenistan–UAE business forum');
add('Конференция Dragon Oil','Dragon Oil maslahaty','Dragon Oil conference');
add('Фонд SHARQ AYOLI · Ташкент · 2025','SHARQ AYOLI gaznasy · Daşkent · 2025','SHARQ AYOLI Foundation · Tashkent · 2025');
add('Годовщина ÝYLDYZ · 2025','ÝYLDYZ-yň ýyllygy · 2025','ÝYLDYZ anniversary · 2025');
add('За кадром: съёмка интервью','Sahna arkasy: interwýu düşürilişi','Behind the scenes: filming an interview');
add('Мода и искусство','Moda we sungat','Fashion & art');
add('Практика интервью · Русский дом','Interwýu tejribesi · Rus öýi','Interview practice · Russian House');
add('Выпуск школы журналистики · 2026','Žurnalistika mekdebiniň uçurymlary · 2026','Journalism school graduates · 2026');
add('<span class="no">✉</span> Лично','<span class="no">✉</span> Şahsy','<span class="no">✉</span> Personal');
add('Письмо <em>от Бахар</em>','Bahardan <em>hat</em>','A letter <em>from Bahar</em>');
add('Я — Бахар Ходжамухаммедова. Журналист в третьем поколении, предприниматель и основатель женского сайта ÝYLDYZ.',
 'Men — Bahar Hojamuhammedowa. Üçünji nesil žurnalist, telekeçi we ÝYLDYZ zenanlar saýtynyň esaslandyryjysy.',
 'I am Bahar Hojamuhammedova — a third-generation journalist, an entrepreneur and the founder of the ÝYLDYZ women’s website.');
add('С гордостью делюсь, что выступила спикером на пленарной секции «Медиа в служении человечеству» в рамках Первой Всемирной ассамблеи. Для меня это не просто участие, а возможность представить голос моей любимой Родины на международной арене.',
 'Birinji Bütindünýä assambleýasynyň çäklerinde geçirilen «Adamzada hyzmat edýän media» plenar mejlisinde çykyş edendigimi buýsanç bilen paýlaşýaryn. Men üçin bu diňe bir gatnaşmak däl, eýsem söýgüli Watanymyň sesini halkara derejesinde ýetirmek mümkinçiligidir.',
 'I am proud to share that I spoke at the plenary session “Media in the service of humanity” at the First World Assembly. For me it was more than taking part: it was a chance to represent the voice of my beloved homeland on the international stage.');
add('Я искренне люблю свой прекрасный Туркменистан, свой родной край, и с благодарностью несу профессию журналиста. Быть частью пространства, где встречаются разные культуры, традиции и ценности, — большая честь и источник вдохновения.',
 'Men gözel Türkmenistanymy, öz ene topragymy çyn ýürekden söýýärin we žurnalist hünärini minnetdarlyk bilen alyp barýaryn. Dürli medeniýetleriň, däp-dessurlaryň we gymmatlyklaryň duşuşýan giňişliginiň bir bölegi bolmak — uly hormat we ylham çeşmesi.',
 'I sincerely love my beautiful Turkmenistan, my native land, and I carry the profession of a journalist with gratitude. To be part of a space where different cultures, traditions and values meet is a great honour and a source of inspiration.');
add('<span class="sig">Бахар Ходжамухаммедова</span><small>Ашхабад</small>','<span class="sig">Bahar Hojamuhammedowa</span><small>Aşgabat</small>','<span class="sig">Bahar Hojamuhammedova</span><small>Ashgabat</small>');
add('Моменты','Pursatlar','Moments');
add('Медиапартнёрство','Media hyzmatdaşlygy','Media partnership');
add('Медиапартнёр туристической компании «Owadan Dünýä Syýahat».','«Owadan Dünýä Syýahat» syýahatçylyk kompaniýasynyň media hyzmatdaşy.','Media partner of the travel company Owadan Dünýä Syýahat.');add('Письмо','Hat','Letter');

/* ---------- письмо Бахар, документ №2 (21.11.2026) ---------- */
add('<span class="no">✉</span> Письмо от Бахар','<span class="no">✉</span> Bahardan hat','<span class="no">✉</span> A letter from Bahar');
add('С благодарностью к родной земле, <em>с верой в человека</em> и с надеждой на мирное будущее','Ene topraga minnetdarlyk, <em>adama ynam</em> we parahat geljege umyt bilen','With gratitude to my native land, <em>faith in people</em> and hope for a peaceful future');
add('С уважением, благодарностью и самыми добрыми пожеланиями всему человечеству,','Hormat, minnetdarlyk we bütin adamzada iň gowy arzuwlar bilen,','With respect, gratitude and the warmest wishes to all humanity,');
add('<span class="sig">Бахар Ходжамухаммедова</span><small>Журналистка в третьем поколении · Туркменистан</small>','<span class="sig">Bahar Hojamuhammedowa</span><small>Üçünji nesil žurnalist · Türkmenistan</small>','<span class="sig">Bahar Hojamuhammedova</span><small>Third-generation journalist · Turkmenistan</small>');
add('Читать письмо полностью','Haty doly okamak','Read the full letter');
add('Свернуть письмо','Haty gysgaltmak','Show less');
add('Я — Бахар Ходжамухаммедова. Туркменка, журналистка в третьем поколении, человек, для которого слово — это не просто профессия, а призвание, ответственность и особая миссия.','Men — Bahar Hojamuhammedowa. Türkmen gyzy, üçünji nesil žurnalist, söz özi üçin diňe bir hünär däl-de, çagyryş, jogapkärçilik we aýratyn wezipe bolan adam.','I am Bahar Hojamuhammedova — a Turkmen woman, a third-generation journalist, a person for whom the word is not just a profession but a calling, a responsibility and a special mission.');
add('Моя жизнь связана с журналистикой, с людьми, их судьбами, историями, достижениями и мечтами. Я верю, что у каждого человека есть своя история, достойная того, чтобы быть услышанной. И, возможно, именно в этом заключается мой смысл жизни — видеть в людях главное, находить искреннее, рассказывать о созидании, таланте, доброте и силе человеческого духа.','Meniň durmuşym žurnalistika, adamlar, olaryň ykballary, hekaýalary, üstünlikleri we arzuwlary bilen baglanyşykly. Her bir adamyň diňlenilmäge mynasyp öz hekaýasynyň bardygyna ynanýaryn. Belki-de, meniň durmuşymyň manysy hut şundadyr — adamlarda esasy zady görmek, ýürekden çykanyny tapmak, döredijilik, zehin, ýagşylyk we adam ruhunyň güýji barada gürrüň bermek.','My life is bound up with journalism, with people, their destinies, stories, achievements and dreams. I believe that every person has a story worth being heard. And perhaps this is the very meaning of my life — to see what matters most in people, to find what is sincere, and to tell of creation, talent, kindness and the strength of the human spirit.');
add('Прежде всего я хочу выразить глубокую признательность Национальному Лидеру туркменского народа, Председателю Халк Маслахаты Туркменистана уважаемому Гурбангулы Мяликгулыевичу Бердымухамедову и Президенту Туркменистана уважаемому Сердару Гурбангулыевичу Бердымухамедову за внимание к вопросам развития страны, укрепления мира, созидания и создания возможностей для будущих поколений.','Ilki bilen, ýurdy ösdürmek, parahatçylygy berkitmek, döredijilik we geljekki nesiller üçin mümkinçilikler döretmek meselelerine görkezýän üns-aladalary üçin Türkmen halkynyň Milli Lideri, Türkmenistanyň Halk Maslahatynyň Başlygy hormatly Gurbanguly Mälikgulyýewiç Berdimuhamedowa we Türkmenistanyň Prezidenti hormatly Serdar Gurbangulyýewiç Berdimuhamedowa çuňňur minnetdarlygymy bildirmek isleýärin.','First of all, I wish to express my deep gratitude to the National Leader of the Turkmen people, Chairman of the Halk Maslahaty of Turkmenistan, the esteemed Gurbanguly Malikgulyyevich Berdimuhamedov, and to the President of Turkmenistan, the esteemed Serdar Gurbangulyyevich Berdimuhamedov, for their attention to the development of the country, the strengthening of peace, creation and building opportunities for future generations.');
add('Для меня, как для журналиста и представителя своего народа, особенно важны мир, стабильность, развитие образования, культуры, национальных традиций и поддержка молодёжи. Именно в этих ценностях я вижу основу достойного будущего страны.','Žurnalist we öz halkymyň wekili hökmünde men üçin parahatçylyk, durnuklylyk, bilimiň, medeniýetiň, milli däp-dessurlaryň ösüşi we ýaşlara goldaw aýratyn möhümdir. Ýurduň mynasyp geljeginiň esasyny hut şu gymmatlyklarda görýärin.','For me, as a journalist and a representative of my people, peace, stability, the development of education, culture and national traditions, and support for young people are especially important. It is in these values that I see the foundation of a worthy future for the country.');
add('Я благодарна своей родной туркменской земле. Благодарна народу, среди которого родилась и выросла. В моих жилах течёт туркменская кровь, в моих генах живёт память многих поколений моего народа. Я чувствую связь со своими корнями, с историей, культурой, языком, традициями и духовным наследием Туркменистана.','Men öz ene türkmen topragyma minnetdar. Arasynda doglup, önüp-ösen halkyma minnetdar. Damarlarymda türkmen gany akýar, genlerimde halkymyň köp nesilleriniň ýady ýaşaýar. Men öz köklerim, Türkmenistanyň taryhy, medeniýeti, dili, däp-dessurlary we ruhy mirasy bilen baglanyşygymy duýýaryn.','I am grateful to my native Turkmen land. Grateful to the people among whom I was born and raised. Turkmen blood flows in my veins, and the memory of many generations of my people lives in my genes. I feel connected to my roots, to the history, culture, language, traditions and spiritual heritage of Turkmenistan.');
add('Любовь к родине для меня — это не только красивые слова. Это уважение к своим истокам, стремление быть полезной своей стране, честно выполнять своё дело, сохранять человеческое достоинство и передавать следующим поколениям лучшие качества нашего народа.','Watana söýgi men üçin diňe owadan sözler däl. Bu öz gözbaşlaryňa hormat, ýurduňa peýdaly bolmaga ymtylyş, öz işiňi halal ýerine ýetirmek, adam mertebesini saklamak we halkymyzyň iň gowy häsiýetlerini indiki nesillere geçirmekdir.','Love for my homeland is not just beautiful words to me. It is respect for my origins, the desire to be useful to my country, to do my work honestly, to preserve human dignity and to pass on the best qualities of our people to the next generations.');
add('Но, любя свою родину, я также понимаю, что живу под одним небом со всем человечеством. Мир гораздо шире границ, национальностей и языков. И у каждого человека, где бы он ни родился, есть право на жизнь, счастье, безопасность, уважение и возможность мечтать.','Ýöne Watanymy söýmek bilen birlikde, bütin adamzat bilen bir asmanyň astynda ýaşaýandygyma hem düşünýärin. Dünýä serhetlerden, milletlerden we dillerden has giň. Nirede doglandygyna garamazdan, her bir adamyň ýaşamaga, bagta, howpsuzlyga, hormata we arzuw etmäge hukugy bar.','But while loving my homeland, I also understand that I live under one sky with all of humanity. The world is much wider than borders, nationalities and languages. And every person, wherever they were born, has the right to life, happiness, safety, respect and the chance to dream.');
add('Я верю в человечность. Верю, что доброта не имеет национальности, сострадание не знает границ, а искреннее человеческое отношение способно объединять даже тех, кто говорит на разных языках и принадлежит к разным культурам.','Men adamkärçilige ynanýaryn. Ýagşylygyň milletiniň ýokdugyna, rehimdarlygyň serhet tanamaýandygyna, ýürekden çykýan adamkärçilikli garaýşyň bolsa dürli dillerde gürleýän we dürli medeniýetlere degişli adamlary hem birleşdirip bilýändigine ynanýaryn.','I believe in humanity. I believe that kindness has no nationality, compassion knows no borders, and sincere human warmth can unite even those who speak different languages and belong to different cultures.');
add('Моё пожелание миру очень простое и одновременно самое важное: пусть на нашей планете будет мир. Пусть дети растут под спокойным небом, матери не знают тревоги за своих сыновей и дочерей, семьи живут в достатке и согласии, а люди встречаются не для того, чтобы враждовать, а для того, чтобы понимать, поддерживать и уважать друг друга.','Meniň dünýä arzuwym örän sada we şol bir wagtyň özünde iň möhümi: goý, planetamyzda parahatçylyk bolsun. Goý, çagalar asuda asmanyň astynda ulalsyn, eneler ogul-gyzlary üçin alada çekmesin, maşgalalar bolçulykda we agzybirlikde ýaşasyn, adamlar bolsa duşmançylyk etmek üçin däl-de, biri-birine düşünmek, goldamak we hormatlamak üçin duşuşsyn.','My wish for the world is very simple and at the same time the most important: let there be peace on our planet. Let children grow up under a calm sky, let mothers not fear for their sons and daughters, let families live in prosperity and harmony, and let people meet not to feud but to understand, support and respect one another.');
add('Молодому поколению я хочу сказать: не бойтесь мечтать, учиться, задавать вопросы, открывать новые горизонты и искать собственный путь. Берегите свои корни, уважайте старших, цените знания и никогда не теряйте человечности. Будьте достойными представителями своей страны и одновременно гражданами большого мира. Помните: будущее создаётся не только большими решениями, но и ежедневными поступками каждого из нас.','Ýaş nesle aýtmak isleýärin: arzuw etmekden, okamakdan, sorag bermekden, täze gözýetimleri açmakdan we öz ýoluňyzy gözlemekden gorkmaň. Kökleriňizi aýawlaň, ulylary sylaň, bilimi gymmatlaň we hiç haçan adamkärçiligi ýitirmäň. Öz ýurduňyzyň mynasyp wekilleri we şol bir wagtyň özünde uly dünýäniň raýatlary boluň. Ýadyňyzda saklaň: geljek diňe uly kararlar bilen däl, eýsem her birimiziň gündelik hereketlerimiz bilen hem döredilýär.','To the young generation I want to say: do not be afraid to dream, to learn, to ask questions, to open new horizons and to look for your own path. Cherish your roots, respect your elders, value knowledge and never lose your humanity. Be worthy representatives of your country and, at the same time, citizens of the wider world. Remember: the future is created not only by big decisions but also by the everyday actions of each of us.');
add('Моим читателям, коллегам, женщинам, которые создают, воспитывают, работают, развивают своё дело, преодолевают трудности и продолжают верить в себя, я желаю сил, вдохновения, признания и новых возможностей. Пусть каждая женщина чувствует свою ценность, а каждый человек находит дело, которое наполняет его жизнь смыслом.','Okyjylaryma, kärdeşlerime, döredýän, terbiýeleýän, işleýän, öz işini ösdürýän, kynçylyklary ýeňýän we özüne ynanmagyny dowam etdirýän zenanlara güýç, ylham, ykrar edilmegi we täze mümkinçilikler arzuw edýärin. Goý, her bir zenan öz gadyryny duýsun, her bir adam bolsa durmuşyny many bilen doldurýan işini tapsyn.','To my readers, my colleagues, and to women who create, raise children, work, build their own businesses, overcome difficulties and keep believing in themselves, I wish strength, inspiration, recognition and new opportunities. May every woman feel her worth, and may every person find work that fills their life with meaning.');
add('Всем людям, независимо от того, в какой стране они живут, на каком языке говорят и к какой культуре принадлежат, я желаю здоровья, благополучия, душевного спокойствия, семейного тепла, достатка и настоящего человеческого счастья.','Haýsy ýurtda ýaşaýandygyna, haýsy dilde gürleýändigine we haýsy medeniýete degişlidigine garamazdan, ähli adamlara saglyk, abadançylyk, ýürek rahatlygy, maşgala mährini, bolçulyk we hakyky adam bagtyny arzuw edýärin.','To all people, whatever country they live in, whatever language they speak and whatever culture they belong to, I wish health, well-being, peace of mind, family warmth, prosperity and true human happiness.');
add('Пусть в мире будет больше созидания, чем разрушения, больше диалога, чем разногласий, больше милосердия, чем равнодушия. Пусть уважение друг к другу станет общей ценностью, а мир — общим стремлением.','Goý, dünýäde weýrançylykdan köp döredijilik, düşünişmezlikden köp gepleşik, biperwaýlykdan köp rehimdarlyk bolsun. Goý, biri-birine hormat umumy gymmatlyga, parahatçylyk bolsa umumy ymtylyşa öwrülsin.','May there be more creation than destruction in the world, more dialogue than discord, more mercy than indifference. May respect for one another become a shared value, and peace a shared aspiration.');
add('Я — дочь своей туркменской земли. Я горжусь своими корнями и с благодарностью смотрю на свой жизненный путь. И как журналистка, как женщина, как мать, как представитель своего народа я хочу продолжать делать то, что умею лучше всего: рассказывать истории людей, соединять судьбы, открывать таланты и напоминать о том, что за каждым именем стоит целый мир.','Men öz türkmen topragymyň gyzy. Köklerim bilen buýsanýaryn we durmuş ýoluma minnetdarlyk bilen seredýärin. Žurnalist, zenan, ene we öz halkymyň wekili hökmünde iň gowy başarýan işimi dowam etdirmek isleýärin: adamlaryň hekaýalaryny gürrüň bermek, ykballary birleşdirmek, zehinleri açmak we her bir adyň aňyrsynda tutuş bir dünýäniň bardygyny ýatlatmak.','I am a daughter of my Turkmen land. I am proud of my roots and look back on my life’s path with gratitude. And as a journalist, as a woman, as a mother, as a representative of my people, I want to keep doing what I do best: telling people’s stories, connecting destinies, discovering talents and reminding us that behind every name there is a whole world.');
add('Пусть наша Земля будет домом, в котором каждому человеку найдётся место для жизни, любви, надежды и счастья.','Goý, Ýerimiz her bir adama ýaşamak, söýmek, umyt we bagt üçin orun tapyljak öý bolsun.','May our Earth be a home where every person finds a place to live, to love, to hope and to be happy.');

/* ---------- динамические части ---------- */
const ui={
 ru:{urgent:'срочно',clock:'АШХАБАД',cover:'Обложка',back:'Задняя обложка',spread:(k,n)=>`Разворот ${k} из ${n}`,copied:'Скопировано ✓',watch:'Смотреть',
     roles:{}},
 tk:{urgent:'gyssagly',clock:'AŞGABAT',cover:'Daşky sahypa',back:'Yzky sahypa',spread:(k,n)=>`Ýaýraw ${k} / ${n}`,copied:'Göçürildi ✓',watch:'Görmek',
     roles:{'журналист':'žurnalist','досье':'dosýe','интервьюер':'interwýu alyjy','главный редактор ÝYLDYZ':'ÝYLDYZ-yň baş redaktory','преподаватель':'mugallym','спикер и эксперт':'çykyş ediji we bilermen','о ней пишут':'ol barada ýazýarlar','публикации':'neşirler','сотрудничество':'hyzmatdaşlyk','пресс-кит':'metbugat toplumy','на связи':'aragatnaşykda','своими словами':'öz sözleri bilen','моменты':'pursatlar','письмо':'hat'}},
 en:{urgent:'urgent',clock:'ASHGABAT',cover:'Cover',back:'Back cover',spread:(k,n)=>`Spread ${k} of ${n}`,copied:'Copied ✓',watch:'Watch',
     roles:{'журналист':'journalist','досье':'dossier','интервьюер':'interviewer','главный редактор ÝYLDYZ':'editor-in-chief of ÝYLDYZ','преподаватель':'teacher','спикер и эксперт':'speaker & expert','о ней пишут':'in the press','публикации':'publications','сотрудничество':'collaboration','пресс-кит':'press kit','на связи':'contact','своими словами':'in her own words','моменты':'moments','письмо':'a letter'}}};

const typer={
 ru:'1997 год. Ашхабад. Молодая журналистка впервые видит своё имя в газете. Через почти тридцать лет у неё свой журнал, сотни разговоров и своя школа.',
 tk:'1997-nji ýyl. Aşgabat. Ýaş žurnalist öz adyny ilkinji gezek gazetde görýär. Otuz ýyla golaý wagtdan soň onuň öz žurnaly, ýüzlerçe söhbetdeşligi we öz mekdebi bar.',
 en:'1997. Ashgabat. A young journalist sees her name in print for the first time. Almost thirty years later she has her own magazine, hundreds of conversations and her own school.'};

const tag={ru:{biz:'Бизнес',art:'Мода и культура',sport:'Спорт',rep:'Репортаж'},tk:{biz:'Iş',art:'Moda we medeniýet',sport:'Sport',rep:'Reportaž'},en:{biz:'Business',art:'Fashion & culture',sport:'Sport',rep:'Report'}};

/* описания интервью: id → [tk, en] (имена не переводятся) */
const vd={
 'MJNLP_Cy8i0':['Fransuz moda žurnallarynyň daşky sahypalaryna düşen türkmen dizaýneri','A Turkmen designer whose work made the covers of French fashion magazines'],
 'hvr7PGY8Fv0':['Lotta Business Group-yň baş direktory','CEO of Lotta Business Group'],
 'sI6geMHf0dE':['Ýurist-bilermen. Üç bölümden ybarat söhbetdeşlik','Legal expert. A conversation in three parts'],
 'yWiNEMqtaEQ':['«4 Tarap» ulag-logistika kompaniýasynyň direktory','Director of the logistics company “4 Tarap”'],
 'ZTwAH3ljUbY':['«Iş nokady» kowork merkezleriniň esaslandyryjysy','Founder of the “Iş nokady” coworking centres'],
 'LSvF9N7UN9A':['Türkmenistanyň ýeke-täk strongmeni','Turkmenistan’s only strongman'],
 'n7HyCb8PSPA':['Barokkodan bagşa çenli sazly syýahat','A musical journey from baroque to bakhshi'],
 '2wmNVnD1_zk':['Stol tennisi boýunça sport ussatlygyna dalaşgär','Candidate Master of Sport in table tennis'],
 'utUrGKKVp7w':['Iş zenany, kouç, neýrografika boýunça diplomly mugallym','Businesswoman, coach, certified neurographics instructor'],
 'sym7ndKgWGE':['Aşgabatdaky amerikan wokal topary','An American vocal group in Ashgabat'],
 '-VxQ-vY-4YU':['Üç işi bolan zenan','A woman with three businesses'],
 'eD-jWzCa_oY':['Täze eşik kolleksiýasy','A new clothing collection'],
 'EMp8jL4vAWU':['Interwýu','Interview'],'0vBdu52qp6w':['Interwýu','Interview'],
 'YC5wlCsXaik':['Iki bölümden ybarat interwýu','An interview in two parts'],
 'VRNufL1B0T4':['Home Decor-yň eýesi','Owner of Home Decor'],
 'ahjRqWT3vY8':['Türkmenistanyň DIM-i we Ýewropa Bileleşigi: bilelikdäki maslahat','Turkmenistan’s Foreign Ministry and the EU: a joint conference'],
 'D0K0Ko4fsRE':['«Türkmenistan — BAE» işewür forumy','“Turkmenistan — UAE” business forum'],
 'AQxiA-r7JOM':['«Arkaç» SM-de üçünji kowork merkeziniň açylyşy','Opening of the third coworking centre at Arkach mall'],
 'hNBG0Aw8UkQ':['ÝYLDYZ žurnalynyň bir ýyllygy','ÝYLDYZ magazine’s first anniversary'],
 'bKf5KFgVHzs':['Tegelek stol: iş, konsalting, restoran','Round table: business, consulting, restaurants'],
 'cZEyY8p6GFc':['ÝYLDYZ-yň aşpezlik görkezilişi','ÝYLDYZ cooking show']};
const vtitle={'ahjRqWT3vY8':['DIM we ÝB','Foreign Ministry & EU'],'D0K0Ko4fsRE':['«Türkmenistan — BAE» forumy','“Turkmenistan — UAE” forum'],'AQxiA-r7JOM':['Iş Nokady kowork merkeziniň açylyşy','Iş Nokady coworking opening'],'hNBG0Aw8UkQ':['ÝYLDYZ-yň ýyllygy','ÝYLDYZ anniversary'],'bKf5KFgVHzs':['Tegelek stol','Round table'],'cZEyY8p6GFc':['«Jemalanyň reseptleri»','“Jemala’s Recipes”'],
 'MJNLP_Cy8i0':['Göwher Guwerne','Govher Guverne'],'hvr7PGY8Fv0':['Gülşat Petrosowa','Gulshat Petrosova'],'sI6geMHf0dE':['Ikbal Seýit Alauddin','Iqbal Said Alauddin'],'yWiNEMqtaEQ':['Anna Titowa','Anna Titova'],'ZTwAH3ljUbY':['Jemile Kerimowa','Jamila Kerimova'],'LSvF9N7UN9A':['Dawid Melkumow','David Melkumov'],'n7HyCb8PSPA':['Joanna Gudal','Joanna Goodale'],'2wmNVnD1_zk':['Olga Sidýukowa','Olga Sidyukova'],'utUrGKKVp7w':['Güljahan Mahmatkulowa','Guljahan Makhmatkulova'],'-VxQ-vY-4YU':['Jemal Baýramowa','Jemal Bayramova'],'EMp8jL4vAWU':['Irada-Mähri Ahmedowa','Irada-Makhri Akhmedova'],'0vBdu52qp6w':['Mähri Arrykowa','Makhri Arrykova'],'YC5wlCsXaik':['Mährijan Ilamanowa','Mekhriban Ilamanova'],'VRNufL1B0T4':['Roksana Saitowa','Roksana Saitova']};

const chron={
 tk:[['1997','Aşgabat','Ilkinji neşir. Žurnalistikadaky ýoluň başlangyjy','Otuz ýyla golaý mundan ozal Bahar öz adyny ilkinji gezek material astynda görýär.'],
  ['TDH','Aşgabat','Döwlet habarlar gullugy','TDH-da, soňra Tm Live-da iş: habarlar, reportažlar, podkast.'],
  ['2017','Aşgabat','Turkmenportalyň žurnalisti','Ýurduň iň uly habar portallarynyň birinde üç ýyl.'],
  ['2020','Aşgabat','Türkmenistanda ilkinji podkast','Bahar ýurtda ilkinji podkasty açýar we žurnalistikanyň täze formatlaryny ösdürýär.'],
  ['2021','Aşgabat','«Altyn asyr» gazeti we Orient','Tehnologiýalar we iş barada materiallar. Orient-iň wekili hökmünde şäher bäsleşiginiň emin agzasy.'],
  ['2022','Aşgabat','Öz kompaniýasy — «Rowaýatlar Dünýäsi»','«Rowaýatlar dünýäsi»: Bahar esaslandyryjy we direktor.'],
  ['2023','Aşgabat','Ýewropa Bileleşiginiň debatlarynyň eminlerinde','DIM-iň Halkara gatnaşyklary institutynda talyp debatlary. Eminlerde — ÝB-niň, UNFPA-nyň we USAID-iň wekilleri.'],
  ['2024','Aşgabat','ÝYLDYZ žurnalynyň döremegi','Zenanlar onlaýn žurnaly, YouTube kanaly we Telegram. Ilkinji wideo interwýular.'],
  ['2025','Daşkent','Žurnalyň bir ýyllygy. Daşary ýurda çykyş','ÝYLDYZ-yň ilkinji ýyllygy. SHARQ AYOLI gaznasynda telekeçi zenanlar bilen duşuşyk.'],
  ['2026','Aşgabat','Öz žurnalistika mekdebi','Rus öýünde ussatlyk sapaklary: hekaýalar, interwýu, tekstler, kameranyň öňünde iş.'],
  ['Häzir','Dünýä halklarynyň assambleýasy','Türkmenistanyň dünýä sahnasyndaky sesi','Birinji Bütindünýä assambleýasynda «Adamzada hyzmat edýän media» plenar bölüminiň çykyş edijisi. Merkezi Aziýanyň zenan žurnalistleriniň koalisiýasynyň sebit wekili.']],
 en:[['1997','Ashgabat','First publication. The start of a career in journalism','Almost thirty years ago, Bahar saw her byline in print for the first time.'],
  ['TDH','Ashgabat','State news agency','Worked at TDH, then at Tm Live: news, reports and a podcast.'],
  ['2017','Ashgabat','Journalist at Turkmenportal','Three years at one of the country’s largest news portals.'],
  ['2020','Ashgabat','Turkmenistan’s first podcast','Bahar launches the country’s first podcast and explores new formats of journalism.'],
  ['2021','Ashgabat','Golden Age newspaper and Orient','Articles on technology and business. Served on a city contest jury on behalf of Orient.'],
  ['2022','Ashgabat','Her own company — Rowaýatlar Dünýäsi','“World of Stories”, with Bahar as founder and director.'],
  ['2023','Ashgabat','On the jury of EU debates','Student debates at the Foreign Ministry’s Institute of International Relations, alongside EU, UNFPA and USAID representatives.'],
  ['2024','Ashgabat','ÝYLDYZ magazine is born','An online women’s magazine, a YouTube channel and Telegram. The first video interviews.'],
  ['2025','Tashkent','The magazine turns one. First steps abroad','ÝYLDYZ’s first anniversary. A meeting with women entrepreneurs at the SHARQ AYOLI Foundation.'],
  ['2026','Ashgabat','Her own journalism school','Master classes at the Russian House: stories, interviews, writing, working on camera.'],
  ['Today','Assembly of the Peoples of the World','Turkmenistan’s voice on the world stage','Speaker at the plenary session “Media in the service of humanity” at the First World Assembly. Regional representative of the Central Asian Coalition of Women Journalists.']]};

/* страницы журнала (14): функции получают помощники shot() и vbtn() из основного скрипта */
const pages={
 tk:(shot,vbtn)=>[
  {cover:1,h:`<div class="kick">Zenanlar žurnaly</div><img src="../img/logo-yyldyz.webp" alt="ÝYLDYZ" width="480" height="480"><div><div class="who">baş redaktor — Bahar Hojamuhammedowa</div><div class="kick" style="margin-top:.6rem">Aşgabat · 2024-den bäri</div></div>`},
  {h:`<div class="kick">Žurnal barada</div><h4>Ýyldyz — <em>ýyldyz</em> diýmek</h4><p>2024-nji ýylda Bahar Türkmenistanyň zenanlary barada onlaýn žurnal açdy: öz işini açýanlar, eşik döredýänler, çaga terbiýeleýänler, sport bilen meşgullanýanlar we syýahat edýänler barada.</p><p>Žurnalyň saýty, YouTube kanaly, Telegram, Instagram we TikTok sahypalary bar. Bahar interwýulary özi alyp barýar, reportaž düşürýär we tekst ýazýar.</p>`},
  {h:`<div class="kick">Mazmuny</div><h4>On <em>bölüm</em></h4><div class="rub"><span>Moda</span><span>Iş</span><span>Gözellik we saglyk</span><span>Maşgala</span><span>Syýahat</span><span>Sungat</span><span>Sport</span><span>Ekologiýa</span><span>Durmuş ýörelgesi</span><span>Reseptler</span></div>`},
  {h:`<div class="kick">Žurnal sanlarda</div><h4>Iki ýyl <em>efirde</em></h4><ul class="nums"><li><b>2024</b>ilkinji materialyň çykan ýyly</li><li><b>30+</b>YouTube-da wideo interwýu we reportaž</li><li><b>10</b>bölüm — modadan ekologiýa çenli</li><li><b>5</b>meýdança: saýt, YouTube, Telegram, Instagram, TikTok</li></ul>`},
  {h:`<div class="kick">Sanyň interwýusy</div>${shot('MJNLP_Cy8i0','Göwher Guwerne')}<h4>Göwher <em>Guwerne</em></h4><p>Işleri fransuz moda žurnallarynyň daşky sahypalaryna düşen türkmen dizaýneri. Söhbetdeşlik iki bölümde çykdy.</p>${vbtn('MJNLP_Cy8i0','Interwýuny görmek')}`},
  {h:`<div class="kick">«Moda» bölümi</div>${shot('eD-jWzCa_oY','Soyuno.va')}<h4>Moda <em>we stil</em></h4><p>Soyuno.va-nyň täze eşik kolleksiýasy — kanalyň iň meşhur wideolarynyň biri. ÝYLDYZ-yň gysga wideolarynda bolsa moda düşürilişleriniň sahna arkasy.</p>${vbtn('eD-jWzCa_oY','Görkezilişi görmek')}`},
  {h:`<div class="kick">«Iş» bölümi</div><h4>Iş guran <em>zenanlar</em></h4><ul><li><b>Gülşat Petrosowa</b>Lotta Business Group-yň baş direktory</li><li><b>Anna Titowa</b>«4 Tarap» logistika kompaniýasynyň direktory</li><li><b>Jemile Kerimowa</b>Iş nokady kowork merkezleriniň esaslandyryjysy</li><li><b>Jemal Baýramowa</b>üç işiň eýesi</li></ul>${vbtn('hvr7PGY8Fv0','Gülşat Petrosowa bilen interwýu')}`},
  {h:`<div class="kick">Bilermeniň pikiri</div>${shot('sI6geMHf0dE','Ikbal Seýit Alauddin')}<h4>Ýurist <em>bilen söhbet</em></h4><p>Žurnalyň myhmany — ýurist-bilermen Ikbal Seýit Alauddin. Uly söhbetdeşlik üç bölümde çykdy — bu ÝYLDYZ-yň iň uzyn interwýusy.</p>${vbtn('sI6geMHf0dE','Birinji bölümi görmek')}`},
  {h:`<div class="kick">Durmuş ýörelgesi</div><h4>Öý, pikir <em>we deňagramlylyk</em></h4><ul><li><b>Roksana Saitowa</b>Home Decor-yň eýesi</li><li><b>Güljahan Mahmatkulowa</b>iş zenany, kouç we neýrografika boýunça diplomly mugallym</li></ul>${vbtn('VRNufL1B0T4','Home Decor barada interwýu')}`},
  {h:`<div class="kick">Medeniýet we sport</div><h4>Saz, güýç <em>we häsiýet</em></h4><ul><li><b>Joanna Gudal</b>barokkodan bagşa çenli sazly syýahat</li><li><b>Pipeline Vocal Project</b>Aşgabatdaky amerikan wokal topary</li><li><b>Dawid Melkumow</b>Türkmenistanyň ýeke-täk strongmeni</li><li><b>Olga Sidýukowa</b>stol tennisi boýunça sport ussatlygyna dalaşgär</li></ul>`},
  {h:`<div class="kick">«Reseptler» bölümi</div>${shot('cZEyY8p6GFc','Jemalanyň reseptleri')}<h4>ÝYLDYZ-yň <em>aşhanasy</em></h4><p>«Jemalanyň reseptleri» — žurnalyň aşpezlik görkezilişi. Mundan başga-da Leýli Rowşanowanyň «Ýertudana jenneti».</p>${vbtn('cZEyY8p6GFc','Görkezilişi görmek')}`},
  {h:`<div class="kick">Reportažlar</div><h4>Bahar <em>wakalaryň merkezinde</em></h4><ul><li><b>Türkmenistanyň DIM-i</b>Ýewropa Bileleşigi bilen bilelikdäki maslahat</li><li><b>Işewür forum</b>«Türkmenistan — BAE»</li><li><b>Işewür forum</b>türkmen-rus, Türkmenistanyň SSE-sinde</li><li><b>Iş Nokady</b>«Arkaç» SM-de üçünji kowork merkeziniň açylyşy</li></ul>${vbtn('ahjRqWT3vY8','DIM-den reportaž')}`},
  {h:`<div class="kick">Wakalar</div><h4>Žurnalyň <em>ilkinji ýyly</em></h4><p>2025-nji ýylda ÝYLDYZ ilkinji ýyllygyny milli eşikleriň görkezilişi bilen baýramçylyk edip belledi.</p><p>Şol ýyl Bahar Daşkentdäki SHARQ AYOLI gaznasynda telekeçi zenanlar bilen duşuşdy we «Iş, konsalting, restoran» tegelek stolyny geçirdi.</p>${vbtn('hNBG0Aw8UkQ','Baýramçylykdan wideo')}`},
  {cover:1,h:`<div class="kick">ÝYLDYZ-y okaň</div><h4 style="margin:0">Öz işi bilen <em>nur saçýan zenanlar barada žurnal</em></h4><div class="links"><a href="https://www.youtube.com/@Yyldyzzenanlarzurnaly" target="_blank" rel="noopener">YouTube</a><a href="https://t.me/yyldyz_tm" target="_blank" rel="noopener">Telegram</a><a href="https://www.instagram.com/yyldyz_tm_/" target="_blank" rel="noopener">Instagram</a><a href="https://www.tiktok.com/@yldyz.tm" target="_blank" rel="noopener">TikTok</a></div>`}],
 en:(shot,vbtn)=>[
  {cover:1,h:`<div class="kick">Women’s magazine</div><img src="../img/logo-yyldyz.webp" alt="ÝYLDYZ" width="480" height="480"><div><div class="who">editor-in-chief — Bahar Hojamuhammedova</div><div class="kick" style="margin-top:.6rem">Ashgabat · since 2024</div></div>`},
  {h:`<div class="kick">About the magazine</div><h4>Ýyldyz means <em>“star”</em></h4><p>In 2024 Bahar launched an online magazine about the women of Turkmenistan: those who start businesses, design clothes, raise children, do sport and travel.</p><p>The magazine has a website, a YouTube channel, Telegram, Instagram and TikTok. Bahar hosts the interviews, shoots the reports and writes the texts herself.</p>`},
  {h:`<div class="kick">Contents</div><h4>Ten <em>sections</em></h4><div class="rub"><span>Fashion</span><span>Business</span><span>Beauty & health</span><span>Family</span><span>Travel</span><span>Art</span><span>Sport</span><span>Ecology</span><span>Lifestyle</span><span>Recipes</span></div>`},
  {h:`<div class="kick">The magazine in numbers</div><h4>Two years <em>on air</em></h4><ul class="nums"><li><b>2024</b>the year the first story came out</li><li><b>30+</b>video interviews and reports on YouTube</li><li><b>10</b>sections, from fashion to ecology</li><li><b>5</b>platforms: website, YouTube, Telegram, Instagram, TikTok</li></ul>`},
  {h:`<div class="kick">Cover interview</div>${shot('MJNLP_Cy8i0','Govher Guverne')}<h4>Govher <em>Guverne</em></h4><p>A Turkmen designer whose work made the covers of French fashion magazines. The conversation came out in two parts.</p>${vbtn('MJNLP_Cy8i0','Watch the interview')}`},
  {h:`<div class="kick">Fashion</div>${shot('eD-jWzCa_oY','Soyuno.va')}<h4>Fashion <em>and style</em></h4><p>Soyuno.va’s new clothing collection is one of the channel’s most popular videos. ÝYLDYZ’s short videos also take viewers behind the scenes of fashion shoots.</p>${vbtn('eD-jWzCa_oY','Watch the show')}`},
  {h:`<div class="kick">Business</div><h4>Women who <em>build businesses</em></h4><ul><li><b>Gulshat Petrosova</b>CEO of Lotta Business Group</li><li><b>Anna Titova</b>director of the logistics company “4 Tarap”</li><li><b>Jamila Kerimova</b>founder of Iş nokady coworking centres</li><li><b>Jemal Bayramova</b>owner of three businesses</li></ul>${vbtn('hvr7PGY8Fv0','Interview with Gulshat Petrosova')}`},
  {h:`<div class="kick">Expert opinion</div>${shot('sI6geMHf0dE','Iqbal Said Alauddin')}<h4>A conversation <em>with a lawyer</em></h4><p>The magazine’s guest is legal expert Iqbal Said Alauddin. The long conversation came out in three parts — the longest interview in ÝYLDYZ.</p>${vbtn('sI6geMHf0dE','Watch part one')}`},
  {h:`<div class="kick">Lifestyle</div><h4>Home, mind <em>and balance</em></h4><ul><li><b>Roksana Saitova</b>owner of Home Decor</li><li><b>Guljahan Makhmatkulova</b>businesswoman, coach and certified neurographics instructor</li></ul>${vbtn('VRNufL1B0T4','Interview about Home Decor')}`},
  {h:`<div class="kick">Culture & sport</div><h4>Music, strength <em>and character</em></h4><ul><li><b>Joanna Goodale</b>a musical journey from baroque to bakhshi</li><li><b>Pipeline Vocal Project</b>an American vocal group in Ashgabat</li><li><b>David Melkumov</b>Turkmenistan’s only strongman</li><li><b>Olga Sidyukova</b>Candidate Master of Sport in table tennis</li></ul>`},
  {h:`<div class="kick">Recipes</div>${shot('cZEyY8p6GFc','Jemala’s Recipes')}<h4>The ÝYLDYZ <em>kitchen</em></h4><p>“Jemala’s Recipes” is the magazine’s cooking show. Plus “Strawberry Paradise” by Leyli Rovshanova.</p>${vbtn('cZEyY8p6GFc','Watch the show')}`},
  {h:`<div class="kick">Reports</div><h4>Bahar <em>on the scene</em></h4><ul><li><b>Turkmenistan’s Foreign Ministry</b>a joint conference with the European Union</li><li><b>Business forum</b>“Turkmenistan — UAE”</li><li><b>Business forum</b>Turkmen-Russian, at the Chamber of Commerce</li><li><b>Iş Nokady</b>opening of the third coworking centre at Arkach mall</li></ul>${vbtn('ahjRqWT3vY8','Report from the Ministry')}`},
  {h:`<div class="kick">Events</div><h4>The magazine’s <em>first year</em></h4><p>In 2025 ÝYLDYZ celebrated its first anniversary with a show of national clothing.</p><p>That same year Bahar met women entrepreneurs at the SHARQ AYOLI Foundation in Tashkent and hosted a round table on business, consulting and restaurants.</p>${vbtn('hNBG0Aw8UkQ','Video from the celebration')}`},
  {cover:1,h:`<div class="kick">Read ÝYLDYZ</div><h4 style="margin:0">A magazine about women <em>who shine through their work</em></h4><div class="links"><a href="https://www.youtube.com/@Yyldyzzenanlarzurnaly" target="_blank" rel="noopener">YouTube</a><a href="https://t.me/yyldyz_tm" target="_blank" rel="noopener">Telegram</a><a href="https://www.instagram.com/yyldyz_tm_/" target="_blank" rel="noopener">Instagram</a><a href="https://www.tiktok.com/@yldyz.tm" target="_blank" rel="noopener">TikTok</a></div>`}]};

/* ---------- новые разделы: данные на трёх языках ---------- */
const L3=(ru,tk,en)=>({ru,tk,en});
const press=[
 {src:L3('Русский дом в Ашхабаде','Aşgabatdaky Rus öýi','Russian House in Ashgabat'),date:'06.09.2026',url:'https://t.me/asgabatrus/5708',
  h:L3('Старт школы журналистики','Žurnalistika mekdebiniň başlangyjy','The journalism school opens'),
  p:L3('О первом мастер-классе Бахар: два десятка слушателей, вместо часа — почти два.','Baharyň ilkinji ussatlyk sapagy barada: ýigrimi töweregi diňleýji, bir sagadyň ýerine iki sagada golaý.','About Bahar’s first master class: some twenty listeners, almost two hours instead of one.')},
 {src:L3('Русский дом в Ашхабаде','Aşgabatdaky Rus öýi','Russian House in Ashgabat'),date:'17.11.2026',url:'https://t.me/asgabatrus/6228',
  h:L3('Секреты уверенности в кадре','Kameranyň öňünde ynamyň syrlary','Secrets of confidence on camera'),
  p:L3('Занятие о работе перед камерой: семь правил, язык тела, дикция и стендап.','Kameranyň öňünde iş barada sapak: ýedi düzgün, beden dili, sözleýiş we stendap.','A class on working on camera: seven rules, body language, diction and stand-ups.')},
 {src:'EastWoman.uz',date:'10.09.2025',url:'http://eastwoman.uz/2025/09/10/sharq-ayoli-%D1%84%D0%BE%D0%BD%D0%B4%D0%B8-%D1%82%D1%83%D1%80%D0%BA%D0%BC%D0%B0%D0%BD%D0%B8%D1%81%D1%82%D0%BE%D0%BD%D0%BB%D0%B8%D0%BA-%D1%82%D0%B0%D0%B4%D0%B1%D0%B8%D1%80%D0%BA%D0%BE%D1%80-%D0%B0/',
  h:L3('Встреча в Фонде SHARQ AYOLI','SHARQ AYOLI gaznasynda duşuşyk','A meeting at the SHARQ AYOLI Foundation'),
  p:L3('Бахар — среди туркменских предпринимательниц на встрече в Ташкенте.','Bahar — Daşkentdäki duşuşykda türkmen telekeçi zenanlarynyň arasynda.','Bahar among Turkmen women entrepreneurs at a meeting in Tashkent.')},
 {src:'NoFake.kz',date:'04.12.2025',url:'https://nofake.kz/poddelyvayut-sayty-menyayut-kontekst-chto-media-tsentralnoy-azii-rasskazali-o-novykh-vidakh-dezinformatsii/',
  h:L3('Медиа Центральной Азии о дезинформации','Merkezi Aziýanyň mediasy dezinformasiýa barada','Central Asian media on disinformation'),
  p:L3('Материал о медиафоруме ЕС. Бахар — о стереотипах про женщин Туркменистана.','ÝB-niň media forumy barada material. Bahar — Türkmenistanyň zenanlary baradaky stereotipler hakda.','A piece on the EU media forum. Bahar on stereotypes about women in Turkmenistan.')},
 {src:'TürkmenGazet',date:'03.2023',url:'https://turkmengazet.com/debate-yarysy-gecirildi/',
  h:L3('Дебаты к 8 Марта','8-nji mart mynasybetli debatlar','Debates for International Women’s Day'),
  p:L3('Бахар — в жюри студенческих дебатов как представитель СМИ.','Bahar — talyp debatlarynyň eminlerinde KHBS-iň wekili hökmünde.','Bahar on the jury of student debates as a media representative.')},
 {src:'Marketing.uz',date:'',url:'https://marketing.uz/experts/international/hodzhamuhammedova-bahar.htm',
  h:L3('Международный эксперт','Halkara bilermen','International expert'),
  p:L3('Профиль Бахар на сайте Маркетинговой ассоциации Узбекистана.','Özbegistanyň marketing assosiasiýasynyň saýtynda Baharyň sahypasy.','Bahar’s profile on the Marketing Association of Uzbekistan website.')}];
const pubs=[
 {mast:L3('Золотой век','Altyn asyr','Golden Age'),date:'14.02.2021',url:'https://turkmenistan.gov.tm/ru/post/52402/turkmenskaya-kompaniya-akylly-tilsimat-oficialnyj-predstavitel-akademii-cisco',
  h:L3('Туркменская компания «Акыллы Тилсимат» — официальный представитель Академии Cisco','«Akylly Tilsimat» türkmen kompaniýasy — Cisco Akademiýasynyň resmi wekili','Turkmen company Akylly Tilsimat becomes an official Cisco Academy partner'),
  p:L3('Материал о технологиях и образовании для государственной газеты.','Döwlet gazeti üçin tehnologiýalar we bilim barada material.','A piece on technology and education for the state newspaper.')},
 {mast:L3('ÝYLDYZ','ÝYLDYZ','ÝYLDYZ'),date:'28.06.2024',url:'http://web.archive.org/web/20240715202543/https://star.com.tm/?p=5619',
  h:L3('В Ашхабаде состоялся Туркмено-российский деловой форум','Aşgabatda türkmen-rus işewür forumy geçirildi','Turkmen-Russian business forum held in Ashgabat'),
  p:L3('Репортаж с заседания в Торгово-промышленной палате Туркменистана.','Türkmenistanyň Söwda-senagat edarasyndaky mejlisden reportaž.','A report from the session at the Chamber of Commerce and Industry of Turkmenistan.')}];
const by=L3('Автор: Бахар Ходжамухаммедова','Awtor: Bahar Hojamuhammedowa','By Bahar Hojamuhammedova');
const read=L3('Читать →','Okamak →','Read →');
const coop=[
 {ic:'(01)',h:L3('Интервью','Interwýu','Interview'),p:L3('Видеоинтервью для журнала ÝYLDYZ с предпринимателями, экспертами и людьми культуры.','Telekeçiler, bilermenler we medeniýet işgärleri bilen ÝYLDYZ üçin wideo interwýu.','A video interview for ÝYLDYZ with entrepreneurs, experts and cultural figures.'),ex:L3('30+ интервью на канале','Kanalda 30+ interwýu','30+ interviews on the channel')},
 {ic:'(02)',h:L3('Репортаж с события','Wakadan reportaž','Event coverage'),p:L3('Съёмка и материал о форуме, открытии, показе или конференции.','Forum, açylyş, görkeziliş ýa-da maslahat barada düşüriliş we material.','Filming and a written story about a forum, opening, show or conference.'),ex:L3('Форумы, МИД, открытия, показы мод','Forumlar, DIM, açylyşlar, moda görkezilişleri','Forums, ministry events, openings, fashion shows')},
 {ic:'(03)',h:L3('Тренинги и мастер-классы','Treningler we ussatlyk sapaklary','Trainings & master classes'),p:L3('Журналистика, работа с информацией, интервью, медиаграмотность, соцсети и работа перед камерой.','Žurnalistika, maglumat bilen iş, interwýu, media sowatlylygy, sosial ulgamlar we kameranyň öňünde iş.','Journalism, working with information, interviewing, media literacy, social media and working on camera.'),ex:L3('Школа в Русском доме, 2026','Rus öýündäki mekdep, 2026','School at the Russian House, 2026')},
 {ic:'(04)',h:L3('Жюри и эксперт','Emin we bilermen','Jury & expert'),p:L3('Работа в жюри конкурсов и дебатов, экспертное мнение.','Bäsleşikleriň we debatlaryň eminlerinde iş, bilermen pikiri.','Serving on contest and debate juries and providing expert commentary.'),ex:L3('Дебаты ЕС, 2023','ÝB debatlary, 2023','EU debates, 2023')},
 {ic:'(05)',h:L3('Спикер','Çykyş ediji','Speaker'),p:L3('Выступления о медиа, женской повестке, женском предпринимательстве и личном бренде.','Media, zenanlaryň meseleleri, zenan telekeçiligi we şahsy brend barada çykyşlar.','Talks on media, women’s issues, women’s entrepreneurship and personal branding.'),ex:L3('Первая Всемирная ассамблея · SHARQ AYOLI, Ташкент','Birinji Bütindünýä assambleýasy · SHARQ AYOLI, Daşkent','First World Assembly · SHARQ AYOLI, Tashkent')},
 {ic:'(06)',h:L3('Партнёрство с ÝYLDYZ','ÝYLDYZ bilen hyzmatdaşlyk','Partnering with ÝYLDYZ'),p:L3('Совместные проекты с журналом: рубрики, съёмки, события.','Žurnal bilen bilelikdäki taslamalar: bölümler, düşürilişler, wakalar.','Joint projects with the magazine: sections, shoots, events.'),ex:L3('Условия — по запросу','Şertler — haýyş boýunça','Terms on request')}];
const bio={
 s:L3('Бахар Ходжамухаммедова — журналист в третьем поколении из Ашхабада, основатель и главный редактор женского медиапроекта ÝYLDYZ. В профессии с 1997 года.',
      'Bahar Hojamuhammedowa — aşgabatly üçünji nesil žurnalist, ÝYLDYZ zenanlar media taslamasynyň esaslandyryjysy we baş redaktory. 1997-nji ýyldan bäri hünärde.',
      'Bahar Hojamuhammedova is a third-generation journalist from Ashgabat, founder and editor-in-chief of the ÝYLDYZ women’s media project. She has worked in journalism since 1997.'),
 m:L3('Бахар Ходжамухаммедова — журналист в третьем поколении из Ашхабада, в профессии с 1997 года. Работала в государственном агентстве ТДХ и на портале Turkmenportal, в 2020 году запустила первый в Туркменистане подкаст. В 2024 году основала женский медиапроект ÝYLDYZ. Региональный представитель Центральноазиатской коалиции женщин-журналистов, ведёт школу журналистики в Русском доме в Ашхабаде.',
      'Bahar Hojamuhammedowa — aşgabatly üçünji nesil žurnalist, 1997-nji ýyldan bäri hünärde. TDH döwlet gullugynda we Turkmenportalda işledi, 2020-nji ýylda Türkmenistanda ilkinji podkasty açdy. 2024-nji ýylda ÝYLDYZ zenanlar media taslamasyny esaslandyrdy. Merkezi Aziýanyň zenan žurnalistleriniň koalisiýasynyň sebit wekili, Aşgabatdaky Rus öýünde žurnalistika mekdebini alyp barýar.',
      'Bahar Hojamuhammedova is a third-generation journalist from Ashgabat who has worked in the profession since 1997. She worked at the state news agency TDH and at Turkmenportal, and in 2020 launched Turkmenistan’s first podcast. In 2024 she founded the ÝYLDYZ women’s media project. She is regional representative of the Central Asian Coalition of Women Journalists and runs a journalism school at the Russian House in Ashgabat.'),
 l:L3('Бахар Ходжамухаммедова — журналист в третьем поколении (журналистами были её дедушка и родители), в профессии с 1997 года. Окончила Туркменский национальный институт мировых языков имени Азади.\n\nРаботала в государственном информационном агентстве ТДХ, на Tm Live и в Turkmenportal, писала для газеты «Золотой век», была редактором Maslahat Media. В 2020 году запустила первый в Туркменистане подкаст, в 2022 году основала компанию «Rowaýatlar Dünýäsi».\n\nВ 2024 году создала ÝYLDYZ — женскую медиаплатформу с интервью и историями женщин: об их профессиональном пути, предпринимательстве и творчестве. На канале — более 30 видеоинтервью и репортажей. Проводит тренинги и мастер-классы по журналистике, интервью и медиаграмотности; с 2026 года ведёт школу журналистики в Русском доме в Ашхабаде.\n\nРегиональный представитель Центральноазиатской коалиции женщин-журналистов, член Ассамблеи народов мира и Торгово-промышленной палаты Туркменистана, амбассадор международной премии «Бренд года» и Маркетинговой ассоциации Узбекистана, партнёр WAAW Art Community, медиапартнёр туристической компании «Owadan Dünýä Syýahat». Выступала спикером пленарной секции «Медиа в служении человечеству» на Первой Всемирной ассамблее. Мать четверых детей и бабушка троих внуков.',
      'Bahar Hojamuhammedowa — üçünji nesil žurnalist (onuň atasy we ene-atasy hem žurnalist bolupdyr), 1997-nji ýyldan bäri hünärde. Döwletmämmet Azady adyndaky Türkmen milli dünýä dilleri institutyny tamamlady.\n\nTDH döwlet habarlar gullugynda, Tm Live-da we Turkmenportalda işledi, «Altyn asyr» gazeti üçin ýazdy, Maslahat Media-nyň redaktory boldy. 2020-nji ýylda Türkmenistanda ilkinji podkasty açdy, 2022-nji ýylda «Rowaýatlar Dünýäsi» kompaniýasyny esaslandyrdy.\n\n2024-nji ýylda ÝYLDYZ — zenanlaryň hünär ýoly, telekeçiligi we döredijiligi barada interwýular we hekaýalar bilen zenanlar media platformasyny döretdi. Kanalda 30-dan gowrak wideo interwýu we reportaž bar. Žurnalistika, interwýu we media sowatlylygy boýunça treningler we ussatlyk sapaklaryny geçirýär; 2026-njy ýyldan bäri Aşgabatdaky Rus öýünde žurnalistika mekdebini alyp barýar.\n\nMerkezi Aziýanyň zenan žurnalistleriniň koalisiýasynyň sebit wekili, Dünýä halklarynyň assambleýasynyň we Türkmenistanyň Söwda-senagat edarasynyň agzasy, «Ýylyň brendi» halkara baýragynyň we Özbegistanyň marketing assosiasiýasynyň ilçisi, WAAW Art Community-niň hyzmatdaşy, «Owadan Dünýä Syýahat» syýahatçylyk kompaniýasynyň media hyzmatdaşy. Birinji Bütindünýä assambleýasynda «Adamzada hyzmat edýän media» plenar bölüminde çykyş etdi. Dört çaganyň ejesi we üç agtygyň mamasy.',
      'Bahar Hojamuhammedova is a third-generation journalist (her grandfather and parents were journalists) who has worked in the profession since 1997. She graduated from the Azadi Turkmen National Institute of World Languages.\n\nShe worked at the state news agency TDH, at Tm Live and Turkmenportal, wrote for the Golden Age newspaper and was an editor at Maslahat Media. In 2020 she launched Turkmenistan’s first podcast, and in 2022 she founded the company Rowaýatlar Dünýäsi.\n\nIn 2024 she created ÝYLDYZ, a women’s media platform with interviews and stories about women’s careers, entrepreneurship and creativity. Its channel has more than 30 video interviews and reports. She gives trainings and master classes on journalism, interviewing and media literacy, and since 2026 has run a journalism school at the Russian House in Ashgabat.\n\nShe is regional representative of the Central Asian Coalition of Women Journalists, a member of the Assembly of the Peoples of the World and of the Chamber of Commerce and Industry of Turkmenistan, an ambassador of the international “Brand of the Year” award and of the Marketing Association of Uzbekistan, a partner of WAAW Art Community and a media partner of the travel company Owadan Dünýä Syýahat. She spoke at the plenary session “Media in the service of humanity” at the First World Assembly. She is a mother of four and a grandmother of three.')};
const shorts=[
 {id:'DL6MxUJTGEM',k:L3('Dragon Oil','Dragon Oil','Dragon Oil'),t:L3('Интервью на конференции','Maslahatda interwýu','Interview at a conference')},
 {id:'dhqJf-vGlm0',k:L3('Мода','Moda','Fashion'),t:L3('Интервью с моделью в национальном платье','Milli köýnekli model bilen interwýu','Interview with a model in national dress')},
 {id:'1rY3oLFOnJQ',k:L3('Бэкстейдж','Sahna arkasy','Backstage'),t:L3('Как снимается интервью','Interwýu nähili düşürilýär','How an interview is filmed')},
 {id:'CxnUSeX_OC8',k:L3('Dragon Oil','Dragon Oil','Dragon Oil'),t:L3('Разговоры в кулуарах','Arakesmedäki söhbetler','Conversations on the sidelines')},
 {id:'Uax8nbq81YI',k:L3('Мода и искусство','Moda we sungat','Fashion & art'),t:L3('Стиль и живопись','Stil we surat sungaty','Style and painting')},
 {id:'iESXlWaom6I',k:L3('Dragon Oil','Dragon Oil','Dragon Oil'),t:L3('За кофе с гостями форума','Forumyň myhmanlary bilen kofe başynda','Coffee with forum guests')}];


/* ---------- читалка: пересказ материалов своими словами (полные тексты изданий не копируем) ---------- */
const pressBody=[
 L3('Русский дом в Ашхабаде запустил цикл мастер-классов по журналистике, и первую лекцию — «Как находить интересные истории» — провела Бахар.\n\nОколо двадцати слушателей узнали, с чего начать путь журналиста или блогера в Туркменистане. Встреча была рассчитана на час, а продлилась почти два.\n\nЦикл особенно полезен тем, кто собирается поступать в российские вузы на направления «Журналистика» и «PR».',
    'Aşgabatdaky Rus öýi žurnalistika boýunça ussatlyk sapaklarynyň tapgyryny başlady we ilkinji leksiýany — «Gyzykly hekaýalary nädip tapmaly» — Bahar geçirdi.\n\nÝigrimi töweregi diňleýji Türkmenistanda žurnalistiň ýa-da blogeriň ýoluny nämeden başlamalydygyny öwrendi. Duşuşyk bir sagada meýilleşdirilipdi, ýöne iki sagada golaý dowam etdi.\n\nTapgyr Russiýanyň ýokary okuw mekdepleriniň «Žurnalistika» we «PR» ugurlaryna okuwa girjeklere aýratyn peýdaly.',
    'The Russian House in Ashgabat launched a series of journalism master classes, and Bahar gave the first lecture, “How to find interesting stories”.\n\nAbout twenty listeners learned how to start out as a journalist or blogger in Turkmenistan. The session was planned for an hour but ran for almost two.\n\nThe series is especially useful for those applying to Russian universities in journalism and PR.'),
 L3('Очередное занятие школы журналистики было посвящено работе перед камерой.\n\nПод руководством Бахар участники разобрали семь правил уверенности в кадре: как справляться с волнением, следить за языком тела и осанкой, держать зрительный контакт с объективом, говорить чётко и в спокойном темпе.\n\nОтдельно поговорили о формате стендапа — когда журналист рассказывает о событии прямо в кадре.',
    'Žurnalistika mekdebiniň nobatdaky sapagy kameranyň öňünde işlemäge bagyşlandy.\n\nBaharyň ýolbaşçylygynda gatnaşyjylar kadrda ynamly bolmagyň ýedi düzgünini öwrendiler: tolgunmany nädip dolandyrmaly, beden diline we duruşa üns bermeli, obýektiw bilen göz aragatnaşygyny saklamaly, aýdyň we asuda depginde gürlemeli.\n\nAýratyn hem stendap formaty — žurnalistiň waka barada göni kadrda gürrüň bermegi barada gürleşildi.',
    'Another class at the journalism school focused on working on camera.\n\nLed by Bahar, participants went through seven rules for confidence on screen: handling nerves, watching body language and posture, keeping eye contact with the lens, and speaking clearly at a calm pace.\n\nThey also covered the stand-up format, where the journalist tells the story directly to camera.'),
 L3('9 сентября 2025 года в офисе Фонда SHARQ AYOLI в Ташкенте прошла встреча с предпринимательницами из Туркменистана.\n\nБахар представляли как журналиста, директора компании «Rowaýatlar Dünýäsi» и основателя сайта ÝYLDYZ. Во встрече участвовала и Женнет Сабитова — региональный директор арт-проекта «Звёзды тюркского мира».\n\nГоворили о сотрудничестве в развитии электронной коммерции и о проведении международных выставок.',
    '2025-nji ýylyň 9-njy sentýabrynda Daşkentdäki SHARQ AYOLI gaznasynyň ofisinde Türkmenistandan gelen telekeçi zenanlar bilen duşuşyk boldy.\n\nBahar žurnalist, «Rowaýatlar Dünýäsi» kompaniýasynyň direktory we ÝYLDYZ saýtynyň esaslandyryjysy hökmünde tanyşdyryldy. Duşuşyga «Türki dünýäsiniň ýyldyzlary» sungat taslamasynyň sebit direktory Jennet Sabitowa hem gatnaşdy.\n\nElektron söwdany ösdürmekde hyzmatdaşlyk we halkara sergileri geçirmek barada gürrüň edildi.',
    'On 9 September 2025 the SHARQ AYOLI Foundation office in Tashkent hosted a meeting with women entrepreneurs from Turkmenistan.\n\nBahar was introduced as a journalist, director of the company Rowaýatlar Dünýäsi and founder of the ÝYLDYZ website. Jennet Sabitova, regional director of the art project “Stars of the Turkic World”, also took part.\n\nThey discussed cooperation in developing e-commerce and holding international exhibitions.'),
 L3('Материал о том, как медиа Центральной Азии сталкиваются с дезинформацией — от поддельных сайтов до вырванных из контекста новостей.\n\nБахар, главный редактор женского онлайн-издания ÝYLDYZ, рассказывает, что её больше всего огорчают стереотипы о женщинах Туркменистана: например, будто все они носят платки и не водят машину.\n\nПо её словам, в обществе сочетаются и традиции, и современные взгляды, и каждая женщина сама выбирает свой образ жизни. А подобные заблуждения — типичная дезинформация.',
    'Merkezi Aziýanyň mediasynyň dezinformasiýa — galp saýtlardan başlap, kontekstden aýrylan habarlara çenli — nähili duşýandygy barada material.\n\nÝYLDYZ zenanlar onlaýn neşiriniň baş redaktory Bahar Türkmenistanyň zenanlary baradaky stereotipleriň özüni has-da gynandyrýandygyny aýdýar: meselem, olaryň hemmesi ýaglyk daňynýar we ulag sürmeýär diýen pikir.\n\nOnuň sözlerine görä, jemgyýetde däp-dessurlar hem, häzirki zaman garaýyşlar hem utgaşýar we her bir zenan öz durmuş ýoluny özi saýlaýar. Şeýle ýalňyş düşünjeler bolsa adaty dezinformasiýadyr.',
    'A piece on how Central Asian media face disinformation, from fake websites to news taken out of context.\n\nBahar, editor-in-chief of the women’s online outlet ÝYLDYZ, says what upsets her most are stereotypes about women in Turkmenistan — for example, that they all wear headscarves and do not drive.\n\nIn her words, society combines tradition and modern views, and every woman chooses her own way of life. Such misconceptions are typical disinformation.'),
 L3('3 марта 2023 года, накануне Международного женского дня, в Институте международных отношений МИД Туркменистана прошли студенческие дебаты, которые организовало представительство Европейского союза.\n\nВ жюри вошли представители ЕС, UNFPA, USAID и СМИ. Бахар оценивала выступления как журналист и представитель прессы.\n\nГостями дебатов были послы Турции и Италии.',
    '2023-nji ýylyň 3-nji martynda, Halkara zenanlar gününiň öňüsyrasynda, Türkmenistanyň DIM-iniň Halkara gatnaşyklary institutynda Ýewropa Bileleşiginiň wekilhanasy tarapyndan guralan talyp debatlary geçirildi.\n\nEminleriň düzümine ÝB-niň, UNFPA-nyň, USAID-iň we KHBS-iň wekilleri girdi. Bahar çykyşlara žurnalist we metbugatyň wekili hökmünde baha berdi.\n\nDebatlaryň myhmanlary Türkiýäniň we Italiýanyň ilçileri boldy.',
    'On 3 March 2023, on the eve of International Women’s Day, student debates organised by the EU Delegation took place at the Institute of International Relations of Turkmenistan’s Foreign Ministry.\n\nThe jury included representatives of the EU, UNFPA, USAID and the media. Bahar judged the speeches as a journalist and press representative.\n\nThe ambassadors of Turkey and Italy attended as guests.'),
 L3('Бахар входит в список международных экспертов Маркетинговой ассоциации Узбекистана.\n\nВ её профиле она представлена как журналист, предприниматель, основатель и директор сайта ÝYLDYZ, член общественного объединения «Достижения молодых Туркменистана», Торгово-промышленной палаты Туркменистана и Ассамблеи народов мира.',
    'Bahar Özbegistanyň marketing assosiasiýasynyň halkara bilermenleriniň sanawyna girýär.\n\nOnuň sahypasynda ol žurnalist, telekeçi, ÝYLDYZ saýtynyň esaslandyryjysy we direktory, «Türkmenistanyň ýaşlarynyň üstünlikleri» jemgyýetçilik birleşiginiň, Türkmenistanyň Söwda-senagat edarasynyň we Dünýä halklarynyň assambleýasynyň agzasy hökmünde görkezilýär.',
    'Bahar is listed among the international experts of the Marketing Association of Uzbekistan.\n\nHer profile presents her as a journalist, entrepreneur, founder and director of the ÝYLDYZ website, and a member of the public association “Achievements of Young Turkmenistan”, the Chamber of Commerce and Industry of Turkmenistan and the Assembly of the Peoples of the World.')];
const pressTg=['asgabatrus/5708','asgabatrus/6228',null,null,null,null];
/* фото к материалам лежат на самом сайте: Telegram в Туркменистане заблокирован, встраивать пост нельзя */
const pressPhotos=[['5708_0','5708_1','5708_2','5708_3'],['6228_3','6228_4','6228_0','6228_9'],null,null,null,null];

const pubsBody=[
 L3('Статья о том, как туркменская компания «Акыллы Тилсимат» стала официальным представителем Сетевой академии Cisco — международной образовательной программы для IT-специалистов, которая работает в 180 странах.\n\nБахар рассказывает, чему учат в академии — сетям передачи данных, кибербезопасности, программированию, системному администрированию — и как устроено обучение: онлайн-курсы сочетаются с занятиями у сертифицированных преподавателей и большим количеством практики.\n\nОтдельно — о самой компании: она разрабатывает IT-решения, бизнес-стратегии и проводит маркетинговые исследования, а своей целью называет рост IT-грамотности в Туркменистане и поддержку новых идей.',
    '«Akylly Tilsimat» türkmen kompaniýasynyň 180 ýurtda işleýän IT hünärmenleri üçin halkara bilim maksatnamasy — Cisco Tor akademiýasynyň resmi wekili bolşy barada makala.\n\nBahar akademiýada näme öwredilýändigi — maglumat geçiriş torlary, kiberhowpsuzlyk, programmirleme, ulgam administrirlemesi — we okuwyň nähili guralandygy barada gürrüň berýär: onlaýn kurslar sertifikatly mugallymlaryň sapaklary we köp amaly iş bilen utgaşdyrylýar.\n\nAýratyn hem kompaniýanyň özi barada: ol IT çözgütlerini, iş strategiýalaryny işläp düzýär, marketing barlaglaryny geçirýär we öz maksadyny Türkmenistanda IT sowatlylygyny ýokarlandyrmak hem-de täze pikirleri goldamak diýip atlandyrýar.',
    'An article on how the Turkmen company Akylly Tilsimat became an official partner of the Cisco Networking Academy, an international education programme for IT specialists running in 180 countries.\n\nBahar explains what the academy teaches — networking, cybersecurity, programming, system administration — and how training works: online courses combined with classes led by certified instructors and lots of hands-on practice.\n\nThe piece also describes the company itself: it develops IT solutions and business strategies and does market research, and names its goal as raising IT literacy in Turkmenistan and supporting new ideas.'),
 L3('Репортаж о совместном заседании туркмено-российского делового совета в Торгово-промышленной палате Туркменистана.\n\nВ Ашхабад приехала делегация компаний из Ульяновска: производители мебели и сантехники, нанокрасок, деталей для двигателей грузовиков и продуктов питания, а также оператор речных и железнодорожных терминалов.\n\nРуководитель делегации Руслан Гайнетдинов назвал две цели визита: наладить поставки по «восточному коридору» Средняя Волга — Каспий — Персидский залив и вывести продукцию ульяновских производителей на рынок Туркменистана, в том числе через дилерские центры.',
    'Türkmenistanyň Söwda-senagat edarasynda türkmen-rus işewür geňeşiniň bilelikdäki mejlisi barada reportaž.\n\nAşgabada Ulýanowskiden kompaniýalaryň wekiliýeti geldi: mebel we sanitar enjamlaryny, nanoboýaglary, ýük ulaglarynyň hereketlendirijileri üçin şaýlary we azyk önümlerini öndürijiler, şeýle hem derýa we demir ýol terminallarynyň operatory.\n\nWekiliýetiň ýolbaşçysy Ruslan Gaýnetdinow saparyň iki maksadyny aýtdy: Orta Wolga — Hazar — Pars aýlagy «gündogar geçelgesi» boýunça üpjünçiligi ýola goýmak we Ulýanowsk önümlerini, şol sanda diler merkezleri arkaly, Türkmenistanyň bazaryna çykarmak.',
    'A report from a joint session of the Turkmen-Russian business council at the Chamber of Commerce and Industry of Turkmenistan.\n\nA delegation of companies from Ulyanovsk came to Ashgabat: makers of furniture and bathroom fittings, nano-paints, truck engine parts and food, plus a river and rail terminal operator.\n\nDelegation head Ruslan Gainetdinov named two goals of the visit: to set up supplies along the “eastern corridor” Middle Volga — Caspian — Persian Gulf, and to bring Ulyanovsk products to the Turkmen market, including through dealer centres.')];

const reader=L3({kicker:'Кратко о материале',note:'Пересказ редакции сайта. Полный текст — в источнике.',orig:'Открыть оригинал',tgnote:'Фото из публикации',close:'Закрыть'},
 {kicker:'Material barada gysgaça',note:'Saýtyň redaksiýasynyň gysgaça beýany. Doly tekst — çeşmede.',orig:'Asyl nusgany açmak',tgnote:'Neşirden suratlar',close:'Ýapmak'},
 {kicker:'In brief',note:'Summary by the site’s editors. Full text at the source.',orig:'Open the original',tgnote:'Photos from the post',close:'Close'});
const pubsNote=L3('Пересказ статьи. Полный текст — по ссылке на оригинал.','Makalanyň gysgaça beýany. Doly tekst — asyl nusga salgysynda.','Summary of the article. Full text via the link to the original.');

/* ---------- бегущая строка ---------- */
const ticker=L3(
 ['Бахар Ходжамухаммедова — журналист в третьем поколении','В профессии с 1997 года','2020 — первый подкаст в Туркменистане','ÝYLDYZ — 30+ видеоинтервью и репортажей','Региональный представитель Центральноазиатской коалиции женщин-журналистов','Спикер Первой Всемирной ассамблеи','Школа журналистики в Русском доме в Ашхабаде'],
 ['Bahar Hojamuhammedowa — üçünji nesil žurnalist','1997-nji ýyldan bäri hünärde','2020 — Türkmenistanda ilkinji podkast','ÝYLDYZ — 30+ wideo interwýu we reportaž','Merkezi Aziýanyň zenan žurnalistleriniň koalisiýasynyň sebit wekili','Birinji Bütindünýä assambleýasynyň çykyş edijisi','Aşgabatdaky Rus öýünde žurnalistika mekdebi'],
 ['Bahar Hojamuhammedova — a third-generation journalist','In journalism since 1997','2020 — Turkmenistan’s first podcast','ÝYLDYZ — 30+ video interviews and reports','Regional representative of the Central Asian Coalition of Women Journalists','Speaker at the First World Assembly','Journalism school at the Russian House in Ashgabat']);
const tickerLabel=L3('СРОЧНО','GYSSAGLY','BREAKING');

/* ---------- пресс-кит: дополнения ---------- */
const kit={
 nameH:L3('Как писать имя','Ady nädip ýazmaly','How to spell the name'),
 names:[['RU','Бахар Ходжамухаммедова'],['TK','Bahar Hojamuhammedowa'],['EN','Bahar Hojamuhammedova']],
 topicsH:L3('Темы для выступлений','Çykyşlar üçin temalar','Speaking topics'),
 topics:L3(['Женщины в медиа Центральной Азии','Искусство интервью: как разговорить любого собеседника','Медиаграмотность и стереотипы','Личный бренд журналиста','Подкасты и новые форматы журналистики','Женское предпринимательство в историях ÝYLDYZ'],
   ['Merkezi Aziýanyň mediasynda zenanlar','Interwýu sungaty: islendik söhbetdeşi nädip gürletmeli','Media sowatlylygy we stereotipler','Žurnalistiň şahsy brendi','Podkastlar we žurnalistikanyň täze formatlary','ÝYLDYZ-yň hekaýalarynda zenan telekeçiligi'],
   ['Women in Central Asian media','The art of the interview: getting anyone to talk','Media literacy and stereotypes','A journalist’s personal brand','Podcasts and new formats of journalism','Women’s entrepreneurship in ÝYLDYZ stories']),
 quotesH:L3('Цитаты для публикаций','Neşirler üçin sitatalar','Quotes for publication'),
 photosH:L3('Фото и логотип','Suratlar we nyşan','Photos and logo'),
 photoSchool:L3('Фото с мастер-класса','Ussatlyk sapagyndan surat','Master class photo'),
 vcard:L3('Сохранить контакт в телефон','Kontakty telefonda saklamak','Save contact to phone'),
 vtitle:L3('Журналист, главный редактор ÝYLDYZ','Žurnalist, ÝYLDYZ-yň baş redaktory','Journalist, editor-in-chief of ÝYLDYZ')};
const shortsPlay=L3('Смотреть','Görmek','Play');

const kitQuotes=L3(
 ['«Я верю, что у каждого человека есть своя история, достойная того, чтобы быть услышанной».','«Доброта не имеет национальности, сострадание не знает границ».','«За каждым именем стоит целый мир».'],
 ['«Her bir adamyň diňlenilmäge mynasyp öz hekaýasy bar diýip ynanýaryn».','«Ýagşylygyň milleti ýok, rehimdarlyk serhet tanamaýar».','«Her bir adyň aňyrsynda tutuş bir dünýä bar».'],
 ['“I believe that every person has a story worth being heard.”','“Kindness has no nationality, compassion knows no borders.”','“Behind every name there is a whole world.”']);
const title=L3('Бахар Ходжамухаммедова — в эфире','Bahar Hojamuhammedowa — efirde','Bahar Hojamuhammedova — on air');
window.I18N={lang,title,kitQuotes,pressBody,pressTg,pressPhotos,pubsBody,reader,pubsNote,ticker,tickerLabel,kit,shortsPlay,dict,ui,typer,tag,vd,vtitle,chron,pages,press,pubs,by,read,coop,bio,shorts,
 t:o=>o&&typeof o==='object'&&'ru' in o?(o[lang]||o.ru):o,
 apply(root=document){if(lang==='ru')return;const D=dict[lang];
   root.querySelectorAll('body *').forEach(el=>{if(el.closest('script,style,svg,canvas'))return;const k=el.innerHTML.trim();if(k&&D[k]!==undefined)el.innerHTML=D[k]})}};
})();

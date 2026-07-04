import React, { useState } from "react";
import logo from "./assets/bexheti-logo-clean.jpg";
import tireServiceImage from "./assets/services/tire-service.jpg";
import tireSellingImage from "./assets/services/tire-selling.jpg";
import rimSellingImage from "./assets/services/rim-selling.jpg";
import balancingImage from "./assets/services/wheel-balancing.jpg";
import alignmentImage from "./assets/services/wheel-alignment.jpg";
import washImage from "./assets/services/car-wash.jpg";
import falkenLogo from "./assets/brands/falken.jpg";
import firestoneLogo from "./assets/brands/firestone.jpg";
import bridgestoneLogo from "./assets/brands/bridgestone.jpg";
import dunlopLogo from "./assets/brands/dunlop.jpg";
import nexenLogo from "./assets/brands/nexen.jpg";
import hankookLogo from "./assets/brands/hankook.jpg";

const LANGUAGES = [
  { code: "en", label: "EN" },
  { code: "sq", label: "AL" },
  { code: "mk", label: "MK" }
];

const SERVICE_KEYS = ["tireService", "tireSelling", "rimSelling", "balancing", "alignment", "wash"];

const SERVICE_IMAGES = {
  tireService: tireServiceImage,
  tireSelling: tireSellingImage,
  rimSelling: rimSellingImage,
  balancing: balancingImage,
  alignment: alignmentImage,
  wash: washImage
};

const BRANDS = [
  { name: "Falken", logo: falkenLogo },
  { name: "Firestone", logo: firestoneLogo },
  { name: "Bridgestone", logo: bridgestoneLogo },
  { name: "Dunlop", logo: dunlopLogo },
  { name: "Nexen", logo: nexenLogo },
  { name: "Hankook", logo: hankookLogo }
];

const TEXT = {
  en: {
    nav: ["Services", "Tires & rims", "Story", "Contact"],
    call: "Call now",
    contactUs: "Contact us",
    eyebrow: "Founded in Tetovo, 1998",
    heroTitle: "Tires. Rims. Alignment. Built sharp.",
    heroCopy:
      "Bexheti Kompani sells tires and rims, services and repairs tires, balances wheels, aligns vehicles, and washes cars and engines with the discipline of a family company built on Swiss workshop experience.",
    sendMessage: "Send a message",
    findTires: "Find tires",
    stats: [
      ["1998", "registered in Tetovo"],
      ["15 yrs", "Swiss experience"],
      ["6+", "tire and rim services"]
    ],
    quickTitle: "Need tires, rims, or repair?",
    quickText:
      "Contact Bexheti Kompani for tire selling, rim selling, vulcanizer service, wheel balancing, wheel alignment, tire sizes, availability, repair, or wash services.",
    whatsappShop: "WhatsApp the shop",
    sendEmail: "Send email",
    openContact: "Open contact form",
    servicesTitle: "Workshop services with a motorsport edge.",
    servicesCopy:
      "The site now centers the actual shop offering: tire service, tire selling, rim selling, wheel balancing, wheel alignment, repair, and wash work.",
    services: {
      tireService: ["Tire service", "Vulcanizer work, tire fitting, replacement, inspection, repair, and pressure checks for daily and heavy-use vehicles."],
      tireSelling: ["Tire selling", "New and semi-used tires for all seasons, passenger cars, trucks, tractors, and massive-use vehicles."],
      rimSelling: ["Rim selling", "Rims and alloy wheels connected to the wheel catalogs referenced by the original Bexheti Kompani website."],
      balancing: ["Wheel balancing", "Balancing for smoother driving, reduced steering vibration, better comfort, and longer tire life."],
      alignment: ["Wheel alignment", "Alignment service for straighter tracking, better handling, and more even tire wear."],
      wash: ["Car and engine wash", "Car wash and engine wash with special reagents for a clean, maintained vehicle."]
    },
    finderTitle: "Choose by vehicle, season, or budget.",
    finderCopy: "A quick front-end concept for browsing the tire and rim paths customers ask about most.",
    tireFinder: "Tire finder",
    tireFinderCopy: "Filter the most common product directions before calling, emailing, or messaging on WhatsApp.",
    filters: ["All", "All season", "Comfort", "Performance", "Heavy use", "Work"],
    tireRows: [
      ["195/65 R15", "City and family cars", "All season"],
      ["205/55 R16", "Daily driving", "Comfort"],
      ["225/45 R17", "Sport automobiles", "Performance"],
      ["235/65 R16C", "Commercial vehicles", "Heavy use"],
      ["Truck and tractor", "Work vehicles", "Work"]
    ],
    products: [
      ["New tires", "All-season and seasonal tires from known global tire makers, including Falken lines listed on the original site."],
      ["Semi-used tires", "Budget-friendly inspected tires for drivers who want dependable value."],
      ["Rims and alloy wheels", "Rim selling and alloy wheel options connected to Brock, Barracuda, Azev, Asa, and Corniche catalogs."]
    ],
    brandsTitle: "Real tire-brand logos from the old website.",
    brandsCopy: "These are the actual logo image files used by the original Bexheti Kompani website. Wheel catalog names remain listed in the rim section.",
    storyTitle: "A family company with workshop roots.",
    storyCopy: "The old website's facts are preserved, rewritten clearly, and placed inside a stronger modern story.",
    foundersTitle: "Besim and Bunjamin Bexheti",
    foundersP1:
      "Bexheti Kompani was founded by brothers Besim and Bunjamin Bexheti after 15 years of work in Zofingen, Switzerland, where they gained experience at H&G Koser AG.",
    foundersP2:
      "The company began in 1998 with small capacity and two employees, then grew through machinery, service quality, and cooperation with local and foreign tire companies.",
    milestonesTitle: "Milestones",
    milestones: [
      ["1998", "Registered on October 23 in Tetovo, Ilindenska Street."],
      ["2000", "Early capacity grew from 1,000 euros to 5,000 euros."],
      ["Today", "New tires, semi-used tires, tire selling, rim selling, vulcanizer service, wheel balancing, wheel alignment, repair, washing, and European-standard work."]
    ],
    featuresTitle: "Useful features, not filler.",
    featuresCopy: "The interface is built around the actions a real tire-shop customer needs.",
    features: [
      ["Direct contact flow", "Customers write one message and send it by email or WhatsApp from the same form."],
      ["Service-first design", "The page immediately explains tire selling, rim selling, balancing, alignment, and vulcanizer work."],
      ["Mobile action bar", "Sticky call and WhatsApp buttons keep contact close on phone screens."]
    ],
    contactTitle: "Ilindenska Street, 1200 Tetovo",
    contactCopy:
      "Call the shop directly or send a message to ask about tire selling, rim selling, balancing, alignment, availability, prices, and service times.",
    formTitle: "Contact the shop",
    formCopy: "Write your question once, then send it directly by email or WhatsApp.",
    fields: ["Name", "Phone or WhatsApp", "Email", "Topic", "Message"],
    placeholders: ["Your name", "+389 ...", "you@example.com", "Write tire size, rim size, balancing issue, alignment issue, preferred brand, or service question"],
    topics: ["Tire service", "Price request", "New tires", "Semi-used tires", "Tire selling", "Rim selling", "Wheel balancing", "Wheel alignment", "Tire repair", "Car wash or engine wash"],
    directContacts: "Direct contacts: +389 (0)44 332 108, +389 (0)70 240 460, info@bexhetikompani.com.mk.",
    footer: "Tire selling, rim selling, tire service, balancing, alignment, repair, wash.",
    defaultMessage: "Hello Bexheti Kompani, I would like to ask about tire selling, rim selling, tire service, wheel balancing, or wheel alignment."
  },
  sq: {
    nav: ["Sherbimet", "Goma & fellne", "Historia", "Kontakt"],
    call: "Telefono",
    contactUs: "Na kontaktoni",
    eyebrow: "Themeluar në Tetovë, 1998",
    heroTitle: "Goma. Fellne. Centrim. Me stil.",
    heroCopy:
      "Bexheti Kompani shet goma dhe fellne, bën servis dhe riparim gomash, centrim, nivelizim, lavazh makinash dhe larje motori, me përvojë pune nga Zvicra.",
    sendMessage: "Dergo mesazh",
    findTires: "Gjej goma",
    stats: [
      ["1998", "regjistruar në Tetovë"],
      ["15 vite", "përvojë në Zvicër"],
      ["6+", "shërbime për goma dhe fellne"]
    ],
    quickTitle: "Ju duhen goma, fellne apo riparim?",
    quickText:
      "Kontaktoni Bexheti Kompani për shitje gomash, shitje fellnesh, vullkanizer, centrim, nivelizim, madhësi gomash, disponueshmëri, riparim ose lavazh.",
    whatsappShop: "WhatsApp",
    sendEmail: "Dergo email",
    openContact: "Hap formen",
    servicesTitle: "Shërbime punëtorije me karakter sportiv",
    servicesCopy:
      "Faqja tani vendos në qendër shërbimet reale: servis gomash, shitje gomash, shitje fellnesh, centrim, nivelizim, riparim dhe lavazh.",
    services: {
      tireService: ["Servis gomash", "Vullkanizer, montim, zëvendësim, kontroll, riparim dhe kontroll presioni për vetura dhe automjete pune."],
      tireSelling: ["Shitje gomash", "Goma të reja dhe gjysmë të përdorura për të gjitha sezonet, vetura, kamionë, traktorë dhe përdorim të rëndë."],
      rimSelling: ["Shitje fellnesh", "Fellne dhe rrota alumini të lidhura me katalogët e vjetër të Bexheti Kompani."],
      balancing: ["Centrim rrotash", "Balancim për vozitje më të qetë, më pak dridhje dhe jetë më të gjatë të gomave."],
      alignment: ["Nivelizim rrotash", "Nivelizim për drejtim më të saktë, kontroll më të mirë dhe harxhim më të barabartë të gomave."],
      wash: ["Lavazh dhe larje motori", "Lavazh makinash dhe larje motori me reagjentë specialë për automjet të mirëmbajtur."]
    },
    finderTitle: "Zgjidhni sipas automjetit, sezonit ose buxhetit.",
    finderCopy: "Koncept i shpejtë për rrugën që klientët ndjekin kur kërkojnë goma dhe fellne.",
    tireFinder: "Gjetes gomash",
    tireFinderCopy: "Filtro drejtimet kryesore para telefonatës, emailit ose WhatsApp-it.",
    filters: ["Të gjitha", "Gjithë sezoni", "Komfort", "Performance", "Përdorim i rëndë", "Punë"],
    tireRows: [
      ["195/65 R15", "Vetura qyteti dhe familjare", "Gjithë sezoni"],
      ["205/55 R16", "Vozitje e përditshme", "Komfort"],
      ["225/45 R17", "Vetura sportive", "Performance"],
      ["235/65 R16C", "Automjete komerciale", "Përdorim i rëndë"],
      ["Kamion dhe traktor", "Automjete pune", "Punë"]
    ],
    products: [
      ["Goma të reja", "Goma sezonale dhe për të gjitha sezonet nga prodhues të njohur, duke përfshirë linjat Falken nga faqja e vjetër."],
      ["Goma gjysmë të përdorura", "Goma të kontrolluara për klientët që kërkojnë vlerë dhe çmim më të mirë."],
      ["Fellne dhe rrota alumini", "Shitje fellnesh dhe opsione me Brock, Barracuda, Azev, Asa dhe Corniche."]
    ],
    brandsTitle: "Logo reale të brendeve të gomave nga faqja e vjetër.",
    brandsCopy: "Këto janë imazhet reale të logove nga faqja origjinale e Bexheti Kompani. Emrat e katalogëve të fellneve mbeten në seksionin e fellneve.",
    storyTitle: "Kompani familjare me rrënjë punëtorie.",
    storyCopy: "Informacionet nga faqja e vjetër janë ruajtur dhe rishkruar më qartë.",
    foundersTitle: "Besim dhe Bunjamin Bexheti",
    foundersP1:
      "Bexheti Kompani u themelua nga vëllezërit Besim dhe Bunjamin Bexheti pas 15 vite pune në Zofingen, Zvicër, ku fituan përvojë në H&G Koser AG.",
    foundersP2:
      "Kompania filloi në vitin 1998 me kapacitet të vogël dhe dy punëtorë, pastaj u rrit me makineri, cilësi shërbimi dhe bashkëpunim me kompani vendore e të huaja të gomave.",
    milestonesTitle: "Momente kryesore",
    milestones: [
      ["1998", "Regjistruar më 23 Tetor në Tetovë, Rruga Ilindenska."],
      ["2000", "Kapaciteti fillestar u rrit nga 1,000 euro në 5,000 euro."],
      ["Sot", "Goma të reja, gjysmë të përdorura, shitje gomash, shitje fellnesh, vullkanizer, centrim, nivelizim, riparim, lavazh dhe standarde evropiane."]
    ],
    featuresTitle: "Funksione të dobishme, jo mbushje.",
    featuresCopy: "Interfejsi është ndërtuar rreth veprimeve që i duhen klientit të një servisi gomash.",
    features: [
      ["Kontakt direkt", "Klienti shkruan një mesazh dhe e dërgon me email ose WhatsApp."],
      ["Dizajn për shërbime", "Faqja shpjegon menjëherë shitjen e gomave, fellneve, centrimin, nivelizimin dhe vullkanizerin."],
      ["Butona për telefon", "Call dhe WhatsApp qëndrojnë gjithmonë afër në ekranet mobile."]
    ],
    contactTitle: "Rruga Ilindenska, 1200 Tetove",
    contactCopy: "Telefononi ose dërgoni mesazh për shitje gomash, fellne, centrim, nivelizim, çmime dhe termine.",
    formTitle: "Kontaktoni servisin",
    formCopy: "Shkruani pyetjen një herë, pastaj dërgojeni me email ose WhatsApp.",
    fields: ["Emri", "Telefon ose WhatsApp", "Email", "Tema", "Mesazhi"],
    placeholders: ["Emri juaj", "+389 ...", "ju@example.com", "Shkruani madhësinë e gomave, fellneve, problem centrimi/nivelizimi, brend ose pyetje shërbimi"],
    topics: ["Servis gomash", "Kërkesë çmimi", "Goma të reja", "Goma gjysmë të përdorura", "Shitje gomash", "Shitje fellnesh", "Centrim", "Nivelizim", "Riparim gomash", "Lavazh ose larje motori"],
    directContacts: "Kontakt direkt: +389 (0)44 332 108, +389 (0)70 240 460, info@bexhetikompani.com.mk.",
    footer: "Shitje gomash, shitje fellnesh, servis gomash, centrim, nivelizim, riparim, lavazh.",
    defaultMessage: "Përshëndetje Bexheti Kompani, dua të pyes për shitje gomash, shitje fellnesh, servis gomash, centrim ose nivelizim."
  },
  mk: {
    nav: ["Услуги", "Гуми и бандажи", "Историја", "Контакт"],
    call: "Јави се",
    contactUs: "Контакт",
    eyebrow: "Основана во Тетово, 1998",
    heroTitle: "Гуми. Бандажи. Реглажа. Остaр стил.",
    heroCopy:
      "Беџети Компани продава гуми и бандажи, сервисира и поправа гуми, балансира тркала, прави реглажа, мие автомобили и мотори со искуство стекнато во швајцарска работилница.",
    sendMessage: "Испрати порака",
    findTires: "Најди гуми",
    stats: [
      ["1998", "регистрирана во Тетово"],
      ["15 год.", "искуство во Швајцарија"],
      ["6+", "услуги за гуми и бандажи"]
    ],
    quickTitle: "Ви требаат гуми, бандажи или поправка?",
    quickText:
      "Контактирајте ја Беџети Компани за продажба на гуми, продажба на бандажи, вулканизер, балансирање, реглажа, димензии, достапност, поправка или перење.",
    whatsappShop: "WhatsApp",
    sendEmail: "Испрати email",
    openContact: "Отвори форма",
    servicesTitle: "Работилнички услуги со спортски карактер.",
    servicesCopy:
      "Страницата сега ги става во фокус реалните услуги: сервис на гуми, продажба на гуми, продажба на бандажи, балансирање, реглажа, поправка и перење.",
    services: {
      tireService: ["Сервис на гуми", "Вулканизер, монтажа, замена, проверка, поправка и притисок за патнички и работни возила."],
      tireSelling: ["Продажба на гуми", "Нови и полуупотребувани гуми за сите сезони, автомобили, камиони, трактори и тешка употреба."],
      rimSelling: ["Продажба на бандажи", "Бандажи и алуминиумски тркала поврзани со каталозите од старата веб-страница."],
      balancing: ["Балансирање", "Балансирање за помирно возење, помалку вибрации и подолг живот на гумите."],
      alignment: ["Реглажа", "Реглажа за поправо движење, подобро управување и рамномерно трошење на гумите."],
      wash: ["Перење автомобил и мотор", "Перење автомобил и мотор со специјални средства за добро одржувано возило."]
    },
    finderTitle: "Изберете според возило, сезона или буџет.",
    finderCopy: "Брз концепт за најчестите прашања околу гуми и бандажи.",
    tireFinder: "Пронаоѓач на гуми",
    tireFinderCopy: "Филтрирајте пред да се јавите, пишете email или WhatsApp.",
    filters: ["Сите", "Сите сезони", "Комфорт", "Перформанс", "Тешка употреба", "Работа"],
    tireRows: [
      ["195/65 R15", "Градски и семејни автомобили", "Сите сезони"],
      ["205/55 R16", "Секојдневно возење", "Комфорт"],
      ["225/45 R17", "Спортски автомобили", "Перформанс"],
      ["235/65 R16C", "Комерцијални возила", "Тешка употреба"],
      ["Камион и трактор", "Работни возила", "Работа"]
    ],
    products: [
      ["Нови гуми", "Сезонски и гуми за сите сезони од познати производители, вклучувајќи Falken линии од старата страница."],
      ["Полуупотребувани гуми", "Проверени гуми за клиенти кои бараат добра вредност."],
      ["Бандажи и алуминиумски тркала", "Продажба на бандажи и опции со Brock, Barracuda, Azev, Asa и Corniche."]
    ],
    brandsTitle: "Реални логоа за гуми од старата страница.",
    brandsCopy: "Ова се вистинските лого слики од оригиналната страница на Беџети Компани. Имињата за бандажи остануваат во делот за бандажи.",
    storyTitle: "Семејна компанија со работилнички корени.",
    storyCopy: "Фактите од старата страница се зачувани и појасно напишани.",
    foundersTitle: "Бесим и Буњамин Беџети",
    foundersP1:
      "Беџети Компани е основана од браќата Бесим и Буњамин Беџети по 15 години работа во Зофинген, Швајцарија, каде стекнале искуство во H&G Koser AG.",
    foundersP2:
      "Компанијата започнала во 1998 година со мал капацитет и двајца вработени, а потоа растела преку машини, квалитет на услуга и соработка со домашни и странски компании за гуми.",
    milestonesTitle: "Клучни моменти",
    milestones: [
      ["1998", "Регистрирана на 23 октомври во Тетово, улица Илинденска."],
      ["2000", "Почетниот капацитет пораснал од 1,000 евра на 5,000 евра."],
      ["Денес", "Нови гуми, полуупотребувани гуми, продажба на гуми, продажба на бандажи, вулканизер, балансирање, реглажа, поправка, перење и европски стандарди."]
    ],
    featuresTitle: "Корисни функции, без празен простор.",
    featuresCopy: "Интерфејсот е изграден околу тоа што му треба на вистински клиент.",
    features: [
      ["Директен контакт", "Клиентите пишуваат една порака и ја испраќаат преку email или WhatsApp."],
      ["Дизајн според услуги", "Страницата веднаш објаснува продажба на гуми, бандажи, балансирање, реглажа и вулканизер."],
      ["Мобилни копчиња", "Call и WhatsApp се секогаш блиску на телефон."]
    ],
    contactTitle: "Улица Илинденска, 1200 Тетово",
    contactCopy: "Јавете се или испратете порака за продажба на гуми, бандажи, балансирање, реглажа, цени и термини.",
    formTitle: "Контактирајте ја работилницата",
    formCopy: "Напишете едно прашање и испратете го преку email или WhatsApp.",
    fields: ["Име", "Телефон или WhatsApp", "Email", "Тема", "Порака"],
    placeholders: ["Вашето име", "+389 ...", "you@example.com", "Напишете димензија на гума, бандаж, проблем со балансирање/реглажа, бренд или прашање"],
    topics: ["Сервис на гуми", "Барање цена", "Нови гуми", "Полуупотребувани гуми", "Продажба на гуми", "Продажба на бандажи", "Балансирање", "Реглажа", "Поправка на гуми", "Перење автомобил или мотор"],
    directContacts: "Директен контакт: +389 (0)44 332 108, +389 (0)70 240 460, info@bexhetikompani.com.mk.",
    footer: "Продажба на гуми, продажба на бандажи, сервис на гуми, балансирање, реглажа, поправка, перење.",
    defaultMessage: "Здраво Беџети Компани, сакам да прашам за продажба на гуми, продажба на бандажи, сервис на гуми, балансирање или реглажа."
  }
};

function App() {
  const [language, setLanguage] = useState("sq");
  const [menuOpen, setMenuOpen] = useState(false);
  const [tireFilter, setTireFilter] = useState(0);
  const [contactForm, setContactForm] = useState({
    name: "",
    phone: "",
    email: "",
    topic: TEXT.sq.topics[0],
    message: ""
  });

  const t = TEXT[language];
  const filteredTires =
    tireFilter === 0 ? t.tireRows : t.tireRows.filter((item) => item[2] === t.filters[tireFilter]);

  function changeLanguage(code) {
    const next = TEXT[code];
    setLanguage(code);
    setTireFilter(0);
    setContactForm((current) => ({
      ...current,
      topic: next.topics[0]
    }));
  }

  function updateContactForm(event) {
    setContactForm({ ...contactForm, [event.target.name]: event.target.value });
  }

  function scrollToContact() {
    document.getElementById("contact").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <main className="site-shell">
      <nav className={`nav ${menuOpen ? "open" : ""}`}>
        <div className="nav-inner">
          <a className="brand" href="#top" aria-label="Bexheti Kompani home">
            <img className="brand-logo" src={logo} alt="Bexheti Kompani" />
          </a>
          <div className="nav-links" onClick={() => setMenuOpen(false)}>
            <a href="#services">{t.nav[0]}</a>
            <a href="#tires">{t.nav[1]}</a>
            <a href="#story">{t.nav[2]}</a>
            <a href="#contact">{t.nav[3]}</a>
          </div>
          <div className="language-switcher" aria-label="Language switcher">
            {LANGUAGES.map((item) => (
              <button
                className={language === item.code ? "active" : ""}
                key={item.code}
                type="button"
                onClick={() => changeLanguage(item.code)}
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="nav-actions">
            <a className="secondary-button" href="tel:+38944332108">{t.call}</a>
            <button className="primary-button" type="button" onClick={scrollToContact}>{t.contactUs}</button>
            <button className="icon-button" type="button" aria-label="Toggle menu" onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? "X" : "Menu"}
            </button>
          </div>
        </div>
      </nav>

      <header className="hero" id="top">
        <div className="hero-track" aria-hidden="true"></div>
        <div className="section-inner hero-grid">
          <section>
            <p className="eyebrow">{t.eyebrow}</p>
            <h1>{t.heroTitle}</h1>
            <p className="hero-copy">{t.heroCopy}</p>
            <div className="hero-actions">
              <button className="primary-button" type="button" onClick={scrollToContact}>{t.sendMessage}</button>
              <a className="secondary-button" href="#tires">{t.findTires}</a>
            </div>
            <div className="hero-stats" aria-label="Company highlights">
              {t.stats.map((item) => (
                <div className="stat" key={item[1]}>
                  <strong>{item[0]}</strong>
                  <span>{item[1]}</span>
                </div>
              ))}
            </div>
          </section>

          <QuickContactPanel t={t} scrollToContact={scrollToContact} />
        </div>
      </header>

      <section className="section services-section" id="services">
        <div className="section-inner">
          <div className="section-heading">
            <h2>{t.servicesTitle}</h2>
            <p>{t.servicesCopy}</p>
          </div>
          <div className="services-grid">
            {SERVICE_KEYS.map((key) => (
              <article className={`service-card service-${key}`} key={key}>
                <div
                  className="service-photo"
                  style={{ "--service-image": `url(${SERVICE_IMAGES[key]})` }}
                  aria-hidden="true"
                >
                  <span>{t.services[key][0]}</span>
                </div>
                <div className="service-content">
                  <h3>{t.services[key][0]}</h3>
                  <p>{t.services[key][1]}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section light" id="tires">
        <div className="section-inner">
          <div className="section-heading">
            <h2>{t.finderTitle}</h2>
            <p>{t.finderCopy}</p>
          </div>
          <div className="finder-layout">
            <div className="finder-panel">
              <h3>{t.tireFinder}</h3>
              <p>{t.tireFinderCopy}</p>
              <div className="filter-row" role="group" aria-label="Filter tire types">
                {t.filters.map((filter, index) => (
                  <button
                    className={`filter-button ${tireFilter === index ? "active" : ""}`}
                    type="button"
                    key={filter}
                    onClick={() => setTireFilter(index)}
                  >
                    {filter}
                  </button>
                ))}
              </div>
            </div>
            <div className="finder-panel">
              {filteredTires.map((item) => (
                <div className="tire-result" key={item[0]}>
                  <span className="tire-wheel" aria-hidden="true"></span>
                  <span>
                    <strong>{item[0]}</strong>
                    <span>{item[1]}</span>
                  </span>
                  <span className="badge">{item[2]}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="products-grid">
            {t.products.map((item) => (
              <article className="product-card" key={item[0]}>
                <h3>{item[0]}</h3>
                <p>{item[1]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section brand-section">
        <div className="section-inner">
          <div className="section-heading">
            <h2>{t.brandsTitle}</h2>
            <p>{t.brandsCopy}</p>
          </div>
          <div className="brand-strip">
            {BRANDS.map((brand) => (
              <div className="brand-pill" key={brand.name}>
                <img className="brand-real-logo" src={brand.logo} alt={`${brand.name} logo`} loading="lazy" />
                <span>{brand.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section light" id="story">
        <div className="section-inner">
          <div className="section-heading">
            <h2>{t.storyTitle}</h2>
            <p>{t.storyCopy}</p>
          </div>
          <div className="story-grid">
            <article className="story-panel">
              <h3>{t.foundersTitle}</h3>
              <p>{t.foundersP1}</p>
              <p>{t.foundersP2}</p>
            </article>
            <article className="story-panel">
              <h3>{t.milestonesTitle}</h3>
              <div className="timeline">
                {t.milestones.map((item) => (
                  <div className="timeline-item" key={item[0]}>
                    <strong>{item[0]}</strong>
                    <span>{item[1]}</span>
                  </div>
                ))}
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="section feature-section">
        <div className="section-inner">
          <div className="section-heading">
            <h2>{t.featuresTitle}</h2>
            <p>{t.featuresCopy}</p>
          </div>
          <div className="reviews-grid">
            {t.features.map((item) => (
              <article className="review-card" key={item[0]}>
                <div className="stars">5/5</div>
                <h3>{item[0]}</h3>
                <p>{item[1]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section contact-section" id="contact">
        <div className="section-inner contact-grid">
          <article className="contact-panel">
            <p className="eyebrow">{t.nav[3]}</p>
            <h2>{t.contactTitle}</h2>
            <p>{t.contactCopy}</p>
            <ul className="contact-list">
              <li><span>Telephone</span><a href="tel:+38944332108">+389 (0)44 332 108</a></li>
              <li><span>Fax</span><span>+389 (0)44 350 999</span></li>
              <li><span>Mobile</span><a href="tel:+38970240460">+389 (0)70 240 460</a></li>
              <li><span>Mobile</span><a href="tel:+38971240460">+389 (0)71 240 460</a></li>
              <li><span>Email</span><a href="mailto:info@bexhetikompani.com.mk">info@bexhetikompani.com.mk</a></li>
            </ul>
          </article>
          <ContactFormCard form={contactForm} updateForm={updateContactForm} t={t} />
        </div>
      </section>

      <footer className="footer">
        <div className="footer-inner">
          <span>Bexheti Kompani.</span>
          <span>{t.footer}</span>
        </div>
      </footer>

      <div className="mobile-actions">
        <a className="secondary-button" href="tel:+38944332108">{t.call}</a>
        <a className="primary-button" href="https://wa.me/38970240460" target="_blank" rel="noreferrer">WhatsApp</a>
      </div>
    </main>
  );
}

function ContactFormCard({ form, updateForm, t }) {
  const messageLines = [
    `Name: ${form.name || "-"}`,
    `Phone: ${form.phone || "-"}`,
    `Email: ${form.email || "-"}`,
    `Topic: ${form.topic}`,
    "",
    form.message || t.defaultMessage
  ];
  const body = encodeURIComponent(messageLines.join("\n"));
  const subject = encodeURIComponent(`Website contact: ${form.topic}`);
  const emailHref = `mailto:info@bexhetikompani.com.mk?subject=${subject}&body=${body}`;
  const whatsappHref = `https://wa.me/38970240460?text=${body}`;

  return (
    <aside className="contact-form-card">
      <h2>{t.formTitle}</h2>
      <p>{t.formCopy}</p>
      <form className="form-grid">
        <div className="field">
          <label htmlFor="name">{t.fields[0]}</label>
          <input id="name" name="name" value={form.name} onChange={updateForm} placeholder={t.placeholders[0]} />
        </div>
        <div className="field">
          <label htmlFor="phone">{t.fields[1]}</label>
          <input id="phone" name="phone" value={form.phone} onChange={updateForm} placeholder={t.placeholders[1]} />
        </div>
        <div className="field">
          <label htmlFor="email">{t.fields[2]}</label>
          <input id="email" name="email" type="email" value={form.email} onChange={updateForm} placeholder={t.placeholders[2]} />
        </div>
        <div className="field">
          <label htmlFor="topic">{t.fields[3]}</label>
          <select id="topic" name="topic" value={form.topic} onChange={updateForm}>
            {t.topics.map((topic) => <option key={topic}>{topic}</option>)}
          </select>
        </div>
        <div className="field">
          <label htmlFor="message">{t.fields[4]}</label>
          <textarea id="message" name="message" value={form.message} onChange={updateForm} placeholder={t.placeholders[3]} />
        </div>
        <div className="contact-send-row">
          <a className="primary-button" href={emailHref}>{t.sendEmail}</a>
          <a className="secondary-button" href={whatsappHref} target="_blank" rel="noreferrer">WhatsApp</a>
        </div>
      </form>
      <div className="contact-summary">{t.directContacts}</div>
    </aside>
  );
}

function QuickContactPanel({ t, scrollToContact }) {
  return (
    <aside className="contact-form-card quick-panel">
      <img className="quick-logo" src={logo} alt="Bexheti Kompani" />
      <h2>{t.quickTitle}</h2>
      <p>{t.quickText}</p>
      <div className="form-grid">
        <a className="primary-button" href="https://wa.me/38970240460" target="_blank" rel="noreferrer">{t.whatsappShop}</a>
        <a className="secondary-button" href="mailto:info@bexhetikompani.com.mk">{t.sendEmail}</a>
        <a className="secondary-button" href="tel:+38944332108">{t.call}: +389 (0)44 332 108</a>
        <button className="secondary-button" type="button" onClick={scrollToContact}>{t.openContact}</button>
      </div>
      <div className="contact-summary">Ilindenska Street, 1200 Tetovo.</div>
    </aside>
  );
}

export default App;

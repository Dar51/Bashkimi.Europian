const navButtons = document.querySelectorAll(".nav-btn");
const pages = document.querySelectorAll(".page");

navButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const target = button.dataset.target;
    navButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");
    pages.forEach((page) => page.classList.remove("active-page"));
    document.getElementById(target).classList.add("active-page");
  });
});

const countryData = {
  Austria: {
    title: "Austria",
    capital: "Vjena",
    text: "Austria është pjesë e BE-së që nga viti 1995 dhe njihet për stabilitetin e saj ekonomik dhe cilësinë e jetesës."
  },
  Belgjika: {
    title: "Belgjika",
    capital: "Brukseli",
    text: "Belgjika është vend themelues dhe luan rol qendror sepse shumë institucione të BE-së ndodhen në Bruksel.",
    institutions: [
      {
        name: "Parlamenti Europian",
        centers: [
          "Bruksel (Belgjikë): Vendi i komiteteve parlamentare dhe takimeve shtesë."
        ]
      },
      {
        name: "Komisioni Europian",
        centers: ["Bruksel (Belgjikë): Selia kryesore e Komisionit Europian."]
      },
      {
        name: "Këshilli Europian",
        centers: ["Bruksel (Belgjikë): Selia ku mblidhen udhëheqësit e BE-së (summit-et)."]
      },
      {
        name: "Këshilli i Bashkimit Europian",
        centers: ["Bruksel (Belgjikë): Selia kryesore ku zhvillohen takimet ministrore dhe miratohen vendime."]
      }
    ]
  },
  Bullgaria: {
    title: "Bullgaria",
    capital: "Sofja",
    text: "Bullgaria u anëtarësua në vitin 2007 dhe ka rëndësi të veçantë për lidhjen e BE-së me rajonin e Ballkanit."
  },
  Kroacia: {
    title: "Kroacia",
    capital: "Zagrebi",
    text: "Kroacia është anëtarja më e re e BE-së dhe është bërë pjesë aktive e politikave rajonale dhe turistike europiane."
  },
  Qipro: {
    title: "Qipro",
    capital: "Nikozia",
    text: "Qipro iu bashkua BE-së në vitin 2004 dhe ka rëndësi strategjike për Mesdheun Lindor."
  },
  Çekia: {
    title: "Çekia",
    capital: "Praga",
    text: "Çekia është një ekonomi e fortë industriale dhe një partner i rëndësishëm në Europen Qendrore."
  },
  Danimarka: {
    title: "Danimarka",
    capital: "Kopenhaga",
    text: "Danimarka është pjesë e BE-së që nga viti 1973 dhe njihet për standard të lartë jetese dhe institucione të forta."
  },
  Estonia: {
    title: "Estonia",
    capital: "Talini",
    text: "Estonia është ndër vendet më të digjitalizuara në Europe dhe një shembull i modernizimit të shpejtë."
  },
  Finlanda: {
    title: "Finlanda",
    capital: "Helsinki",
    text: "Finlanda njihet për arsim cilësor, inovacion dhe politika të forta sociale e mjedisore."
  },
  Franca: {
    title: "Franca",
    capital: "Parisi",
    text: "Franca është vend themelues dhe një nga shtyllat kryesore të politikës dhe ekonomisë së BE-së.",
    institutions: [
      {
        name: "Parlamenti Europian",
        centers: ["Strasburg (Francë): Selia zyrtare, ku mbahen seancat plenare."]
      }
    ]
  },
  Gjermania: {
    title: "Gjermania",
    capital: "Berlini",
    text: "Gjermania është ekonomia më e madhe e BE-së dhe ka peshë të madhe në vendimmarrjen europiane.",
    institutions: [
      {
        name: "Banka Qendrore Europiane (BQE)",
        centers: ["Frankfurt (Gjermani): Selia e Bankës Qendrore Europiane, përgjegjëse për politikën monetare të eurozonës."]
      }
    ]
  },
  Greqia: {
    title: "Greqia",
    capital: "Athina",
    text: "Greqia është anëtare që nga viti 1981 dhe ka rëndësi historike e strategjike për Mesdheun."
  },
  Hungaria: {
    title: "Hungaria",
    capital: "Budapesti",
    text: "Hungaria është pjesë e BE-së që nga viti 2004 dhe ndodhet në një pikë të rëndësishme lidhëse në Europen Qendrore."
  },
  Irlanda: {
    title: "Irlanda",
    capital: "Dublini",
    text: "Irlanda është anëtare prej vitit 1973 dhe ka zhvilluar shumë ekonominë e saj falë tregut të përbashkët."
  },
  Italia: {
    title: "Italia",
    capital: "Roma",
    text: "Italia është vend themelues i BE-së dhe një nga shtetet me ndikim të madh historik e kulturor në Europe."
  },
  Letonia: {
    title: "Letonia",
    capital: "Riga",
    text: "Letonia është pjesë e BE-së që nga viti 2004 dhe kontribuon në bashkëpunimin rajonal të vendeve baltike."
  },
  Lituania: {
    title: "Lituania",
    capital: "Vilniusi",
    text: "Lituania është aktive në çështjet e sigurisë dhe energjisë, sidomos në krahun lindor të BE-së."
  },
  Luksemburgu: {
    title: "Luksemburgu",
    capital: "Luksemburgu",
    text: "Luksemburgu është vend themelues i BE-së dhe një qendër e rëndësishme financiare.",
    institutions: [
      {
        name: "Parlamenti Europian",
        centers: ["Luksemburg: Selia e Sekretariatit të Përgjithshëm."]
      },
      {
        name: "Gjykata e Drejtësisë e Bashkimit Europian (GJDBE/CJEU)",
        centers: ["Luksemburg: Selia e gjykatës që siguron zbatimin e ligjit të BE-së."]
      },
      {
        name: "Gjykata Europiane e Auditimit",
        centers: ["Luksemburg: Selia e institucionit që kontrollon shpenzimet dhe financat e BE-së."]
      },
      {
        name: "Banka Europiane e Investimeve (BEI/EIB)",
        centers: ["Luksemburg: Selia e bankës së BE-së që financon projekte zhvillimi."]
      }
    ]
  },
  Malta: {
    title: "Malta",
    capital: "Valeta",
    text: "Malta iu bashkua BE-së në vitin 2004 dhe ka rol të rëndësishëm në Mesdhe."
  },
  Holanda: {
    title: "Holanda",
    capital: "Amsterdami",
    text: "Holanda është vend themelues i BE-së dhe njihet për tregti të zhvilluar, inovacion dhe ekonomi të hapur."
  },
  Polonia: {
    title: "Polonia",
    capital: "Varshava",
    text: "Polonia është një nga vendet më të mëdha të BE-së dhe ka rol të rëndësishëm në Europen Qendrore."
  },
  Portugalia: {
    title: "Portugalia",
    capital: "Lisbona",
    text: "Portugalia është anëtare që nga viti 1986 dhe ka përfituar shumë nga zhvillimi i infrastrukturës dhe turizmit."
  },
  Rumania: {
    title: "Rumania",
    capital: "Bukureshti",
    text: "Rumania u anëtarësua në vitin 2007 dhe po forcon vazhdimisht bashkëpunimin ekonomik me vendet e BE-së."
  },
  Sllovakia: {
    title: "Sllovakia",
    capital: "Bratislava",
    text: "Sllovakia është pjesë e BE-së dhe e zonës euro, me një sektor të fortë prodhues."
  },
  Sllovenia: {
    title: "Sllovenia",
    capital: "Ljubljana",
    text: "Sllovenia është anëtare që nga viti 2004 dhe njihet për stabilitet, natyrë të bukur dhe ekonomi të qëndrueshme."
  },
  Spanja: {
    title: "Spanja",
    capital: "Madridi",
    text: "Spanja është pjesë e BE-së që nga viti 1986 dhe ka zhvillim të madh në infrastrukturë, turizëm dhe ekonomi."
  },
  Suedia: {
    title: "Suedia",
    capital: "Stokholmi",
    text: "Suedia iu bashkua BE-së në vitin 1995 dhe shquhet për politika sociale të forta dhe inovacion."
  },
  "Shqipëria": {
    title: "Shqipëria",
    capital: "Tirana",
    member: false,
    text: "Shqipëria nuk është ende anëtare e Bashkimit Europian, por është vend kandidat dhe po ndjek procesin e negociatave dhe reformave për anëtarësim."
  }
};

const countryInfo = document.getElementById("countryInfo");
const euSvgObject = document.getElementById("euSvgObject");

function renderCountryInfo(selectedCountry) {
  const data = countryData[selectedCountry];
  if (!data) {
    countryInfo.innerHTML = `
      <h3>${selectedCountry}</h3>
      <p>Nuk u gjet informacion për këtë shtet.</p>
    `;
    return;
  }
  const isMember = data.member !== false;
  const institutionsHtml = Array.isArray(data.institutions) && data.institutions.length > 0
    ? `
      <h4>Qendrat e institucioneve të BE-së</h4>
      <ul>
        ${data.institutions
          .map(
            (inst) => `
              <li>
                <strong>${inst.name}:</strong>
                <ul>
                  ${(inst.centers || []).map((c) => `<li>${c}</li>`).join("")}
                </ul>
              </li>
            `
          )
          .join("")}
      </ul>
    `
    : "";
  countryInfo.innerHTML = `
    <h3>${data.title}${isMember ? " - shtet anëtar i BE-së" : ""}</h3>
    <p><strong>Kryeqyteti:</strong> ${data.capital}</p>
    <p>${data.text}</p>
    ${institutionsHtml}
  `;
}

const euIsoToCountryName = {
  at: "Austria",
  be: "Belgjika",
  bg: "Bullgaria",
  hr: "Kroacia",
  cy: "Qipro",
  cz: "Çekia",
  de: "Gjermania",
  dk: "Danimarka",
  ee: "Estonia",
  fi: "Finlanda",
  fr: "Franca",
  gr: "Greqia",
  hu: "Hungaria",
  ie: "Irlanda",
  it: "Italia",
  lv: "Letonia",
  lt: "Lituania",
  lu: "Luksemburgu",
  mt: "Malta",
  nl: "Holanda",
  pl: "Polonia",
  pt: "Portugalia",
  ro: "Rumania",
  sk: "Sllovakia",
  si: "Sllovenia",
  es: "Spanja",
  se: "Suedia",
  al: "Shqipëria"
};

window.addEventListener("message", (event) => {
  const data = event && event.data;
  if (!data || data.type !== "eu-country") return;
  const iso = String(data.id || "").toLowerCase();
  const name = euIsoToCountryName[iso];
  if (!name) return;
  renderCountryInfo(name);
});

const quizPool = [
  {
    question: "Kur u krijua zyrtarisht Bashkimi Europian?",
    options: ["1957", "1993", "2004", "2013"],
    correct: 1
  },
  {
    question: "Cili institucion propozon ligjet e BE-së?",
    options: ["Parlamenti Europian", "Këshilli Europian", "Komisioni Europian", "Gjykata e Drejtësisë"],
    correct: 2
  },
  {
    question: "Cila monedhë përdoret nga shumë vende të BE-së?",
    options: ["Euro", "Paundi", "Frangu", "Dollari"],
    correct: 0
  },
  {
    question: "Cili traktat modernizoi institucionet e BE-së në vitin 2007?",
    options: ["Traktati i Romës", "Traktati i Lisbonës", "Traktati i Nices", "Traktati i Mastrihtit"],
    correct: 1
  },
  {
    question: "Cili institucion përfaqëson drejtpërdrejt qytetarët e BE-së?",
    options: ["Komisioni Europian", "Parlamenti Europian", "Këshilli i BE-së", "Banka Qendrore Europiane"],
    correct: 1
  },
  {
    question: "Në cilin vit u fut euro në qarkullim fizik?",
    options: ["1999", "2002", "2007", "2010"],
    correct: 1
  },
  {
    question: "Cili qytet konsiderohet qendra politike e BE-së?",
    options: ["Parisi", "Roma", "Brukseli", "Vjena"],
    correct: 2
  },
  {
    question: "Cili vend u anëtarësua në BE në vitin 2013?",
    options: ["Rumania", "Polonia", "Kroacia", "Greqia"],
    correct: 2
  },
  {
    question: "Cili është kryeqyteti i Spanjës?",
    options: ["Barcelona", "Sevilja", "Madridi", "Valencia"],
    correct: 2
  },
  {
    question: "Cili është kryeqyteti i Gjermanisë?",
    options: ["Mynihu", "Berlini", "Frankfurti", "Hamburgu"],
    correct: 1
  },
  {
    question: "Cili vend është vend themelues i BE-së?",
    options: ["Polonia", "Franca", "Kroacia", "Bullgaria"],
    correct: 1
  },
  {
    question: "Në cilin vit u anëtarësua Rumania në BE?",
    options: ["2004", "2007", "2010", "2013"],
    correct: 1
  },
  {
    question: "Cili është kryeqyteti i Italisë?",
    options: ["Milano", "Napoli", "Torino", "Roma"],
    correct: 3
  },
  {
    question: "Cili shtet është anëtar i BE-së dhe ndodhet në ishull në Mesdhe?",
    options: ["Qipro", "Norvegjia", "Islanda", "Shqipëria"],
    correct: 0
  },
  {
    question: "Cili është kryeqyteti i Austrisë?",
    options: ["Vjena", "Graz", "Salzburg", "Innsbruck"],
    correct: 0
  },
  {
    question: "Cili shtet doli nga BE-ja në vitin 2020?",
    options: ["Irlanda", "Mbretëria e Bashkuar", "Danimarka", "Zvicra"],
    correct: 1
  },
  {
    question: "Cili është kryeqyteti i Greqisë?",
    options: ["Athina", "Selaniku", "Patra", "Kreta"],
    correct: 0
  },
  {
    question: "Sa shtete anëtare ka aktualisht Bashkimi Europian?",
    options: ["24", "25", "27", "28"],
    correct: 2
  },
  {
    question: "Cili është kryeqyteti i Belgjikës?",
    options: ["Antverpi", "Bruges", "Brukseli", "Genti"],
    correct: 2
  },
  {
    question: "Cili është kryeqyteti i Portugalisë?",
    options: ["Porto", "Lisbona", "Braga", "Coimbra"],
    correct: 1
  },
  {
    question: "Cili është kryeqyteti i Holandës?",
    options: ["Roterdami", "Amsterdami", "Haga", "Utrehti"],
    correct: 1
  },
  {
    question: "Cili është kryeqyteti i Austrisë?",
    options: ["Vjena", "Linci", "Grazi", "Insbruku"],
    correct: 0
  },
  {
    question: "Cili është kryeqyteti i Hungarisë?",
    options: ["Debreceni", "Budapesti", "Peci", "Szegedi"],
    correct: 1
  },
  {
    question: "Në cilin vit u anëtarësua Bullgaria në BE?",
    options: ["2004", "2007", "2010", "2013"],
    correct: 1
  },
  {
    question: "Në cilin vit u anëtarësua Kroacia në BE?",
    options: ["2007", "2013", "2016", "2020"],
    correct: 1
  },
  {
    question: "Cili është kryeqyteti i Irlandës?",
    options: ["Korku", "Galway", "Dublini", "Limerick"],
    correct: 2
  },
  {
    question: "Cili është kryeqyteti i Suedisë?",
    options: ["Goteborgu", "Stokholmi", "Malmo", "Upsala"],
    correct: 1
  },
  {
    question: "Cili është kryeqyteti i Danimarkës?",
    options: ["Kopenhaga", "Odense", "Aarhus", "Aalborg"],
    correct: 0
  },
  {
    question: "Cili është kryeqyteti i Finlandës?",
    options: ["Helsinki", "Turku", "Tampere", "Oulu"],
    correct: 0
  },
  {
    question: "Cili është kryeqyteti i Polonisë?",
    options: ["Krakova", "Gdansk", "Varshava", "Poznani"],
    correct: 2
  },
  {
    question: "Cili është kryeqyteti i Rumanisë?",
    options: ["Klluzh", "Iasi", "Bukureshti", "Konstanca"],
    correct: 2
  },
  {
    question: "Cili është kryeqyteti i Çekisë?",
    options: ["Brno", "Praga", "Ostrava", "Plzen"],
    correct: 1
  },
  {
    question: "Cili është kryeqyteti i Sllovakisë?",
    options: ["Bratislava", "Kosice", "Nitra", "Zilina"],
    correct: 0
  },
  {
    question: "Cili është kryeqyteti i Sllovenisë?",
    options: ["Maribori", "Koperi", "Ljubljana", "Celje"],
    correct: 2
  },
  {
    question: "Cili është kryeqyteti i Letonisë?",
    options: ["Riga", "Daugavpils", "Liepaja", "Jelgava"],
    correct: 0
  },
  {
    question: "Cili është kryeqyteti i Lituanisë?",
    options: ["Kaunas", "Vilniusi", "Klaipeda", "Siauliai"],
    correct: 1
  },
  {
    question: "Cili është kryeqyteti i Estonisë?",
    options: ["Narva", "Talini", "Tartu", "Parnu"],
    correct: 1
  }
];

const quizForm = document.getElementById("quizForm");
const quizResult = document.getElementById("quizResult");
const quizCorrections = document.getElementById("quizCorrections");
const submitQuizBtn = document.getElementById("submitQuiz");
const newQuizBtn = document.getElementById("newQuiz");

let currentQuestions = [];

function shuffleArray(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function generateQuiz() {
  const selected = shuffleArray(quizPool).slice(0, 5);
  currentQuestions = selected;
  quizForm.innerHTML = "";
  quizResult.textContent = "";
  quizCorrections.innerHTML = "";

  selected.forEach((q, index) => {
    const fieldset = document.createElement("fieldset");
    const legend = document.createElement("legend");
    legend.textContent = `${index + 1}) ${q.question}`;
    fieldset.appendChild(legend);

    q.options.forEach((option, optionIndex) => {
      const label = document.createElement("label");
      const input = document.createElement("input");
      input.type = "radio";
      input.name = `q${index}`;
      input.value = optionIndex;
      label.appendChild(input);
      label.append(` ${option}`);
      fieldset.appendChild(label);
    });
    quizForm.appendChild(fieldset);
  });
}

function evaluateQuiz() {
  let score = 0;
  const corrections = [];

  currentQuestions.forEach((question, index) => {
    const selected = quizForm.querySelector(`input[name="q${index}"]:checked`);
    if (selected && Number(selected.value) === question.correct) {
      score += 1;
    } else {
      corrections.push({
        question: question.question,
        correctAnswer: question.options[question.correct]
      });
    }
  });

  quizResult.textContent = `Pikët e tua: ${score} / ${currentQuestions.length}`;

  if (corrections.length > 0) {
    const correctionTitle = document.createElement("h3");
    correctionTitle.textContent = "Përgjigjet e sakta për pyetjet e gabuara:";
    quizCorrections.innerHTML = "";
    quizCorrections.appendChild(correctionTitle);

    const list = document.createElement("ul");
    corrections.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = `${item.question} -> ${item.correctAnswer}`;
      list.appendChild(li);
    });
    quizCorrections.appendChild(list);
  } else {
    quizCorrections.innerHTML = "<p>Shkëlqyeshëm! Të gjitha përgjigjet janë të sakta.</p>";
  }
}

submitQuizBtn.addEventListener("click", evaluateQuiz);
newQuizBtn.addEventListener("click", generateQuiz);

generateQuiz();

// Phone number aur email yahan update karein
const PHONE = "+919810925832";
const WA_NUMBER = PHONE.replace(/\D/g, "");
const EMAIL = "bharat.agl@gmail.com";
const ADDRESS = "RZ-80, Sai Baba Enclave, Near Tehsil, Najafgarh, Delhi 110043";

// Hindi translations (English comes directly from HTML)
const HI = {
  brand: "अप्लायंस इंस्टीट्यूट",
  nav_training: "ट्रेनिंग",
  nav_repair: "रिपेयर",
  nav_faq: "सवाल-जवाब",
  nav_contact: "संपर्क",
  hero_pill: "नजफगढ़, दिल्ली · पूछताछ के लिए खुला",
  hero_h1: "होम अप्लायंस रिपेयर सीखें। अपने हुनर से कमाएं।",
  hero_lead: "मास्टर ट्रेनर भारत भूषण अग्रवाल के मार्गदर्शन में नजफगढ़, दिल्ली में प्रैक्टिकल टेक्निकल ट्रेनिंग और घर बैठे रिपेयर सेवाएं।",
  hero_btn1: "ट्रेनिंग की जानकारी लें",
  hero_btn2: "रिपेयर बुक करें",
  hero_badge: "ट्रेनिंग ऑफ ट्रेनर्स · एयरपोर्ट स्टाफ",
  hi1_t: "प्रैक्टिकल ट्रेनिंग पर ज़ोर",
  hi1_d: "सिर्फ थ्योरी नहीं, असली फॉल्ट ढूँढना, टेस्टिंग और पार्ट बदलना सीखें।",
  hi2_t: "मास्टर ट्रेनर का मार्गदर्शन",
  hi2_d: "भारत भूषण अग्रवाल द्वारा ट्रेनिंग, जिसमें कंपनी स्टाफ के लिए ToT भी शामिल है।",
  hi3_t: "ट्रेनिंग + रिपेयर सुविधा",
  hi3_d: "सीखने वालों के लिए करियर कोर्स और घरों के लिए तेज़ रिपेयर सेवा।",
  band_h2: "अभी नौकरी नहीं है? हुनर सीखें।",
  band_p: "अगर आप स्टूडेंट हैं, नौकरी की तलाश में हैं या घर पर खाली बैठे हैं, तो आइए और अप्लायंस रिपेयर सीखिए। इससे आप टेक्नीशियन की नौकरी पा सकते हैं या अपना रिपेयर बिज़नेस शुरू कर सकते हैं।",
  band_btn: "बैच जॉइन करें →",
  tab_all: "सभी देखें",
  tab_training: "ट्रेनिंग कोर्स (6)",
  tab_repair: "रिपेयर सेवाएं (5)",
  sec_training: "ट्रेनिंग कोर्स",
  sec_repair: "रिपेयर सेवाएं",
  sec_faq: "अक्सर पूछे जाने वाले सवाल",
  link_details: "पूरी जानकारी →",
  link_book: "बुक / जानकारी →",
  t_ac_h: "AC रिपेयर",
  t_ac_p: "इंस्टॉलेशन, सर्विसिंग, गैस चार्जिंग और फॉल्ट ढूँढना।",
  t_fr_h: "फ्रिज (रेफ्रिजरेटर) रिपेयर",
  t_fr_p: "कूलिंग सिस्टम, कंप्रेसर और इलेक्ट्रिकल फॉल्ट।",
  t_wm_h: "वॉशिंग मशीन रिपेयर",
  t_wm_p: "मोटर, ड्रेनेज, ड्रम और कंट्रोल बोर्ड की जानकारी।",
  t_mw_h: "माइक्रोवेव रिपेयर",
  t_mw_p: "सेफ टेस्टिंग और आम खराब पार्ट्स बदलना।",
  t_pcb_h: "PCB डिजाइनिंग और ट्रबलशूटिंग",
  t_pcb_p: "सर्किट डिजाइन, सोल्डरिंग, कंपोनेंट टेस्टिंग और फॉल्ट रिपेयर।",
  t_tot_h: "ट्रेनिंग ऑफ ट्रेनर्स (ToT)",
  t_tot_p: "उन ट्रेनर्स और कंपनी स्टाफ के लिए जो आगे दूसरों को सिखाएंगे।",
  r_ac_h: "AC",
  r_ac_p: "सर्विस, गैस रिफिल, इंस्टॉलेशन और रिपेयर।",
  r_fr_h: "फ्रिज और डीप फ्रीज़र",
  r_fr_p: "कूलिंग प्रॉब्लम, लीकेज और कंप्रेसर की खराबी।",
  r_wm_h: "वॉशिंग मशीन",
  r_wm_p: "स्पिन न होना, पानी न निकलना, शोर और लीकेज।",
  r_mw_h: "माइक्रोवेव",
  r_mw_p: "गर्म न होना, पैनल और टर्नटेबल की खराबी।",
  r_ot_h: "अन्य होम अप्लायंस",
  r_ot_p: "किसी भी घरेलू उपकरण की समस्या हमें बताएं।",
  faq1_q: "ट्रेनिंग कोर्स कौन जॉइन कर सकता है?",
  faq1_a: "स्टूडेंट्स, नौकरी ढूँढ रहे युवा, शुरुआती सीखने वाले या कोई भी जो होम अप्लायंस रिपेयर या PCB ट्रबलशूटिंग का प्रैक्टिकल हुनर सीखना चाहता है, वह जॉइन कर सकता है।",
  faq2_q: "बैच टाइमिंग और फीस की जानकारी कैसे मिलेगी?",
  faq2_a: "ताज़ा बैच टाइमिंग और फीस जानने के लिए +91 98109 25832 पर कॉल या WhatsApp करें, या संपर्क पेज से पूछताछ भेजें।",
  faq3_q: "क्या आप कंपनी स्टाफ के लिए ट्रेनिंग ऑफ ट्रेनर्स (ToT) देते हैं?",
  faq3_a: "हाँ, मास्टर ट्रेनर भारत भूषण अग्रवाल द्वारा ट्रेनर्स और कंपनी के टेक्निकल स्टाफ के लिए विशेष ToT सेशन आयोजित किए जाते हैं।",
  faq4_q: "इंस्टीट्यूट कहाँ स्थित है?",
  faq4_a: "RZ-80, साईं बाबा एन्क्लेव, तहसील के पास, नजफगढ़, दिल्ली 110043। आप हमारे संपर्क पेज से सीधे Google Maps खोल सकते हैं।",
  foot_name: "A to Z होम अप्लायंसेज टेक्निकल ट्रेनिंग इंस्टीट्यूट",
  address_text: "RZ-80, साईं बाबा एन्क्लेव, तहसील के पास, नजफगढ़, दिल्ली 110043",
  foot_contact: "संपर्क और मैप",
  foot_home: "होम",
  modal_wa: "WhatsApp पर पूछें",
  modal_form: "पूछताछ फॉर्म",
  c_pill: "WhatsApp और फोन पर तुरंत जवाब",
  c_h1: "संपर्क करें",
  c_lead: "नजफगढ़ में इंस्टीट्यूट आएं या ट्रेनिंग, ToT बैच और रिपेयर के बारे में तुरंत पूछताछ भेजें।",
  c_form_h: "पूछताछ भेजें",
  f_name: "आपका नाम",
  f_name_ph: "अपना नाम लिखें",
  f_phone: "आपका मोबाइल नंबर",
  f_need: "मुझे चाहिए",
  f_msg: "संदेश",
  f_msg_ph: "अपने कोर्स या अप्लायंस की समस्या के बारे में लिखें...",
  f_wa_btn: "WhatsApp पर भेजें",
  f_email_btn: "ईमेल से भेजें",
  opt_training: "ट्रेनिंग",
  opt_pcb: "PCB डिजाइनिंग और ट्रबलशूटिंग",
  opt_tot: "ट्रेनिंग ऑफ ट्रेनर्स (ToT)",
  opt_ac: "AC रिपेयर",
  opt_fridge: "फ्रिज रिपेयर",
  opt_wm: "वॉशिंग मशीन रिपेयर",
  opt_mw: "माइक्रोवेव रिपेयर",
  opt_other: "अन्य रिपेयर",
  c_person_h: "संपर्क व्यक्ति",
  c_person_p: "भारत भूषण अग्रवाल, मास्टर ट्रेनर",
  c_addr_h: "पता",
  c_dir: "रास्ता देखें",
  c_copy_addr: "पता कॉपी करें",
  c_email_h: "ईमेल",
  p_heading: "फोन और WhatsApp",
  p_call: "कॉल करें",
  p_copy: "नंबर कॉपी करें"
};

const root = document.documentElement;
const themeBtn = document.getElementById("theme");
const langBtn = document.getElementById("lang");
let currentLang = "en";
try {
  if (localStorage.lang === "hi") currentLang = "hi";
} catch (e) {}

// Save original English text once
document.querySelectorAll("[data-i18n]").forEach((el) => {
  el.dataset.en = el.textContent;
});
document.querySelectorAll("[data-i18n-ph]").forEach((el) => {
  el.dataset.enPh = el.placeholder;
});

// Theme toggle
const updateThemeLabel = () => {
  if (!themeBtn) return;
  const isDark = root.classList.contains("dark");
  if (currentLang === "hi") {
    themeBtn.textContent = isDark ? "लाइट मोड" : "डार्क मोड";
  } else {
    themeBtn.textContent = isDark ? "Light mode" : "Dark mode";
  }
};
if (themeBtn) {
  themeBtn.addEventListener("click", () => {
    root.classList.toggle("dark");
    try {
      localStorage.theme = root.classList.contains("dark") ? "dark" : "light";
    } catch (e) {}
    updateThemeLabel();
  });
}

// Toast helper
let toastTimer;
const toastEl = document.getElementById("toast");
const showToast = (msg) => {
  if (!toastEl) return;
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2200);
};

// WhatsApp URL helper
const waUrl = (msg) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;

// Contact phone buttons (injected before language apply so data-i18n works on them)
const phoneBox = document.getElementById("phone");
if (phoneBox && PHONE) {
  phoneBox.innerHTML = `<h3 data-i18n="p_heading" data-en="Phone &amp; WhatsApp">Phone &amp; WhatsApp</h3>
    <p>+91 98109 25832</p>
    <div class="form-actions">
      <a class="btn sm" href="tel:${PHONE}" data-i18n="p_call" data-en="Call now">Call now</a>
      <a class="btn wa sm" href="${waUrl("Hello, I want to enquire about A to Z Appliance Institute.")}" target="_blank" rel="noopener">WhatsApp</a>
      <button class="btn ghost sm" type="button" data-copy="phone" data-i18n="p_copy" data-en="Copy number">Copy number</button>
    </div>`;
}

// Copy buttons (phone / address)
document.querySelectorAll("[data-copy]").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const val = btn.dataset.copy === "phone" ? PHONE : ADDRESS;
    try {
      await navigator.clipboard.writeText(val);
      showToast((currentLang === "hi" ? "कॉपी हो गया: " : "Copied: ") + val);
    } catch (e) {
      showToast(currentLang === "hi" ? "कॉपी नहीं हो सका" : "Copy failed — select manually");
    }
  });
});

// Apply language helper
const applyLang = (lang) => {
  currentLang = lang;
  root.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    el.textContent = lang === "hi" && HI[key] ? HI[key] : el.dataset.en;
  });
  document.querySelectorAll("[data-i18n-ph]").forEach((el) => {
    const key = el.dataset.i18nPh;
    el.placeholder = lang === "hi" && HI[key] ? HI[key] : el.dataset.enPh;
  });
  if (langBtn) {
    langBtn.textContent = lang === "hi" ? "English" : "हिंदी";
    langBtn.setAttribute("aria-label", lang === "hi" ? "Switch language to English" : "Switch language to Hindi");
  }
  updateThemeLabel();
  if (activeModalKey && typeof renderModal === "function") {
    renderModal(activeModalKey);
  }
};

if (langBtn) {
  langBtn.addEventListener("click", () => {
    const next = currentLang === "hi" ? "en" : "hi";
    try {
      localStorage.lang = next;
    } catch (e) {}
    applyLang(next);
    showToast(next === "hi" ? "भाषा: हिंदी" : "Language: English");
  });
}

// Section filter tabs (index.html)
const tabs = document.querySelectorAll(".tab[data-filter]");
const trainingSec = document.getElementById("training");
const repairSec = document.getElementById("repair");
if (tabs.length && trainingSec && repairSec) {
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const filter = tab.dataset.filter;
      tabs.forEach((t) => {
        t.classList.toggle("active", t === tab);
        t.setAttribute("aria-pressed", String(t === tab));
      });
      trainingSec.classList.toggle("is-hidden", filter === "repair");
      repairSec.classList.toggle("is-hidden", filter === "training");
    });
  });
}

// Course / Service Quick-View Modal (EN + HI)
const DETAILS = {
  "ac-train": {
    tag: "Training Course", tagHi: "ट्रेनिंग कोर्स",
    title: "AC repair training", titleHi: "AC रिपेयर ट्रेनिंग",
    icon: "icons/ac.svg", service: "AC repair",
    points: [
      "Split & window AC installation and servicing",
      "Gas charging, leak checking and pressure testing",
      "Electrical wiring and common cooling fault finding",
      "Practical hands-on workshop guidance"
    ],
    pointsHi: [
      "स्प्लिट और विंडो AC इंस्टॉलेशन व सर्विसिंग",
      "गैस चार्जिंग, लीकेज चेक और प्रेशर टेस्टिंग",
      "इलेक्ट्रिकल वायरिंग और कूलिंग फॉल्ट ढूँढना",
      "प्रैक्टिकल वर्कशॉप में हाथ से सीखने का मौका"
    ]
  },
  "fridge-train": {
    tag: "Training Course", tagHi: "ट्रेनिंग कोर्स",
    title: "Refrigerator repair training", titleHi: "फ्रिज रिपेयर ट्रेनिंग",
    icon: "icons/fridge.svg", service: "Refrigerator repair",
    points: [
      "Cooling system fundamentals and airflow checks",
      "Compressor testing, relay and overload faults",
      "Electrical wiring and defrost system diagnosis",
      "Hands-on fault troubleshooting"
    ],
    pointsHi: [
      "कूलिंग सिस्टम और एयरफ्लो की पूरी जानकारी",
      "कंप्रेसर टेस्टिंग, रिले और ओवरलोड फॉल्ट",
      "इलेक्ट्रिकल वायरिंग और डीफ्रॉस्ट सिस्टम जांच",
      "प्रैक्टिकल फॉल्ट ट्रबलशूटिंग"
    ]
  },
  "wm-train": {
    tag: "Training Course", tagHi: "ट्रेनिंग कोर्स",
    title: "Washing machine repair training", titleHi: "वॉशिंग मशीन रिपेयर ट्रेनिंग",
    icon: "icons/washing-machine.svg", service: "Washing machine repair",
    points: [
      "Motor, belt, drum and spin mechanism basics",
      "Water inlet, drainage pump and leakage fixes",
      "Control board basics and sensor checks",
      "Practical repair techniques for common brands"
    ],
    pointsHi: [
      "मोटर, बेल्ट, ड्रम और स्पिन सिस्टम की जानकारी",
      "वॉटर इनलेट, ड्रेनेज पंप और लीकेज रिपेयर",
      "कंट्रोल बोर्ड और सेंसर जांच के बेसिक्स",
      "आम ब्रांड्स के प्रैक्टिकल रिपेयर तरीके"
    ]
  },
  "mw-train": {
    tag: "Training Course", tagHi: "ट्रेनिंग कोर्स",
    title: "Microwave repair training", titleHi: "माइक्रोवेव रिपेयर ट्रेनिंग",
    icon: "icons/microwave.svg", service: "Microwave repair",
    points: [
      "Safe high-voltage handling and testing basics",
      "No-heating fault diagnosis and common part checks",
      "Turntable, door switch and panel troubleshooting",
      "Guided practical replacement practice"
    ],
    pointsHi: [
      "सुरक्षित हाई-वोल्टेज हैंडलिंग और टेस्टिंग",
      "गर्म न होने वाले फॉल्ट और पार्ट्स की जांच",
      "टर्नटेबल, डोर स्विच और पैनल ट्रबलशूटिंग",
      "गाइडेंस के साथ पार्ट्स बदलने की प्रैक्टिस"
    ]
  },
  "pcb-train": {
    tag: "Training Course", tagHi: "ट्रेनिंग कोर्स",
    title: "PCB designing & troubleshooting", titleHi: "PCB डिजाइनिंग और ट्रबलशूटिंग",
    icon: "icons/pcb.svg", service: "PCB designing & troubleshooting",
    points: [
      "PCB layout and basic circuit design concepts",
      "Soldering, desoldering and SMD component care",
      "Component testing using multimeter",
      "Appliance control board fault finding and repair"
    ],
    pointsHi: [
      "PCB लेआउट और बेसिक सर्किट डिजाइन",
      "सोल्डरिंग, डीसोल्डरिंग और SMD कंपोनेंट हैंडलिंग",
      "मल्टीमीटर से कंपोनेंट टेस्टिंग",
      "अप्लायंस कंट्रोल बोर्ड फॉल्ट ढूँढना और रिपेयर"
    ]
  },
  "tot-train": {
    tag: "Special Program", tagHi: "विशेष प्रोग्राम",
    title: "Training of Trainers (ToT)", titleHi: "ट्रेनिंग ऑफ ट्रेनर्स (ToT)",
    icon: "icons/tot.svg", service: "Training of Trainers (ToT)",
    points: [
      "Designed for trainers and company technical staff",
      "Structured practical demonstration methods",
      "Led by Master Trainer Bharat Bhushan Agrawal",
      "Batch scheduling available on enquiry"
    ],
    pointsHi: [
      "ट्रेनर्स और कंपनी टेक्निकल स्टाफ के लिए विशेष कोर्स",
      "व्यवस्थित प्रैक्टिकल सिखाने के तरीके",
      "मास्टर ट्रेनर भारत भूषण अग्रवाल द्वारा संचालित",
      "पूछताछ पर बैच शेड्यूल उपलब्ध"
    ]
  },
  "ac-repair": {
    tag: "Repair Service", tagHi: "रिपेयर सेवा",
    title: "AC service & repair", titleHi: "AC सर्विस और रिपेयर",
    icon: "icons/ac.svg", service: "AC repair",
    points: [
      "Routine cleaning and seasonal servicing",
      "Gas refill and cooling issue repair",
      "Installation and uninstallation support",
      "Call or WhatsApp to book in Najafgarh & nearby areas"
    ],
    pointsHi: [
      "सामान्य सफाई और सीज़नल सर्विसिंग",
      "गैस रिफिल और कूलिंग समस्या की रिपेयर",
      "इंस्टॉलेशन और अनइंस्टॉलेशन सपोर्ट",
      "नजफगढ़ व आसपास के लिए कॉल या WhatsApp करें"
    ]
  },
  "fridge-repair": {
    tag: "Repair Service", tagHi: "रिपेयर सेवा",
    title: "Fridge & freezer repair", titleHi: "फ्रिज और डीप फ्रीज़र रिपेयर",
    icon: "icons/fridge.svg", service: "Refrigerator repair",
    points: [
      "Not cooling or over-cooling problems",
      "Water leakage and ice build-up checks",
      "Compressor and electrical fault repair",
      "Quick enquiry via phone or WhatsApp"
    ],
    pointsHi: [
      "कूलिंग न होना या ज़्यादा बर्फ जमना",
      "पानी लीकेज और कूलिंग सिस्टम जांच",
      "कंप्रेसर और इलेक्ट्रिकल फॉल्ट रिपेयर",
      "फोन या WhatsApp पर तुरंत पूछताछ"
    ]
  },
  "wm-repair": {
    tag: "Repair Service", tagHi: "रिपेयर सेवा",
    title: "Washing machine repair", titleHi: "वॉशिंग मशीन रिपेयर",
    icon: "icons/washing-machine.svg", service: "Washing machine repair",
    points: [
      "Not spinning or drum not rotating issues",
      "Water not draining or leakage repair",
      "Loud noise, vibration and motor checks",
      "Enquire with your machine issue on WhatsApp"
    ],
    pointsHi: [
      "स्पिन न होना या ड्रम न घूमना",
      "पानी न निकलना या लीकेज रिपेयर",
      "तेज़ आवाज़, वाइब्रेशन और मोटर जांच",
      "WhatsApp पर अपनी मशीन की समस्या बताएं"
    ]
  },
  "mw-repair": {
    tag: "Repair Service", tagHi: "रिपेयर सेवा",
    title: "Microwave repair", titleHi: "माइक्रोवेव रिपेयर",
    icon: "icons/microwave.svg", service: "Microwave repair",
    points: [
      "Microwave turning on but not heating",
      "Keypad, panel and display faults",
      "Turntable plate not rotating or door issues",
      "Safe diagnosis and reliable part replacement"
    ],
    pointsHi: [
      "माइक्रोवेव चालू होना लेकिन गर्म न होना",
      "कीपैड, पैनल और डिस्प्ले फॉल्ट",
      "प्लेट न घूमना या दरवाज़े की समस्या",
      "सुरक्षित जांच और भरोसेमंद पार्ट रिप्लेसमेंट"
    ]
  },
  "other-repair": {
    tag: "Repair Service", tagHi: "रिपेयर सेवा",
    title: "Other home appliances", titleHi: "अन्य होम अप्लायंस रिपेयर",
    icon: "icons/other-appliances.svg", service: "Other repair",
    points: [
      "Tell us the appliance name and problem",
      "Get quick guidance on repair availability",
      "Direct support from our Najafgarh institute",
      "Call or message on WhatsApp anytime"
    ],
    pointsHi: [
      "उपकरण का नाम और समस्या हमें बताएं",
      "रिपेयर उपलब्धता की तुरंत जानकारी पाएं",
      "हमारे नजफगढ़ इंस्टीट्यूट से सीधा सपोर्ट",
      "कभी भी कॉल या WhatsApp मैसेज करें"
    ]
  }
};

let activeModalKey = null;
let renderModal = null;
const modalBg = document.getElementById("detail-modal");
if (modalBg) {
  const mIcon = document.getElementById("m-icon");
  const mTag = document.getElementById("m-tag");
  const mTitle = document.getElementById("m-title");
  const mList = document.getElementById("m-list");
  const mWa = document.getElementById("m-wa");
  const mForm = document.getElementById("m-form");
  const mClose = document.getElementById("m-close");

  renderModal = (key) => {
    const item = DETAILS[key];
    if (!item) return;
    const isHi = currentLang === "hi";
    mIcon.src = item.icon;
    mIcon.alt = isHi ? item.titleHi : item.title;
    mTag.textContent = isHi ? item.tagHi : item.tag;
    mTitle.textContent = isHi ? item.titleHi : item.title;
    const list = isHi ? item.pointsHi : item.points;
    mList.innerHTML = list.map((p) => `<li>${p}</li>`).join("");
    mWa.href = waUrl(
      isHi
        ? `नमस्ते, मुझे A to Z अप्लायंस इंस्टीट्यूट में ${item.titleHi} के बारे में जानकारी चाहिए।`
        : `Hello, I want to ask about ${item.title} at A to Z Appliance Institute.`
    );
    mForm.href = `contact.html?service=${encodeURIComponent(item.service)}`;
  };

  const closeModal = () => {
    modalBg.classList.remove("open");
    activeModalKey = null;
  };

  const openModal = (key) => {
    if (!DETAILS[key]) return;
    activeModalKey = key;
    renderModal(key);
    modalBg.classList.add("open");
    mClose.focus();
  };

  document.querySelectorAll("article[data-detail]").forEach((card) => {
    card.addEventListener("click", () => openModal(card.dataset.detail));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openModal(card.dataset.detail);
      }
    });
  });

  mClose.addEventListener("click", closeModal);
  modalBg.addEventListener("click", (e) => {
    if (e.target === modalBg) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modalBg.classList.contains("open")) closeModal();
  });
}

// Apply saved language on page load
applyLang(currentLang);

// Scroll reveal animations
const reveals = document.querySelectorAll(".reveal");
if (reveals.length && "IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  reveals.forEach((el) => io.observe(el));
} else {
  reveals.forEach((el) => el.classList.add("visible"));
}

// Contact form: auto-select service from URL + WhatsApp / Email submit
const form = document.getElementById("f");
if (form) {
  const params = new URLSearchParams(window.location.search);
  const serviceParam = params.get("service");
  const select = form.querySelector('select[name="s"]');
  if (serviceParam && select) {
    for (const opt of select.options) {
      if (opt.value.toLowerCase() === serviceParam.toLowerCase() || opt.textContent.toLowerCase() === serviceParam.toLowerCase()) {
        opt.selected = true;
        break;
      }
    }
  }

  const buildMsg = () => {
    const d = new FormData(form);
    return `Name: ${d.get("n")}\nPhone: ${d.get("p")}\nNeed: ${d.get("s")}\n\n${d.get("m") || "Please share more details."}`;
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const d = new FormData(form);
    const subject = "Enquiry: " + d.get("s");
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(buildMsg())}`;
    showToast(currentLang === "hi" ? "ईमेल ऐप खुल रहा है..." : "Opening email app...");
  });

  const waSendBtn = document.getElementById("wa-send");
  if (waSendBtn) {
    waSendBtn.addEventListener("click", () => {
      if (!form.reportValidity()) return;
      const text = `Hello A to Z Appliance Institute!\n${buildMsg()}`;
      window.open(waUrl(text), "_blank", "noopener");
      showToast(currentLang === "hi" ? "WhatsApp खुल रहा है..." : "Opening WhatsApp...");
    });
  }
}

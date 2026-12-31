// Phone number aur email yahan update karein
const PHONE = "+919810925832";
const WA_NUMBER = PHONE.replace(/\D/g, "");
const EMAIL = "bharat.agl@gmail.com";
const ADDRESS = "RZ-80, Sai Baba Enclave, Near Tehsil, Najafgarh, Delhi 110043";

// Theme toggle
const root = document.documentElement;
const themeBtn = document.getElementById("theme");
const updateThemeLabel = () => {
  if (themeBtn) {
    themeBtn.textContent = root.classList.contains("dark") ? "Light mode" : "Dark mode";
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
  updateThemeLabel();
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

// Copy buttons (phone / address)
document.querySelectorAll("[data-copy]").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const val = btn.dataset.copy === "phone" ? PHONE : ADDRESS;
    try {
      await navigator.clipboard.writeText(val);
      showToast("Copied: " + val);
    } catch (e) {
      showToast("Copy failed — select manually");
    }
  });
});

// Floating WhatsApp helper
const waUrl = (msg) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;

// Contact phone buttons
const phoneBox = document.getElementById("phone");
if (phoneBox && PHONE) {
  phoneBox.innerHTML = `<h3>Phone &amp; WhatsApp</h3>
    <p>+91 98109 25832</p>
    <div class="form-actions">
      <a class="btn sm" href="tel:${PHONE}">Call now</a>
      <a class="btn wa sm" href="${waUrl("Hello, I want to enquire about A to Z Appliance Institute.")}" target="_blank" rel="noopener">WhatsApp</a>
      <button class="btn ghost sm" type="button" data-copy="phone">Copy number</button>
    </div>`;
  const copyPhoneBtn = phoneBox.querySelector("[data-copy]");
  if (copyPhoneBtn) {
    copyPhoneBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(PHONE);
        showToast("Copied: " + PHONE);
      } catch (e) {
        showToast("Copy failed — select manually");
      }
    });
  }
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

// Course / Service Quick-View Modal
const DETAILS = {
  "ac-train": {
    tag: "Training Course",
    title: "AC repair training",
    icon: "icons/ac.svg",
    service: "AC repair",
    points: [
      "Split & window AC installation and servicing",
      "Gas charging, leak checking and pressure testing",
      "Electrical wiring and common cooling fault finding",
      "Practical hands-on workshop guidance"
    ]
  },
  "fridge-train": {
    tag: "Training Course",
    title: "Refrigerator repair training",
    icon: "icons/fridge.svg",
    service: "Refrigerator repair",
    points: [
      "Cooling system fundamentals and airflow checks",
      "Compressor testing, relay and overload faults",
      "Electrical wiring and defrost system diagnosis",
      "Hands-on fault troubleshooting"
    ]
  },
  "wm-train": {
    tag: "Training Course",
    title: "Washing machine repair training",
    icon: "icons/washing-machine.svg",
    service: "Washing machine repair",
    points: [
      "Motor, belt, drum and spin mechanism basics",
      "Water inlet, drainage pump and leakage fixes",
      "Control board basics and sensor checks",
      "Practical repair techniques for common brands"
    ]
  },
  "mw-train": {
    tag: "Training Course",
    title: "Microwave repair training",
    icon: "icons/microwave.svg",
    service: "Microwave repair",
    points: [
      "Safe high-voltage handling and testing basics",
      "No-heating fault diagnosis and common part checks",
      "Turntable, door switch and panel troubleshooting",
      "Guided practical replacement practice"
    ]
  },
  "pcb-train": {
    tag: "Training Course",
    title: "PCB designing & troubleshooting",
    icon: "icons/pcb.svg",
    service: "PCB designing & troubleshooting",
    points: [
      "PCB layout and basic circuit design concepts",
      "Soldering, desoldering and SMD component care",
      "Component testing using multimeter",
      "Appliance control board fault finding and repair"
    ]
  },
  "tot-train": {
    tag: "Special Program",
    title: "Training of Trainers (ToT)",
    icon: "icons/tot.svg",
    service: "Training of Trainers (ToT)",
    points: [
      "Designed for trainers and company technical staff",
      "Structured practical demonstration methods",
      "Led by Master Trainer Bharat Bhushan Agrawal",
      "Batch scheduling available on enquiry"
    ]
  },
  "ac-repair": {
    tag: "Repair Service",
    title: "AC service & repair",
    icon: "icons/ac.svg",
    service: "AC repair",
    points: [
      "Routine cleaning and seasonal servicing",
      "Gas refill and cooling issue repair",
      "Installation and uninstallation support",
      "Call or WhatsApp to book in Najafgarh & nearby areas"
    ]
  },
  "fridge-repair": {
    tag: "Repair Service",
    title: "Fridge & freezer repair",
    icon: "icons/fridge.svg",
    service: "Refrigerator repair",
    points: [
      "Not cooling or over-cooling problems",
      "Water leakage and ice build-up checks",
      "Compressor and electrical fault repair",
      "Quick enquiry via phone or WhatsApp"
    ]
  },
  "wm-repair": {
    tag: "Repair Service",
    title: "Washing machine repair",
    icon: "icons/washing-machine.svg",
    service: "Washing machine repair",
    points: [
      "Not spinning or drum not rotating issues",
      "Water not draining or leakage repair",
      "Loud noise, vibration and motor checks",
      "Enquire with your machine issue on WhatsApp"
    ]
  },
  "mw-repair": {
    tag: "Repair Service",
    title: "Microwave repair",
    icon: "icons/microwave.svg",
    service: "Microwave repair",
    points: [
      "Microwave turning on but not heating",
      "Keypad, panel and display faults",
      "Turntable plate not rotating or door issues",
      "Safe diagnosis and reliable part replacement"
    ]
  },
  "other-repair": {
    tag: "Repair Service",
    title: "Other home appliances",
    icon: "icons/other-appliances.svg",
    service: "Other repair",
    points: [
      "Tell us the appliance name and problem",
      "Get quick guidance on repair availability",
      "Direct support from our Najafgarh institute",
      "Call or message on WhatsApp anytime"
    ]
  }
};

const modalBg = document.getElementById("detail-modal");
if (modalBg) {
  const mIcon = document.getElementById("m-icon");
  const mTag = document.getElementById("m-tag");
  const mTitle = document.getElementById("m-title");
  const mList = document.getElementById("m-list");
  const mWa = document.getElementById("m-wa");
  const mForm = document.getElementById("m-form");
  const mClose = document.getElementById("m-close");

  const closeModal = () => modalBg.classList.remove("open");

  const openModal = (key) => {
    const item = DETAILS[key];
    if (!item) return;
    mIcon.src = item.icon;
    mIcon.alt = item.title;
    mTag.textContent = item.tag;
    mTitle.textContent = item.title;
    mList.innerHTML = item.points.map((p) => `<li>${p}</li>`).join("");
    mWa.href = waUrl(`Hello, I want to ask about ${item.title} at A to Z Appliance Institute.`);
    mForm.href = `contact.html?service=${encodeURIComponent(item.service)}`;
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
    showToast("Opening email app...");
  });

  const waSendBtn = document.getElementById("wa-send");
  if (waSendBtn) {
    waSendBtn.addEventListener("click", () => {
      if (!form.reportValidity()) return;
      const text = `Hello A to Z Appliance Institute!\n${buildMsg()}`;
      window.open(waUrl(text), "_blank", "noopener");
      showToast("Opening WhatsApp...");
    });
  }
}

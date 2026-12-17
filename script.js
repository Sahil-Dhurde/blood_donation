// Paste your deployed Google Apps Script Web App URL here:
const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbyrdMbevxigU1YVHBAyEoArWMh5Q3TxtkRqp-yJyDdUJygITaNQy5eZLGAqiiKqwjfC3Q/exec";
const LOCAL_STORAGE_KEY = "blood_donation_demo_donors";

const donorForm = document.getElementById("donorForm");
const submitBtn = document.getElementById("submitBtn");
const formStatus = document.getElementById("formStatus");
const modeBadge = document.getElementById("modeBadge");
const donorTableBody = document.getElementById("donorTableBody");
const filterBloodGroup = document.getElementById("filterBloodGroup");
const refreshBtn = document.getElementById("refreshBtn");

let allDonors = [];

function isGoogleSheetConfigured() {
    return (
        GOOGLE_SCRIPT_URL.startsWith("https://script.google.com/") &&
        GOOGLE_SCRIPT_URL !== "YOUR_GOOGLE_APPS_SCRIPT_URL"
    );
}

function updateConnectionBadge() {
    if (!modeBadge) return;
    if (isGoogleSheetConfigured()) {
        modeBadge.textContent = "Connected to Google Sheets";
        modeBadge.classList.add("connected");
    } else {
        modeBadge.textContent = "Demo Mode (Local Browser Storage) — add Google Script URL in script.js";
        modeBadge.classList.remove("connected");
    }
}

function showStatus(message, type) {
    if (!formStatus) return;
    formStatus.textContent = message;
    formStatus.className = `status-message ${type}`;
}

function getFormPayload() {
    const formData = new FormData(donorForm);
    return {
        timestamp: new Date().toLocaleString(),
        fullName: formData.get("fullName").trim(),
        phone: formData.get("phone").trim(),
        age: Number(formData.get("age")),
        bloodGroup: formData.get("bloodGroup"),
        email: formData.get("email").trim(),
        weight: Number(formData.get("weight")),
        height: Number(formData.get("height")),
        donatedBefore: formData.get("donatedBefore"),
        certificate: formData.get("certificate")
    };
}

function getLocalDonors() {
    try {
        return JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY)) || [];
    } catch {
        return [];
    }
}

function saveLocalDonor(donor) {
    const donors = getLocalDonors();
    donors.unshift(donor);
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(donors));
}

async function saveToGoogleSheet(donor) {
    // Using text/plain avoids CORS preflight (OPTIONS) which Apps Script does not handle.
    const response = await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        headers: {
            "Content-Type": "text/plain;charset=utf-8"
        },
        body: JSON.stringify(donor)
    });

    if (!response.ok) {
        throw new Error(`Server returned status ${response.status}`);
    }

    const result = await response.json();
    if (result.status !== "success") {
        throw new Error(result.message || "Failed to save to Google Sheet.");
    }
}

function renderDonors() {
    if (!donorTableBody) return;

    const selectedGroup = filterBloodGroup ? filterBloodGroup.value : "ALL";
    const filtered = selectedGroup === "ALL"
        ? allDonors
        : allDonors.filter((donor) => donor.bloodGroup === selectedGroup);

    donorTableBody.innerHTML = "";

    if (filtered.length === 0) {
        const row = document.createElement("tr");
        const cell = document.createElement("td");
        cell.colSpan = 5;
        cell.className = "empty-row";
        cell.textContent = "No donors found for this selection.";
        row.appendChild(cell);
        donorTableBody.appendChild(row);
        return;
    }

    filtered.forEach((donor) => {
        const row = document.createElement("tr");

        const nameCell = document.createElement("td");
        nameCell.textContent = donor.fullName;

        const groupCell = document.createElement("td");
        const badge = document.createElement("span");
        badge.className = "blood-badge";
        badge.textContent = donor.bloodGroup;
        groupCell.appendChild(badge);

        const ageCell = document.createElement("td");
        ageCell.textContent = donor.age;

        const phoneCell = document.createElement("td");
        phoneCell.textContent = donor.phone;

        const donatedCell = document.createElement("td");
        donatedCell.textContent = donor.donatedBefore;

        row.append(nameCell, groupCell, ageCell, phoneCell, donatedCell);
        donorTableBody.appendChild(row);
    });
}

async function loadDonors() {
    if (!donorTableBody) return;

    donorTableBody.innerHTML = `<tr><td colspan="5" class="empty-row">Loading donors...</td></tr>`;

    if (!isGoogleSheetConfigured()) {
        allDonors = getLocalDonors();
        renderDonors();
        return;
    }

    try {
        const response = await fetch(GOOGLE_SCRIPT_URL);
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }
        const data = await response.json();
        allDonors = Array.isArray(data.donors) ? data.donors : [];
        renderDonors();
    } catch (error) {
        donorTableBody.innerHTML = `<tr><td colspan="5" class="empty-row">Could not load donors from Google Sheet (${error.message}).</td></tr>`;
    }
}

if (donorForm) {
    donorForm.addEventListener("submit", async (event) => {
        event.preventDefault();
        const donor = getFormPayload();

        submitBtn.disabled = true;
        submitBtn.textContent = "Saving...";
        formStatus.className = "status-message";

        try {
            if (isGoogleSheetConfigured()) {
                await saveToGoogleSheet(donor);
                showStatus("Registration successful! Your details were saved to Google Sheets.", "success");
            } else {
                saveLocalDonor(donor);
                showStatus("Saved in Demo Mode (localStorage). Add your Google Apps Script URL in script.js to store in Google Sheets.", "success");
            }

            donorForm.reset();
            await loadDonors();
        } catch (error) {
            showStatus(`Could not save registration: ${error.message}`, "error");
        } finally {
            submitBtn.disabled = false;
            submitBtn.textContent = "Submit Registration";
        }
    });
}

if (filterBloodGroup) {
    filterBloodGroup.addEventListener("change", renderDonors);
}

if (refreshBtn) {
    refreshBtn.addEventListener("click", loadDonors);
}

// Header scroll shadow and mobile hamburger menu
function initHeader() {
    const header = document.getElementById("siteHeader");
    const menuToggle = document.getElementById("menuToggle");
    const siteNav = document.getElementById("siteNav");

    if (header) {
        const onScroll = () => {
            header.classList.toggle("scrolled", window.scrollY > 12);
        };
        window.addEventListener("scroll", onScroll, { passive: true });
        onScroll();
    }

    if (menuToggle && siteNav) {
        menuToggle.addEventListener("click", () => {
            const isOpen = siteNav.classList.toggle("open");
            menuToggle.classList.toggle("open", isOpen);
            menuToggle.setAttribute("aria-expanded", String(isOpen));
        });
    }
}

// Scroll reveal animation for cards and sections
function initScrollReveal() {
    const revealItems = document.querySelectorAll(".reveal");
    if (!revealItems.length) return;

    if (!("IntersectionObserver" in window)) {
        revealItems.forEach((el) => el.classList.add("is-visible"));
        return;
    }

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.1 }
    );

    revealItems.forEach((el) => observer.observe(el));
}

// Smooth 3D mouse-tracking tilt + specular spotlight on .card-3d elements
function init3DTilt() {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion || "ontouchstart" in window) return;

    const cards = document.querySelectorAll(".card-3d");
    cards.forEach((card) => {
        const maxTilt = card.classList.contains("hero") ? 5 : 8;

        card.addEventListener("mousemove", (event) => {
            const rect = card.getBoundingClientRect();
            const px = ((event.clientX - rect.left) / rect.width) * 100;
            const py = ((event.clientY - rect.top) / rect.height) * 100;
            const x = px / 100 - 0.5;
            const y = py / 100 - 0.5;
            const rotateX = (-y * maxTilt).toFixed(2);
            const rotateY = (x * maxTilt).toFixed(2);

            card.style.setProperty("--mx", `${px.toFixed(1)}%`);
            card.style.setProperty("--my", `${py.toFixed(1)}%`);
            card.style.transform = `perspective(950px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
        });

        card.addEventListener("mouseleave", () => {
            card.style.transform = "perspective(950px) rotateX(0deg) rotateY(0deg) translateY(0)";
        });
    });
}

// Interactive 3D mouse parallax on the Hero 3D Blood Orb stage
function initHeroOrb3D() {
    const stage = document.querySelector(".hero-3d-stage");
    const hero = document.querySelector(".hero");
    if (!stage || !hero) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    hero.addEventListener("mousemove", (event) => {
        const rect = hero.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        stage.style.transform = `rotateX(${(-y * 20).toFixed(2)}deg) rotateY(${(x * 20).toFixed(2)}deg)`;
    });

    hero.addEventListener("mouseleave", () => {
        stage.style.transform = "rotateX(0deg) rotateY(0deg)";
    });
}

// Smooth page-fade transition when navigating between HTML pages
function initPageTransitions() {
    window.addEventListener("pageshow", () => {
        document.body.classList.remove("page-leaving");
    });

    const navLinks = document.querySelectorAll("a[href$='.html']");
    navLinks.forEach((link) => {
        link.addEventListener("click", (event) => {
            const href = link.getAttribute("href");
            if (!href || event.ctrlKey || event.metaKey || event.shiftKey) return;

            event.preventDefault();
            document.body.classList.add("page-leaving");
            setTimeout(() => {
                window.location.href = href;
            }, 180);
        });
    });
}

updateConnectionBadge();
loadDonors();
initHeader();
initScrollReveal();
init3DTilt();
initHeroOrb3D();
initPageTransitions();

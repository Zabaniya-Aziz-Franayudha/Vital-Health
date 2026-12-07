document.addEventListener('DOMContentLoaded', () => {

    if (window.lucide) {
        lucide.createIcons();
    }

    const heroButtons = document.querySelectorAll("#home button");
    if (heroButtons[0]) {
        heroButtons[0].addEventListener("click", () => {
            document.querySelector("#dokter")?.scrollIntoView({ behavior: "smooth" });
        });
    }
    if (heroButtons[1]) {
        heroButtons[1].addEventListener("click", () => {
            document.querySelector("#kalkulator")?.scrollIntoView({ behavior: "smooth" });
        });
    }

    // Pencarian Global di Navbar
    const globalSearch = document.getElementById("search");
    if (globalSearch) {
        globalSearch.addEventListener("input", (e) => {
            const keyword = e.target.value.toLowerCase();
            document.querySelectorAll("#dokter .grid-cols-4 > div, #panduan-edukasi .grid-cols-3 > div").forEach((card) => {
                const match = card.textContent.toLowerCase().includes(keyword);
                card.style.display = match ? "" : "none";
            });
        });
    }

    // TAB SWITCHER KALKULATOR (Hitung BMI | Estimasi Kalori | Asupan Air)
    const tabButtons = document.querySelectorAll("#kalkulator > div:first-child button");
    const panels = {
        0: document.getElementById("bmi"),
        1: document.getElementById("kalori"),
        2: document.getElementById("asupan-air"),
    };

    function setActiveTab(activeIndex) {
        tabButtons.forEach((btn, idx) => {
            if (idx === activeIndex) {
                btn.className = "inline-flex items-center justify-center gap-2 bg-white text-slate-900 font-bold text-sm px-4 py-2.5 rounded-xl shadow-xs hover:text-[#0284C7] transition cursor-pointer";
                panels[idx]?.classList.remove("hidden");
            } else {
                btn.className = "inline-flex items-center justify-center gap-2 bg-transparent text-slate-600 font-semibold text-sm px-4 py-2.5 rounded-xl hover:bg-white/60 hover:text-slate-900 transition cursor-pointer";
                panels[idx]?.classList.add("hidden");
            }
        });
    }

    tabButtons.forEach((btn, idx) => {
        btn.addEventListener("click", () => setActiveTab(idx));
    });
    setActiveTab(0);

// KALKULATOR BMI (INDEKS MASSA TUBUH)
    const bmiSection = document.getElementById("bmi");
    if (bmiSection) {
        const bmiLeft = bmiSection.children[0];
        const bmiRight = bmiSection.children[1];
        const genderBtns = bmiLeft.querySelectorAll("button");

        let bmiGender = "male";
        genderBtns.forEach((btn, idx) => {
            btn.addEventListener("click", () => {
                bmiGender = idx === 0 ? "male" : "female";
                genderBtns.forEach((b, i) => {
                    b.className = i === idx
                        ? "inline-flex items-center justify-center gap-2 bg-[#0284C7] text-white font-semibold text-sm px-4 py-3 rounded-xl shadow-xs hover:bg-[#0369A1] transition cursor-pointer"
                        : "inline-flex items-center justify-center gap-2 bg-white text-slate-700 font-semibold text-sm border border-slate-200 px-4 py-3 rounded-xl hover:bg-slate-50 transition cursor-pointer";
                });
                hitungBMI();
            });
        });

        const inputWrapper = document.createElement("div");
        inputWrapper.className = "grid grid-cols-2 gap-3 pt-2";
        inputWrapper.innerHTML = `
            <div class="bg-white p-3.5 rounded-xl border border-slate-200">
                <div class="flex justify-between text-xs font-bold mb-2">
                    <span class="text-slate-600">Tinggi Badan</span>
                    <span id="bmi-height-label" class="text-[#0284C7]">170 cm</span>
                </div>
                <input type="range" id="bmi-height-input" min="120" max="220" value="170" class="w-full accent-[#0284C7] cursor-pointer">
            </div>
            <div class="bg-white p-3.5 rounded-xl border border-slate-200">
                <div class="flex justify-between text-xs font-bold mb-2">
                    <span class="text-slate-600">Berat Badan</span>
                    <span id="bmi-weight-label" class="text-[#0284C7]">65 kg</span>
                </div>
                <input type="range" id="bmi-weight-input" min="30" max="160" value="65" class="w-full accent-[#0284C7] cursor-pointer">
            </div>
        `;
        bmiLeft.appendChild(inputWrapper);

        const heightSlider = document.getElementById("bmi-height-input");
        const weightSlider = document.getElementById("bmi-weight-input");

        function hitungBMI() {
            const h = parseFloat(heightSlider.value);
            const w = parseFloat(weightSlider.value);
            document.getElementById("bmi-height-label").textContent = `${h} cm`;
            document.getElementById("bmi-weight-label").textContent = `${w} kg`;

            const hMeter = h / 100;
            const bmi = (w / (hMeter * hMeter)).toFixed(1);
            const minIdeal = (18.5 * hMeter * hMeter).toFixed(1);
            const maxIdeal = (22.9 * hMeter * hMeter).toFixed(1);

            let status = "Berat Badan Normal / Ideal";
            let badgeColor = "bg-emerald-50 text-emerald-600";
            let textColor = "text-emerald-600";
            let saran = "Komposisi tubuh Anda berada dalam rentang sehat standar WHO. Pertahankan pola makan seimbang.";

            if (bmi < 18.5) {
                status = "Berat Badan Kurang (Underweight)";
                badgeColor = "bg-amber-50 text-amber-600";
                textColor = "text-amber-600";
                saran = "Tingkatkan asupan kalori harian dengan protein berkualitas dan karbohidrat kompleks.";
            } else if (bmi >= 23 && bmi <= 27.4) {
                status = "Berat Badan Berlebih (Overweight)";
                badgeColor = "bg-orange-50 text-orange-600";
                textColor = "text-orange-600";
                saran = "Kurangi konsumsi gula tambahan dan lakukan olahraga kardio minimal 150 menit per minggu.";
            } else if (bmi >= 27.5) {
                status = "Obesitas";
                badgeColor = "bg-rose-50 text-rose-600";
                textColor = "text-rose-600";
                saran = "Disarankan berkonsultasi dengan dokter gizi klinis untuk program penurunan berat badan terukur.";
            }

            bmiRight.innerHTML = `
                <div class="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
                    <h1 class="text-xs font-bold tracking-wider uppercase text-slate-400">HASIL ANALISIS BMI</h1>
                    <span class="${badgeColor} text-xs font-bold px-3 py-1 rounded-full">${bmiGender === "male" ? "Pria" : "Wanita"}</span>
                </div>
                <div class="text-center my-2">
                    <div class="text-5xl font-extrabold text-slate-900">${bmi}</div>
                    <div class="text-sm font-bold ${textColor} mt-1">${status}</div>
                </div>
                <div class="bg-sky-50/70 border border-sky-100 rounded-xl p-3.5 mt-4">
                    <div class="text-xs text-slate-600">Berat Badan Ideal untuk Tinggi <strong>${h} cm</strong>:</div>
                    <div class="text-sm font-extrabold text-[#0284C7] mt-0.5">${minIdeal} kg – ${maxIdeal} kg</div>
                </div>
                <p class="text-xs text-slate-500 mt-3 leading-relaxed">${saran}</p>
            `;
        }

        heightSlider.addEventListener("input", hitungBMI);
        weightSlider.addEventListener("input", hitungBMI);
        hitungBMI();
    }

    // KALKULATOR ESTIMASI KALORI (HARRIS-BENEDICT & TDEE)
    const kaloriSection = document.getElementById("kalori");
    if (kaloriSection) {
        const kaloriRight = kaloriSection.children[1];
        const genderSelect = document.getElementById("gender");
        const ageInput = document.getElementById("age");
        const weightInput = kaloriSection.querySelector("#weight");
        const heightInput = document.getElementById("height");
        const activitySelect = document.getElementById("activity");
        const goalButtons = kaloriSection.querySelectorAll("button");

        if (!ageInput.value) ageInput.value = 24;
        if (!weightInput.value) weightInput.value = 65;
        if (!heightInput.value) heightInput.value = 170;

        let selectedGoal = "maintain";

        goalButtons.forEach((btn, idx) => {
            btn.addEventListener("click", (e) => {
                e.preventDefault();
                selectedGoal = idx === 0 ? "lose" : idx === 1 ? "maintain" : "gain";
                goalButtons.forEach((b, i) => {
                    b.className = i === idx
                        ? "inline-flex items-center gap-1.5 bg-[#0284C7] text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-xs hover:bg-[#0369A1] transition cursor-pointer"
                        : "inline-flex items-center gap-1.5 bg-white text-slate-700 border border-slate-200 text-xs font-bold px-4 py-2.5 rounded-xl hover:border-[#0284C7] hover:text-[#0284C7] transition cursor-pointer";
                });
                hitungKalori();
            });
        });

        function hitungKalori() {
            const gender = genderSelect.value;
            const age = parseFloat(ageInput.value) || 25;
            const weight = parseFloat(weightInput.value) || 65;
            const height = parseFloat(heightInput.value) || 170;
            const activity = activitySelect.value;

            let bmr = gender === "male"
                ? 88.362 + 13.397 * weight + 4.799 * height - 5.677 * age
                : 447.593 + 9.247 * weight + 3.098 * height - 4.330 * age;

            const multipliers = {
                sedentary: 1.2,
                light: 1.375,
                moderate: 1.55,
                active: 1.725,
                very_active: 1.9,
            };

            let tdee = bmr * (multipliers[activity] || 1.2);
            let labelGoal = "Mempertahankan Berat Badan";
            if (selectedGoal === "lose") {
                tdee -= 500;
                labelGoal = "Defisit Kalori (Menurunkan Berat)";
            } else if (selectedGoal === "gain") {
                tdee += 400;
                labelGoal = "Surplus Kalori (Meningkatkan Berat)";
            }

            const finalCal = Math.max(1200, Math.round(tdee));
            const protein = Math.round((finalCal * 0.25) / 4);
            const carbs = Math.round((finalCal * 0.50) / 4);
            const fat = Math.round((finalCal * 0.25) / 9);

            kaloriRight.innerHTML = `
                <h1 class="text-xs font-bold tracking-wider uppercase text-slate-400 mb-2">KEBUTUHAN KALORI HARIAN</h1>
                <div class="my-2">
                    <div class="text-4xl font-extrabold text-[#0284C7]">${finalCal.toLocaleString("id-ID")} <span class="text-base font-semibold text-slate-500">kkal/hari</span></div>
                    <p class="text-xs font-semibold text-slate-600 mt-1">Target: ${labelGoal} (BMR: ${Math.round(bmr)} kkal)</p>
                </div>
                <div class="grid grid-cols-3 gap-2 mt-4 pt-4 border-t border-slate-100 text-center">
                    <div class="bg-slate-50 p-2.5 rounded-xl">
                        <div class="text-[11px] text-slate-400 font-semibold">Karbohidrat</div>
                        <div class="text-sm font-extrabold text-slate-800">${carbs}g</div>
                    </div>
                    <div class="bg-slate-50 p-2.5 rounded-xl">
                        <div class="text-[11px] text-slate-400 font-semibold">Protein</div>
                        <div class="text-sm font-extrabold text-slate-800">${protein}g</div>
                    </div>
                    <div class="bg-slate-50 p-2.5 rounded-xl">
                        <div class="text-[11px] text-slate-400 font-semibold">Lemak</div>
                        <div class="text-sm font-extrabold text-slate-800">${fat}g</div>
                    </div>
                </div>
            `;
        }

        [genderSelect, ageInput, weightInput, heightInput, activitySelect].forEach((el) => {
            el.addEventListener("input", hitungKalori);
            el.addEventListener("change", hitungKalori);
        });
        hitungKalori();
    }

    // KALKULATOR & TRACKER ASUPAN AIR HARIAN
    const airSection = document.getElementById("asupan-air");
    if (airSection) {
        const airLeft = airSection.children[0];
        const airRight = airSection.children[1];
        const airSliders = airLeft.querySelectorAll('input[type="range"]');
        const airWeightRange = airSliders[0];
        const airActRange = airSliders[1];
        const weatherButtons = airLeft.querySelectorAll("button");

        airWeightRange.value = 65;
        airActRange.value = 30;

        let weatherBonus = 0;
        let glassesDrunk = 0;
        let targetGlasses = 8;

        weatherButtons.forEach((btn, idx) => {
            btn.addEventListener("click", () => {
                weatherBonus = idx === 2 ? 500 : idx === 0 ? -150 : 0;
                weatherButtons.forEach((b, i) => {
                    b.className = i === idx
                        ? "inline-flex items-center gap-1.5 bg-[#0284C7] text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-xs hover:bg-[#0369A1] transition cursor-pointer"
                        : "inline-flex items-center gap-1.5 bg-white text-slate-700 border border-slate-200 text-xs font-bold px-4 py-2.5 rounded-xl hover:border-[#0284C7] transition cursor-pointer";
                });
                hitungAir();
            });
        });

        function renderGlasses() {
            const container = document.getElementById("glass-tracker-grid");
            const counterText = document.getElementById("glass-counter-text");
            if (!container || !counterText) return;

            counterText.textContent = `Logger Minum: ${glassesDrunk} dari ${targetGlasses} gelas (${glassesDrunk * 250} ml)`;
            container.innerHTML = "";
            for (let i = 1; i <= targetGlasses; i++) {
                const filled = i <= glassesDrunk;
                const glassBtn = document.createElement("button");
                glassBtn.type = "button";
                glassBtn.title = `Gelas ke-${i} (250 ml)`;
                glassBtn.className = filled
                    ? "h-10 rounded-lg bg-[#0284C7] text-white text-xs font-bold shadow-2xs transition cursor-pointer"
                    : "h-10 rounded-lg bg-slate-100 text-slate-400 hover:bg-sky-50 hover:text-[#0284C7] text-xs font-bold border border-slate-200 transition cursor-pointer";
                glassBtn.textContent = `${i}`;
                glassBtn.addEventListener("click", () => {
                    glassesDrunk = glassesDrunk === i ? i - 1 : i;
                    renderGlasses();
                });
                container.appendChild(glassBtn);
            }
        }

        function hitungAir() {
            const w = parseFloat(airWeightRange.value);
            const mins = parseFloat(airActRange.value);

            const totalMl = Math.round(w * 30 + mins * 12 + weatherBonus);
            const liters = (totalMl / 1000).toFixed(2);
            targetGlasses = Math.max(4, Math.round(totalMl / 250));
            if (glassesDrunk > targetGlasses) glassesDrunk = targetGlasses;

            airRight.innerHTML = `
                <h1 class="text-xs font-bold tracking-wider uppercase text-slate-400">TARGET HIDRASI HARIAN</h1>
                <p class="text-xs text-slate-500">Berat: <strong>${w} kg</strong> • Aktivitas: <strong>${mins} menit</strong></p>
                <div class="grid grid-cols-2 gap-3">
                    <div class="bg-sky-50 text-[#0284C7] border border-sky-100 px-4 py-3 rounded-xl text-center">
                        <div class="text-[11px] font-semibold">Target Hidrasi</div>
                        <div class="text-lg font-extrabold">${liters} Liter</div>
                    </div>
                    <div class="bg-cyan-50 text-cyan-700 border border-cyan-100 px-4 py-3 rounded-xl text-center">
                        <div class="text-[11px] font-semibold">Kebutuhan Air</div>
                        <div class="text-lg font-extrabold">${totalMl} ml</div>
                    </div>
                </div>
                <h1 id="glass-counter-text" class="text-sm font-bold text-slate-800 pt-2">Logger Minum: ${glassesDrunk} dari ${targetGlasses} gelas</h1>
                <p class="text-xs text-slate-500">Klik pada gelas (250 ml/gelas) untuk mencatat konsumsi air:</p>
                <div id="glass-tracker-grid" class="grid grid-cols-5 sm:grid-cols-8 gap-2 pt-1"></div>
            `;
            renderGlasses();
        }

        airWeightRange.addEventListener("input", hitungAir);
        airActRange.addEventListener("input", hitungAir);
        hitungAir();
    }

    // FILTER & PENCARIAN DOKTER + MODAL KONSULTASI / RESERVASI
    const dokterSection = document.getElementById("dokter");
    if (dokterSection) {
        const searchInput = dokterSection.querySelector('input[type="text"]');
        const searchBtn = dokterSection.querySelector("div:first-child button");
        const categoryBtns = dokterSection.querySelectorAll(".grid-flow-col button");
        const doctorCards = dokterSection.querySelectorAll(".grid-cols-4 > div");

        const sampleDoctors = [
            { name: "dr. Budi Santoso, Sp.PD", spec: "Spesialis Penyakit Dalam", cat: "Dokter Umum & Penyakit Dalam" },
            { name: "dr. Amanda Sharma, Sp.A", spec: "Spesialis Anak (Pediatri)", cat: "Spesialis Anak (Pediatri)" },
            { name: "dr. Sarah Jenkins, Sp.JP", spec: "Spesialis Jantung (Kardiologi)", cat: "Jantung (Kardiologi)" },
            { name: "dr. Larasati Putri, Sp.KK", spec: "Spesialis Kulit & Alergi", cat: "Kulit & Alergi" },
            { name: "dr. Kevin Pratama, Sp.KJ", spec: "Spesialis Kesehatan Jiwa", cat: "Kesehatan Jiwa" },
            { name: "dr. Nadia Kusuma, Sp.GK", spec: "Spesialis Gizi Klinis", cat: "Gizi Klinis" },
        ];

        doctorCards.forEach((card, i) => {
            const doc = sampleDoctors[i % sampleDoctors.length];
            card.dataset.category = doc.cat;
            const titleEl = card.querySelector("h2");
            const specEl = card.querySelector("p");
            if (titleEl) titleEl.textContent = doc.name;
            if (specEl) specEl.textContent = doc.spec;

            const cardBtns = card.querySelectorAll("button");
            cardBtns.forEach((btn) => {
                btn.addEventListener("click", () => {
                    openModal(
                        btn.textContent.trim(),
                        `Layanan <strong>${btn.textContent.trim()}</strong> bersama <strong>${doc.name}</strong> (${doc.spec}). Silakan isi nama dan keluhan singkat Anda di bawah ini:`,
                        true
                    );
                });
            });
        });

        function filterDoctors() {
            const query = (searchInput?.value || "").toLowerCase();
            const activeCatBtn = Array.from(categoryBtns).find((b) => b.classList.contains("bg-[#0284C7]"));
            const activeCat = activeCatBtn ? activeCatBtn.textContent.trim() : "Semua Spesialis";

            doctorCards.forEach((card) => {
                const textMatch = card.textContent.toLowerCase().includes(query);
                const catMatch = activeCat === "Semua Spesialis" || card.dataset.category === activeCat;
                card.style.display = textMatch && catMatch ? "" : "none";
            });
        }

        categoryBtns.forEach((btn) => {
            btn.addEventListener("click", () => {
                categoryBtns.forEach((b) => {
                    b.className = "inline-flex items-center gap-1.5 bg-white text-slate-600 border border-slate-200 text-xs font-semibold px-4 py-2.5 rounded-xl hover:bg-slate-50 transition cursor-pointer";
                });
                btn.className = "inline-flex items-center gap-1.5 bg-[#0284C7] text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-xs cursor-pointer";
                filterDoctors();
            });
        });

        searchInput?.addEventListener("input", filterDoctors);
        searchBtn?.addEventListener("click", filterDoctors);
    }

    // PANDUAN EDUKASI & DARURAT MEDIS & FAQ ACCORDION & TANYA DOKTER CEPAT
    document.querySelectorAll("#panduan-edukasi button").forEach((btn) => {
        btn.addEventListener("click", () => {
            const card = btn.closest("div");
            const title = card.querySelector("h3")?.textContent || "Artikel Kesehatan";
            openModal(
                title,
                `<p class="mb-3">Artikel medis ini disusun dan ditinjau oleh tim dokter mitra <strong>VitalHealth</strong> berdasarkan pedoman klinis terkini.</p>
                 <p>Menjaga pola makan bergizi seimbang, hidrasi yang cukup, istirahat 7–8 jam setiap malam, serta pemeriksaan indikator vital secara berkala merupakan langkah preventif utama untuk menjaga kesehatan jangka panjang.</p>`,
                false
            );
        });
    });

    document.querySelectorAll("#darurat-medis button").forEach((btn) => {
        btn.addEventListener("click", () => {
            const label = btn.textContent.trim();
            openModal(
                `Layanan ${label}`,
                `<div class="bg-rose-50 border border-rose-200 text-rose-800 p-4 rounded-xl text-sm">
                    <strong>Peringatan Darurat:</strong> Anda akan terhubung dengan layanan darurat medis nasional (<strong>119 / 112</strong>). Pastikan lokasi Anda aktif agar ambulans terdekat dapat segera dikirim.
                 </div>`,
                false
            );
        });
    });

    document.querySelectorAll("#faq .grid-cols-2 > div").forEach((item) => {
        const question = item.querySelector("h3");
        const answer = item.querySelector("p");
        if (question && answer) {
            question.classList.add("cursor-pointer", "flex", "justify-between", "items-center");
            question.innerHTML += `<span class="text-[#0284C7] text-lg font-bold ml-2">+</span>`;
            question.addEventListener("click", () => {
                const isHidden = answer.classList.toggle("hidden");
                question.querySelector("span").textContent = isHidden ? "+" : "−";
            });
        }
    });

    const floatingBtn = document.querySelector(".fixed.bottom-6.right-6 button");
    if (floatingBtn) {
        floatingBtn.addEventListener("click", () => {
            openModal(
                "Tanya Dokter Cepat (Respon ~3 Menit)",
                "Dokter umum siaga kami siap membantu triase awal keluhan Anda 24/7. Tuliskan gejala utama yang Anda rasakan:",
                true
            );
        });
    }

    // HELPER MODAL POPUP DINAMIS
    const modal = document.createElement("div");
    modal.id = "vital-modal";
    modal.className = "fixed inset-0 z-50 hidden items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4";
    modal.innerHTML = `
        <div id="modal-box" class="bg-white rounded-3xl max-w-md w-full max-h-[90vh] flex flex-col p-6 sm:p-7 shadow-2xl border border-slate-100 space-y-4 transition-all">
            <div class="flex items-center justify-between border-b border-slate-100 pb-3 shrink-0">
                <h3 id="modal-title" class="text-lg font-extrabold text-slate-900">Judul Modal</h3>
                <button id="modal-close" class="w-8 h-8 rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 font-bold cursor-pointer">✕</button>
            </div>
            <div id="modal-body" class="text-sm text-slate-600 leading-relaxed overflow-y-auto pr-1"></div>
            <form id="modal-form" class="space-y-3 hidden shrink-0">
                <input type="text" required placeholder="Nama Lengkap Pasien" class="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#0284C7]">
                <textarea required rows="3" placeholder="Tuliskan keluhan atau jadwal yang diinginkan..." class="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#0284C7]"></textarea>
                <button type="submit" class="w-full bg-[#0284C7] hover:bg-[#0369A1] text-white font-bold text-sm py-3 rounded-xl shadow-xs transition cursor-pointer">Kirim Permintaan</button>
            </form>
        </div>
    `;
    document.body.appendChild(modal);

    function openModal(title, bodyHtml, withForm = false) {
        // Pastikan selalu kembali ke ukuran standar (max-w-md) untuk modal biasa
        const modalBox = document.getElementById("modal-box");
        modalBox.className = "bg-white rounded-3xl max-w-md w-full max-h-[90vh] flex flex-col p-6 sm:p-7 shadow-2xl border border-slate-100 space-y-4 transition-all";

        document.getElementById("modal-title").textContent = title;
        document.getElementById("modal-body").innerHTML = bodyHtml;
        const form = document.getElementById("modal-form");
        if (withForm) {
            form.classList.remove("hidden");
            form.reset();
        } else {
            form.classList.add("hidden");
        }
        modal.classList.remove("hidden");
        modal.classList.add("flex");
    }

    document.getElementById("modal-close").addEventListener("click", () => {
        modal.classList.add("hidden");
        modal.classList.remove("flex");
    });

    modal.addEventListener("click", (e) => {
        if (e.target === modal) {
            modal.classList.add("hidden");
            modal.classList.remove("flex");
        }
    });

    document.getElementById("modal-form").addEventListener("submit", (e) => {
        e.preventDefault();
        document.getElementById("modal-form").classList.add("hidden");
        document.getElementById("modal-body").innerHTML = `
            <div class="bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded-xl text-sm">
                <strong>Berhasil Terkirim!</strong> Permintaan konsultasi Anda telah masuk ke antrean dokter. Estimasi waktu tunggu ~3 menit.
            </div>
        `;
    });

    // API PENYAKIT A-Z (NIH API)
    async function fetchPenyakitByHuruf(huruf = "A") {
        const listContainer = document.getElementById("penyakit-api-list");
        if (!listContainer) return;

        listContainer.innerHTML = `<p class="text-xs text-slate-400 py-4 text-center">Memuat data penyakit berawalan "${huruf}" dari API...</p>`;

        try {
            // Mengambil data kondisi medis & kode ICD-10 dari NIH API
            const url = `https://clinicaltables.nlm.nih.gov/api/conditions/v3/search?terms=${encodeURIComponent(huruf)}&maxList=30&df=consumer_name,icd10cm_codes,info_link_data`;
            const response = await fetch(url);
            const data = await response.json();

            // Format response NIH: [totalCount, codesArray, extraFields, displayArray]
            const results = data[3] || [];

            // Filter agar benar-benar diawali huruf yang dipilih
            const filtered = results.filter((item) =>
                item[0].toLowerCase().startsWith(huruf.toLowerCase())
            );

            if (filtered.length === 0) {
                listContainer.innerHTML = `<p class="text-xs text-slate-500 py-4 text-center">Tidak ada data ditemukan untuk huruf ${huruf}.</p>`;
                return;
            }

            listContainer.innerHTML = filtered
                .map(([namaPenyakit, kodeICD, infoLinks]) => {
                    // Ambil link referensi jika tersedia dari API
                    let linkRef = "#";
                    if (infoLinks) {
                        const firstLink = infoLinks.split(",")[0];
                        if (firstLink.startsWith("http")) linkRef = firstLink;
                    }

                    return `
                        <div class="p-3 rounded-xl border border-slate-100 hover:border-sky-200 hover:bg-sky-50/40 transition flex items-center justify-between gap-3">
                            <div>
                                <div class="text-sm font-bold text-slate-800">${namaPenyakit}</div>
                                <div class="text-[11px] text-slate-400">Kode ICD-10: <span class="font-semibold text-[#0284C7]">${kodeICD || "-"}</span></div>
                            </div>
                            ${
                                linkRef !== "#"
                                    ? `<a href="${linkRef}" target="_blank" rel="noopener" class="text-xs font-bold text-[#0284C7] hover:underline shrink-0">Detail ↗</a>`
                                    : `<span class="text-[11px] text-slate-400 shrink-0">Terverifikasi</span>`
                            }
                        </div>
                    `;
                })
                .join("");
        } catch (error) {
            listContainer.innerHTML = `<p class="text-xs text-rose-500 py-4 text-center">Gagal memuat data dari API. Periksa koneksi internet Anda.</p>`;
        }
    }

    // Hubungkan ke klik menu "Penyakit A-Z" di Navbar
    document.querySelectorAll("nav a").forEach((link) => {
        if (link.textContent.trim() === "Penyakit A-Z") {
            link.addEventListener("click", (e) => {
                e.preventDefault();

                const hurufList = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
                const tombolHurufHtml = hurufList
                    .map(
                        (h) =>
                            `<button type="button" data-letter="${h}" class="az-btn w-7 h-7 rounded-lg text-xs font-bold border border-slate-200 hover:bg-[#0284C7] hover:text-white transition cursor-pointer ${
                                h === "A" ? "bg-[#0284C7] text-white" : "bg-white text-slate-700"
                            }">${h}</button>`
                    )
                    .join("");

                // Gunakan modal yang sudah ada di script.js
                const modalBox = document.getElementById("modal-box");
                const modalTitle = document.getElementById("modal-title");
                const modalBody = document.getElementById("modal-body");
                const modalForm = document.getElementById("modal-form");
                const modal = document.getElementById("vital-modal");

                if (modal && modalBox && modalTitle && modalBody) {
                    modalBox.className = "bg-white rounded-3xl w-[95vw] max-w-6xl max-h-[92vh] flex flex-col p-6 sm:p-8 shadow-2xl border border-slate-100 space-y-5 transition-all";

                    modalTitle.textContent = "Direktori Penyakit A – Z (Bahasa Inggris)";
                    modalForm?.classList.add("hidden");
                    modalBody.innerHTML = `
                        <div class="flex flex-wrap gap-1.5 mb-5">${tombolHurufHtml}</div>
                        <div id="penyakit-api-list" class="max-h-[65vh] overflow-y-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-3 pr-1"></div>
                    `;

                    modal.classList.remove("hidden");
                    modal.classList.add("flex");

                    // Event listener untuk setiap tombol huruf A-Z
                    modalBody.querySelectorAll(".az-btn").forEach((btn) => {
                        btn.addEventListener("click", () => {
                            modalBody.querySelectorAll(".az-btn").forEach((b) => {
                                b.className = "az-btn w-7 h-7 rounded-lg text-xs font-bold border border-slate-200 bg-white text-slate-700 hover:bg-[#0284C7] hover:text-white transition cursor-pointer";
                            });
                            btn.className = "az-btn w-7 h-7 rounded-lg text-xs font-bold border border-[#0284C7] bg-[#0284C7] text-white transition cursor-pointer";
                            fetchPenyakitByHuruf(btn.dataset.letter);
                        });
                    });

                    // Muat huruf A pertama kali
                    fetchPenyakitByHuruf("A");
                }
            });
        }
    });
});
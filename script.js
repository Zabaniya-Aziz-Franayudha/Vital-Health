// 
document.addEventListener('DOMContentLoaded', () => {
    // Inisialisasi ikon lucide jika tersedia
    if (window.lucide) {
        lucide.createIcons();
    }

    // Smooth scroll untuk tombol di hero section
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
    const tabButtons = document.querySelectorAll(".calc-tab");
    const panels = document.querySelectorAll(".calc-panel");

    function setActiveTab(activeTab) {
        const targetId = activeTab.dataset.tab;

        tabButtons.forEach((btn) => {
            if (btn === activeTab) {
                btn.classList.add("active", "bg-white", "text-slate-900", "shadow-xs", "font-bold");
                btn.classList.remove("text-slate-600", "font-semibold");
            } else {
                btn.classList.remove("active", "bg-white", "text-slate-900", "shadow-xs", "font-bold");
                btn.classList.add("text-slate-600", "font-semibold");
            }
        });

        panels.forEach((panel) => {
            if (panel.id === targetId) {
                panel.classList.remove("hidden");
            } else {
                panel.classList.add("hidden");
            }
        });
    }

    tabButtons.forEach((btn) => {
        btn.addEventListener("click", () => setActiveTab(btn));
    });

    // KALKULATOR BMI
    const bmiSection = document.getElementById("bmi");
    if (bmiSection) {
        const genderBtns = bmiSection.querySelectorAll(".gender-btn");
        const heightSlider = document.getElementById("bmi-height");
        const weightSlider = document.getElementById("bmi-weight");
        const ageSlider = document.getElementById("bmi-age");

        genderBtns.forEach((btn) => {
            btn.addEventListener("click", () => {
                genderBtns.forEach((b) => {
                    b.className = "gender-btn bg-white text-slate-700 border border-slate-200 font-semibold py-3 rounded-xl hover:bg-slate-50 transition cursor-pointer";
                });
                btn.className = "gender-btn bg-[#0284C7] text-white font-semibold py-3 rounded-xl shadow-xs transition cursor-pointer";
                hitungBMI();
            });
        });

        function hitungBMI() {
            if (!heightSlider || !weightSlider) return;

            const h = parseFloat(heightSlider.value);
            const w = parseFloat(weightSlider.value);
            const age = ageSlider ? parseFloat(ageSlider.value) : 24;

            document.getElementById("height-val").textContent = h;
            document.getElementById("weight-val").textContent = w;
            if (document.getElementById("age-val")) {
                document.getElementById("age-val").textContent = age;
            }
            document.getElementById("ideal-height-text").textContent = `${h} cm`;

            const hMeter = h / 100;
            const bmi = (w / (hMeter * hMeter)).toFixed(1);
            const minIdeal = (18.5 * hMeter * hMeter).toFixed(1);
            const maxIdeal = (22.9 * hMeter * hMeter).toFixed(1);

            document.getElementById("bmi-score").textContent = bmi;
            document.getElementById("ideal-weight-range").textContent = `${minIdeal} kg – ${maxIdeal} kg`;

            const badge = document.getElementById("bmi-badge");
            const status = document.getElementById("bmi-status");

            if (bmi < 18.5) {
                badge.textContent = "Kurang";
                badge.className = "bg-amber-50 text-amber-600 text-xs font-bold px-3 py-1 rounded-full";
                status.textContent = "Berat Badan Kurang (Underweight)";
                status.className = "text-sm font-bold text-amber-600 mt-1";
            } else if (bmi <= 22.9) {
                badge.textContent = "Optimal";
                badge.className = "bg-emerald-50 text-emerald-600 text-xs font-bold px-3 py-1 rounded-full";
                status.textContent = "Berat Badan Normal / Ideal";
                status.className = "text-sm font-bold text-emerald-600 mt-1";
            } else if (bmi <= 27.4) {
                badge.textContent = "Berlebih";
                badge.className = "bg-orange-50 text-orange-600 text-xs font-bold px-3 py-1 rounded-full";
                status.textContent = "Berat Badan Berlebih (Overweight)";
                status.className = "text-sm font-bold text-orange-600 mt-1";
            } else {
                badge.textContent = "Obesitas";
                badge.className = "bg-rose-50 text-rose-600 text-xs font-bold px-3 py-1 rounded-full";
                status.textContent = "Obesitas";
                status.className = "text-sm font-bold text-rose-600 mt-1";
            }
        }

        heightSlider?.addEventListener("input", hitungBMI);
        weightSlider?.addEventListener("input", hitungBMI);
        ageSlider?.addEventListener("input", hitungBMI);
        hitungBMI();
    }

    // KALKULATOR ESTIMASI KEBUTUHAN KALORI HARIAN
    const kaloriSection = document.getElementById("kalori");
    if (kaloriSection) {
        const kaloriRight = kaloriSection.children[1];
        const genderSelect = kaloriSection.querySelector("#gender");
        const ageInput = kaloriSection.querySelector("#age");
        const weightInput = kaloriSection.querySelector("#weight");
        const heightInput = kaloriSection.querySelector("#height");
        const activitySelect = kaloriSection.querySelector("#activity");
        const goalButtons = kaloriSection.querySelectorAll("button");

        let selectedGoal = "maintain";

        goalButtons.forEach((btn, idx) => {
            btn.addEventListener("click", (e) => {
                e.preventDefault();
                selectedGoal = idx === 0 ? "lose" : idx === 1 ? "maintain" : "gain";
                goalButtons.forEach((b, i) => {
                    b.className = i === idx
                        ? "bg-[#0284C7] text-white text-xs font-bold py-3 px-3 rounded-xl shadow-xs transition cursor-pointer"
                        : "bg-white border border-slate-200 hover:border-sky-400 text-slate-700 text-xs font-bold py-3 px-3 rounded-xl transition cursor-pointer";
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

            let tdee = bmr * (multipliers[activity] || 1.55);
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
                <span class="text-xs font-bold tracking-wider text-slate-400 uppercase block">KEBUTUHAN KALORI HARIAN</span>
                <div class="text-4xl font-extrabold text-[#0284C7]">${finalCal.toLocaleString("id-ID")} <span class="text-base font-semibold text-slate-500">kkal/hari</span></div>
                <p class="text-xs font-semibold text-slate-600">Target: ${labelGoal} (BMR: ${Math.round(bmr)} kkal)</p>
                <div class="grid grid-cols-3 gap-2 pt-3 border-t border-slate-100 text-center">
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
            el?.addEventListener("input", hitungKalori);
            el?.addEventListener("change", hitungKalori);
        });
        hitungKalori();
    }

    // KALKULATOR ASUPAN AIR MINERAL HARIAN
    const airSection = document.getElementById("asupan-air");
    if (airSection) {
        const airLeft = airSection.children[0];
        const airRight = airSection.children[1];
        const airSliders = airLeft.querySelectorAll('input[type="range"]');
        const airWeightRange = airSliders[0];
        const airActRange = airSliders[1];
        const valueLabels = airLeft.querySelectorAll("span.text-\\[\\#0284C7\\]");
        const weatherButtons = airLeft.querySelectorAll("button");

        let weatherBonus = 0;
        let glassesDrunk = 0;
        let targetGlasses = 9;

        weatherButtons.forEach((btn, idx) => {
            btn.addEventListener("click", () => {
                weatherBonus = idx === 2 ? 500 : idx === 0 ? -150 : 0;
                weatherButtons.forEach((b, i) => {
                    b.className = i === idx
                        ? "bg-[#0284C7] text-white text-xs font-bold py-2.5 rounded-xl cursor-pointer transition"
                        : "bg-white border border-slate-200 text-slate-700 text-xs font-bold py-2.5 rounded-xl cursor-pointer transition";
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
                    ? "h-9 rounded-lg bg-[#0284C7] text-white text-xs font-bold shadow-2xs transition cursor-pointer"
                    : "h-9 rounded-lg bg-slate-100 text-slate-400 hover:bg-sky-50 hover:text-[#0284C7] text-xs font-bold border border-slate-200 transition cursor-pointer";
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

            if (valueLabels[0]) valueLabels[0].textContent = `${w} kg`;
            if (valueLabels[1]) valueLabels[1].textContent = `${mins} Menit`;

            const totalMl = Math.round(w * 30 + mins * 12 + weatherBonus);
            const liters = (totalMl / 1000).toFixed(2);
            targetGlasses = Math.max(4, Math.round(totalMl / 250));
            if (glassesDrunk > targetGlasses) glassesDrunk = targetGlasses;

            airRight.innerHTML = `
                <span class="text-xs font-bold tracking-wider text-slate-400 uppercase block">TARGET HIDRASI HARIAN</span>
                <div class="text-4xl font-extrabold text-cyan-600">${liters} Liter</div>
                <p class="text-xs text-slate-500">Setara dengan ±${targetGlasses} gelas air mineral (250 ml) per hari (${totalMl.toLocaleString("id-ID")} ml).</p>
                <div class="pt-3 border-t border-slate-100 text-left space-y-2">
                    <div id="glass-counter-text" class="text-xs font-bold text-slate-800">Logger Minum: ${glassesDrunk} dari ${targetGlasses} gelas</div>
                    <div id="glass-tracker-grid" class="grid grid-cols-5 sm:grid-cols-6 gap-1.5"></div>
                </div>
            `;
            renderGlasses();
        }

        airWeightRange?.addEventListener("input", hitungAir);
        airActRange?.addEventListener("input", hitungAir);
        hitungAir();
    }

    // FILTER & PENCARIAN DOKTER + MODAL KONSULTASI / RESERVASI
    const dokterSection = document.getElementById("dokter");
    if (dokterSection) {
        const searchInput = dokterSection.querySelector('input[type="text"]');
        const searchBtn = dokterSection.querySelector(".grid.grid-cols-1.lg\\:grid-cols-2 button");
        const filterContainer = dokterSection.querySelector(".overflow-x-auto");
        const filterBtns = filterContainer ? filterContainer.querySelectorAll("button") : [];
        const doctorGrid = dokterSection.querySelector(".grid.grid-cols-1.sm\\:grid-cols-2");
        const doctorCards = doctorGrid ? Array.from(doctorGrid.children) : [];

        let activeCategory = "Semua Spesialis";

        function filterDoctors() {
            const keyword = (searchInput?.value || "").toLowerCase().trim();

            doctorCards.forEach((card) => {
                const name = (card.querySelector("h2")?.textContent || "").toLowerCase();
                const spec = (card.querySelector("p")?.textContent || "").toLowerCase();

                let matchCategory = false;
                const cat = activeCategory.toLowerCase();
                if (cat.includes("semua")) {
                    matchCategory = true;
                } else if (cat.includes("penyakit dalam") && spec.includes("penyakit dalam")) {
                    matchCategory = true;
                } else if (cat.includes("anak") && spec.includes("anak")) {
                    matchCategory = true;
                } else if (cat.includes("jantung") && spec.includes("jantung")) {
                    matchCategory = true;
                } else if (cat.includes("kulit") && spec.includes("kulit")) {
                    matchCategory = true;
                } else if (cat.includes("jiwa") && spec.includes("jiwa")) {
                    matchCategory = true;
                } else if (cat.includes("gizi") && spec.includes("gizi")) {
                    matchCategory = true;
                }

                const matchSearch = !keyword || name.includes(keyword) || spec.includes(keyword);

                if (matchCategory && matchSearch) {
                    card.classList.remove("hidden");
                } else {
                    card.classList.add("hidden");
                }
            });
        }

        filterBtns.forEach((btn) => {
            btn.addEventListener("click", () => {
                activeCategory = btn.textContent.trim();

                filterBtns.forEach((b) => {
                    b.className = "shrink-0 inline-flex items-center gap-1.5 bg-white text-slate-600 border border-slate-200 text-xs font-semibold px-4 py-2.5 rounded-xl hover:bg-slate-50 transition cursor-pointer";
                });
                btn.className = "shrink-0 inline-flex items-center gap-1.5 bg-[#0284C7] text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-xs cursor-pointer";

                filterDoctors();
            });
        });

        searchInput?.addEventListener("input", filterDoctors);
        searchBtn?.addEventListener("click", (e) => {
            e.preventDefault();
            filterDoctors();
        });

        doctorCards.forEach((card) => {
            const docName = card.querySelector("h2")?.textContent.trim() || "Dokter Spesialis";
            const docSpec = card.querySelector("p")?.textContent.trim() || "";
            const actionBtns = card.querySelectorAll("button");

            // Konsultasi Online
            actionBtns[0]?.addEventListener("click", () => {
                if (typeof openModal === "function") {
                    openModal(
                        `Konsultasi Online — ${docName}`,
                        `<p class="mb-2 text-xs font-semibold text-[#0284C7]">${docSpec}</p>
                         <p class="text-xs text-slate-500">Isi data diri dan keluhan utama Anda untuk memulai sesi telekonsultasi langsung dengan dokter.</p>`,
                        true
                    );
                }
            });

            // Reservasi Janji Temu
            actionBtns[1]?.addEventListener("click", () => {
                if (typeof openModal === "function") {
                    openModal(
                        `Reservasi Janji Temu — ${docName}`,
                        `<p class="mb-2 text-xs font-semibold text-[#0284C7]">${docSpec}</p>
                         <p class="text-xs text-slate-500">Tuliskan tanggal dan jam kunjungan yang Anda inginkan untuk pemeriksaan tatap muka di klinik.</p>`,
                        true
                    );
                }
            });
        });
    }

    // PANDUAN EDUKASI & DARURAT MEDIS & FAQ ACCORDION & TANYA DOKTER CEPAT
    const artikelDetail = {
        "Memahami Hasil Cek Darah Lengkap": `
            <p class="mb-3">Pemeriksaan darah lengkap (<em>Complete Blood Count</em>) mengevaluasi tiga komponen utama sel darah:</p>
            <ul class="list-disc pl-5 space-y-1.5 mb-3">
                <li><strong>Hemoglobin (Hb):</strong> Normal 13–17 g/dL (pria) dan 12–15 g/dL (wanita). Kadar rendah menandakan risiko anemia.</li>
                <li><strong>Leukosit (Sel Darah Putih):</strong> Normal 4.000–10.000/µL. Peningkatan sering berkaitan dengan infeksi atau peradangan.</li>
                <li><strong>Trombosit:</strong> Normal 150.000–450.000/µL. Berperan penting dalam proses pembekuan darah.</li>
            </ul>
            <p>Selalu konsultasikan hasil laboratorium bersama dokter untuk interpretasi sesuai kondisi klinis Anda.</p>
        `,
        "Panduan Gizi Seimbang & Porsi Harian": `
            <p class="mb-3">Konsep <strong>Isi Piringku</strong> dari Kemenkes RI membagi satu piring makan menjadi:</p>
            <ul class="list-disc pl-5 space-y-1.5 mb-3">
                <li><strong>50% Sayur dan Buah:</strong> Sumber serat, vitamin, dan mineral antioksidan.</li>
                <li><strong>50% Makanan Pokok & Lauk Pauk:</strong> Karbohidrat kompleks (nasi merah, kentang, ubi) serta protein hewani/nabati rendah lemak.</li>
            </ul>
            <p>Batasi konsumsi harian maksimal <strong>4 sdm gula</strong>, <strong>1 sdt garam</strong>, dan <strong>5 sdm lemak/minyak</strong> (G4G1L5).</p>
        `,
        "Mencegah Hipertensi Sejak Usia Muda": `
            <p class="mb-3">Tekanan darah normal berada di bawah <strong>120/80 mmHg</strong>. Hipertensi sering muncul tanpa gejala hingga memicu komplikasi jantung atau ginjal.</p>
            <p>Langkah pencegahan utama meliputi mengurangi makanan tinggi natrium/instan, olahraga aerobik rutin 30 menit per hari, menjaga berat badan ideal, serta berhenti merokok.</p>
        `,
        "Bijak Menggunakan Antibiotik & Obat Bebas": `
            <p class="mb-3">Antibiotik hanya efektif untuk mengatasi <strong>infeksi bakteri</strong>, bukan infeksi virus seperti flu biasa atau batuk pilek ringan.</p>
            <p>Habiskan antibiotik sesuai durasi resep dokter meskipun gejala sudah membaik, dan perhatikan tanda lingkaran pada kemasan obat (Hijau: bebas, Biru: bebas terbatas, Merah dengan huruf K: wajib resep dokter).</p>
        `,
        "Manajemen Stres & Kualitas Tidur Sehat": `
            <p class="mb-3">Kurang tidur kronis meningkatkan hormon kortisol yang memicu gangguan metabolisme dan tekanan darah.</p>
            <p>Terapkan jadwal tidur konsisten <strong>7–8 jam setiap malam</strong>, hindari paparan layar gawai 45 menit sebelum tidur, serta latih teknik pernapasan dalam (<em>box breathing</em>) saat stres memuncak.</p>
        `,
        "Pertolongan Pertama Cedera & Demam Akut": `
            <p class="mb-3">Saat mengalami demam akut, perbanyak asupan cairan, gunakan kompres hangat di lipatan ketiak/leher, dan konsumsi penurun panas sesuai dosis.</p>
            <p>Segera menuju IGD atau hubungi layanan darurat <strong>119</strong> bila demam disertai kejang, sesak napas, penurunan kesadaran, atau nyeri dada hebat.</p>
        `,
    };

    // MODAL PANDUAN EDUKASI
    document.querySelectorAll("#panduan-edukasi button").forEach((btn) => {
        btn.addEventListener("click", () => {
            const card = btn.closest("div");
            const title = card.querySelector("h3")?.textContent.trim() || "Artikel Kesehatan";
            const content = artikelDetail[title] || "<p>Informasi edukasi medis terverifikasi oleh tim dokter VitalHealth.</p>";
            openModal(title, content, false);
        });
    });

    // MODAL DARURAT MEDIS (119 / 112)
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

    // FAQ ACCORDION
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

    // TANYA DOKTER CEPAT (MODAL POPUP)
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
                <input type="number" required placeholder="No. HP / WhatsApp Aktif" class="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#0284C7]">
                <button type="submit" class="w-full bg-[#0284C7] hover:bg-[#0369A1] text-white font-bold text-sm py-3 rounded-xl shadow-xs transition cursor-pointer">Kirim Permintaan</button>
            </form>
        </div>
    `;
    document.body.appendChild(modal);

    // Fungsi untuk membuka modal dengan konten dinamis
    function openModal(title, bodyHtml, withForm = false) {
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
            // Mengambil data kondisi medis NIH API
            const url = `https://clinicaltables.nlm.nih.gov/api/conditions/v3/search?terms=${encodeURIComponent(huruf)}&maxList=30&df=consumer_name,icd10cm_codes,info_link_data`;
            const response = await fetch(url);
            const data = await response.json();
            const results = data[3] || [];

            const filtered = results.filter((item) =>
                item[0].toLowerCase().startsWith(huruf.toLowerCase())
            );

            if (filtered.length === 0) {
                listContainer.innerHTML = `<p class="text-xs text-slate-500 py-4 text-center">Tidak ada data ditemukan untuk huruf ${huruf}.</p>`;
                return;
            }

            listContainer.innerHTML = filtered
                .map(([namaPenyakit, kodeICD, infoLinks]) => {
                    // Link referensi jika tersedia dari API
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

    // Event listener untuk menu "Penyakit A-Z" di navbar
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

                // Menampilkan modal dengan daftar penyakit A-Z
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

    // Toggle Menu Navigasi Mobile
    const mobileMenuBtn = document.getElementById("mobile-menu-btn");
    const navMenu = document.getElementById("nav-menu");
    if (mobileMenuBtn && navMenu) {
        mobileMenuBtn.addEventListener("click", () => {
            navMenu.classList.toggle("hidden");
            navMenu.classList.toggle("flex");
        });

        // Tutup menu otomatis saat salah satu link di HP diklik
        navMenu.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", () => {
                if (window.innerWidth < 1024) {
                    navMenu.classList.add("hidden");
                    navMenu.classList.remove("flex");
                }
            });
        });
    }
});
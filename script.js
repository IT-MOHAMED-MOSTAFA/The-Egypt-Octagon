document.addEventListener("DOMContentLoaded", () => {
    const langToggle = document.getElementById("langToggle");
    const footerLangToggle = document.getElementById("footerLangToggle");
    const themeToggle = document.getElementById("themeToggle");
    const footerThemeToggle = document.querySelector(".btn-setting.id-light-toggle");
    const menuToggle = document.getElementById("menuToggle");
    const navbar = document.querySelector(".navbar");
    const backToTopBtn = document.getElementById("backToTop");
    const faqItems = document.querySelectorAll(".accordion-item");

    const translations = {
        en: {
            navBrand: "The Octagon",
            navAbout: "About",
            navArchitecture: "Architecture",
            navImportance: "Importance",
            navTimeline: "Timeline",
            navFacts: "Facts",
            navGallery: "Gallery",
            navFaq: "FAQ",
            heroBadge: "New Administrative Capital · Egypt",
            heroTitle: 'The <br><span class="highlight">Octagon Egypt</span>',
            heroDesc: "The Strategic Heart of Egypt's Modern Military Command — an architectural landmark shaping the nation's defense for the 21st century.",
            btnLearn: "Learn More",
            btnExplore: "Explore Architecture",
            scrollExplore: "SCROLL TO EXPLORE",
            tagAbout: "ABOUT",
            aboutTitle: "A landmark of national defense",
            aboutSubtitle: "The Octagon is Egypt's principal military headquarters, located in the New Administrative Capital east of Cairo. Its octagonal geometry is more than symbolism — it is the organizing principle of a fully integrated command complex.",
            aboutCard1Title: "What is it?",
            aboutCard1Desc: "A modern military headquarters that consolidates Egypt's armed forces leadership into a single, purpose-built campus.",
            aboutCard2Title: "Why was it built?",
            aboutCard2Desc: "To bring together command, planning, and administration under one advanced, resilient, and future-ready facility.",
            aboutCard3Title: "Where is it?",
            aboutCard3Desc: "In the New Administrative Capital — Egypt's new government district rising in the desert east of greater Cairo.",
            aboutCard4Title: "Regional significance",
            aboutCard4Desc: "Regarded as one of the largest and most advanced military headquarters in the Middle East and Africa.",
            tagArch: "ARCHITECTURE",
            archTitle: "Eight faces, one command",
            archSubtitle: "The complex is composed of octagonal buildings arranged in symmetry, echoing strength, unity, and geometric precision.",
            archCard1Title: "Octagonal geometry",
            archCard1Desc: "A signature eight-sided form repeated across the master plan.",
            archCard2Title: "Multiple buildings",
            archCard2Desc: "Dozens of interconnected structures serving distinct command functions.",
            archCard3Title: "Smart infrastructure",
            archCard3Desc: "Integrated networks, sensors and utilities across the campus.",
            archCard4Title: "Sustainability",
            archCard4Desc: "Modern systems for efficient energy, water and thermal performance.",
            archCard5Title: "Security systems",
            archCard5Desc: "Layered physical and digital protection engineered end-to-end.",
            archCard6Title: "Modern construction",
            archCard6Desc: "Contemporary engineering standards and premium materials throughout.",
            tagImportance: "IMPORTANCE",
            impTitle: "A pillar of national strategy",
            impSubtitle: "The Octagon supports the full spectrum of Egypt's defense mission.",
            impCard1Title: "National defense",
            impCard1Desc: "Unified oversight of the armed forces' readiness and posture.",
            impCard2Title: "Strategic planning",
            impCard2Desc: "A dedicated environment for long-horizon defense strategy.",
            impCard3Title: "Military command",
            impCard3Desc: "Central coordination for joint operations across services.",
            impCard4Title: "Crisis management",
            impCard4Desc: "Purpose-built rooms and systems for rapid response.",
            impCard5Title: "Digital transformation",
            impCard5Desc: "A modern, connected, data-driven command environment.",
            tagTimeline: "TIMELINE",
            timeTitle: "From vision to operation",
            time1Title: "Planning",
            time1Desc: "Master planning of the New Administrative Capital's military district.",
            time2Title: "Construction",
            time2Desc: "Large-scale build-out of the octagonal complex begins.",
            time3Title: "Development",
            time3Desc: "Interior fit-out, systems integration and campus infrastructure.",
            time4Title: "Operational phase",
            time4Desc: "Transitioning tactical commands and operational orchestration modules into action.",
            tagFacts: "FACTS",
            factsTitle: "Built at national scale",
            fact1Title: "Integrated Hub",
            fact1Desc: "Unifies all primary command structures together.",
            fact2Title: "Strategic Realization",
            fact2Desc: "Fulfills a futuristic engineering design master plan.",
            fact3Title: "Absolute Resiliency",
            fact3Desc: "Designed to survive and orchestrate during critical scenarios.",
            fact4Title: "Regional Leaders",
            fact4Desc: "Ranked among top largest installations in global metrics.",
            tagGallery: "GALLERY",
            galleryTitle: "An immersive look",
            gallerySubtitle: "Concept and architectural imagery inspired by the complex.",
            gal1: "Top-down Octagonal Structure",
            gal2: "Command Center Display Matrix",
            gal3: "Strategic Skyline Overview",
            gal4: "Night Operations illumination",
            gal5: "Faceted Structural Detail",
            gal6: "The building from Inside",
            tagFaq: "FAQ",
            faqTitle: "Answers to common questions",
            faqq1: "What is The Octagon?",
            faqa1: "The Octagon is Egypt's principal military headquarters — a purpose-built campus of octagonal buildings that consolidates command, planning, and administration in one modern complex.",
            faqq2: "Where is it located?",
            faqa2: "It is centrally situated within the military district of the New Administrative Capital, located east of Cairo, Egypt.",
            faqq3: "Why is it important?",
            faqa3: "It offers unified systemic integration for all wings of national defense, improving response latency, strategic communication metrics, and future security readiness.",
            faqq4: "Who uses it?",
            faqa4: "The consolidated leadership structures, primary command operations units, and ministerial strategic segments of the Egyptian Armed Forces.",
            faqq5: "How does it support Egypt's defense strategy?",
            faqa5: "By shifting operational capabilities to a hardened, technology-driven ecosystem designed for decentralized resilience and comprehensive data visualization.",
            footerDesc: "The strategic heart of Egypt's modern military command.",
            footerQuickLinks: "QUICK LINKS",
            footerSettings: "SETTINGS",
            themeText: "Light",
            footerCopyright: "© 2026 The Octagon Egypt. All rights reserved.",
            footerLocation: "EGYPT · مصر"
        },
        ar: {
            navBrand: "الأوكتاجون",
            navAbout: "عن المشروع",
            navArchitecture: "التصميم المعماري",
            navImportance: "الأهمية الاستراتيجية",
            navTimeline: "المخطط الزمني",
            navFacts: "حقائق",
            navGallery: "المعرض",
            navFaq: "الأسئلة الشائعة",
            heroBadge: "العاصمة الإدارية الجديدة · مصر",
            heroTitle: 'كيان <br><span class="highlight">الأوكتاجون المصري</span>',
            heroDesc: "القلب الاستراتيجي لمقر القيادة العسكرية الحديثة لمصر — صرح معماري يشكل منظومة الدفاع الوطني للقرن الحادي والعشرين.",
            btnLearn: "اكتشف المزيد",
            btnExplore: "استكشف الهندسة المعمارية",
            scrollExplore: "قم بالتمرير للاستكشاف",
            tagAbout: "عن الكيان",
            aboutTitle: "ركيزة أساسية للدفاع الوطني",
            aboutSubtitle: "الأوكتاجون هو المقر الرئيسي للقوات المسلحة المصرية، ويقع في العاصمة الإدارية الجديدة شرق القاهرة. تصميمه المثمن ليس مجرد رمزية هندسية، بل هو المبدأ التنظيمي لمجمع قيادة متكامل كلياً.",
            aboutCard1Title: "ما هو الأوكتاجون؟",
            aboutCard1Desc: "مقر عسكري حديث يدمج ويوحد قيادات القوات المسلحة المصرية داخل حرم مركزي موحد ومتطور.",
            aboutCard2Title: "لماذا تم إنشاؤه؟",
            aboutCard2Desc: "لجمع مراكز القيادة، التخطيط، والإدارة تحت سقف واحد متقدم تقنياً، مرن، ومستعد لتحديات المستقبل.",
            aboutCard3Title: "أين يقع؟",
            aboutCard3Desc: "في قلب العاصمة الإدارية الجديدة — المركز الحكومي المستقبلي الممتد في شرق القاهرة الكبرى.",
            aboutCard4Title: "الأهمية الإقليمية",
            aboutCard4Desc: "يُصنف كأحد أكبر وأحدث مقرات القيادة العسكرية الاستراتيجية في منطقة الشرق الأوسط وإفريقيا.",
            tagArch: "الهندسة المعمارية",
            archTitle: "ثمانية أوجه، قيادة واحدة",
            archSubtitle: "يتكون المجمع من مبانٍ ثمانية الأضلاع موزعة بتناظر تام، ليعكس القوة والوحدة والدقة الهندسية الصارمة.",
            archCard1Title: "هندسة ثمانية الأضلاع",
            archCard1Desc: "تصميم ثماني فريد ومتناسق يتكرر بشكل منهجي متكامل عبر المخطط العام.",
            archCard2Title: "مباني متعددة متداخلة",
            archCard2Desc: "عشرات الهياكل والمباني المتصلة رقمياً وميدانياً لخدمة مختلف أفرع ووظائف القيادة.",
            archCard3Title: "بنية تحتية ذكية",
            archCard3Desc: "شبكات متكاملة، مستشعرات دقيقة، وأنظمة إدارة مرافق رقمية تغطي كافة أنحاء الكيان.",
            archCard4Title: "الاستدامة البيئية",
            archCard4Desc: "أنظمة حديثة لإدارة الطاقة والمياه لضمان أعلى مستويات الأداء الحراري والبيئي المستدام.",
            archCard5Title: "منظومة أمنية متكاملة",
            archCard5Desc: "درع حماية مادي ورقمي متعدد الطبقات، تم هندسته وتأمينه من البداية وحتى النهاية.",
            archCard6Title: "أعلى معايير البناء",
            archCard6Desc: "تطبيق أحدث الأساليب الهندسية العالمية باستخدام مواد إنشائية فائقة الجودة والمتانة.",
            tagImportance: "الأهمية الاستراتيجية",
            impTitle: "عماد الرؤية الاستراتيجية الوطنية",
            impSubtitle: "يدعم الأوكتاجون الطيف الكامل لمهام الدفاع والأمن القومي لجمهورية مصر العربية.",
            impCard1Title: "الدفاع الوطني المركزي",
            impCard1Desc: "إشراف موحد وشامل على جاهزية واستعداد القوات المسلحة بكافة أفرعها.",
            impCard2Title: "التخطيط الاستراتيجي",
            impCard2Desc: "بيئة عمل متقدمة مخصصة لصياغة الخطط الدفاعية والجيوسياسية طويلة المدى.",
            impCard3Title: "إدارة العمليات المشتركة",
            impCard3Desc: "تنسيق لحظي ومركزي للعمليات العسكرية المشتركة بين مختلف الأسلحة والأفرع.",
            impCard4Title: "إدارة الأزمات والطوارئ",
            impCard4Desc: "مراكز عمليات مجهزة بأحدث التقنيات لسرعة الاستجابة واتخاذ القرار المناسب.",
            impCard5Title: "التحول الرقمي الدفاعي",
            impCard5Desc: "بيئة قيادة واتصال حديثة، تعتمد بالكامل على البيانات المترابطة والذكاء الاصطناعي.",
            tagTimeline: "المخطط الزمني",
            timeTitle: "من الرؤية إلى واقع التشغيل",
            time1Title: "التخطيط والتصميم",
            time1Desc: "وضع المخطط العام الاستراتيجي للمنطقة العسكرية المركزية بالعاصمة الإدارية الجديدة.",
            time2Title: "مرحلة الإنشاءات الميدانية",
            time2Desc: "بدء العمليات الإنشائية واسعة النطاق لبناء الهياكل الثمانية العملاقة للمجمع.",
            time3Title: "التجهيز والتطوير التقني",
            time3Desc: "التجهيزات الداخلية، ودمج الأنظمة التكنولوجية الرقمية والبنية التحتية الذكية.",
            time4Title: "المرحلة التشغيلية الكاملة",
            time4Desc: "نقل وتفعيل غرف العمليات والقيادات التكتيكية وبدء العمل الإداري والاستراتيجي المنظم.",
            tagFacts: "حقائق وأرقام",
            factsTitle: "صرح شُيّد بمقاييس عالمية",
            fact1Title: "مركز تكاملي موحد",
            fact1Desc: "يجمع كافة هياكل القيادة الرئيسية للدولة في نقطة ارتكاز واحدة.",
            fact2Title: "تجسيد هندسي مستقبلي",
            fact2Desc: "يحقق رؤية معمارية فريدة تدمج الأصالة العسكرية بالحلول الرقمية المتطورة.",
            fact3Title: "مرونة وصمود مطلق",
            fact3Desc: "مصمم للعمل بكفاءة تامة وتوجيه وإدارة المهام تحت أصعب السيناريوهات والظروف الحرجة.",
            fact4Title: "ريادة هيكلية إقليمية",
            fact4Desc: "يصنف كأحد أضخم المنشآت العسكرية الاستراتيجية على مستوى القيادات العالمية.",
            tagGallery: "معرض الصور",
            galleryTitle: "نظرة عن قرب",
            gallerySubtitle: "لقطات وتصورات معمارية مستوحاة من هندسة وتصميم المجمع.",
            gal1: "منظور علوي للهيكل الثماني",
            gal2: "مصفوفة العرض بمركز القيادة الرئيسي",
            gal3: "نظرة عامة على الأفق الاستراتيجي",
            gal4: "الإضاءة المعمارية أثناء العمليات الليلية",
            gal5: "تفاصيل هيكلية هندسية دقيقة",
            gal6: "المكان من الداخل",
            tagFaq: "الأسئلة الشائعة",
            faqTitle: "إجابات على أبرز الاستفسارات",
            faqq1: "ما هو الأوكتاجون؟",
            faqa1: "الأوكتاجون هو مقر القيادة المركزية الجديد للقوات المسلحة المصرية — مجمع متكامل من المباني ثمانية الأضلاع يهدف لتوحيد مراكز الإدارة والتخطيط الاستراتيجي.",
            faqq2: "أين يقع المجمع تحديداً؟",
            faqa2: "يقع المجمع في المنطقة العسكرية المخصصة داخل العاصمة الإدارية الجديدة، شرق مدينة القاهرة.",
            faqq3: "ما هي الأهمية الاستراتيجية له؟",
            faqa3: "يوفر تكاملاً رقمياً وعملياتياً متطوراً لكافة أفرع الدفاع، مما يقلل زمن الاستجابة ويعزز كفاءة الاتصال وإدارة الأزمات.",
            faqq4: "من هي الجهات المستخدمة للمجمع؟",
            faqa4: "القيادات العليا للقوات المسلحة المصرية، غرف العمليات المركزية المشتركة، والقطاعات الوزارية المعنية بالأمن الدفاعي.",
            faqq5: "كيف يخدم المنظومة الدفاعية لمصر؟",
            faqa5: "عبر نقل قدرات الإدارة العسكرية إلى بيئة عمل محصنة رقمياً ومادياً، ومصممة لضمان استمرارية الاتصال والتحليل اللحظي للبيانات.",
            footerDesc: "القلب الاستراتيجي لمنظومة القيادة العسكرية الحديثة بمصر.",
            footerQuickLinks: "روابط سريعة",
            footerSettings: "الإعدادات",
            themeText: "الوضع المضيء",
            footerCopyright: "© 2026 الأوكتاجون المصري. جميع الحقوق محفوظة.",
            footerLocation: "جمهورية مصر العربية · EGYPT"
        }
    };

    let currentLang = localStorage.getItem("siteLang") || "en";

    function applyLanguage(lang) {
        document.querySelectorAll("[data-i18n]").forEach(el => {
            const key = el.getAttribute("data-i18n");
            if (translations[lang] && translations[lang][key]) el.innerHTML = translations[lang][key];
        });
        document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
        localStorage.setItem("siteLang", lang);
        currentLang = lang;
        if (langToggle) langToggle.querySelector("#langText").textContent = lang === "ar" ? "EN" : "AR";
        if (footerLangToggle) footerLangToggle.querySelector("#footerLangText").textContent = lang === "ar" ? "English" : "العربية";
    }

    function applyTheme(theme) {
        document.documentElement.setAttribute("data-theme", theme);
        localStorage.setItem("theme", theme);
        const themeText = document.querySelector("#themeToggle")?.textContent;
        const footerThemeText = document.querySelector(".btn-setting.id-light-toggle span");
        if (footerThemeText) footerThemeText.textContent = theme === "dark" ? "Light" : "Dark";
        if (themeToggle) themeToggle.title = theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode";
    }

    applyLanguage(currentLang);
    applyTheme(localStorage.getItem("theme") || "dark");

    if (langToggle) {
        langToggle.addEventListener("click", () => applyLanguage(currentLang === "en" ? "ar" : "en"));
    }
    if (footerLangToggle) {
        footerLangToggle.addEventListener("click", () => applyLanguage(currentLang === "en" ? "ar" : "en"));
    }

    if (themeToggle) {
        themeToggle.addEventListener("click", () => {
            const nextTheme = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
            applyTheme(nextTheme);
        });
    }
    if (footerThemeToggle) {
        footerThemeToggle.addEventListener("click", () => {
            const nextTheme = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
            applyTheme(nextTheme);
        });
    }

    if (menuToggle && navbar) {
        menuToggle.addEventListener("click", (e) => {
            e.stopPropagation();
            navbar.classList.toggle("mobile-active");
        });
    }
    

    document.querySelectorAll(".nav-links a, .footer-links-col a").forEach(link => {
        link.addEventListener("click", () => navbar?.classList.remove("mobile-active"));
    });

    document.addEventListener("click", (e) => {
        if (navbar && !navbar.contains(e.target)) navbar.classList.remove("mobile-active");
    });

    faqItems.forEach(item => {
        const trigger = item.querySelector(".accordion-trigger");
        const content = item.querySelector(".accordion-content");
        if (!trigger || !content) return;

        if (item.classList.contains("active")) content.style.maxHeight = content.scrollHeight + "px";

        trigger.addEventListener("click", () => {
            const isActive = item.classList.contains("active");
            faqItems.forEach(i => {
                i.classList.remove("active");
                const c = i.querySelector(".accordion-content");
                if (c) c.style.maxHeight = "0px";
            });
            if (!isActive) {
                item.classList.add("active");
                content.style.maxHeight = content.scrollHeight + "px";
            }
        });
    });

    if (backToTopBtn) {
        const onScroll = () => backToTopBtn.classList.toggle("visible", window.scrollY > 450);
        window.addEventListener("scroll", onScroll);
        onScroll();
        backToTopBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
    }
});

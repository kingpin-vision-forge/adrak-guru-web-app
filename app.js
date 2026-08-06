/**
 * GINGER E-Advisory Portal
 * Multilingual Dynamic Text Switcher & Interactive Application Logic
 */

document.addEventListener('DOMContentLoaded', () => {

    // =========================================================================
    // 1. Multilingual Word Switcher Engine (3 Seconds Visibility)
    // =========================================================================

    const gingerTranslations = [
        { word: 'Ginger', lang: 'English', script: '🇬🇧' },
        { word: 'ಅಲ್ಲ (Alla)', lang: 'Kannada', script: '🇮🇳' },
        { word: 'अदरक (Adrak)', lang: 'Hindi', script: '🇮🇳' },
        { word: 'இஞ்சி (Inji)', lang: 'Tamil', script: '🇮🇳' },
        { word: 'ഇഞ്ചി (Inchi)', lang: 'Malayalam', script: '🇮🇳' },
        { word: 'అల్లం (Allam)', lang: 'Telugu', script: '🇮🇳' },
        { word: 'आले (Aale)', lang: 'Marathi', script: '🇮🇳' },
        { word: 'আদা (Ada)', lang: 'Bengali', script: '🇮🇳' },
        { word: 'આદું (Aadu)', lang: 'Gujarati', script: '🇮🇳' },
        { word: 'ਅਦਰਕ (Adrak)', lang: 'Punjabi', script: '🇮🇳' }
    ];

    let currentIndex = 0;
    const gingerWordElem = document.getElementById('gingerWord');
    const langMetaElem = document.getElementById('langMeta');
    const currentLangLabel = document.getElementById('currentLangLabel');

    function updateLanguageWord() {
        // Trigger smooth swap-out animation
        gingerWordElem.classList.add('swap-out');

        setTimeout(() => {
            currentIndex = (currentIndex + 1) % gingerTranslations.length;
            const currentObj = gingerTranslations[currentIndex];

            // Update content
            gingerWordElem.textContent = currentObj.word;
            langMetaElem.textContent = `(${currentObj.lang})`;
            if (currentLangLabel) {
                currentLangLabel.textContent = currentObj.lang.toUpperCase();
            }

            // Trigger swap-in animation
            gingerWordElem.classList.remove('swap-out');
            gingerWordElem.classList.add('swap-in');

            setTimeout(() => {
                gingerWordElem.classList.remove('swap-in');
            }, 400);

        }, 300);
    }

    // Set 3-second interval (3000ms) as requested
    const langInterval = setInterval(updateLanguageWord, 3000);

    // =========================================================================
    // 2. Decision Support Tools Modal Data & Interactivity
    // =========================================================================

    const toolDatabase = {
        'season': {
            title: 'Ginger Growing Season Descriptor',
            icon: '🗓️',
            desc: 'Interactive calculator determining optimal planting windows, soil temperature thresholds, monsoon timing, and seasonal phenology stages across Indian ginger-growing zones.',
            features: [
                'Zone-specific planting date recommendation',
                'Growing Degree Days (GDD) calculator',
                'Rainfall onset & soil moisture risk warning'
            ]
        },
        'caasps': {
            title: 'Crop Scheduling System (CAASPS)',
            icon: '📅',
            desc: 'Computer Aided Advisory System for Crop Scheduling providing automated field action calendars from seed bed preparation to harvest.',
            features: [
                'Customized day-by-day agronomic calendar',
                'Automated SMS & WhatsApp task reminders',
                'Intercropping & rotation scheduler'
            ]
        },
        'irrigation': {
            title: 'Irrigation Manager',
            icon: '💧',
            desc: 'Interactive water budget calculator based on crop evapotranspiration (ETc) to prevent waterlogging and rhizome rot while ensuring maximum yields.',
            features: [
                'Drip & micro-irrigation volume calculator',
                'Soil moisture sensor threshold integration',
                'Ridge drainage & monsoon moisture management'
            ]
        },
        'cultivation-cost': {
            title: 'Cost of Cultivation & Profitability',
            icon: '💰',
            desc: 'Interactive input-to-output financial calculator computing land prep, seed rhizomes, fertilizers, labor cost, and projected net profit per acre.',
            features: [
                'Detailed cost break-up report',
                'Break-even yield & price analysis',
                'Comparison between conventional vs organic farming returns'
            ]
        },
        'seed-spacing': {
            title: 'Seed Rate & Spacing Calculator',
            icon: '🌱',
            desc: 'Precision calculator estimating seed rhizome weight required per hectare based on bed width, spacing (25x15cm, 30x20cm), and seed size.',
            features: [
                'Rhizome weight estimator (q/ha)',
                'Raised bed & row spacing optimizer',
                'Multi-variety seed quantity adjustment'
            ]
        },
        'fertilizer': {
            title: 'Fertilizer & Nutrient Calculator',
            icon: '🧪',
            desc: 'Tailored NPK and micronutrient dosage calculator based on soil test values (STCR approach) and organic manure applications.',
            features: [
                'Soil test crop response (STCR) calculator',
                'Basal vs split application schedule',
                'Organic bio-fertilizer substitution options'
            ]
        },
        'variety-rec': {
            title: 'Ginger Variety Recommender',
            icon: '🌾',
            desc: 'Intelligent decision recommender matching regional climate, soil type, and market preference with high-yielding ICAR/IISR ginger varieties.',
            features: [
                'IISR Varada, Mahima, Rejatha & Rio de Janeiro specs',
                'Oleoresin & crude fiber content filter',
                'Dry ginger vs fresh market suitability index'
            ]
        },
        'price-tracker': {
            title: 'Real-Time Market Price Tracker',
            icon: '📊',
            desc: 'Monitors APMC mandi prices for green and dry ginger across key national markets (Wayanad, Shimoga, Karbi Anglong, Delhi, Kochi).',
            features: [
                'Daily APMC mandi green/dry ginger price feeds',
                'Price trend forecasting & seasonal peak alerts',
                'Direct buyer contact connect'
            ]
        },
        'deficiency-mgmt': {
            title: 'Ginger Deficiency Manager',
            icon: '🍃',
            desc: 'Symptom-based diagnostic questionnaire with visual pictorial guides to identify Nitrogen, Potassium, Calcium, Zinc, and Boron deficiencies.',
            features: [
                'Interactive symptom Q/A decision tree',
                'High-resolution leaf chlorosis picture library',
                'Foliar spray & soil amendment recommendations'
            ]
        },
        'pest-mgmt': {
            title: 'Ginger Pest Manager & IPM',
            icon: '🐛',
            desc: 'Diagnostic tool with Q/A symptom engine to identify shoot borers, rhizome flies, white grubs, and scales, paired with IPM bio-control advice.',
            features: [
                'Symptom-derived diagnostic engine',
                'Entomopathogenic nematode & Trichoderma application guide',
                'Economic Threshold Level (ETL) action triggers'
            ]
        },
        'disease-mgmt': {
            title: 'Ginger Disease Manager',
            icon: '🔬',
            desc: 'Forecasting & diagnostic tool for Pythium soft rot, Ralstonia bacterial wilt, and Phyllosticta leaf spot with preventive drenching schedules.',
            features: [
                'Weather-based disease outbreak forecasting model',
                'Seed rhizome treatment & solarization protocols',
                'Soil drenching dosage calculator'
            ]
        },
        'disorder-mgmt': {
            title: 'Ginger Disorder Manager',
            icon: '🩺',
            desc: 'Diagnostic tool for physiological & abiotic disorders such as sunscorch, waterlogging stress, and rhizome splitting.',
            features: [
                'Abiotic stress symptom identification Q/A',
                'Mulching & shade management recommendations',
                'Soil aeration & drainage recovery steps'
            ]
        },
        'post-harvest': {
            title: 'Ginger Post-Harvest Manager',
            icon: '📦',
            desc: 'Pictorial help & Q/A system providing step-by-step guidance on washing, curing, bleaching, essential oil extraction, and storage.',
            features: [
                'Rhizome washing & curing decision guide',
                'Dry ginger (Saunth) processing protocols',
                'Cold storage parameter optimizer (12-14°C, 85-90% RH)'
            ]
        },
        'forecast': {
            title: 'Ginger Crop Forecasting System',
            icon: '📈',
            desc: 'Predictive yield estimation model calculating expected fresh and dry ginger harvest per hectare using rainfall, soil, and management inputs.',
            features: [
                'Pre-harvest yield predictive model',
                'Harvest timing optimizer based on fiber content',
                'Regional production volume forecasts'
            ]
        },
        'more-to-come': {
            title: 'More Scientific Services Coming Soon',
            icon: '✨',
            desc: 'Our ICAR & IISR research teams are actively developing next-generation AI field diagnostic models, automated drone survey integrations, and climate-resilient crop simulation tools.',
            features: [
                'AI Drone Spectral Imagery Field Diagnostic Analysis',
                'IoT Soil Moisture & Irrigation Auto-Sync Sensors',
                'Export Market Quality & Residue Compliance Advisor'
            ]
        }
    };

    const modal = document.getElementById('toolModal');
    const closeModalBtn = document.getElementById('closeModalBtn');
    const modalIcon = document.getElementById('modalIcon');
    const modalTitle = document.getElementById('modalTitle');
    const modalDescription = document.getElementById('modalDescription');
    const modalFeatureList = document.getElementById('modalFeatureList');
    const modalNotifyBtn = document.getElementById('modalNotifyBtn');

    // Attach click handlers to all tool chips
    const toolChips = document.querySelectorAll('.tool-chip');
    toolChips.forEach(chip => {
        chip.addEventListener('click', () => {
            const toolKey = chip.getAttribute('data-tool');
            const data = toolDatabase[toolKey];

            if (data) {
                modalIcon.textContent = data.icon;
                modalTitle.textContent = data.title;
                modalDescription.textContent = data.desc;

                modalFeatureList.innerHTML = data.features
                    .map(f => `<li>${f}</li>`)
                    .join('');

                modal.classList.remove('hidden');
            }
        });
    });

    closeModalBtn.addEventListener('click', () => {
        modal.classList.add('hidden');
    });

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.add('hidden');
        }
    });

    // =========================================================================
    // 3. Early Access Form & Toast Notification
    // =========================================================================

    const earlyAccessForm = document.getElementById('earlyAccessForm');
    const emailInput = document.getElementById('emailInput');
    const toast = document.getElementById('toast');
    const toastMsg = document.getElementById('toastMsg');

    function showToast(message) {
        toastMsg.textContent = message;
        toast.classList.remove('hidden');

        setTimeout(() => {
            toast.classList.add('hidden');
        }, 4000);
    }

    if (earlyAccessForm) {
        earlyAccessForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const userEmail = emailInput.value;
            if (userEmail) {
                showToast(`Welcome! ${userEmail} added to GINGER E-Advisory early access list.`);
                emailInput.value = '';
            }
        });
    }

    if (modalNotifyBtn) {
        modalNotifyBtn.addEventListener('click', () => {
            modal.classList.add('hidden');
            showToast('Thank you! You will be notified when this module launches.');
        });
    }

});

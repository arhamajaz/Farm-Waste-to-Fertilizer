/**
 * KrishiUrja BioRefinery Platform
 * Modular Agronomic Decision, Policy, Subsidy & SOP Knowledge Base
 * Strictly Vanilla ES6+ JavaScript | 100% Bilingual (English & Hindi)
 */

(function (global) {
  'use strict';

  /**
   * 1. Curated Government Schemes, Subsidies, Loans & National Initiatives
   */
  const policiesAndLoans = [
    {
      id: 'pkvy',
      category: 'schemes',
      audience: 'farmer',
      title: {
        en: 'PKVY (Paramparagat Krishi Vikas Yojana)',
        hi: 'पीकेवीवाई (परंपरागत कृषि विकास योजना)'
      },
      benefitBadge: {
        en: '₹15,000 / Ha (3 Yrs) + PGS Cert.',
        hi: '₹15,000 / हेक्टेयर (3 वर्ष) + PGS प्रमाणन'
      },
      summary: {
        en: 'Provides ₹15,000 per hectare over 3 years directly via DBT for organic inputs including bio-fertilizers, compost, and botanical formulations, along with free PGS-India cluster certification support.',
        hi: 'जैव-उर्वरक, जैविक खाद और जैविक इनपुट के लिए 3 वर्षों में ₹15,000 प्रति हेक्टेयर की सीधी डीबीटी सहायता, साथ ही पीजीएस-इंडिया क्लस्टर प्रमाणन और ब्रांडिंग सहयोग।'
      },
      eligibility: {
        en: 'Individual farmers forming organic clusters (20+ ha) or FPOs cultivating certified natural/organic land parcels.',
        hi: 'जैविक क्लस्टर (20+ हेक्टेयर) बनाने वाले किसान या प्रमाणित जैविक खेती करने वाले एफपीओ सदस्य।'
      },
      officialPortalName: 'myScheme (MoA&FW)',
      officialUrl: 'https://www.myscheme.gov.in/schemes/pkvy'
    },
    {
      id: 'nabard-biofertilizer',
      category: 'loans',
      audience: 'landowner',
      title: {
        en: 'NABARD Bio-Fertilizer & Compost Unit Subsidy',
        hi: 'नाबार्ड बायो-उर्वरक एवं कंपोस्ट इकाई सब्सिडी'
      },
      benefitBadge: {
        en: '25%–33% Capital Subsidy (Up to ₹60L)',
        hi: '25%–33% पूंजी सब्सिडी (₹60 लाख तक)'
      },
      summary: {
        en: 'Credit-linked back-ended capital subsidy: 25% (up to ₹40 Lakh) for bio-fertilizer/biopesticide units, and 33% (up to ₹60 Lakh) for fruit & vegetable waste compost units; up to 10-year loan repayment with a 2-year grace period.',
        hi: 'क्रेडिट-लिंक्ड बैक-एंडेड पूंजी सब्सिडी: बायो-उर्वरक/बायोपेस्टीसाइड इकाइयों के लिए 25% (₹40 लाख तक) और फल-सब्जी अपशिष्ट कंपोस्ट इकाइयों के लिए 33% (₹60 लाख तक); 2 वर्ष की छूट के साथ 10 वर्ष तक की ऋण अवधि।'
      },
      eligibility: {
        en: 'Agri-entrepreneurs, landowners, FPOs, cooperatives, and private companies securing term loans from scheduled banks.',
        hi: 'कृषि उद्यमी, भूमि स्वामी, एफपीओ, सहकारी समितियाँ और अनुसूचित बैंकों से सावधि ऋण लेने वाली इकाइयाँ।'
      },
      officialPortalName: 'NABARD Official Portal',
      officialUrl: 'https://www.nabard.org/'
    },
    {
      id: 'pm-pranam',
      category: 'schemes',
      audience: 'both',
      title: {
        en: 'PM-PRANAM (Mother Earth Restoration)',
        hi: 'पीएम-प्रणाम (मातृभूमि संरक्षण एवं पोषण योजना)'
      },
      benefitBadge: {
        en: '50% Subsidy Savings Grant to Clusters',
        hi: 'बचत का 50% अनुदान राज्यों/क्लस्टरों को'
      },
      summary: {
        en: 'Incentivizes Indian states and farming clusters to cut synthetic chemical urea/DAP consumption and adopt alternative bio-fertilizers, nano-nutrients, and fermented organic manure.',
        hi: 'राज्यों और कृषि क्लस्टरों को रासायनिक यूरिया/डीएपी की खपत कम करने और वैकल्पिक जैव-उर्वरकों तथा किण्वित जैविक खाद को अपनाने के लिए प्रोत्साहित करता है।'
      },
      eligibility: {
        en: 'State agriculture clusters, village panchayats, FPOs, and farmers transitioning partially from synthetic NPK to bio-blends.',
        hi: 'राज्य कृषि क्लस्टर, ग्राम पंचायतें, एफपीओ और रासायनिक से जैविक पोषण की ओर बढ़ने वाले सभी किसान।'
      },
      officialPortalName: 'Dept. of Fertilizers (GoI)',
      officialUrl: 'https://fert.nic.in/'
    },
    {
      id: 'smam-machinery',
      category: 'loans',
      audience: 'both',
      title: {
        en: 'SMAM (Agricultural Mechanization & CRM)',
        hi: 'एसएमएएम (कृषि मशीनीकरण एवं पराली प्रबंधन)'
      },
      benefitBadge: {
        en: '50% Farmer / 80% FPO Machinery Grant',
        hi: 'किसान को 50% / एफपीओ को 80% सब्सिडी'
      },
      summary: {
        en: '40%–50% subsidy for individual farmers on crop residue management machinery (shredders, balers, super seeders), and up to 80% financial assistance for FPOs and landowners setting up Custom Hiring Centres.',
        hi: 'व्यक्तिगत किसानों को पराली प्रबंधन मशीनरी (श्रेडर, बेलर, सुपर सीडर) पर 40%–50% सब्सिडी, और कस्टम हायरिंग सेंटर स्थापित करने वाले एफपीओ/भूमि स्वामियों को 80% तक सहायता।'
      },
      eligibility: {
        en: 'Individual farmers (SC/ST/Small & Marginal get 50%) and registered FPOs/Custom Hiring Centres (up to 80%).',
        hi: 'व्यक्तिगत किसान (लघु व सीमांत को 50%) तथा पंजीकृत एफपीओ, सहकारी संस्थाएं और कस्टम हायरिंग केंद्र (80% तक)।'
      },
      officialPortalName: 'FARMS / AgriMachinery Portal',
      officialUrl: 'https://agrimachinery.nic.in/'
    },
    {
      id: 'gobardhan',
      category: 'initiatives',
      audience: 'both',
      title: {
        en: 'GOBARdhan Scheme (Galvanizing Organic Bio-Agro)',
        hi: 'गोबरधन योजना (बायो-एग्रो संसाधन पहल)'
      },
      benefitBadge: {
        en: 'Up to ₹50L–₹1Cr Cluster Support',
        hi: 'क्लस्टर बायोगैस हेतु ₹50 लाख+ सहायता'
      },
      summary: {
        en: 'Provides financial and technical support under Swachh Bharat Mission (Grameen) for converting cattle dung, poultry litter, and crop residue into clean biogas and Fermented Organic Manure (FOM).',
        hi: 'स्वच्छ भारत मिशन (ग्रामीण) के अंतर्गत पशु गोबर और कृषि कचरे को बायोगैस एवं किण्वित जैविक खाद (FOM) में बदलने हेतु वित्तीय और तकनीकी सहायता।'
      },
      eligibility: {
        en: 'Gram Panchayats, dairy cooperatives, Gaushalas, FPOs, and rural agri-entrepreneurs operating community/cluster bio-plants.',
        hi: 'ग्राम पंचायतें, डेयरी सहकारी समितियां, गौशालाएं, एफपीओ और सामुदायिक बायोगैस संयंत्र संचालक।'
      },
      officialPortalName: 'Unified GOBARdhan Portal',
      officialUrl: 'https://gobardhan.co.in/'
    },
    {
      id: 'satat-cbg',
      category: 'initiatives',
      audience: 'landowner',
      title: {
        en: 'SATAT Initiative (CBG & Bio-Manure Off-take)',
        hi: 'सतत पहल (SATAT - सीबीजी एवं जैविक खाद खरीद)'
      },
      benefitBadge: {
        en: 'Guaranteed OMC Off-take Contract',
        hi: 'सरकारी तेल कंपनियों द्वारा खरीद गारंटी'
      },
      summary: {
        en: 'Ensures guaranteed long-term commercial off-take by Public Sector Oil Marketing Companies (IOCL, BPCL, HPCL) for Compressed Bio-Gas (CBG) and co-produced FOM bio-fertilizer.',
        hi: 'सरकारी तेल विपणन कंपनियों (IOCL, BPCL, HPCL) द्वारा संपीड़ित बायो-गैस (CBG) और सह-उत्पादित जैविक खाद (FOM) की दीर्घकालिक खरीद गारंटी।'
      },
      eligibility: {
        en: 'Landowners, industrial bio-refinery developers, sugar mills, and FPO consortia setting up commercial CBG plants.',
        hi: 'भूमि स्वामी, वाणिज्यिक बायोरिफाइनरी डेवलपर्स, चीनी मिलें और बड़े पैमाने पर सीबीजी संयंत्र लगाने वाले एफपीओ संघ।'
      },
      officialPortalName: 'SATAT (MoPNG)',
      officialUrl: 'https://satat.co.in/'
    },
    {
      id: 'soil-health-card',
      category: 'schemes',
      audience: 'farmer',
      title: {
        en: 'Soil Health Card & Micronutrient Testing',
        hi: 'मृदा स्वास्थ्य कार्ड एवं मिट्टी परीक्षण योजना'
      },
      benefitBadge: {
        en: 'Free Soil NPK & Organic Carbon Test',
        hi: 'निःशुल्क एनपीके व जैविक कार्बन जांच'
      },
      summary: {
        en: 'Enables farmers to test 12 essential soil parameters (N, P, K, pH, EC, Organic Carbon, and micronutrients) at accredited ICAR/KVK labs for precise bio-fertilizer dosage calibration.',
        hi: 'किसानों को मान्यता प्राप्त आईसीएआर/केवीके प्रयोगशालाओं में मिट्टी के 12 प्रमुख मानकों (NPK, pH, जैविक कार्बन) की जांच कर सटीक जैव-उर्वरक खुराक तय करने में मदद करता है।'
      },
      eligibility: {
        en: 'All Indian farmers across all states and Union Territories via local KVKs and block agriculture offices.',
        hi: 'देश के सभी राज्यों और केंद्र शासित प्रदेशों के सभी किसान (स्थानीय केवीके व कृषि केंद्रों के माध्यम से)।'
      },
      officialPortalName: 'Soil Health Portal (DAC)',
      officialUrl: 'https://soilhealth.dac.gov.in/'
    },
    {
      id: 'mnre-bioenergy',
      category: 'initiatives',
      audience: 'landowner',
      title: {
        en: 'MNRE National Bioenergy Programme',
        hi: 'एमएनआरई राष्ट्रीय जैव-ऊर्जा कार्यक्रम'
      },
      benefitBadge: {
        en: 'CFA Grant for Biomass & Briquettes',
        hi: 'बायोमास व ब्रिकेट प्लांट हेतु केंद्रीय अनुदान'
      },
      summary: {
        en: 'Central Financial Assistance (CFA) for biomass pelletizing, biochar pyrolysis gasifiers, and industrial waste-to-energy cogeneration plants utilizing surplus paddy straw and agro-residues.',
        hi: 'अतिरिक्त पराली और कृषि अवशेषों से बायोमास पैलेट, बायोचार पायरोलिसिस गैसीफायर और बायो-ऊर्जा संयंत्र लगाने हेतु केंद्रीय वित्तीय सहायता (CFA)।'
      },
      eligibility: {
        en: 'Bio-energy entrepreneurs, agro-processing landowners, rice/sugar mills, and industrial waste clusters.',
        hi: 'जैव-ऊर्जा उद्यमी, कृषि-प्रसंस्करण भूमि स्वामी, राइस/शुगर मिलें और औद्योगिक क्लस्टर।'
      },
      officialPortalName: 'MNRE Bioenergy Portal',
      officialUrl: 'https://mnre.gov.in/'
    }
  ];

  /**
   * 2. Crop-to-Fertilizer & Subsidy Lookup Guide (5 Major Indian Crops)
   */
  const cropFertilizerGuide = [
    {
      id: 'paddy',
      icon: '🌾',
      cropName: {
        en: 'Paddy (Rice)',
        hi: 'धान (चावल)'
      },
      recommendedFertilizer: {
        en: 'Silicon-Rich Biochar + Azospirillum & PSB Granules',
        hi: 'सिलिकॉन-युक्त बायोचार + एज़ोस्पिरिलम और पीएसबी दानेदार खाद'
      },
      bioBlendComposition: {
        en: '50% Paddy Straw Biochar + 30% FOM Digestate + 20% Azospirillum/PSB Consortium',
        hi: '50% पराली बायोचार + 30% किण्वित जैविक खाद (FOM) + 20% एज़ोस्पिरिलम/पीएसबी कंसोर्टियम'
      },
      dosagePerHectare: {
        en: '500 kg/ha basal + 250 kg/ha at tillering (cuts synthetic Urea by 35%)',
        hi: '500 किग्रा/हेक्टेयर बुवाई के समय + 250 किग्रा/हेक्टेयर कल्ले निकलते समय (यूरिया में 35% कटौती)'
      },
      expectedYieldBoost: {
        en: '+12% to +16% Grain Yield & Lower Lodging',
        hi: '+12% से +16% अधिक उपज और मजबूत तने'
      },
      applicableSchemes: {
        en: 'PM-PRANAM Cluster Incentive, SMAM (80% FPO Baler/Super Seeder Subsidy), PKVY',
        hi: 'पीएम-प्रणाम प्रोत्साहन, एसएमएएम (बेलर/सुपर सीडर पर 80% एफपीओ सब्सिडी), पीकेवीवाई'
      },
      soilHealthTip: {
        en: 'Incorporate biochar 7 days before puddling to bind methane precursors and improve water retention by 28%.',
        hi: 'रोपाई (पडलिंग) से 7 दिन पहले बायोचार मिलाएं; इससे मीथेन उत्सर्जन घटता है और जल धारण क्षमता 28% बढ़ती है।'
      }
    },
    {
      id: 'sugarcane',
      icon: '🎋',
      cropName: {
        en: 'Sugarcane (Ratoon & Planted)',
        hi: 'गन्ना (पौधा एवं पेड़ी फसल)'
      },
      recommendedFertilizer: {
        en: 'Potash-Enriched Bagasse Biochar + Acetobacter Bio-Complex',
        hi: 'पोटाश-समृद्ध खोई बायोचार + एसिटोबैक्टर जैव-मिश्रण'
      },
      bioBlendComposition: {
        en: '45% Bagasse Biochar + 35% Pressmud/Cow Dung Compost + 20% Acetobacter & KMB',
        hi: '45% गन्ना खोई बायोचार + 35% प्रेसमड/गोबर खाद + 20% एसिटोबैक्टर व पोटाश घोलक जीवाणु (KMB)'
      },
      dosagePerHectare: {
        en: '1,000 kg/ha along furrows at planting and earthing-up',
        hi: '1,000 किग्रा/हेक्टेयर बुवाई और मिट्टी चढ़ाते समय नालियों में'
      },
      expectedYieldBoost: {
        en: '+14% Cane Tonnage & +0.8° Brix Sugar Recovery',
        hi: '+14% गन्ना वजन और +0.8° ब्रिक्स चीनी रिकवरी में सुधार'
      },
      applicableSchemes: {
        en: 'NABARD Agro-Compost Unit Subsidy (33%), SATAT Co-Located Sugar Mill CBG, PM-PRANAM',
        hi: 'नाबार्ड कंपोस्ट इकाई सब्सिडी (33%), सतत (SATAT) शुगर मिल सीबीजी पहल, पीएम-प्रणाम'
      },
      soilHealthTip: {
        en: 'Bagasse biochar neutralizes compacted ratoon soils and unlocks locked soil phosphorus during peak summer.',
        hi: 'खोई आधारित बायोचार कठोर पेड़ी मिट्टी को भुरभुरा बनाता है और गर्मियों में अवरुद्ध फास्फोरस को सक्रिय करता है।'
      }
    },
    {
      id: 'wheat',
      icon: '🌿',
      cropName: {
        en: 'Wheat (Rabi)',
        hi: 'गेहूँ (रबी फसल)'
      },
      recommendedFertilizer: {
        en: 'Organo-Mineral Enriched Bio-DAP + Azotobacter Matrix',
        hi: 'ऑर्गेनो-मिनरल जैव-डीएपी + एज़ोटोबैक्टर मैट्रिक्स'
      },
      bioBlendComposition: {
        en: '40% Torrefied Biochar + 35% Poultry-Straw Co-Digestate + 25% Rock Phosphate & Azotobacter',
        hi: '40% बायोचार + 35% मुर्गी खाद-पराली सह-डाइजेस्टेट + 25% रॉक फास्फेट व एज़ोटोबैक्टर'
      },
      dosagePerHectare: {
        en: '400 kg/ha drilled with seed (replaces 40% chemical DAP & Urea)',
        hi: '400 किग्रा/हेक्टेयर बीज के साथ ड्रिल द्वारा (रासायनिक डीएपी व यूरिया में 40% बचत)'
      },
      expectedYieldBoost: {
        en: '+10% to +15% Grain Weight & Heat-Stress Resilience',
        hi: '+10% से +15% दाने का वजन और अंतिम गर्मी से सुरक्षा'
      },
      applicableSchemes: {
        en: 'SMAM Super Seeder Subsidy (50%–80%), Soil Health Card Lab Testing, PM-PRANAM',
        hi: 'एसएमएएम सुपर सीडर सब्सिडी (50%–80%), मृदा स्वास्थ्य कार्ड जांच, पीएम-प्रणाम'
      },
      soilHealthTip: {
        en: 'Pair zero-till Happy Seeder mulching with liquid microbial inoculant to prevent terminal heat stress in March.',
        hi: 'जीरो-टिल हैप्पी सीडर मल्चिंग के साथ माइक्रोबियल खाद का प्रयोग मार्च की अचानक गर्मी से फसल को बचाता है।'
      }
    },
    {
      id: 'cotton',
      icon: '☁️',
      cropName: {
        en: 'Cotton (Kapas)',
        hi: 'कपास (नरमा)'
      },
      recommendedFertilizer: {
        en: 'Alkaline Cotton-Stalk Biochar + Trichoderma Bio-Shield',
        hi: 'कपास डंठल बायोचार + ट्राइकोडर्मा जैव-सुरक्षा मिश्रण'
      },
      bioBlendComposition: {
        en: '55% Cotton Stalk Biochar + 30% Vermicompost + 15% Trichoderma viride & Mycorrhiza',
        hi: '55% कपास डंठल बायोचार + 30% वर्मीकम्पोस्ट + 15% ट्राइकोडर्मा विरिडी व माइकोराइजा'
      },
      dosagePerHectare: {
        en: '600 kg/ha around root zone + foliar spray of Wood Vinegar (1:200 dilution)',
        hi: '600 किग्रा/हेक्टेयर जड़ों के पास + वुड विनेगर (1:200 घोल) का पत्तियों पर छिड़काव'
      },
      expectedYieldBoost: {
        en: '+18% Boll Retention & Pink Bollworm Disruption',
        hi: '+18% टिंडा संख्या में वृद्धि व गुलाबी सुंडी के जीवन चक्र पर रोक'
      },
      applicableSchemes: {
        en: 'SMAM Shredder Subsidy, PKVY Cluster Support, NABARD Bio-Input Unit Loan',
        hi: 'एसएमएएम श्रेडर सब्सिडी, पीकेवीवाई क्लस्टर सहायता, नाबार्ड बायो-इनपुट इकाई ऋण'
      },
      soilHealthTip: {
        en: 'Pyrolyzing harvested stalks destroys overwintering pink bollworm larvae while supplying high-CEC biochar for black cotton soils.',
        hi: 'कपास के डंठल से बायोचार बनाने से गुलाबी सुंडी के लार्वा नष्ट होते हैं और काली मिट्टी में वायु संचार सुधरता है।'
      }
    },
    {
      id: 'vegetables',
      icon: '🥬',
      cropName: {
        en: 'Vegetables & Horticulture',
        hi: 'सब्जियाँ एवं बागवानी फसलें'
      },
      recommendedFertilizer: {
        en: 'Enzyme-Rich Vermicompost + Humic Amino Bio-Stimulant',
        hi: 'एंजाइम-युक्त वर्मीकम्पोस्ट + ह्यूमिक अमीनो बायो-उत्तेजक'
      },
      bioBlendComposition: {
        en: '60% Mandi-Waste Vermicast + 25% Fine Biochar + 15% Pseudomonas & Humic Extract',
        hi: '60% मंडी-कचरा वर्मीकास्ट + 25% महीन बायोचार + 15% स्यूडोमोनास व ह्यूमिक अर्क'
      },
      dosagePerHectare: {
        en: '2,000 kg/ha in raised nursery beds and root-drip zones',
        hi: '2,000 किग्रा/हेक्टेयर नर्सरी क्यारियों और ड्रिप सिंचाई जड़ क्षेत्र में'
      },
      expectedYieldBoost: {
        en: '+22% Marketable Grade-A Produce & Longer Shelf Life',
        hi: '+22% ग्रेड-ए उत्पाद और सब्जियों की बेहतर ताज़गी'
      },
      applicableSchemes: {
        en: 'NABARD 33% Subsidy for Fruit/Vegetable Compost Units (Up to ₹60L), PKVY, GOBARdhan',
        hi: 'नाबार्ड फल/सब्जी कंपोस्ट इकाई पर 33% सब्सिडी (₹60 लाख तक), पीकेवीवाई, गोबरधन'
      },
      soilHealthTip: {
        en: 'Apply neem-cake blended vermicompost near roots to protect tomato, chilli, and okra seedlings from root-knot nematodes.',
        hi: 'टमाटर, मिर्च और भिंडी की जड़ों में नीम-खली युक्त वर्मीकम्पोस्ट डालने से जड़-गांठ रोग (निमेटोड) से बचाव होता है।'
      }
    }
  ];

  /**
   * 3. Step-by-Step Waste-to-Fertilizer Conversion Playbooks (SOPs)
   * Keys align directly with farmWasteData IDs (+ aliases for bagasse & vegetable-waste)
   */
  const riceHuskPlaybook = {
    id: 'rice-husk',
    feedstockTitle: {
      en: 'Rice Husk & Paddy Straw (Parali)',
      hi: 'धान की भूसी एवं पराली'
    },
    methodName: {
      en: 'Continuous Slow Pyrolysis (450°C – 550°C)',
      hi: 'निरंतर धीमा पायरोलिसिस (450°C – 550°C)'
    },
    durationDays: {
      en: '2 – 3 Days (4-Hour Carbonization + 48-Hr Inoculation Cure)',
      hi: '2 – 3 दिन (4 घंटे कार्बनीकरण + 48 घंटे माइक्रोबियल क्योरिंग)'
    },
    equipmentRequired: {
      en: [
        'Tractor-mounted Straw Baler & Chaff Shredder',
        'Twin-Chamber Pyrolysis Retort Kiln with Syngas Burner',
        'Digital Infrared Pyrometer (Thermocouple)',
        'Water Quenching Drum & Nutrient Blending Mixer',
        '50 kg Moisture-Barrier HDPE Bags'
      ],
      hi: [
        'ट्रैक्टर चालित स्ट्रॉ बेलर और चारा कटर (श्रेडर)',
        'सिनगैस बर्नर के साथ ट्विन-चैंबर पायरोलिसिस भट्ठा',
        'डिजिटल इन्फ्रारेड थर्मामीटर (पायरोमीटर)',
        'वाटर क्वेंचिंग ड्रम और पोषक तत्व मिक्सर',
        '50 किग्रा नमी-रोधी एचडीपीई (HDPE) बैग'
      ]
    },
    safetyWarning: {
      en: 'CRITICAL SAFETY: Never open the hot pyrolysis retort above 120°C—sudden oxygen ingress causes flash ignition. Wear N95 dust respirators and heat-resistant gloves to prevent silica dust inhalation and thermal burns.',
      hi: 'अति आवश्यक सावधानी: 120°C से ऊपर गर्म भट्ठे का ढक्कन कभी न खोलें, अचानक हवा लगने से आग भड़क सकती है। सिलिका धूल से बचने के लिए N95 मास्क और हीट-प्रूफ दस्ताने पहनें।'
    },
    steps: [
      {
        stage: 1,
        title: {
          en: 'Stage 1: Pre-Treatment & Moisture Prep (Day 1)',
          hi: 'चरण 1: पूर्व-उपचार एवं नमी तैयारी (दिन 1)'
        },
        description: {
          en: 'Collect field-dried parali and shred into 2–4 cm uniform chips. Sun-dry feedstock until moisture drops below 15% (ideal 10%–12%) to avoid excessive white steam smoke during firing.',
          hi: 'खेत में सूखी पराली एकत्र कर 2–4 सेमी के छोटे टुकड़ों में काटें। धूप में सुखाकर नमी को 15% से कम (आदर्श 10%–12%) पर लाएं ताकि भट्ठे में धुआं कम हो।'
        }
      },
      {
        stage: 2,
        title: {
          en: 'Stage 2: C:N Balancing & Reactor Setup (Day 1)',
          hi: 'चरण 2: रिएक्टर लोडिंग एवं वायु-रोधी सील (दिन 1)'
        },
        description: {
          en: 'Pack shredded straw tightly into the inner oxygen-starved retort chamber leaving 10% headspace. Seal lid rims with wet clay/sand gasket and route syngas pipe beneath the firebox.',
          hi: 'कटी पराली को आंतरिक रिटॉर्ट चैंबर में भरें (ऊपर 10% स्थान खाली रखें)। ढक्कन को गीली मिट्टी/रेत से एयरटाइट सील करें और सिनगैस पाइप को बर्नर के नीचे जोड़ें।'
        }
      },
      {
        stage: 3,
        title: {
          en: 'Stage 3: Active Conversion & Bio-Charging Cure (Days 1–2)',
          hi: 'चरण 3: सक्रिय पायरोलिसिस एवं जैव-चार्जिंग (दिन 1–2)'
        },
        description: {
          en: 'Maintain kiln temperature between 450°C–550°C for 3–4 hours until syngas flame turns transparent blue. Cool below 60°C, quench with diluted cow urine/slurry (1:5), and cure 48 hours to charge biochar pores with microbes.',
          hi: 'भट्ठे का तापमान 3–4 घंटे तक 450°C–550°C रखें जब तक गैस की लौ नीली न हो जाए। 60°C से नीचे ठंडा होने पर 1:5 गोबर-गौमूत्र घोल से बुझाएं और सूक्ष्मजीव चार्ज करने हेतु 48 घंटे रखें।'
        }
      },
      {
        stage: 4,
        title: {
          en: 'Stage 4: FCO 1985 Quality Check & Packaging (Day 3)',
          hi: 'चरण 4: एफसीओ 1985 गुणवत्ता जांच एवं पैकिंग (दिन 3)'
        },
        description: {
          en: 'Sieve cooled bio-charged biochar through 4 mm mesh. Verify FCO benchmarks: Organic Carbon > 20%, Moisture < 15%, pH 6.8–7.8. Pack into UV-stabilized 50 kg bags and store away from monsoon dampness.',
          hi: 'तैयार बायोचार को 4 मिमी छलनी से छानें। मानक जांचें: जैविक कार्बन > 20%, नमी < 15%, pH 6.8–7.8। 50 किग्रा के नमी-रोधी बैग में पैक कर सूखे गोदाम में रखें।'
        }
      }
    ]
  };

  const bagassePlaybook = {
    id: 'sugarcane-bagasse',
    feedstockTitle: {
      en: 'Sugarcane Bagasse (Mill Fiber)',
      hi: 'गन्ने की खोई (मिल बगास)'
    },
    methodName: {
      en: 'Fluidized-Bed Torrefaction & Potassium Biochar Kiln (500°C)',
      hi: 'फ्लुइडाइज्ड-बेड टोरेफैक्शन एवं पोटाश बायोचार भट्ठा (500°C)'
    },
    durationDays: {
      en: '4 – 5 Days (48-Hr Waste-Heat Drying + Carbonization + Curing)',
      hi: '4 – 5 दिन (48 घंटे नमी सुखाना + कार्बनीकरण + खनिज मिश्रण)'
    },
    equipmentRequired: {
      en: [
        'Rotary Drum Flue-Gas Dryer or Solar Drying Platform',
        '500°C Continuous Auger Torrefaction Reactor',
        'Hammer Mill Grinder & Pelletizer',
        'pH Meter & Electrical Conductivity (EC) Tester',
        'Moisture-Proof Laminated Fertilizer Sacks'
      ],
      hi: [
        'रोटरी ड्रम ड्रायर या सोलर सुखाने का प्लेटफॉर्म',
        '500°C निरंतर ऑगर टोरेफैक्शन रिएक्टर',
        'हैमर मिल ग्राइंडर और पैलेटाइज़र मशीन',
        'pH मीटर और ईसी (EC) टेस्टर',
        'नमी-रोधी लेमिनेटेड खाद बोरियां'
      ]
    },
    safetyWarning: {
      en: 'CRITICAL SAFETY: Fine dry bagasse dust is highly explosive near open flames. Ground all metallic hoppers against static sparks and use spark-arrestors on rotary dryers.',
      hi: 'अति आवश्यक सावधानी: सूखी खोई की बारीक धूल आग के पास अत्यंत ज्वलनशील होती है। सभी धातु हॉपर को अर्थिंग (Earthing) दें और ड्रायर पर स्पार्क-अरेस्टर लगाएं।'
    },
    steps: [
      {
        stage: 1,
        title: {
          en: 'Stage 1: Pre-Treatment & Moisture Prep (Days 1–2)',
          hi: 'चरण 1: पूर्व-उपचार एवं नमी कम करना (दिन 1–2)'
        },
        description: {
          en: 'Fresh sugar-mill bagasse holds ~48% moisture. Pass through a screw press and spread on solar beds or exhaust flue-gas tunnel until moisture reaches 14%–16% for efficient ignition.',
          hi: 'ताजी मिल खोई में ~48% नमी होती है। इसे स्क्रू प्रेस से निचोड़कर सोलर बेड या फ्लू-गैस ड्रायर में 14%–16% नमी आने तक सुखाएं।'
        }
      },
      {
        stage: 2,
        title: {
          en: 'Stage 2: C:N Balancing & Reactor Setup (Day 3)',
          hi: 'चरण 2: खनिज संतुलन एवं रिएक्टर सेटअप (दिन 3)'
        },
        description: {
          en: 'Bagasse has a 120:1 C:N ratio. Blend 10% dry pressmud/rock phosphate prior to auger feeding to preserve potassium complexes and stabilize ash melting temperature.',
          hi: 'खोई का C:N अनुपात 120:1 है। पोटाश और खनिज स्थिरता के लिए रिएक्टर में डालने से पहले 10% सूखी प्रेसमड या रॉक फास्फेट मिलाएं।'
        }
      },
      {
        stage: 3,
        title: {
          en: 'Stage 3: Active Conversion & Cooling Cure (Days 3–4)',
          hi: 'चरण 3: सक्रिय कार्बनीकरण एवं क्योरिंग (दिन 3–4)'
        },
        description: {
          en: 'Pyrolyze at 480°C–500°C with residence time of 25 minutes. Collect hot char into an anaerobic cooling screw, mist lightly with microbial KMB broth (20 L/MT), and cure for 24 hours.',
          hi: '480°C–500°C पर 25 मिनट तक पायरोलिसिस करें। ठंडा होने पर पोटाश-घोलक जीवाणु (KMB) के 20 लीटर/टन घोल से हल्का छिड़काव कर 24 घंटे क्योर करें।'
        }
      },
      {
        stage: 4,
        title: {
          en: 'Stage 4: FCO 1985 Quality Check & Packaging (Day 5)',
          hi: 'चरण 4: एफसीओ 1985 गुणवत्ता जांच एवं पैकिंग (दिन 5)'
        },
        description: {
          en: 'Pelletize into 6 mm slow-release granules. Test for FCO compliance: Potassium > 2.5%, Organic Carbon > 18%, Bulk Density 0.55 g/cm³. Bag and label with batch barcode.',
          hi: '6 मिमी के दाने (पैलेट) बनाएं। एफसीओ मानक जांचें: पोटाश > 2.5%, जैविक कार्बन > 18%। बैच नंबर के साथ बोरियों में पैक करें।'
        }
      }
    ]
  };

  const cowDungPlaybook = {
    id: 'cow-dung',
    feedstockTitle: {
      en: 'Cow Dung & Dairy Slurry (Gobar)',
      hi: 'गाय/भैंस का गोबर एवं डेयरी स्लरी'
    },
    methodName: {
      en: 'Mesophilic Anaerobic Digestion (CSTR Biogas + FOM)',
      hi: 'मेसोफिलिक एनारोबिक डाइजेशन (बायोगैस एवं FOM जैविक खाद)'
    },
    durationDays: {
      en: '25 – 30 Days (Hydraulic Retention Time + Digestate Dewatering)',
      hi: '25 – 30 दिन (हाइड्रोलिक रिटेंशन टाइम + खाद सुखाना)'
    },
    equipmentRequired: {
      en: [
        'Slurry Mixing Tank with Mechanical Agitator',
        'Hermetic CSTR / Floating-Dome Biodigester (35°C–38°C)',
        'H₂S Iron-Oxide Gas Scrubber & Gas Flow Meter',
        'Solid-Liquid Screw-Press Dewatering Separator',
        'Shaded Concrete Curing Floor & Sieve Mesh'
      ],
      hi: [
        'मैकेनिकल मिक्सर के साथ स्लरी घोल टैंक',
        'एयरटाइट सीएसटीआर / बायोगैस डाइजेस्टर (35°C–38°C)',
        'H₂S गैस स्क्रबर और गैस प्रेशर मीटर',
        'ठोस-तरल स्क्रू-प्रेस सेपरेटर मशीन',
        'छायादार पक्का फर्श और 4 मिमी छलनी'
      ]
    },
    safetyWarning: {
      en: 'CRITICAL SAFETY: Never enter an empty digester pit without forced-air ventilation and an H₂S/Methane gas detector—anaerobic pockets contain lethal asphyxiating H₂S gas. Keep open sparks 15 m clear of gas lines.',
      hi: 'अति आवश्यक सावधानी: गैस जांच और ताज़ी हवा के बिना कभी भी डाइजेस्टर टैंक में न उतरें—इसमें जानलेवा H₂S व मीथेन गैस होती है। गैस पाइप से 15 मीटर दूर कोई भी आग न जलाएं।'
    },
    steps: [
      {
        stage: 1,
        title: {
          en: 'Stage 1: Pre-Treatment & Slurry Dilution (Day 1)',
          hi: 'चरण 1: पूर्व-उपचार एवं स्लरी तैयार करना (दिन 1)'
        },
        description: {
          en: 'Remove stones, ropes, and plastic contaminants from raw dung. Mix 1:1 with recycled water or liquid digestate to achieve 8%–10% Total Solids (TS) smooth pumpable slurry.',
          hi: 'ताजे गोबर से कंकड़, रस्सी और प्लास्टिक हटाएं। 1:1 अनुपात में पानी मिलाकर 8%–10% ठोस (TS) वाली एकसमान पतली स्लरी बनाएं।'
        }
      },
      {
        stage: 2,
        title: {
          en: 'Stage 2: C:N Balancing & Digester Feeding (Days 1–2)',
          hi: 'चरण 2: C:N संतुलन एवं डाइजेस्टर फीडिंग (दिन 1–2)'
        },
        description: {
          en: 'Cow dung naturally sits at the optimal 23:1 C:N ratio. Seed fresh digesters with 20% active methanogenic sludge and check slurry pH sits between 6.8 and 7.4 before sealing.',
          hi: 'गोबर का प्राकृतिक C:N अनुपात आदर्श (23:1) होता है। नए टैंक में 20% पुराना सक्रिय घोल (इनोकुलम) डालें और सुनिश्चित करें कि pH 6.8–7.4 के बीच रहे।'
        }
      },
      {
        stage: 3,
        title: {
          en: 'Stage 3: Active Digestion & Dewatering (Days 3–28)',
          hi: 'चरण 3: सक्रिय किण्वन एवं स्लरी पृथक्करण (दिन 3–28)'
        },
        description: {
          en: 'Stir slurry twice daily for 15 minutes at mesophilic 37°C to release trapped methane bubbles and break scum crusts. Pump out digested slurry after 25 days and pass through screw-press separator.',
          hi: 'दिन में दो बार 15 मिनट स्लरी को मथें ताकि गैस बुलबुले बाहर आएं और ऊपरी पपड़ी न जमे। 25 दिन बाद निकली स्लरी को स्क्रू-प्रेस से छानकर ठोस व तरल अलग करें।'
        }
      },
      {
        stage: 4,
        title: {
          en: 'Stage 4: FCO 1985 FOM Cure & Packaging (Days 29–30)',
          hi: 'चरण 4: एफसीओ 1985 (FOM) जांच एवं पैकिंग (दिन 29–30)'
        },
        description: {
          en: 'Shade-dry solid Fermented Organic Manure (FOM) down to 25%–30% moisture. Verify FCO Schedule IV standards: Organic Carbon ≥ 14%, C:N < 20:1, Total NPK ≥ 1.2%. Package into breathable 40 kg sacks.',
          hi: 'ठोस किण्वित खाद (FOM) को छाया में 25%–30% नमी तक सुखाएं। एफसीओ मानक जांचें: कार्बन ≥ 14%, C:N < 20:1, NPK ≥ 1.2%। 40 किग्रा के बोरे में पैक करें।'
        }
      }
    ]
  };

  const poultryPlaybook = {
    id: 'poultry-litter',
    feedstockTitle: {
      en: 'Poultry Litter & Broiler Droppings (Murgi Khad)',
      hi: 'मुर्गी खाद एवं ब्रॉयलर अपशिष्ट'
    },
    methodName: {
      en: 'Co-Digestion with High-Carbon Agro-Straw (CSTR / Thermophilic)',
      hi: 'उच्च-कार्बन पराली के साथ सह-पाचन (Co-Digestion)'
    },
    durationDays: {
      en: '30 – 35 Days (Ammonia Stripping + Co-Digestion + Stabilization)',
      hi: '30 – 35 दिन (अमोनिया नियंत्रण + सह-पाचन + स्थिरीकरण)'
    },
    equipmentRequired: {
      en: [
        'Straw Shredder (for Carbon Blending)',
        'Pre-Mix Hydrolysis & Grit-Removal Tank',
        'Stainless-Steel Fitted Co-Digestion CSTR Reactor',
        'Ammonia & TAN (Total Ammonia Nitrogen) Test Kit',
        'Aerobic Windrow Post-Cure Bed & Turner'
      ],
      hi: [
        'पराली/भूसा काटने का श्रेडर (कार्बन मिश्रण हेतु)',
        'प्री-मिक्स हाइड्रोलिसिस और कंकड़-पत्थर हटाने का टैंक',
        'स्टेनलेस स्टील फिटिंग वाला सह-पाचन CSTR टैंक',
        'अमोनिया (NH₃) और pH परीक्षण किट',
        'पोस्ट-क्योरिंग बेड और टर्नर'
      ]
    },
    safetyWarning: {
      en: 'CRITICAL SAFETY: Raw poultry litter carries avian pathogens (Salmonella/E. coli) and emits toxic ammonia vapors. Never digest mono-feed poultry litter (causes gas stall & corrosion); always wear gloves, goggles, and chemical cartridge masks.',
      hi: 'अति आवश्यक सावधानी: कच्ची मुर्गी खाद में हानिकारक जीवाणु व तीखी अमोनिया गैस होती है। इसे कभी भी अकेले (बिना पराली/गोबर मिलाए) टैंक में न डालें। दस्ताने, चश्मा और मास्क अनिवार्य रूप से पहनें।'
    },
    steps: [
      {
        stage: 1,
        title: {
          en: 'Stage 1: Pre-Treatment & Grit Screening (Days 1–2)',
          hi: 'चरण 1: पूर्व-उपचार एवं कंकड़-पंख छानना (दिन 1–2)'
        },
        description: {
          en: 'Screen litter to remove feathers, calcium shell grit, and stones that clog pumps. Pre-soak in warm water for 24 hours in an open vented pre-mix tank to strip excess dissolved ammonia.',
          hi: 'मुर्गी खाद से पंख, सीप के टुकड़े और कंकड़ छानकर अलग करें। अतिरिक्त अमोनिया गैस निकालने के लिए इसे 24 घंटे खुले प्री-मिक्स टैंक में गुनगुने पानी में भिगोएं।'
        }
      },
      {
        stage: 2,
        title: {
          en: 'Stage 2: C:N Balancing (10:1 -> 25:1) Setup (Day 3)',
          hi: 'चरण 2: C:N अनुपात संतुलन (10:1 से 25:1) (दिन 3)'
        },
        description: {
          en: 'Poultry litter has an extreme nitrogen C:N of 10:1. Blend 1 part poultry litter with 2 parts shredded paddy straw (85:1) and 1 part cow slurry to hit the target stoichiometric 25:1 C:N ratio.',
          hi: 'मुर्गी खाद का C:N अनुपात बहुत कम (10:1) होता है। 25:1 संतुलन पाने के लिए 1 भाग मुर्गी खाद में 2 भाग कटी पराली और 1 भाग गोबर स्लरी मिलाएं।'
        }
      },
      {
        stage: 3,
        title: {
          en: 'Stage 3: Active Co-Digestion & Pathogen Kill (Days 4–30)',
          hi: 'चरण 3: सक्रिय सह-पाचन एवं रोगाणु नष्ट करना (दिन 4–30)'
        },
        description: {
          en: 'Operate reactor at 40°C–45°C while monitoring Total Ammonia Nitrogen (< 2,500 mg/L). After 28 days, dewater digestate and run a 5-day aerated thermophilic pile (55°C+) to guarantee 100% pathogen destruction.',
          hi: 'रिएक्टर को 40°C–45°C पर चलाएं और अमोनिया स्तर की निगरानी करें। 28 दिन बाद ठोस खाद को 5 दिन तक हवादार ढेर (55°C+) में रखें ताकि सभी जीवाणु पूरी तरह नष्ट हो जाएं।'
        }
      },
      {
        stage: 4,
        title: {
          en: 'Stage 4: FCO 1985 Quality Check & Packaging (Days 31–35)',
          hi: 'चरण 4: एफसीओ 1985 गुणवत्ता जांच एवं पैकिंग (दिन 31–35)'
        },
        description: {
          en: 'Blend cooled nitrogen-rich digestate with 15% biochar to lock volatile nitrogen. Verify NPK > 3.2%, zero Salmonella/E. coli count, and moisture < 20% before bagging.',
          hi: 'नाइट्रोजन नुकसान रोकने के लिए 15% बायोचार मिलाएं। जांचें कि कुल एनपीके > 3.2%, रोगाणु शून्य और नमी < 20% हो, फिर 25/50 किग्रा बैग में सील करें।'
        }
      }
    ]
  };

  const cottonStalksPlaybook = {
    id: 'cotton-stalks',
    feedstockTitle: {
      en: 'Cotton Crop Stalks (Kapas Lakdi)',
      hi: 'कपास के डंठल एवं तने'
    },
    methodName: {
      en: 'High-Temperature Fixed-Bed Carbonization Kiln (550°C)',
      hi: 'उच्च तापमान फिक्स्ड-बेड कार्बनीकरण भट्ठा (550°C)'
    },
    durationDays: {
      en: '3 – 4 Days (Uprooting/Chipping + Pyrolysis + Bio-Enrichment)',
      hi: '3 – 4 दिन (डंठल कटाई + पायरोलिसिस + वुड विनेगर संग्रह)'
    },
    equipmentRequired: {
      en: [
        'Tractor-Mounted Cotton Stalk Puller & Heavy Wood Chipper',
        '550°C Fixed-Bed Carbonization Kiln with Condenser Coil',
        'Wood Vinegar (Pyroligneous Acid) Collection Drum',
        'Ball/Hammer Pulverizer & Trichoderma Spray Tank',
        'Heavy-Duty Protective Apron & Steel-Toe Boots'
      ],
      hi: [
        'ट्रैक्टर चालित कपास डंठल उखाड़ने व काटने की मशीन (चिपर)',
        'कंडेनसर कॉइल के साथ 550°C फिक्स्ड-बेड भट्ठा',
        'वुड विनेगर (पायरोलिग्नियस एसिड) संग्रह ड्रम',
        'पल्बराइज़र और ट्राइकोडर्मा स्प्रे टैंक',
        'सुरक्षा एप्रन और स्टील-टो जूते'
      ]
    },
    safetyWarning: {
      en: 'CRITICAL SAFETY: Raw condensed wood vinegar (pyroligneous acid) is acidic (pH 2.5–3.0) and contains tar traces—avoid skin/eye contact and allow 30 days settling before agricultural dilution. Always guard wood chipper feed chutes.',
      hi: 'अति आवश्यक सावधानी: ताजा वुड विनेगर अम्लीय (pH 2.5) होता है—त्वचा व आंखों के संपर्क से बचाएं और खेत में प्रयोग से पहले 30 दिन टैंक में स्थिर होने दें। वुड चिपर चलाते समय ढीले कपड़े न पहनें।'
    },
    steps: [
      {
        stage: 1,
        title: {
          en: 'Stage 1: Pre-Treatment & Bollworm Sanitation (Days 1–2)',
          hi: 'चरण 1: डंठल उखाड़ना एवं कटाई (दिन 1–2)'
        },
        description: {
          en: 'Uproot woody cotton stalks immediately post-harvest to eliminate hibernating pink bollworm pupae. Chip stems into 3–5 cm blocks and sun-dry to < 14% moisture.',
          hi: 'कटाई के तुरंत बाद कपास के डंठल उखाड़ें ताकि गुलाबी सुंडी के प्यूपा नष्ट हो जाएं। डंठलों को 3–5 सेमी टुकड़ों में काटकर < 14% नमी तक सुखाएं।'
        }
      },
      {
        stage: 2,
        title: {
          en: 'Stage 2: Kiln Packing & Condenser Hookup (Day 2)',
          hi: 'चरण 2: भट्ठा पैकिंग एवं कंडेनसर सेटअप (दिन 2)'
        },
        description: {
          en: 'Load dense chipped stalks into vertical fixed-bed carbonizer. Connect flue pipe through water-cooled copper/SS condenser coil to capture condensed wood vinegar bio-pesticide.',
          hi: 'कटे डंठलों को ऊर्ध्वाधर भट्ठे में भरें। वुड विनेगर प्राप्त करने के लिए धुएं के पाइप को ठंडे पानी वाले कंडेनसर ड्रम से जोड़ें।'
        }
      },
      {
        stage: 3,
        title: {
          en: 'Stage 3: 550°C Carbonization & Microbial Charge (Days 3–4)',
          hi: 'चरण 3: 550°C कार्बनीकरण एवं जैव-समृद्धिकरण (दिन 3–4)'
        },
        description: {
          en: 'Fire kiln to 550°C for 4–5 hours until smoke ceases. Cool sealed kiln overnight, crush macro-porous alkaline biochar, and inoculate with Trichoderma & vermiwash for 24 hours.',
          hi: 'भट्ठे को 4–5 घंटे तक 550°C पर चलाएं। रात भर ठंडा होने दें, फिर क्षारीय बायोचार को दरदरा पीसकर ट्राइकोडर्मा व वर्मीवॉश से 24 घंटे के लिए चार्ज करें।'
        }
      },
      {
        stage: 4,
        title: {
          en: 'Stage 4: FCO 1985 Quality Check & Packaging (Day 4)',
          hi: 'चरण 4: एफसीओ 1985 गुणवत्ता जांच एवं पैकिंग (दिन 4)'
        },
        description: {
          en: 'Test fixed carbon (> 65%), ash mineral content, and pH (8.2–8.8, ideal for acidic red/laterite soils). Pack enriched biochar in 50 kg bags and bottle settled wood vinegar separately.',
          hi: 'फिक्स्ड कार्बन (> 65%) और pH (8.2–8.8) जांचें। समृद्ध बायोचार को 50 किग्रा बैग में पैक करें और वुड विनेगर को अलग कंटेनरों में भरें।'
        }
      }
    ]
  };

  const vegetableWastePlaybook = {
    id: 'mandi-greens',
    feedstockTitle: {
      en: 'Vegetable & Mandi Greens (APMC Organic Cull)',
      hi: 'मंडी सब्जी एवं फल अपशिष्ट'
    },
    methodName: {
      en: 'Tiered Continuous Flow-Through Vermicomposting',
      hi: 'स्तरीय वर्मीकम्पोस्टिंग (केंचुआ खाद प्रणाली)'
    },
    durationDays: {
      en: '40 – 45 Days (10-Day Pre-Rot + 30-Day Vermi-Conversion + Harvest)',
      hi: '40 – 45 दिन (10 दिन प्रारंभिक सड़न + 30 दिन केंचुआ खाद निर्माण)'
    },
    equipmentRequired: {
      en: [
        'Shaded Thatched/Agro-Net Roof Structure (Temp < 32°C)',
        'Brick/HDPE Raised Vermibeds with Leachate Drain Channel',
        'Eisenia fetida / Eudrilus eugeniae Epigeic Earthworms (2 kg/m²)',
        'Fine Fogger/Misting Nozzle & Garden Rake',
        '2 mm Rotary Trommel Sieve & 25 kg Retail Bags'
      ],
      hi: [
        'छायादार छप्पर या एग्रो-नेट शेड (तापमान < 32°C रखने हेतु)',
        'ईंट या एचडीपीई (HDPE) वर्मीबेड और वर्मीवॉश नाली',
        'आइसेनिया फेटिडा (Eisenia fetida) केंचुए (2 किग्रा/वर्ग मीटर)',
        'नमी हेतु स्प्रिंकलर/फुहारा और पंजा',
        '2 मिमी गोल छलनी और 25 किग्रा पैकिंग बैग'
      ]
    },
    safetyWarning: {
      en: 'CRITICAL SAFETY: Never add fresh un-rotted onion, garlic, citrus peels, or hot waste directly to worms—thermophilic heat (>40°C) and acidic oils kill earthworms within hours. Always complete a 10-day pre-rot cooling phase first.',
      hi: 'अति आवश्यक सावधानी: प्याज, लहसुन, खट्टे नींबू के छिलके या ताजा गर्म कचरा सीधे केंचुओं पर न डालें—40°C से अधिक गर्मी केंचुओं को तुरंत मार देती है। 10 दिन का प्रारंभिक ठंडा करने वाला चरण अवश्य पूरा करें।'
    },
    steps: [
      {
        stage: 1,
        title: {
          en: 'Stage 1: Pre-Treatment, Sorting & Pre-Rot (Days 1–10)',
          hi: 'चरण 1: छंटाई एवं प्रारंभिक सड़न (दिन 1–10)'
        },
        description: {
          en: 'Remove plastics, rubber bands, and rotten citrus/onion excess. Chop leafy greens, mix with 30% dried cow dung + dry chopped straw to absorb free leachate, and turn twice over 10 days until pile heat cools to < 30°C.',
          hi: 'प्लास्टिक, रबर बैंड और अत्यधिक खट्टा/प्याज कचरा हटाएं। सब्जियों को काटकर 30% गोबर व सूखे भूसे के साथ मिलाकर 10 दिन तक दो बार पलटें जब तक गर्मी < 30°C न हो जाए।'
        }
      },
      {
        stage: 2,
        title: {
          en: 'Stage 2: C:N Balancing & Vermibed Setup (Day 11)',
          hi: 'चरण 2: C:N संतुलन एवं वर्मीबेड तैयारी (दिन 11)'
        },
        description: {
          en: 'Lay a 7 cm bottom bedding layer of coconut coir/banana stem at bed base. Load pre-rotted mix (balanced to C:N 24:1) up to 45 cm height and release 2 kg of Eisenia fetida worms per square meter on top.',
          hi: 'बेड के तल में 7 सेमी नारियल रेशा या सूखे पत्ते बिछाएं। 24:1 C:N वाला ठंडा मिश्रण 45 सेमी ऊंचाई तक भरें और ऊपर प्रति वर्ग मीटर 2 किग्रा केंचुए छोड़ें।'
        }
      },
      {
        stage: 3,
        title: {
          en: 'Stage 3: Active Vermicomposting & Moisture Control (Days 12–40)',
          hi: 'चरण 3: सक्रिय केंचुआ खाद निर्माण व नमी नियंत्रण (दिन 12–40)'
        },
        description: {
          en: 'Cover beds with damp jute gunny bags. Mist daily to maintain 60%–65% moisture (squeeze test: damp sponge, no dripping) and bed temperature 22°C–30°C. Collect nutrient-rich liquid vermiwash from bottom drains.',
          hi: 'बेड को गीले जूट के बोरों से ढकें। रोज़ हल्का पानी छिड़ककर 60%–65% नमी और 22°C–30°C तापमान बनाए रखें। नीचे की नाली से पोषक वर्मीवॉश एकत्र करें।'
        }
      },
      {
        stage: 4,
        title: {
          en: 'Stage 4: Harvesting, FCO 1985 Check & Packaging (Days 41–45)',
          hi: 'चरण 4: खाद छंटाई, एफसीओ जांच एवं पैकिंग (दिन 41–45)'
        },
        description: {
          en: 'Stop watering 3 days prior to harvest so worms migrate downward. Scrape tea-leaf granular vermicast from the top, sieve through 2 mm mesh, confirm FCO moisture (15%–25%) & C:N (< 18:1), and pack in 25 kg bags.',
          hi: 'कटाई से 3 दिन पहले पानी बंद करें ताकि केंचुए नीचे चले जाएं। ऊपरी दानेदार काली चाय-पत्ती जैसी खाद को 2 मिमी छलनी से छानें, नमी (15%–25%) व C:N (< 18:1) जांचकर 25 किग्रा बैग में पैक करें।'
        }
      }
    ]
  };

  const conversionPlaybooks = {
    'rice-husk': riceHuskPlaybook,
    'sugarcane-bagasse': bagassePlaybook,
    'bagasse': bagassePlaybook,
    'cow-dung': cowDungPlaybook,
    'poultry-litter': poultryPlaybook,
    'cotton-stalks': cottonStalksPlaybook,
    'mandi-greens': vegetableWastePlaybook,
    'vegetable-waste': vegetableWastePlaybook
  };

  const KrishiKnowledgeBase = Object.freeze({
    policiesAndLoans,
    cropFertilizerGuide,
    conversionPlaybooks
  });

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = KrishiKnowledgeBase;
  }
  if (typeof global !== 'undefined') {
    global.KrishiKnowledgeBase = KrishiKnowledgeBase;
  }
})(typeof window !== 'undefined' ? window : globalThis);

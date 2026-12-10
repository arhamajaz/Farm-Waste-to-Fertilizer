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
   * 2. Crop-to-Fertilizer Prescription & Making Guide (12 Major Indian Crops)
   * Categories: 'cereals' | 'cash' | 'oilseeds_pulses' | 'horticulture'
   */
  const cropFertilizerGuide = [
    // --- CEREALS ---
    {
      id: 'paddy',
      cropCategory: 'cereals',
      icon: '🌾',
      cropName: {
        en: 'Paddy (Rice)',
        hi: 'धान (चावल)'
      },
      recommendedFertilizer: {
        en: 'Silicon-Rich Paddy Biochar + Azospirillum & PSB Granules',
        hi: 'सिलिकॉन-युक्त पराली बायोचार + एज़ोस्पिरिलम और पीएसबी दानेदार खाद'
      },
      expectedYieldBoost: {
        en: '+12% to +16% Grain Yield & Reduced Stem Lodging',
        hi: '+12% से +16% अधिक अनाज उपज और मजबूत तने'
      },
      bioBlendComposition: {
        en: '50% Paddy Straw Biochar + 30% FOM Digestate + 20% Azospirillum & PSB Consortium',
        hi: '50% पराली बायोचार + 30% किण्वित जैविक खाद (FOM) + 20% एज़ोस्पिरिलम व पीएसबी कंसोर्टियम'
      },
      dosagePerHectare: {
        en: '500 kg/ha basal + 250 kg/ha at active tillering (replaces 35% chemical Urea)',
        hi: '500 किग्रा/हेक्टेयर रोपाई पर + 250 किग्रा/हेक्टेयर कल्ले निकलते समय (यूरिया में 35% बचत)'
      },
      applicableSchemes: {
        en: 'PM-PRANAM Cluster Incentive, SMAM (80% FPO Baler/Super Seeder Subsidy), PKVY',
        hi: 'पीएम-प्रणाम प्रोत्साहन, एसएमएएम (बेलर/सुपर सीडर पर 80% एफपीओ सब्सिडी), पीकेवीवाई'
      },
      soilHealthTip: {
        en: 'Incorporate biochar 7 days before puddling to curb methane emissions and improve water retention by 28%.',
        hi: 'रोपाई (पडलिंग) से 7 दिन पहले बायोचार मिलाएं; इससे मीथेन घटती है और नमी धारण क्षमता 28% बढ़ती है।'
      },
      preparationGuide: {
        wasteRawMaterials: {
          en: '50 kg shredded paddy straw biochar + 30 kg cow-dung FOM/compost + 15 kg rock phosphate + 5 kg neem cake + 2 L Azospirillum & PSB broth',
          hi: '50 किग्रा कटी पराली बायोचार + 30 किग्रा गोबर खाद/FOM + 15 किग्रा रॉक फास्फेट + 5 किग्रा नीम खली + 2 लीटर एज़ोस्पिरिलम व पीएसबी घोल'
        },
        curingTimeline: {
          en: '~20–25 Days (4-hr pyrolysis + 21-day microbial bio-charging)',
          hi: '~20–25 दिन (4 घंटे पायरोलिसिस + 21 दिन माइक्रोबियल चार्जिंग)'
        },
        applicationSchedule: {
          en: 'Basal puddling (7 days pre-transplant) & top-dress at 25–30 DAT (tillering stage)',
          hi: 'रोपाई से 7 दिन पहले और रोपाई के 25–30 दिन बाद (कल्ले फूटने की अवस्था)'
        },
        makingSteps: [
          {
            step: 1,
            title: {
              en: 'Raw Waste Pre-Treatment & Shredding',
              hi: 'कच्चे अवशेषों की कटाई एवं पूर्व-उपचार'
            },
            description: {
              en: 'Chop sun-dried paddy straw (<14% moisture) into 3 cm fragments and pyrolyze in a closed retort kiln (450°C–500°C) for 4 hours to yield porous high-silica biochar.',
              hi: 'धूप में सूखी पराली (<14% नमी) को 3 सेमी टुकड़ों में काटें और बंद भट्ठे में 450°C–500°C पर 4 घंटे पकाकर सिलिका-युक्त बायोचार तैयार करें।'
            }
          },
          {
            step: 2,
            title: {
              en: 'Composting & C:N Balancing',
              hi: 'कंपोस्टिंग एवं C:N अनुपात संतुलन'
            },
            description: {
              en: 'Quench cooled biochar (<50°C) with cow dung slurry (1:3) and blend with FOM digestate, rock phosphate, and neem cake to bring C:N down from 85:1 to 18:1.',
              hi: 'ठंडे बायोचार (<50°C) को 1:3 गोबर स्लरी से बुझाएं और FOM खाद, रॉक फास्फेट व नीम खली मिलाकर C:N अनुपात को 18:1 पर लाएं।'
            }
          },
          {
            step: 3,
            title: {
              en: 'Microbial Inoculation & Moisture Curing',
              hi: 'सूक्ष्मजीव टीकाकरण एवं नमी क्योरिंग'
            },
            description: {
              en: 'Dissolve 1 kg jaggery in 20 L water with Azospirillum and PSB liquid cultures. Spray uniformly over the shaded heap, maintain 35% moisture, and cure for 21 days.',
              hi: '20 लीटर पानी में 1 किग्रा गुड़ व एज़ोस्पिरिलम-पीएसबी घोल मिलाएं। छायादार ढेर पर छिड़काव कर 35% नमी के साथ 21 दिन पकाएं।'
            }
          },
          {
            step: 4,
            title: {
              en: 'Quality Check, Sieving & Field Application',
              hi: 'गुणवत्ता जांच, छंटाई एवं खेत में प्रयोग'
            },
            description: {
              en: 'Sieve through a 4 mm screen, verify pH (6.8–7.5) and absence of foul odor. Broadcast 500 kg/ha during final puddling and top-dress 250 kg/ha at tillering.',
              hi: '4 मिमी छलनी से छानकर pH (6.8–7.5) जांचें। अंतिम पडलिंग के समय 500 किग्रा/हेक्टेयर तथा 25–30 दिन बाद 250 किग्रा/हेक्टेयर डालें।'
            }
          }
        ]
      }
    },
    {
      id: 'wheat',
      cropCategory: 'cereals',
      icon: '🌿',
      cropName: {
        en: 'Wheat (Rabi)',
        hi: 'गेहूँ (रबी फसल)'
      },
      recommendedFertilizer: {
        en: 'Organo-Mineral Enriched Bio-DAP + Azotobacter Matrix',
        hi: 'ऑर्गेनो-मिनरल जैव-डीएपी + एज़ोटोबैक्टर मैट्रिक्स'
      },
      expectedYieldBoost: {
        en: '+10% to +15% Grain Weight & Terminal Heat-Stress Resilience',
        hi: '+10% से +15% दाने का वजन और अंतिम गर्मी से सुरक्षा'
      },
      bioBlendComposition: {
        en: '40% Torrefied Straw Biochar + 35% Poultry-Straw Co-Digestate + 25% Rock Phosphate & Azotobacter',
        hi: '40% बायोचार + 35% मुर्गी खाद-पराली सह-डाइजेस्टेट + 25% रॉक फास्फेट व एज़ोटोबैक्टर'
      },
      dosagePerHectare: {
        en: '400 kg/ha drilled at sowing (replaces 40% synthetic DAP & Urea)',
        hi: '400 किग्रा/हेक्टेयर बुवाई के समय ड्रिल द्वारा (रासायनिक डीएपी व यूरिया में 40% बचत)'
      },
      applicableSchemes: {
        en: 'SMAM Super Seeder Subsidy (50%–80%), Soil Health Card Lab Testing, PM-PRANAM',
        hi: 'एसएमएएम सुपर सीडर सब्सिडी (50%–80%), मृदा स्वास्थ्य कार्ड जांच, पीएम-प्रणाम'
      },
      soilHealthTip: {
        en: 'Pair zero-till Happy Seeder straw mulching with microbial granules to shield roots from March heat spikes.',
        hi: 'जीरो-टिल हैप्पी सीडर मल्चिंग के साथ माइक्रोबियल खाद का प्रयोग मार्च की अचानक गर्मी से फसल को बचाता है।'
      },
      preparationGuide: {
        wasteRawMaterials: {
          en: '40 kg paddy/wheat straw biochar + 35 kg cured poultry-straw compost + 20 kg finely ground rock phosphate + 5 kg molasses + Azotobacter + PSB',
          hi: '40 किग्रा पराली/भूसा बायोचार + 35 किग्रा मुर्गी-पराली कंपोस्ट + 20 किग्रा रॉक फास्फेट + 5 किग्रा शीरा + एज़ोटोबैक्टर व पीएसबी'
        },
        curingTimeline: {
          en: '~28–32 Days (Co-composting & phosphate solubilization curing)',
          hi: '~28–32 दिन (सह-कंपोस्टिंग और फास्फेट घुलनशील क्योरिंग)'
        },
        applicationSchedule: {
          en: '100% basal placement in seed furrow at Rabi sowing (Nov) + CRI stage liquid spray (21 DAS)',
          hi: 'बुवाई के समय (नवंबर) बीज के साथ 100% बेसल प्रयोग + पहली सिंचाई (21 दिन) पर तरल छिड़काव'
        },
        makingSteps: [
          {
            step: 1,
            title: {
              en: 'Raw Waste Pre-Treatment & Shredding',
              hi: 'कच्चे अवशेषों की छंटाई एवं मिश्रण'
            },
            description: {
              en: 'Screen deep-litter poultry manure to remove feathers/stones and air-dry 24 hours to strip volatile ammonia. Shred dry wheat/paddy straw to 2–3 cm.',
              hi: 'मुर्गी खाद से पंख व कंकड़ छानकर 24 घंटे हवा में सुखाएं ताकि अमोनिया कम हो। गेहूं/धान के भूसे को 2–3 सेमी में काटें।'
            }
          },
          {
            step: 2,
            title: {
              en: 'Composting & C:N Balancing',
              hi: 'कंपोस्टिंग एवं फास्फोरस संवर्धन'
            },
            description: {
              en: 'Blend 1 part poultry litter (10:1) with 2 parts shredded straw/biochar and 20% rock phosphate in a moist windrow for 18 days, turning every 5 days to reach 20:1 C:N.',
              hi: '1 भाग मुर्गी खाद में 2 भाग भूसा/बायोचार और 20% रॉक फास्फेट मिलाकर 18 दिन तक ढेर में रखें व हर 5 दिन में पलटें।'
            }
          },
          {
            step: 3,
            title: {
              en: 'Microbial Inoculation & Moisture Curing',
              hi: 'एज़ोटोबैक्टर व पीएसबी टीकाकरण'
            },
            description: {
              en: 'Once heap cools below 32°C, mix in Azotobacter chroococcum and PSB culture (2 L/100 kg) with diluted molasses. Cure under shade at 30% moisture for 10 days.',
              hi: 'तापमान 32°C से नीचे आने पर प्रति 100 किग्रा में 2 लीटर एज़ोटोबैक्टर व पीएसबी कल्चर मिलाएं और 10 दिन छाया में रखें।'
            }
          },
          {
            step: 4,
            title: {
              en: 'Quality Check, Sieving & Field Application',
              hi: 'छंटाई, गुणवत्ता जांच एवं बुवाई प्रयोग'
            },
            description: {
              en: 'Shade-dry to 14% moisture for free-flowing drill compatibility. Sieve to 2–4 mm granules and drill 400 kg/ha directly alongside wheat seed.',
              hi: 'सीड ड्रिल से आसानी से गिरने के लिए 14% नमी तक सुखाकर 2–4 मिमी दाने छानें और बुवाई के समय 400 किग्रा/हेक्टेयर डालें।'
            }
          }
        ]
      }
    },
    {
      id: 'maize',
      cropCategory: 'cereals',
      icon: '🌽',
      cropName: {
        en: 'Maize (Corn)',
        hi: 'मक्का (भुट्टा)'
      },
      recommendedFertilizer: {
        en: 'Zinc-Chelated Cow-Dung Vermicompost + Mycorrhizal Bio-Granules',
        hi: 'ज़िंक-समृद्ध गोबर वर्मीकम्पोस्ट + माइकोराइजा बायो-ग्रेन्यूल्स'
      },
      expectedYieldBoost: {
        en: '+14% to +18% Cob Weight & Deeper Root Architecture',
        hi: '+14% से +18% भुट्टे का वजन और गहरी जड़ें'
      },
      bioBlendComposition: {
        en: '55% Cob-Husk Biochar-Compost + 30% Vermicast + 15% VAM (Mycorrhiza) & Azospirillum',
        hi: '55% मक्का-भुसी कंपोस्ट + 30% वर्मीकास्ट + 15% माइकोराइजा (VAM) व एज़ोस्पिरिलम'
      },
      dosagePerHectare: {
        en: '600 kg/ha in ridges at sowing + 200 kg/ha at knee-high stage',
        hi: '600 किग्रा/हेक्टेयर बुवाई के समय मेड़ों पर + 200 किग्रा/हेक्टेयर घुटने तक ऊंचाई होने पर'
      },
      applicableSchemes: {
        en: 'PKVY Organic Cluster Grant, GOBARdhan Village FOM Units, PM-PRANAM',
        hi: 'पीकेवीवाई क्लस्टर अनुदान, गोबरधन ग्राम FOM इकाइयाँ, पीएम-प्रणाम'
      },
      soilHealthTip: {
        en: 'Maize shows severe zinc lockup; co-composting zinc sulfate (0.5%) with cow dung prevents white-bud deficiency.',
        hi: 'मक्का में ज़िंक की कमी आम है; गोबर खाद के साथ 0.5% ज़िंक सल्फेट पकाने से सफेद कली रोग नहीं होता।'
      },
      preparationGuide: {
        wasteRawMaterials: {
          en: '45 kg crushed maize cobs/stover + 40 kg cow dung + 14.5 kg fine biochar + 0.5 kg zinc sulfate + VAM & Azospirillum',
          hi: '45 किग्रा कुचले मक्का भुट्टे/डंठल + 40 किग्रा गोबर + 14.5 किग्रा बायोचार + 0.5 किग्रा ज़िंक सल्फेट + माइकोराइजा'
        },
        curingTimeline: {
          en: '~30–35 Days (Aerobic enrichment + mycorrhizal stabilization)',
          hi: '~30–35 दिन (वायवीय कंपोस्टिंग एवं माइकोराइजा स्थिरीकरण)'
        },
        applicationSchedule: {
          en: '75% in furrow ridges before sowing + 25% side-dressed at 30–35 DAS (knee-high stage)',
          hi: 'बुवाई के समय मेड़ों में 75% + बुवाई के 30–35 दिन बाद (घुटने तक फसल) शेष 25% खाद'
        },
        makingSteps: [
          {
            step: 1,
            title: {
              en: 'Raw Waste Pre-Treatment & Shredding',
              hi: 'मक्का डंठल कटाई एवं पूर्व-उपचार'
            },
            description: {
              en: 'Crush dry maize cobs and stover with a chaff cutter into 2 cm chips; pre-soak in cow dung slurry for 48 hours to soften tough pith.',
              hi: 'सूखे मक्का डंठल व भुट्टे के छिलकों को 2 सेमी में काटें और मुलायम करने के लिए 48 घंटे गोबर घोल में भिगोएं।'
            }
          },
          {
            step: 2,
            title: {
              en: 'Composting & Zinc Chelation',
              hi: 'कंपोस्टिंग एवं ज़िंक चीलेशन'
            },
            description: {
              en: 'Layer soaked stover with cow dung, biochar, and 0.5% zinc sulfate. Maintain thermophilic composting (50°C–58°C) for 20 days with weekly turning.',
              hi: 'गोबर, बायोचार और 0.5% ज़िंक सल्फेट की परतें लगाकर 20 दिन तक 50°C–58°C पर पकाएं और हर सप्ताह पलटें।'
            }
          },
          {
            step: 3,
            title: {
              en: 'Microbial Inoculation & Moisture Curing',
              hi: 'माइकोराइजा व एज़ोस्पिरिलम संवर्धन'
            },
            description: {
              en: 'Cool pile to ambient temperature (<30°C) and blend 2 kg/100 kg VAM (Mycorrhiza) root-colonizer and Azospirillum. Rest 10 days under gunny cover.',
              hi: 'ढेर के 30°C से कम ठंडा होने पर प्रति 100 किग्रा में 2 किग्रा माइकोराइजा (VAM) व एज़ोस्पिरिलम मिलाकर 10 दिन बोरे से ढकें।'
            }
          },
          {
            step: 4,
            title: {
              en: 'Quality Check, Sieving & Field Application',
              hi: 'छंटाई, जांच एवं खेत में उपयोग'
            },
            description: {
              en: 'Verify earthy humus scent, 22% moisture, and C:N < 18:1. Band-place 600 kg/ha along planting ridges and side-dress 200 kg/ha before earthing up.',
              hi: 'सौंधी मिट्टी जैसी गंध व C:N < 18:1 सुनिश्चित करें। बुवाई के समय 600 किग्रा और मिट्टी चढ़ाने से पहले 200 किग्रा/हेक्टेयर डालें।'
            }
          }
        ]
      }
    },

    // --- CASH CROPS ---
    {
      id: 'sugarcane',
      cropCategory: 'cash',
      icon: '🎋',
      cropName: {
        en: 'Sugarcane (Ratoon & Planted)',
        hi: 'गन्ना (पौधा एवं पेड़ी फसल)'
      },
      recommendedFertilizer: {
        en: 'Potash-Enriched Bagasse Biochar + Acetobacter Bio-Complex',
        hi: 'पोटाश-समृद्ध खोई बायोचार + एसिटोबैक्टर जैव-मिश्रण'
      },
      expectedYieldBoost: {
        en: '+14% Cane Tonnage & +0.8° Brix Sugar Recovery',
        hi: '+14% गन्ना वजन और +0.8° ब्रिक्स चीनी रिकवरी में सुधार'
      },
      bioBlendComposition: {
        en: '45% Bagasse Biochar + 35% Pressmud/Cow Dung Compost + 20% Acetobacter & KMB',
        hi: '45% गन्ना खोई बायोचार + 35% प्रेसमड/गोबर खाद + 20% एसिटोबैक्टर व पोटाश घोलक जीवाणु (KMB)'
      },
      dosagePerHectare: {
        en: '1,000 kg/ha along furrows at planting and earthing-up',
        hi: '1,000 किग्रा/हेक्टेयर बुवाई और मिट्टी चढ़ाते समय नालियों में'
      },
      applicableSchemes: {
        en: 'NABARD Agro-Compost Unit Subsidy (33%), SATAT Co-Located Sugar Mill CBG, PM-PRANAM',
        hi: 'नाबार्ड कंपोस्ट इकाई सब्सिडी (33%), सतत (SATAT) शुगर मिल सीबीजी पहल, पीएम-प्रणाम'
      },
      soilHealthTip: {
        en: 'Bagasse biochar loosens compacted ratoon soils and unlocks residual phosphorus during peak summer stress.',
        hi: 'खोई आधारित बायोचार कठोर पेड़ी मिट्टी को भुरभुरा बनाता है और गर्मियों में अवरुद्ध फास्फोरस को सक्रिय करता है।'
      },
      preparationGuide: {
        wasteRawMaterials: {
          en: '45 kg dried sugar-mill bagasse biochar + 35 kg fermented pressmud + 15 kg cow dung + 5 kg trash ash + Acetobacter diazotrophicus & KMB',
          hi: '45 किग्रा सूखी गन्ना खोई बायोचार + 35 किग्रा सड़ी प्रेसमड + 15 किग्रा गोबर + 5 किग्रा पत्ती राख + एसिटोबैक्टर व KMB'
        },
        curingTimeline: {
          en: '~30–35 Days (Pressmud bio-composting + Acetobacter curing)',
          hi: '~30–35 दिन (प्रेसमड बायो-कंपोस्टिंग + एसिटोबैक्टर क्योरिंग)'
        },
        applicationSchedule: {
          en: '500 kg/ha in planted furrows at setts placement + 500 kg/ha at 90–110 DAP earthing-up',
          hi: 'बुवाई नालियों में 500 किग्रा/हेक्टेयर + 90–110 दिन पर मिट्टी चढ़ाते समय 500 किग्रा/हेक्टेयर'
        },
        makingSteps: [
          {
            step: 1,
            title: {
              en: 'Raw Waste Pre-Treatment & Moisture Prep',
              hi: 'खोई व प्रेसमड पूर्व-उपचार'
            },
            description: {
              en: 'Press fresh mill bagasse (~48% moisture) and sun-dry to 15%; pyrolyze at 500°C for 25 minutes. Spread raw sugar-mill pressmud in 1.2 m wide windrows.',
              hi: 'ताजी मिल खोई को 15% नमी तक सुखाकर 500°C पर 25 मिनट पायरोलिसिस करें। प्रेसमड को 1.2 मीटर चौड़ी क्यारियों में फैलाएं।'
            }
          },
          {
            step: 2,
            title: {
              en: 'Composting & C:N Balancing',
              hi: 'प्रेसमड-बायोचार मिश्रण एवं C:N संतुलन'
            },
            description: {
              en: 'Blend bagasse biochar, pressmud, cow dung slurry, and potash-rich trash ash. Turn weekly for 21 days until pressmud wax degrades and temperature stabilizes.',
              hi: 'खोई बायोचार, प्रेसमड, गोबर स्लरी और पत्ती की राख मिलाएं। प्रेसमड की गर्मी शांत होने तक 21 दिन साप्ताहिक पलटाई करें।'
            }
          },
          {
            step: 3,
            title: {
              en: 'Microbial Inoculation & Moisture Curing',
              hi: 'एसिटोबैक्टर एवं KMB संवर्धन'
            },
            description: {
              en: 'Inoculate cooled blend with Acetobacter diazotrophicus (endophytic N-fixer for cane) and KMB (potash-mobilizer). Cure for 10 days at 35% moisture.',
              hi: 'ठंडे मिश्रण में गन्ने के विशेष एसिटोबैक्टर और पोटाश घोलक जीवाणु (KMB) मिलाकर 35% नमी पर 10 दिन क्योर करें।'
            }
          },
          {
            step: 4,
            title: {
              en: 'Quality Check, Sieving & Field Application',
              hi: 'एफसीओ जांच, पैकिंग एवं प्रयोग'
            },
            description: {
              en: 'Confirm FCO K₂O > 2.5%, Organic Carbon > 18%, pH 7.0–7.6. Apply 500 kg/ha directly under cane setts and side-dress 500 kg/ha during earthing-up.',
              hi: 'पोटाश > 2.5%, जैविक कार्बन > 18% जांचें। बुवाई के समय गन्ने के टुकड़ों के नीचे 500 किग्रा तथा मिट्टी चढ़ाते समय 500 किग्रा डालें।'
            }
          }
        ]
      }
    },
    {
      id: 'cotton',
      cropCategory: 'cash',
      icon: '☁️',
      cropName: {
        en: 'Cotton (Kapas)',
        hi: 'कपास (नरमा)'
      },
      recommendedFertilizer: {
        en: 'Alkaline Cotton-Stalk Biochar + Trichoderma Bio-Shield',
        hi: 'कपास डंठल बायोचार + ट्राइकोडर्मा जैव-सुरक्षा मिश्रण'
      },
      expectedYieldBoost: {
        en: '+18% Boll Retention & Pink Bollworm Cycle Disruption',
        hi: '+18% टिंडा संख्या में वृद्धि व गुलाबी सुंडी के जीवन चक्र पर रोक'
      },
      bioBlendComposition: {
        en: '55% Cotton Stalk Biochar + 30% Vermicompost + 15% Trichoderma viride & Mycorrhiza',
        hi: '55% कपास डंठल बायोचार + 30% वर्मीकम्पोस्ट + 15% ट्राइकोडर्मा विरिडी व माइकोराइजा'
      },
      dosagePerHectare: {
        en: '600 kg/ha around root zone + Wood Vinegar foliar spray (1:200 dilution)',
        hi: '600 किग्रा/हेक्टेयर जड़ों के पास + वुड विनेगर (1:200 घोल) का पत्तियों पर छिड़काव'
      },
      applicableSchemes: {
        en: 'SMAM Shredder Subsidy, PKVY Cluster Support, NABARD Bio-Input Unit Loan',
        hi: 'एसएमएएम श्रेडर सब्सिडी, पीकेवीवाई क्लस्टर सहायता, नाबार्ड बायो-इनपुट इकाई ऋण'
      },
      soilHealthTip: {
        en: 'Pyrolyzing harvested stalks destroys overwintering pink bollworm larvae while adding high-CEC biochar to black cotton soils.',
        hi: 'कपास के डंठल से बायोचार बनाने से गुलाबी सुंडी के लार्वा नष्ट होते हैं और काली मिट्टी में वायु संचार सुधरता है।'
      },
      preparationGuide: {
        wasteRawMaterials: {
          en: '55 kg chipped cotton stalks (pyrolyzed) + 30 kg vermicompost + 10 kg neem cake + 5 kg Trichoderma viride + VAM carrier',
          hi: '55 किग्रा कपास डंठल बायोचार + 30 किग्रा वर्मीकम्पोस्ट + 10 किग्रा नीम खली + 5 किग्रा ट्राइकोडर्मा व माइकोराइजा'
        },
        curingTimeline: {
          en: '~15–18 Days (4-hr carbonization + 14-day Trichoderma incubation)',
          hi: '~15–18 दिन (4 घंटे कार्बनीकरण + 14 दिन ट्राइकोडर्मा संवर्धन)'
        },
        applicationSchedule: {
          en: 'Basal root-band placement at sowing + square-formation Wood Vinegar spray (45 DAS)',
          hi: 'बुवाई के समय जड़ पट्टी में बेसल प्रयोग + 45 दिन पर वुड विनेगर छिड़काव'
        },
        makingSteps: [
          {
            step: 1,
            title: {
              en: 'Raw Waste Pre-Treatment & Bollworm Sanitation',
              hi: 'डंठल उखाड़ना एवं कीट स्वच्छता'
            },
            description: {
              en: 'Uproot woody cotton stalks immediately post-picking to eliminate pink bollworm pupae. Chip stems into 4 cm blocks and dry below 14% moisture.',
              hi: 'चुगाई के तुरंत बाद कपास डंठल उखाड़कर गुलाबी सुंडी के प्यूपा नष्ट करें। डंठलों को 4 सेमी टुकड़ों में काटकर <14% नमी तक सुखाएं।'
            }
          },
          {
            step: 2,
            title: {
              en: 'Pyrolysis & C:N Balancing',
              hi: 'पायरोलिसिस एवं क्षारीय संतुलन'
            },
            description: {
              en: 'Carbonize chips at 550°C in a fixed-bed kiln with condenser pipe to collect wood vinegar. Crush cooled char and blend with vermicompost & neem cake.',
              hi: '550°C पर डंठलों से बायोचार बनाएं और कंडेनसर द्वारा वुड विनेगर एकत्र करें। ठंडे बायोचार में वर्मीकम्पोस्ट व नीम खली मिलाएं।'
            }
          },
          {
            step: 3,
            title: {
              en: 'Microbial Inoculation & Moisture Curing',
              hi: 'ट्राइकोडर्मा विरिडी टीकाकरण'
            },
            description: {
              en: 'Inoculate dampened mix (30% moisture) with Trichoderma viride (anti-wilt fungus) and Mycorrhiza. Incubate under shade for 14 days for dense hyphal colonization.',
              hi: '30% नमी वाले मिश्रण में जड़ गलन रोधी ट्राइकोडर्मा विरिडी और माइकोराइजा मिलाकर छाया में 14 दिन संवर्धित करें।'
            }
          },
          {
            step: 4,
            title: {
              en: 'Quality Check, Sieving & Field Application',
              hi: 'जांच, पैकिंग एवं खेत में प्रयोग'
            },
            description: {
              en: 'Sieve granular mix to <5 mm, verify Trichoderma spore viability. Band-apply 600 kg/ha along cotton rows and dilute settled wood vinegar (1:200) for foliar defense.',
              hi: '5 मिमी छलनी से छानकर कपास की कतारों में 600 किग्रा/हेक्टेयर डालें और 45 दिन पर वुड विनेगर (1:200) का छिड़काव करें।'
            }
          }
        ]
      }
    },

    // --- OILSEEDS & PULSES ---
    {
      id: 'mustard',
      cropCategory: 'oilseeds_pulses',
      icon: '🌼',
      cropName: {
        en: 'Mustard & Rapeseed',
        hi: 'सरसों एवं तोरिया'
      },
      recommendedFertilizer: {
        en: 'Sulfur-Fortified Mustard-Stalk Biochar + Thiobacillus Bio-Blend',
        hi: 'सल्फर-समृद्ध सरसों डंठल बायोचार + थायोबैसिलस खाद'
      },
      expectedYieldBoost: {
        en: '+14% to +19% Seed Oil Content & Siliqua Pod Density',
        hi: '+14% से +19% तेल की मात्रा और अधिक फलियां'
      },
      bioBlendComposition: {
        en: '50% Mustard Stalk Biochar + 30% Gypsum-Compost + 20% Thiobacillus & PSB',
        hi: '50% सरसों तना बायोचार + 30% जिप्सम-गोबर कंपोस्ट + 20% थायोबैसिलस व पीएसबी'
      },
      dosagePerHectare: {
        en: '450 kg/ha basal before pre-sowing irrigation (Palewa)',
        hi: '450 किग्रा/हेक्टेयर बुवाई पूर्व पलेवा सिंचाई के समय'
      },
      applicableSchemes: {
        en: 'Soil Health Card Sulfur Advisory, PM-PRANAM, PKVY Oilseed Clusters',
        hi: 'मृदा स्वास्थ्य कार्ड सल्फर सलाह, पीएम-प्रणाम, पीकेवीवाई तिलहन क्लस्टर'
      },
      soilHealthTip: {
        en: 'Oilseeds require sulfur for oil synthesis; co-composting gypsum with mustard stalk biochar triples sulfur availability.',
        hi: 'तेल निर्माण के लिए सरसों को सल्फर चाहिए; बायोचार के साथ जिप्सम पकाने से सल्फर उपलब्धता तीन गुना बढ़ती है।'
      },
      preparationGuide: {
        wasteRawMaterials: {
          en: '50 kg mustard stalk biochar + 30 kg cow-dung compost + 15 kg agricultural gypsum + 5 kg neem cake + Thiobacillus thiooxidans & PSB',
          hi: '50 किग्रा सरसों डंठल बायोचार + 30 किग्रा गोबर खाद + 15 किग्रा कृषि जिप्सम + 5 किग्रा नीम खली + थायोबैसिलस कल्चर'
        },
        curingTimeline: {
          en: '~25–28 Days (Gypsum sulfur oxidation + microbial curing)',
          hi: '~25–28 दिन (जिप्सम सल्फर सक्रियण एवं क्योरिंग)'
        },
        applicationSchedule: {
          en: '100% basal incorporation during October field preparation before sowing',
          hi: 'अक्टूबर में बुवाई से पहले खेत की अंतिम जुताई के समय 100% बेसल प्रयोग'
        },
        makingSteps: [
          {
            step: 1,
            title: {
              en: 'Raw Waste Pre-Treatment & Shredding',
              hi: 'सरसों डंठल कटाई एवं सुखाना'
            },
            description: {
              en: 'Shred harvested mustard stalks (<12% moisture) into 3 cm bits and pyrolyze at 480°C for 3.5 hours to obtain high-surface-area biochar.',
              hi: 'सूखे सरसों डंठल (<12% नमी) को 3 सेमी टुकड़ों में काटकर 480°C पर 3.5 घंटे पकाकर बायोचार बनाएं।'
            }
          },
          {
            step: 2,
            title: {
              en: 'Composting & Sulfur-Gypsum Blending',
              hi: 'जिप्सम व गोबर खाद मिश्रण'
            },
            description: {
              en: 'Mix cooled biochar with decomposed cow dung, 15% powdered gypsum (calcium sulfate), and neem cake to balance C:N at 19:1.',
              hi: 'ठंडे बायोचार में सड़ी गोबर खाद, 15% पिसा जिप्सम और नीम खली मिलाकर C:N को 19:1 पर संतुलित करें।'
            }
          },
          {
            step: 3,
            title: {
              en: 'Microbial Inoculation & Moisture Curing',
              hi: 'थायोबैसिलस व पीएसबी टीकाकरण'
            },
            description: {
              en: 'Inoculate with Thiobacillus thiooxidans (oxidizes bound sulfur into plant-available sulfate) and PSB. Cure 14 days at 32% moisture.',
              hi: 'थायोबैसिलस थायोऑक्सीडेंस (सल्फर घोलक जीवाणु) और पीएसबी मिलाकर 32% नमी पर 14 दिन छाया में क्योर करें।'
            }
          },
          {
            step: 4,
            title: {
              en: 'Quality Check, Sieving & Field Application',
              hi: 'जांच, छंटाई एवं खेत में प्रयोग'
            },
            description: {
              en: 'Sieve through 4 mm mesh, verify pH 6.8–7.4 and free-flowing texture. Incorporate 450 kg/ha during final harrowing before mustard sowing.',
              hi: '4 मिमी छलनी से छानकर pH 6.8–7.4 जांचें। सरसों की बुवाई से पहले अंतिम जुताई में 450 किग्रा/हेक्टेयर मिलाएं।'
            }
          }
        ]
      }
    },
    {
      id: 'soybean',
      cropCategory: 'oilseeds_pulses',
      icon: '🫘',
      cropName: {
        en: 'Soybean',
        hi: 'सोयाबीन'
      },
      recommendedFertilizer: {
        en: 'Soy-Straw Compost + Bradyrhizobium & PSB Nodulation Boost',
        hi: 'सोया-भूसा कंपोस्ट + ब्रैडीराइज़ोबियम व पीएसबी खाद'
      },
      expectedYieldBoost: {
        en: '+15% to +20% Pod Fill & +35 kg/ha Biological N Fixation',
        hi: '+15% से +20% दाने भराव एवं +35 किग्रा/हेक्टेयर जैविक नाइट्रोजन स्थिरीकरण'
      },
      bioBlendComposition: {
        en: '50% Soybean/Wheat Straw Compost + 30% Fine Biochar + 20% Bradyrhizobium, PSB & Trichoderma',
        hi: '50% सोया/गेहूं भूसा कंपोस्ट + 30% महीन बायोचार + 20% ब्रैडीराइज़ोबियम, पीएसबी व ट्राइकोडर्मा'
      },
      dosagePerHectare: {
        en: '500 kg/ha basal + Bradyrhizobium seed slurry treatment (500 g/ha seed)',
        hi: '500 किग्रा/हेक्टेयर बुवाई पर + ब्रैडीराइज़ोबियम से बीज उपचार (500 ग्राम/हेक्टेयर)'
      },
      applicableSchemes: {
        en: 'PKVY Rainfed Oilseed Cluster, NABARD Compost Grant, PM-PRANAM',
        hi: 'पीकेवीवाई वर्षा आधारित क्लस्टर, नाबार्ड कंपोस्ट अनुदान, पीएम-प्रणाम'
      },
      soilHealthTip: {
        en: 'Avoid excess nitrogen fertilizer in soybean—it suppresses root nodules; use low-N biochar + Bradyrhizobium instead.',
        hi: 'सोयाबीन में अधिक यूरिया न डालें—इससे जड़ों की गांठें कम बनती हैं; बायोचार के साथ राइज़ोबियम का प्रयोग करें।'
      },
      preparationGuide: {
        wasteRawMaterials: {
          en: '50 kg soybean/wheat straw + 30 kg cow dung + 15 kg rock phosphate + 5 kg fine biochar + Bradyrhizobium japonicum & PSB',
          hi: '50 किग्रा सोयाबीन/गेहूं भूसा + 30 किग्रा गोबर + 15 किग्रा रॉक फास्फेट + 5 किग्रा बायोचार + ब्रैडीराइज़ोबियम कल्चर'
        },
        curingTimeline: {
          en: '~30–35 Days (NADEP/windrow composting + Rhizobium finishing)',
          hi: '~30–35 दिन (नाडेप कंपोस्टिंग + राइज़ोबियम फिनिशिंग)'
        },
        applicationSchedule: {
          en: 'Basal furrow application at onset of monsoon (June–July) + Rhizobium seed coat',
          hi: 'मानसून की पहली बुवाई (जून–जुलाई) के समय नालियों में प्रयोग + बीज उपचार'
        },
        makingSteps: [
          {
            step: 1,
            title: {
              en: 'Raw Waste Pre-Treatment & Shredding',
              hi: 'सोयाबीन भूसा कटाई एवं भिगोना'
            },
            description: {
              en: 'Collect clean threshed soybean haulms (free of charcoal-rot diseased stems), shred to 3 cm, and pre-wet with water for 24 hours.',
              hi: 'स्वस्थ सोयाबीन का भूसा एकत्र कर 3 सेमी में काटें और 24 घंटे पानी से अच्छी तरह भिगोएं।'
            }
          },
          {
            step: 2,
            title: {
              en: 'Composting & C:N Balancing',
              hi: 'नाडेप कंपोस्टिंग एवं फास्फेट मिश्रण'
            },
            description: {
              en: 'Layer soaked straw, cow dung, biochar, and rock phosphate in a shaded pit/windrow. Turn at day 10 and day 20 to achieve rich humus (C:N 17:1).',
              hi: 'छायादार गड्ढे में भूसा, गोबर, बायोचार और रॉक फास्फेट की परतें लगाकर 10वें और 20वें दिन पलटाई करें (C:N 17:1)।'
            }
          },
          {
            step: 3,
            title: {
              en: 'Microbial Inoculation & Moisture Curing',
              hi: 'राइज़ोबियम एवं पीएसबी संवर्धन'
            },
            description: {
              en: 'After cooling below 30°C, blend Bradyrhizobium japonicum, PSB, and Trichoderma to protect roots from collar rot. Rest 7 days in moist shade.',
              hi: '30°C से कम तापमान पर ब्रैडीराइज़ोबियम, पीएसबी और जड़-सड़न रोधी ट्राइकोडर्मा मिलाकर 7 दिन छाया में रखें।'
            }
          },
          {
            step: 4,
            title: {
              en: 'Quality Check, Sieving & Field Application',
              hi: 'छंटाई एवं मानसून बुवाई प्रयोग'
            },
            description: {
              en: 'Sieve to 4 mm, test pH (6.5–7.2). Drill 500 kg/ha in furrows and pair with shade-dried Rhizobium-coated soybean seeds.',
              hi: '4 मिमी छलनी से छानकर pH (6.5–7.2) जांचें। बुवाई नालियों में 500 किग्रा/हेक्टेयर डालें और राइज़ोबियम उपचारित बीज बोएं।'
            }
          }
        ]
      }
    },
    {
      id: 'pulses',
      cropCategory: 'oilseeds_pulses',
      icon: '🌱',
      cropName: {
        en: 'Chickpea & Pulses (Chana / Tur)',
        hi: 'चना एवं दलहनी फसलें (अरहर / मूंग)'
      },
      recommendedFertilizer: {
        en: 'Phosphate-Rich Pulse Vermicompost + Rhizobium & Trichoderma',
        hi: 'फास्फोरस-युक्त दलहन वर्मीकम्पोस्ट + राइज़ोबियम व ट्राइकोडर्मा'
      },
      expectedYieldBoost: {
        en: '+16% to +22% Pod Set & +70% Wilt Disease Suppression',
        hi: '+16% से +22% फलियों की संख्या व उकठा (Wilt) रोग से 70% बचाव'
      },
      bioBlendComposition: {
        en: '55% Pulse-Husk Vermicompost + 25% Fine Biochar + 20% Rock Phosphate, Rhizobium & Trichoderma',
        hi: '55% दलहन भूसा वर्मीकम्पोस्ट + 25% महीन बायोचार + 20% रॉक फास्फेट, राइज़ोबियम व ट्राइकोडर्मा'
      },
      dosagePerHectare: {
        en: '400 kg/ha in root rows at sowing (zero synthetic urea needed)',
        hi: '400 किग्रा/हेक्टेयर बुवाई कतारों में (रासायनिक यूरिया की आवश्यकता नहीं)'
      },
      applicableSchemes: {
        en: 'PKVY Pulse Cluster Scheme, GOBARdhan Village Compost Units, Soil Health Card',
        hi: 'पीकेवीवाई दलहन क्लस्टर योजना, गोबरधन कंपोस्ट इकाइयाँ, मृदा स्वास्थ्य कार्ड'
      },
      soilHealthTip: {
        en: 'Enriching vermicompost with Trichoderma harzianum 10 days before sowing prevents Fusarium wilt in chickpea and pigeonpea.',
        hi: 'बुवाई से 10 दिन पहले वर्मीकम्पोस्ट में ट्राइकोडर्मा हार्ज़ियानम मिलाने से चना और अरहर में उकठा रोग रुकता है।'
      },
      preparationGuide: {
        wasteRawMaterials: {
          en: '55 kg pulse husk/crop greens + 30 kg cow dung + 10 kg rock phosphate + 5 kg biochar + Rhizobium + Trichoderma harzianum',
          hi: '55 किग्रा दलहन भूसा/पत्ते + 30 किग्रा गोबर + 10 किग्रा रॉक फास्फेट + 5 किग्रा बायोचार + राइज़ोबियम व ट्राइकोडर्मा'
        },
        curingTimeline: {
          en: '~35–40 Days (Vermicomposting + 10-day Trichoderma enrichment)',
          hi: '~35–40 दिन (वर्मीकम्पोस्टिंग + 10 दिन ट्राइकोडर्मा संवर्धन)'
        },
        applicationSchedule: {
          en: '100% basal furrow application at sowing + Rhizobium culture seed dressing',
          hi: 'बुवाई के समय कतारों में 100% बेसल प्रयोग + राइज़ोबियम बीज उपचार'
        },
        makingSteps: [
          {
            step: 1,
            title: {
              en: 'Raw Waste Pre-Treatment & Pre-Rot',
              hi: 'दलहन भूसा मिश्रण व प्रारंभिक सड़न'
            },
            description: {
              en: 'Mix pulse husks and dry leaves with cow dung slurry (1:1) and rock phosphate; pre-rot for 10 days until thermophilic heat cools below 30°C.',
              hi: 'दलहन भूसा व सूखे पत्तों में गोबर स्लरी (1:1) व रॉक फास्फेट मिलाकर 10 दिन ठंडा होने दें (<30°C)।'
            }
          },
          {
            step: 2,
            title: {
              en: 'Vermibed Processing & C:N Balancing',
              hi: 'वर्मीबेड प्रसंस्करण व C:N संतुलन'
            },
            description: {
              en: 'Feed cooled substrate to Eisenia fetida earthworms in shaded beds at 60% moisture for 20–25 days to convert into fine granular vermicast (C:N 15:1).',
              hi: 'छायादार वर्मीबेड में 60% नमी पर 20–25 दिन केंचुओं (Eisenia fetida) द्वारा बारीक खाद तैयार करें (C:N 15:1)।'
            }
          },
          {
            step: 3,
            title: {
              en: 'Microbial Inoculation & Moisture Curing',
              hi: 'राइज़ोबियम व ट्राइकोडर्मा संवर्धन'
            },
            description: {
              en: 'Harvest vermicompost, blend in fine biochar, Rhizobium specific to chickpea/tur, and Trichoderma harzianum. Incubate 10 days under damp gunny sacks.',
              hi: 'तैयार वर्मीकम्पोस्ट में महीन बायोचार, चना/अरहर विशिष्ट राइज़ोबियम और ट्राइकोडर्मा मिलाकर 10 दिन गीले बोरों से ढकें।'
            }
          },
          {
            step: 4,
            title: {
              en: 'Quality Check, Sieving & Field Application',
              hi: 'छंटाई, जांच एवं बुवाई प्रयोग'
            },
            description: {
              en: 'Sieve through 2 mm mesh, confirm moisture 18%–22% and zero pathogen load. Drill 400 kg/ha into seed rows for drought-resilient nodulation.',
              hi: '2 मिमी छलनी से छानकर 18%–22% नमी जांचें। बुवाई कतारों में 400 किग्रा/हेक्टेयर डालकर मजबूत गांठें प्राप्त करें।'
            }
          }
        ]
      }
    },

    // --- HORTICULTURE & SPICES ---
    {
      id: 'vegetables',
      cropCategory: 'horticulture',
      icon: '🥬',
      cropName: {
        en: 'Vegetables & Horticulture',
        hi: 'सब्जियाँ एवं बागवानी फसलें'
      },
      recommendedFertilizer: {
        en: 'Enzyme-Rich Mandi Vermicompost + Humic Amino Bio-Stimulant',
        hi: 'एंजाइम-युक्त वर्मीकम्पोस्ट + ह्यूमिक अमीनो बायो-उत्तेजक'
      },
      expectedYieldBoost: {
        en: '+22% Marketable Grade-A Produce & Longer Post-Harvest Shelf Life',
        hi: '+22% ग्रेड-ए उत्पाद और सब्जियों की बेहतर ताज़गी'
      },
      bioBlendComposition: {
        en: '60% Mandi-Waste Vermicast + 25% Fine Biochar + 15% Pseudomonas & Humic Extract',
        hi: '60% मंडी-कचरा वर्मीकास्ट + 25% महीन बायोचार + 15% स्यूडोमोनास व ह्यूमिक अर्क'
      },
      dosagePerHectare: {
        en: '2,000 kg/ha in raised nursery beds and root-drip zones',
        hi: '2,000 किग्रा/हेक्टेयर नर्सरी क्यारियों और ड्रिप सिंचाई जड़ क्षेत्र में'
      },
      applicableSchemes: {
        en: 'NABARD 33% Subsidy for Fruit/Vegetable Compost Units (Up to ₹60L), PKVY, GOBARdhan',
        hi: 'नाबार्ड फल/सब्जी कंपोस्ट इकाई पर 33% सब्सिडी (₹60 लाख तक), पीकेवीवाई, गोबरधन'
      },
      soilHealthTip: {
        en: 'Apply neem-cake blended vermicompost near roots to protect tomato, chilli, and okra from root-knot nematodes.',
        hi: 'टमाटर, मिर्च और भिंडी की जड़ों में नीम-खली युक्त वर्मीकम्पोस्ट डालने से जड़-गांठ रोग (निमेटोड) से बचाव होता है।'
      },
      preparationGuide: {
        wasteRawMaterials: {
          en: '60 kg sorted APMC vegetable greens + 25 kg cow dung + 10 kg fine biochar + 5 kg neem cake + Eisenia worms + Pseudomonas fluorescens',
          hi: '60 किग्रा छांटा हुआ मंडी सब्जी कचरा + 25 किग्रा गोबर + 10 किग्रा महीन बायोचार + 5 किग्रा नीम खली + केंचुए + स्यूडोमोनास'
        },
        curingTimeline: {
          en: '~40–45 Days (10-day pre-rot + 30-day vermicomposting)',
          hi: '~40–45 दिन (10 दिन प्रारंभिक सड़न + 30 दिन केंचुआ खाद निर्माण)'
        },
        applicationSchedule: {
          en: '1,200 kg/ha during bed preparation + 800 kg/ha split at flowering & fruiting',
          hi: 'क्यारी तैयारी के समय 1,200 किग्रा/हेक्टेयर + फूल व फल आने पर 800 किग्रा/हेक्टेयर'
        },
        makingSteps: [
          {
            step: 1,
            title: {
              en: 'Raw Waste Pre-Treatment & Pre-Rot',
              hi: 'मंडी कचरा छंटाई व प्रारंभिक सड़न'
            },
            description: {
              en: 'Remove plastics and excess citrus/onion peel; chop greens and blend with 25% dry cow dung & straw. Turn twice over 10 days until pile cools below 30°C.',
              hi: 'प्लास्टिक व खट्टे/प्याज छिलके हटाएं। सब्जियां काटकर 25% गोबर व भूसा मिलाएं और 10 दिन में दो बार पलटकर <30°C तक ठंडा करें।'
            }
          },
          {
            step: 2,
            title: {
              en: 'Vermibed Setup & C:N Balancing',
              hi: 'वर्मीबेड स्थापना व C:N संतुलन'
            },
            description: {
              en: 'Load cooled mix (24:1 C:N) over a 7 cm coir bedding layer and release 2 kg/m² Eisenia fetida worms. Keep shaded and moist (60%–65%) for 25–30 days.',
              hi: 'नारियल रेशे की 7 सेमी परत पर 24:1 C:N मिश्रण भरें और प्रति वर्ग मीटर 2 किग्रा केंचुए छोड़कर 25–30 दिन नमी बनाए रखें।'
            }
          },
          {
            step: 3,
            title: {
              en: 'Microbial Inoculation & Moisture Curing',
              hi: 'स्यूडोमोनास व नीम खली संवर्धन'
            },
            description: {
              en: 'Harvest top vermicast, mix in fine biochar, neem cake, and Pseudomonas fluorescens + humic acid liquid extract; cure 5 days under damp shade.',
              hi: 'ऊपरी चाय-पत्ती जैसी खाद एकत्र कर महीन बायोचार, नीम खली, स्यूडोमोनास और ह्यूमिक अर्क मिलाएं और 5 दिन छाया में रखें।'
            }
          },
          {
            step: 4,
            title: {
              en: 'Quality Check, Sieving & Field Application',
              hi: '2 मिमी छंटाई एवं नर्सरी/खेत प्रयोग'
            },
            description: {
              en: 'Sieve through 2 mm rotary mesh, confirm FCO moisture (18%–24%). Incorporate 1,200 kg/ha in raised beds and side-dress 800 kg/ha at fruit set.',
              hi: '2 मिमी छलनी से छानकर नमी (18%–24%) जांचें। क्यारियों में 1,200 किग्रा तथा फल बनते समय 800 किग्रा/हेक्टेयर डालें।'
            }
          }
        ]
      }
    },
    {
      id: 'potato',
      cropCategory: 'horticulture',
      icon: '🥔',
      cropName: {
        en: 'Potato & Tuber Crops',
        hi: 'आलू एवं कंद फसलें'
      },
      recommendedFertilizer: {
        en: 'Potash-Buffered Biochar + Trichoderma & KMB Tuber-Guard Blend',
        hi: 'पोटाश-युक्त बायोचार + ट्राइकोडर्मा व KMB कंद-रक्षक मिश्रण'
      },
      expectedYieldBoost: {
        en: '+15% to +20% Uniform Grade-A Tubers & Reduced Black Scurf',
        hi: '+15% से +20% समान ग्रेड-ए आलू व काली पपड़ी (स्कर्फ) से बचाव'
      },
      bioBlendComposition: {
        en: '45% Bagasse/Straw Biochar + 35% Well-Rotted FOM/Vermicompost + 20% KMB, PSB & Trichoderma',
        hi: '45% खोई/पराली बायोचार + 35% सड़ी FOM/वर्मीकम्पोस्ट + 20% KMB, पीएसबी व ट्राइकोडर्मा'
      },
      dosagePerHectare: {
        en: '1,200 kg/ha in ridges at planting + 400 kg/ha at earthing-up (30 DAP)',
        hi: '1,200 किग्रा/हेक्टेयर बुवाई मेड़ों में + 400 किग्रा/हेक्टेयर मिट्टी चढ़ाते समय (30 दिन)'
      },
      applicableSchemes: {
        en: 'SMAM Mulcher/Planter Subsidy, NABARD Bio-Input Loan, PM-PRANAM',
        hi: 'एसएमएएम मल्चर/प्लांटर सब्सिडी, नाबार्ड बायो-इनपुट ऋण, पीएम-प्रणाम'
      },
      soilHealthTip: {
        en: 'Never apply fresh un-rotted dung to potato—it triggers common scab; always use fully cured FOM or biochar blend.',
        hi: 'आलू में कभी भी कच्चा गोबर न डालें—इससे स्कैब रोग लगता है; हमेशा पूरी तरह पकी FOM या बायोचार खाद ही प्रयोग करें।'
      },
      preparationGuide: {
        wasteRawMaterials: {
          en: '45 kg potash-rich bagasse/straw biochar + 35 kg fully cured compost + 15 kg bone/rock phosphate + 5 kg neem cake + KMB + Trichoderma',
          hi: '45 किग्रा पोटाश-युक्त खोई/पराली बायोचार + 35 किग्रा पूर्ण पकी खाद + 15 किग्रा रॉक फास्फेट + 5 किग्रा नीम खली + KMB व ट्राइकोडर्मा'
        },
        curingTimeline: {
          en: '~25–30 Days (Zero-scab stabilized curing)',
          hi: '~25–30 दिन (स्कैब-मुक्त स्थिर क्योरिंग)'
        },
        applicationSchedule: {
          en: '75% band-placed beneath seed tubers at Oct–Nov planting + 25% at 30-day earthing-up',
          hi: 'अक्टूबर–नवंबर बुवाई में कंदों के नीचे 75% + 30 दिन बाद मिट्टी चढ़ाते समय 25%'
        },
        makingSteps: [
          {
            step: 1,
            title: {
              en: 'Raw Waste Pre-Treatment & Shredding',
              hi: 'खोई/पराली कटाई एवं कच्चा माल जांच'
            },
            description: {
              en: 'Use only fully stabilized (zero raw ammonia) compost alongside 500°C pyrolyzed bagasse/straw biochar to guarantee scab-free potato skin finish.',
              hi: 'आलू की साफ चमकदार त्वचा के लिए केवल पूरी तरह पकी अमोनिया-रहित खाद और 500°C वाला बायोचार उपयोग करें।'
            }
          },
          {
            step: 2,
            title: {
              en: 'Composting & Potash-Phosphate Balancing',
              hi: 'पोटाश-फास्फेट मिश्रण व संतुलन'
            },
            description: {
              en: 'Mix biochar, cured compost, rock phosphate, and neem cake thoroughly; maintain 30% moisture for 15 days so mineral ions bind to biochar sites.',
              hi: 'बायोचार, पकी खाद, रॉक फास्फेट व नीम खली मिलाकर 30% नमी पर 15 दिन रखें ताकि खनिज बायोचार में स्थिर हो जाएं।'
            }
          },
          {
            step: 3,
            title: {
              en: 'Microbial Inoculation & Moisture Curing',
              hi: 'KMB, पीएसबी व ट्राइकोडर्मा टीकाकरण'
            },
            description: {
              en: 'Inoculate with Potassium Mobilizing Bacteria (KMB), PSB, and Trichoderma viride (blocks Rhizoctonia black scurf). Cure 10 days in shade.',
              hi: 'पोटाश घोलक जीवाणु (KMB), पीएसबी और काली पपड़ी रोधी ट्राइकोडर्मा विरिडी मिलाकर 10 दिन छाया में पकाएं।'
            }
          },
          {
            step: 4,
            title: {
              en: 'Quality Check, Sieving & Field Application',
              hi: 'जांच, छंटाई एवं मेड़ बुवाई प्रयोग'
            },
            description: {
              en: 'Verify pH 6.2–7.0 and crumbly dry-touch texture. Place 1,200 kg/ha along planting ridges and 400 kg/ha during 30-day earthing-up.',
              hi: 'pH 6.2–7.0 और भुरभुरापन जांचें। बुवाई नालियों में 1,200 किग्रा तथा 30 दिन पर मिट्टी चढ़ाते समय 400 किग्रा/हेक्टेयर डालें।'
            }
          }
        ]
      }
    },
    {
      id: 'banana',
      cropCategory: 'horticulture',
      icon: '🍌',
      cropName: {
        en: 'Banana',
        hi: 'केला'
      },
      recommendedFertilizer: {
        en: 'Pseudostem Potassium Compost + Azospirillum, KMB & Biochar Matrix',
        hi: 'केले के तने से बनी पोटाश खाद + एज़ोस्पिरिलम, KMB व बायोचार'
      },
      expectedYieldBoost: {
        en: '+18% to +25% Bunch Weight & Uniform Finger Size',
        hi: '+18% से +25% घार (गुच्छे) का वजन व समान फल आकार'
      },
      bioBlendComposition: {
        en: '50% Banana Pseudostem Compost + 30% Bagasse/Husk Biochar + 20% KMB, Azospirillum & Pseudomonas',
        hi: '50% केला तना कंपोस्ट + 30% बायोचार + 20% KMB, एज़ोस्पिरिलम व स्यूडोमोनास'
      },
      dosagePerHectare: {
        en: '3 kg/plant in planting pits + 2 kg/plant at 3rd, 5th & 7th month',
        hi: '3 किग्रा/पौधा गड्ढों में + 2 किग्रा/पौधा तीसरे, पाँचवें व सातवें महीने में'
      },
      applicableSchemes: {
        en: 'NABARD 33% Fruit/Agro-Waste Compost Subsidy, PKVY Horticulture, GOBARdhan',
        hi: 'नाबार्ड 33% फल-कचरा कंपोस्ट सब्सिडी, पीकेवीवाई बागवानी, गोबरधन'
      },
      soilHealthTip: {
        en: 'Recycling felled banana pseudostems returns 65% of potassium back to the orchard while preventing Panama wilt spread.',
        hi: 'केले के कटे तने से खाद बनाने पर बाग की 65% पोटाश वापस मिट्टी में मिल जाती है और पनामा विल्ट रोग नियंत्रित होता है।'
      },
      preparationGuide: {
        wasteRawMaterials: {
          en: '55 kg chopped banana pseudostem + 25 kg cow dung slurry + 15 kg dry biochar + 5 kg neem cake + KMB + Pseudomonas',
          hi: '55 किग्रा कटा केला तना (थंब) + 25 किग्रा गोबर स्लरी + 15 किग्रा बायोचार + 5 किग्रा नीम खली + KMB व स्यूडोमोनास'
        },
        curingTimeline: {
          en: '~35–42 Days (Pseudostem dewatering + microbial enrichment)',
          hi: '~35–42 दिन (तना नमी नियंत्रण + जैव-पोटाश संवर्धन)'
        },
        applicationSchedule: {
          en: 'Root-pit basal dose at planting + 3 quarterly ring-basin splits (months 3, 5, 7)',
          hi: 'रोपाई गड्ढे में बेसल खुराक + तीसरे, पांचवें और सातवें महीने थाले (रिंग बेसिन) में विभाजित प्रयोग'
        },
        makingSteps: [
          {
            step: 1,
            title: {
              en: 'Raw Waste Pre-Treatment & Shredding',
              hi: 'केले के तने की कटाई एवं नमी समायोजन'
            },
            description: {
              en: 'Slice wet harvested banana pseudostems (88% water) into 5 cm discs; mix immediately with 15% dry biochar and dry straw to absorb sap leachate.',
              hi: 'कटे केले के तनों (88% पानी) को 5 सेमी टुकड़ों में काटकर तुरंत 15% सूखे बायोचार व भूसे में मिलाएं ताकि रस न बहे।'
            }
          },
          {
            step: 2,
            title: {
              en: 'Composting & C:N Balancing',
              hi: 'कंपोस्टिंग एवं C:N संतुलन'
            },
            description: {
              en: 'Drench layers with cow dung slurry and neem cake. Cover with perforated tarp and turn on days 10 and 20 until soft fiber breaks into dark humus (C:N 18:1).',
              hi: 'गोबर स्लरी व नीम खली डालकर ढकें और 10वें व 20वें दिन पलटें जब तक रेशा काली खाद (C:N 18:1) में न बदल जाए।'
            }
          },
          {
            step: 3,
            title: {
              en: 'Microbial Inoculation & Moisture Curing',
              hi: 'पोटाश घोलक (KMB) व स्यूडोमोनास संवर्धन'
            },
            description: {
              en: 'Cool compost below 30°C and mix Azospirillum, KMB (unlocks banana potash), and Pseudomonas fluorescens (wilt suppressor). Cure 10 days.',
              hi: '30°C से कम ठंडा होने पर एज़ोस्पिरिलम, KMB और पनामा विल्ट रोधी स्यूडोमोनास मिलाकर 10 दिन क्योर करें।'
            }
          },
          {
            step: 4,
            title: {
              en: 'Quality Check, Sieving & Field Application',
              hi: 'छंटाई, जांच एवं थाले में प्रयोग'
            },
            description: {
              en: 'Check moisture (~28%) and neutral pH (6.8–7.5). Apply 3 kg per planting pit and 2 kg per plant in circular basins at months 3, 5, and 7.',
              hi: 'नमी (~28%) और pH (6.8–7.5) जांचें। प्रत्येक पौधे के गड्ढे में 3 किग्रा तथा 3, 5, 7वें माह में 2 किग्रा थाले में डालें।'
            }
          }
        ]
      }
    },
    {
      id: 'spices',
      cropCategory: 'horticulture',
      icon: '🫚',
      cropName: {
        en: 'Turmeric & Spices (Ginger / Chilli)',
        hi: 'हल्दी एवं मसाला फसलें (अदरक / मिर्च)'
      },
      recommendedFertilizer: {
        en: 'Neem-Fortified Vermicompost + Trichoderma & VAM Rhizome Matrix',
        hi: 'नीम-समृद्ध वर्मीकम्पोस्ट + ट्राइकोडर्मा व माइकोराइजा कंद खाद'
      },
      expectedYieldBoost: {
        en: '+18% to +24% Fresh Rhizome Yield & Higher Curcumin Content',
        hi: '+18% से +24% ताजी गांठ उपज एवं उच्च करक्यूमिन गुणवत्ता'
      },
      bioBlendComposition: {
        en: '50% Leaf-Litter Vermicompost + 30% Biochar + 20% Neem Cake, Trichoderma & VAM',
        hi: '50% पत्ती-अपशिष्ट वर्मीकम्पोस्ट + 30% बायोचार + 20% नीम खली, ट्राइकोडर्मा व VAM'
      },
      dosagePerHectare: {
        en: '2,500 kg/ha (1,500 kg basal + 1,000 kg at 60 & 90 DAP mulching)',
        hi: '2,500 किग्रा/हेक्टेयर (1,500 किग्रा बुवाई पर + 1,000 किग्रा 60 व 90 दिन मल्चिंग पर)'
      },
      applicableSchemes: {
        en: 'PKVY Spices Cluster Certification, NABARD Compost Unit Loan, Soil Health Card',
        hi: 'पीकेवीवाई मसाला क्लस्टर प्रमाणन, नाबार्ड कंपोस्ट ऋण, मृदा स्वास्थ्य कार्ड'
      },
      soilHealthTip: {
        en: 'Co-applying Trichoderma-enriched vermicompost with green leaf mulch protects turmeric and ginger from Pythium rhizome rot.',
        hi: 'हरी पत्तियों की मल्चिंग के साथ ट्राइकोडर्मा युक्त वर्मीकम्पोस्ट डालने से हल्दी व अदरक में कंद सड़न (राइज़ोम रॉट) नहीं होती।'
      },
      preparationGuide: {
        wasteRawMaterials: {
          en: '50 kg vermicompost + 25 kg fine biochar + 15 kg de-oiled neem cake + 10 kg rock phosphate + Trichoderma viride + VAM',
          hi: '50 किग्रा वर्मीकम्पोस्ट + 25 किग्रा महीन बायोचार + 15 किग्रा नीम खली + 10 किग्रा रॉक फास्फेट + ट्राइकोडर्मा व VAM'
        },
        curingTimeline: {
          en: '~35–40 Days (Vermicast maturation + 12-day anti-rot bio-curing)',
          hi: '~35–40 दिन (वर्मीकम्पोस्ट तैयार करना + 12 दिन रोग-रोधी संवर्धन)'
        },
        applicationSchedule: {
          en: '1,500 kg/ha in raised beds at rhizome planting + 500 kg/ha each at 60 & 90 DAP with leaf mulch',
          hi: 'रोपाई क्यारियों में 1,500 किग्रा/हेक्टेयर + 60 और 90 दिन पर मल्चिंग के साथ 500–500 किग्रा/हेक्टेयर'
        },
        makingSteps: [
          {
            step: 1,
            title: {
              en: 'Raw Waste Pre-Treatment & Shredding',
              hi: 'पत्ती-कचरा छंटाई एवं पूर्व-उपचार'
            },
            description: {
              en: 'Shred orchard leaf litter and spice crop residues; pre-compost with cow dung slurry for 10 days before feeding to earthworm beds.',
              hi: 'बगीचे के सूखे पत्ते व अवशेषों को काटकर 10 दिन गोबर स्लरी के साथ ठंडा होने दें, फिर वर्मीबेड में डालें।'
            }
          },
          {
            step: 2,
            title: {
              en: 'Composting & Neem-Biochar Blending',
              hi: 'वर्मीकम्पोस्ट, नीम खली व बायोचार मिश्रण'
            },
            description: {
              en: 'Harvest 25-day vermicompost and mix thoroughly with fine biochar, de-oiled neem cake (nematode repellent), and rock phosphate to balance C:N at 16:1.',
              hi: '25 दिन की तैयार वर्मीकम्पोस्ट में महीन बायोचार, नीम खली (निमेटोड रोधी) और रॉक फास्फेट मिलाकर C:N 16:1 करें।'
            }
          },
          {
            step: 3,
            title: {
              en: 'Microbial Inoculation & Moisture Curing',
              hi: 'ट्राइकोडर्मा व माइकोराइजा संवर्धन'
            },
            description: {
              en: 'Inoculate dampened heap (32% moisture) with Trichoderma viride (Pythium rot shield) and VAM fungi. Incubate 12 days under breathable shade.',
              hi: '32% नमी वाले मिश्रण में कंद सड़न रोधी ट्राइकोडर्मा विरिडी और VAM कल्चर मिलाकर 12 दिन छाया में क्योर करें।'
            }
          },
          {
            step: 4,
            title: {
              en: 'Quality Check, Sieving & Field Application',
              hi: 'छंटाई, जांच एवं मल्चिंग प्रयोग'
            },
            description: {
              en: 'Verify high Trichoderma colonization (white/green mycelial specks) and pH 6.5–7.2. Incorporate 1,500 kg/ha in raised beds and top-dress before mulching.',
              hi: 'pH 6.5–7.2 और सक्रिय फफूंद कॉलोनी जांचें। उठी हुई क्यारियों में 1,500 किग्रा तथा 60 व 90 दिन मल्चिंग से पहले शेष खाद डालें।'
            }
          }
        ]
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

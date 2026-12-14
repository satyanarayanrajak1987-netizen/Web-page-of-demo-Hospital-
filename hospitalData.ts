import type {
  Appointment,
  Department,
  Doctor,
  Facility,
  GalleryItem,
  HospitalSettings,
} from '../types/hospital';

export const HOSPITAL_IMAGES = {
  heroHospital: '/src/assets/images/hero_hospital_1797163074963.jpg',
  reception: '/src/assets/images/hospital_reception_1797163074965.jpg',
  consultation: '/src/assets/images/doctor_consultation_1797163076316.jpg',
  emergency: '/src/assets/images/emergency_entrance_1797163075459.jpg',
  diagnostics: '/src/assets/images/diagnostic_imaging_1797163077214.jpg',
  ward: '/src/assets/images/hospital_ward_1797163075269.jpg',
} as const;

export const DEFAULT_SETTINGS: HospitalSettings = {
  hospitalName: 'Dristi Hospital',
  hospitalNameHi: 'दृष्टि हॉस्पिटल',
  tagline: 'Your Health, Our Priority',
  taglineHi: 'आपका स्वास्थ्य, हमारी प्राथमिकता',
  location: 'Begusarai, Bihar, India',
  locationHi: 'बेगूसराय, बिहार, भारत',
  address: 'Begusarai, Bihar, India (Full street address to be added)',
  addressHi: 'बेगूसराय, बिहार, भारत (पूरा पता जल्द जोड़ा जाएगा)',
  bedCapacity: 50,
  emergencyHours: '24/7',
  phone: 'To be provided (Pending verification)',
  phoneHi: 'जल्द उपलब्ध होगा (सत्यापन लंबित)',
  whatsappVerified: false,
  whatsappNumber: '',
  emailVerified: false,
  email: 'Unverified — to be published after verification',
  emailHi: 'असत्यापित — सत्यापन के बाद प्रकाशित किया जाएगा',
};

export const CONFIRMED_DEPARTMENTS: Department[] = [
  {
    id: 'general-medicine',
    icon: 'Stethoscope',
    nameEn: 'General Medicine',
    nameHi: 'सामान्य चिकित्सा',
    shortEn:
      'Comprehensive diagnosis and non-surgical care for acute illnesses, fever, infections, diabetes, and hypertension.',
    shortHi:
      'तीव्र बीमारियों, बुखार, संक्रमण, मधुमेह और उच्च रक्तचाप के लिए व्यापक निदान और गैर-शल्य चिकित्सा देखभाल।',
    servicesEn: [
      'Outpatient & Inpatient Medical Care',
      'Fever & Infection Management',
      'Chronic Disease Monitoring (Diabetes & BP)',
      'Preventive Health Checkups',
    ],
    servicesHi: [
      'ओपीडी और आईपीडी चिकित्सा देखभाल',
      'बुखार और संक्रमण प्रबंधन',
      'मधुमेह और रक्तचाप की नियमित निगरानी',
      'निवारक स्वास्थ्य जांच',
    ],
  },
  {
    id: 'general-surgery',
    icon: 'Activity',
    nameEn: 'General Surgery',
    nameHi: 'सामान्य शल्य चिकित्सा',
    shortEn:
      'Safe, evidence-based surgical procedures supported by our dedicated Operation Theatre and inpatient recovery care.',
    shortHi:
      'समर्पित ऑपरेशन थिएटर और रोगी रिकवरी देखभाल द्वारा समर्थित सुरक्षित शल्य चिकित्सा प्रक्रियाएं।',
    servicesEn: [
      'Minor & Major General Surgeries',
      'Abdominal & Soft-Tissue Procedures',
      'Post-Operative Inpatient Monitoring',
      'Wound Care & Surgical Consultations',
    ],
    servicesHi: [
      'छोटी और बड़ी सामान्य सर्जरी',
      'पेट और सॉफ्ट-टिश्यू प्रक्रियाएं',
      'ऑपरेशन के बाद की देखभाल',
      'घाव की देखभाल और सर्जिकल परामर्श',
    ],
  },
  {
    id: 'orthopaedics',
    icon: 'Bone',
    nameEn: 'Orthopaedics',
    nameHi: 'अस्थि रोग विभाग',
    shortEn:
      'Evaluation and treatment for fractures, joint pain, sports injuries, and musculoskeletal conditions.',
    shortHi:
      'फ्रैक्चर, जोड़ों के दर्द, खेल की चोटों और हड्डियों से जुड़ी समस्याओं का निदान और उपचार।',
    servicesEn: [
      'Fracture & Trauma Stabilization',
      'Joint Pain & Arthritis Management',
      'Digital X-Ray Guided Assessment',
      'Post-Injury Mobility Guidance',
    ],
    servicesHi: [
      'फ्रैक्चर और ट्रॉमा स्थिरीकरण',
      'जोड़ों के दर्द और गठिया का उपचार',
      'डिजिटल एक्स-रे आधारित मूल्यांकन',
      'चोट के बाद गतिशीलता मार्गदर्शन',
    ],
  },
  {
    id: 'gynaecology',
    icon: 'HeartHandshake',
    nameEn: 'Gynaecology',
    nameHi: 'स्त्री एवं प्रसूति रोग',
    shortEn:
      'Respectful women’s healthcare covering antenatal guidance, reproductive wellness, and routine gynaecological care.',
    shortHi:
      'प्रसवपूर्व मार्गदर्शन, महिला स्वास्थ्य और नियमित स्त्री रोग देखभाल के लिए संवेदनशील चिकित्सा सेवाएं।',
    servicesEn: [
      'Antenatal & Postnatal Consultations',
      'Ultrasound / USG Coordination',
      'Menstrual & Hormonal Care',
      'Routine Women’s Health Screenings',
    ],
    servicesHi: [
      'प्रसवपूर्व और प्रसवोत्तर परामर्श',
      'अल्ट्रासाउंड / यूएसजी समन्वय',
      'मासिक धर्म और हार्मोनल देखभाल',
      'नियमित महिला स्वास्थ्य जांच',
    ],
  },
  {
    id: 'paediatrics',
    icon: 'Baby',
    nameEn: 'Paediatrics',
    nameHi: 'बाल रोग विभाग',
    shortEn:
      'Dedicated medical care for infants, children, and adolescents with a gentle, family-friendly approach.',
    shortHi:
      'शिशुओं, बच्चों और किशोरों के लिए स्नेहपूर्ण और परिवार-अनुकूल चिकित्सा देखभाल।',
    servicesEn: [
      'Childhood Fever & Infection Care',
      'Growth & Developmental Checkups',
      'Paediatric Nutrition Guidance',
      'Acute Paediatric OPD & Admission',
    ],
    servicesHi: [
      'बचपन के बुखार और संक्रमण का इलाज',
      'विकास और स्वास्थ्य जांच',
      'बाल पोषण मार्गदर्शन',
      'बाल ओपीडी और भर्ती देखभाल',
    ],
  },
  {
    id: 'ophthalmology',
    icon: 'Eye',
    nameEn: 'Ophthalmology',
    nameHi: 'नेत्र रोग विभाग',
    shortEn:
      'Focused eye care for vision testing, ocular infections, cataract evaluation, and preventive eye health.',
    shortHi:
      'दृष्टि जांच, आंखों के संक्रमण, मोतियाबिंद मूल्यांकन और निवारक नेत्र स्वास्थ्य के लिए विशेष देखभाल।',
    servicesEn: [
      'Comprehensive Vision & Eye Exams',
      'Cataract & Refractive Screening',
      'Eye Infection & Allergy Treatment',
      'Diabetic Eye Care Referrals',
    ],
    servicesHi: [
      'व्यापक दृष्टि और नेत्र परीक्षण',
      'मोतियाबिंद और चश्मे की जांच',
      'आंखों के संक्रमण और एलर्जी का उपचार',
      'मधुमेह नेत्र देखभाल परामर्श',
    ],
  },
  {
    id: 'ent',
    icon: 'Ear',
    nameEn: 'ENT',
    nameHi: 'कान, नाक एवं गला (ENT)',
    shortEn:
      'Diagnosis and treatment for ear, nose, throat, sinus, and hearing-related concerns across all age groups.',
    shortHi:
      'सभी आयु वर्ग के लिए कान, नाक, गले, साइनस और सुनने से जुड़ी समस्याओं का निदान और उपचार।',
    servicesEn: [
      'Ear Infection & Hearing Assessment',
      'Sinusitis & Nasal Allergy Care',
      'Tonsil & Throat Evaluations',
      'Minor ENT Procedures',
    ],
    servicesHi: [
      'कान के संक्रमण और श्रवण जांच',
      'साइनस और नाक की एलर्जी का इलाज',
      'टॉन्सिल और गले की जांच',
      'माइनर ईएनटी प्रक्रियाएं',
    ],
  },
  {
    id: 'emergency-trauma',
    icon: 'Siren',
    nameEn: 'Emergency & Trauma',
    nameHi: 'आपातकालीन एवं ट्रॉमा सेवा',
    shortEn:
      'Round-the-clock 24/7 emergency triage, stabilization, and ambulance coordination for urgent medical needs.',
    shortHi:
      'तत्काल चिकित्सा आवश्यकताओं के लिए 24/7 आपातकालीन ट्राइएज, स्थिरीकरण और एम्बुलेंस समन्वय।',
    servicesEn: [
      '24/7 Emergency Department Triage',
      'Accident & Acute Trauma Stabilization',
      '24/7 Ambulance Service Coordination',
      'Rapid Diagnostic X-Ray & CT Access',
    ],
    servicesHi: [
      '24/7 आपातकालीन विभाग ट्राइएज',
      'दुर्घटना और ट्रॉमा स्थिरीकरण',
      '24/7 एम्बुलेंस सेवा समन्वय',
      'त्वरित डिजिटल एक्स-रे और सीटी स्कैन',
    ],
  },
];

export const CONFIRMED_FACILITIES: Facility[] = [
  {
    id: 'emergency-dept',
    icon: 'Siren',
    nameEn: '24/7 Emergency Department',
    nameHi: '24/7 आपातकालीन विभाग',
    categoryEn: 'Urgent Care',
    categoryHi: 'आपातकालीन सेवा',
    descEn:
      'Round-the-clock triage, acute medical stabilization, trauma first-response, and immediate physician escalation.',
    descHi:
      'चौबीसों घंटे ट्राइएज, तीव्र चिकित्सा स्थिरीकरण, ट्रॉमा प्राथमिक उपचार और तत्काल चिकित्सक परामर्श।',
    availabilityEn: 'Open 24/7',
    availabilityHi: '24/7 खुला',
  },
  {
    id: 'ambulance-service',
    icon: 'Ambulance',
    nameEn: '24/7 Ambulance Service',
    nameHi: '24/7 एम्बुलेंस सेवा',
    categoryEn: 'Patient Transport',
    categoryHi: 'रोगी परिवहन',
    descEn:
      'Dedicated ambulance coordination across Begusarai district for timely emergency pickup and safe inter-facility transfer.',
    descHi:
      'बेगूसराय जिले में समय पर आपातकालीन पिकअप और सुरक्षित स्थानांतरण के लिए समर्पित एम्बुलेंस समन्वय।',
    availabilityEn: '24/7 Dispatch',
    availabilityHi: '24/7 उपलब्ध',
  },
  {
    id: 'operation-theatre',
    icon: 'Activity',
    nameEn: 'Operation Theatre (OT)',
    nameHi: 'ऑपरेशन थिएटर (OT)',
    categoryEn: 'Surgical Infrastructure',
    categoryHi: 'शल्य चिकित्सा सुविधा',
    descEn:
      'Sterile, well-equipped surgical suite supporting General Surgery, Orthopaedics, and Gynaecological procedures.',
    descHi:
      'सामान्य सर्जरी, अस्थि रोग और स्त्री रोग प्रक्रियाओं के लिए स्वच्छ एवं सुसज्जित ऑपरेशन थिएटर।',
    availabilityEn: 'Scheduled & Emergency',
    availabilityHi: 'नियमित और आपातकालीन',
  },
  {
    id: 'inpatient-wards',
    icon: 'BedDouble',
    nameEn: '50-Bed Inpatient Admission',
    nameHi: '50-बेड इनपेशेंट भर्ती सुविधा',
    categoryEn: 'Inpatient Care',
    categoryHi: 'भर्ती देखभाल',
    descEn:
      'Clean, attentive 50-bed inpatient facility offering continuous nursing supervision and post-operative recovery wards.',
    descHi:
      'निरंतर नर्सिंग देखरेख और पोस्ट-ऑपरेटिव रिकवरी वार्ड के साथ स्वच्छ 50-बेड इनपेशेंट सुविधा।',
    availabilityEn: '50 Beds Active',
    availabilityHi: '50 बेड उपलब्ध',
  },
  {
    id: 'digital-xray',
    icon: 'ScanLine',
    nameEn: 'Digital X-Ray',
    nameHi: 'डिजिटल एक्स-रे',
    categoryEn: 'Diagnostic Imaging',
    categoryHi: 'डायग्नोस्टिक इमेजिंग',
    descEn:
      'Rapid high-resolution digital radiography for chest, fracture, and orthopaedic evaluations.',
    descHi:
      'छाती, फ्रैक्चर और हड्डियों की जांच के लिए त्वरित हाई-रिज़ॉल्यूशन डिजिटल रेडियोग्राफी।',
    availabilityEn: 'Daily & Emergency',
    availabilityHi: 'दैनिक एवं आपातकालीन',
  },
  {
    id: 'ultrasound-usg',
    icon: 'Waves',
    nameEn: 'Ultrasound / USG',
    nameHi: 'अल्ट्रासाउंड / यूएसजी',
    categoryEn: 'Diagnostic Imaging',
    categoryHi: 'डायग्नोस्टिक इमेजिंग',
    descEn:
      'Abdominal, pelvic, and antenatal ultrasound imaging coordinated closely with clinical consultations.',
    descHi:
      'पेट, श्रोणि और प्रसवपूर्व अल्ट्रासाउंड जांच, चिकित्सक परामर्श के साथ समन्वित।',
    availabilityEn: 'OPD & Inpatient',
    availabilityHi: 'ओपीडी एवं भर्ती रोगी',
  },
  {
    id: 'ct-scan',
    icon: 'Cpu',
    nameEn: 'CT Scan',
    nameHi: 'सीटी स्कैन',
    categoryEn: 'Advanced Diagnostics',
    categoryHi: 'उन्नत जांच',
    descEn:
      'Cross-sectional computed tomography imaging supporting rapid trauma, neurological, and internal evaluations.',
    descHi:
      'ट्रॉमा, न्यूरोलॉजिकल और आंतरिक जांच के लिए त्वरित क्रॉस-सेक्शनल सीटी स्कैन सुविधा।',
    availabilityEn: '24/7 Emergency Support',
    availabilityHi: '24/7 आपातकालीन सहयोग',
  },
  {
    id: 'clinical-support',
    icon: 'Pill',
    nameEn: 'OPD & Recovery Support',
    nameHi: 'ओपीडी एवं रिकवरी सहायता',
    categoryEn: 'Patient Support',
    categoryHi: 'रोगी सहायता',
    descEn:
      'Streamlined outpatient registration, vital monitoring, and guided post-discharge follow-up scheduling.',
    descHi:
      'सुगम ओपीडी पंजीकरण, स्वास्थ्य निगरानी और डिस्चार्ज के बाद अनुवर्ती परामर्श व्यवस्था।',
    availabilityEn: 'Mon – Sat & Emergency',
    availabilityHi: 'सोम–शनि एवं आपातकालीन',
  },
];

export const SAMPLE_DOCTORS: Doctor[] = [
  {
    id: 'doc-1',
    name: 'Dr. Arvind Kumar (Sample)',
    nameHi: 'डॉ. अरविंद कुमार (नमूना)',
    departmentId: 'general-medicine',
    departmentName: 'General Medicine',
    qualification: 'MBBS, MD (General Medicine)',
    specialization: 'Fever, Diabetes, Hypertension & Adult Care',
    specializationHi: 'बुखार, मधुमेह, उच्च रक्तचाप एवं वयस्क चिकित्सा',
    timings: 'Mon–Sat · 09:30 AM – 02:00 PM',
    available: true,
    isSample: true,
  },
  {
    id: 'doc-2',
    name: 'Dr. Rakesh Sinha (Sample)',
    nameHi: 'डॉ. राकेश सिन्हा (नमूना)',
    departmentId: 'general-surgery',
    departmentName: 'General Surgery',
    qualification: 'MBBS, MS (General Surgery)',
    specialization: 'Laparoscopic & General Surgical Care',
    specializationHi: 'लैप्रोस्कोपिक एवं सामान्य शल्य चिकित्सा',
    timings: 'Mon–Sat · 10:00 AM – 03:00 PM',
    available: true,
    isSample: true,
  },
  {
    id: 'doc-3',
    name: 'Dr. Vivek Thakur (Sample)',
    nameHi: 'डॉ. विवेक ठाकुर (नमूना)',
    departmentId: 'orthopaedics',
    departmentName: 'Orthopaedics',
    qualification: 'MBBS, MS (Orthopaedics)',
    specialization: 'Fracture Care, Joint Pain & Trauma',
    specializationHi: 'फ्रैक्चर उपचार, जोड़ों का दर्द एवं ट्रॉमा',
    timings: 'Mon–Sat · 11:00 AM – 04:00 PM',
    available: true,
    isSample: true,
  },
  {
    id: 'doc-4',
    name: 'Dr. Sunita Verma (Sample)',
    nameHi: 'डॉ. सुनीता वर्मा (नमूना)',
    departmentId: 'gynaecology',
    departmentName: 'Gynaecology',
    qualification: 'MBBS, MS (OBG)',
    specialization: 'Antenatal Care & Women’s Health',
    specializationHi: 'प्रसवपूर्व देखभाल एवं महिला स्वास्थ्य',
    timings: 'Mon–Sat · 10:00 AM – 02:30 PM',
    available: true,
    isSample: true,
  },
  {
    id: 'doc-5',
    name: 'Dr. Neha Jha (Sample)',
    nameHi: 'डॉ. नेहा झा (नमूना)',
    departmentId: 'paediatrics',
    departmentName: 'Paediatrics',
    qualification: 'MBBS, MD (Paediatrics)',
    specialization: 'Infant, Child & Adolescent Medicine',
    specializationHi: 'शिशु, बाल एवं किशोर चिकित्सा',
    timings: 'Mon–Sat · 09:30 AM – 01:30 PM',
    available: true,
    isSample: true,
  },
  {
    id: 'doc-6',
    name: 'Dr. Pranav Mishra (Sample)',
    nameHi: 'डॉ. प्रणव मिश्रा (नमूना)',
    departmentId: 'ophthalmology',
    departmentName: 'Ophthalmology',
    qualification: 'MBBS, MS (Ophthalmology)',
    specialization: 'Vision Evaluation & Cataract Screening',
    specializationHi: 'दृष्टि जांच एवं मोतियाबिंद परीक्षण',
    timings: 'Mon–Sat · 10:30 AM – 03:30 PM',
    available: true,
    isSample: true,
  },
  {
    id: 'doc-7',
    name: 'Dr. Anjali Prasad (Sample)',
    nameHi: 'डॉ. अंजलि प्रसाद (नमूना)',
    departmentId: 'ent',
    departmentName: 'ENT',
    qualification: 'MBBS, MS (ENT)',
    specialization: 'Ear, Nose, Throat & Sinus Care',
    specializationHi: 'कान, नाक, गला एवं साइनस उपचार',
    timings: 'Mon–Sat · 11:00 AM – 03:00 PM',
    available: true,
    isSample: true,
  },
  {
    id: 'doc-8',
    name: 'Dr. Rohit Choudhary (Sample)',
    nameHi: 'डॉ. रोहित चौधरी (नमूना)',
    departmentId: 'emergency-trauma',
    departmentName: 'Emergency & Trauma',
    qualification: 'MBBS, Emergency Medicine',
    specialization: '24/7 Acute Stabilization & Triage',
    specializationHi: '24/7 आपातकालीन स्थिरीकरण एवं ट्राइएज',
    timings: '24/7 Rotational Duty',
    available: true,
    isSample: true,
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    src: HOSPITAL_IMAGES.heroHospital,
    categoryEn: 'Hospital Building',
    categoryHi: 'अस्पताल भवन',
    titleEn: 'Modern Hospital Exterior (Illustrative)',
    titleHi: 'आधुनिक अस्पताल भवन (प्रतीकात्मक)',
    captionEn:
      'Hospital Building — Illustrative visual representing Dristi Hospital’s accessible multi-specialty campus in Begusarai.',
    captionHi:
      'अस्पताल भवन — बेगूसराय में दृष्टि हॉस्पिटल के सुलभ बहु-विशेषज्ञ परिसर का प्रतीकात्मक दृश्य।',
  },
  {
    id: 'gal-2',
    src: HOSPITAL_IMAGES.reception,
    categoryEn: 'Reception',
    categoryHi: 'स्वागत कक्ष',
    titleEn: 'Patient Helpdesk & Lobby (Illustrative)',
    titleHi: 'रोगी सहायता डेस्क एवं लॉबी (प्रतीकात्मक)',
    captionEn:
      'Reception — Illustrative patient helpdesk and outpatient registration lounge.',
    captionHi:
      'स्वागत कक्ष — रोगी सहायता डेस्क और ओपीडी पंजीकरण लॉबी का प्रतीकात्मक चित्र।',
  },
  {
    id: 'gal-3',
    src: HOSPITAL_IMAGES.consultation,
    categoryEn: 'Medical Departments',
    categoryHi: 'चिकित्सा विभाग',
    titleEn: 'OPD Consultation Suite (Illustrative)',
    titleHi: 'ओपीडी परामर्श कक्ष (प्रतीकात्मक)',
    captionEn:
      'Outpatient Consultation — Illustrative doctor-patient consultation room across 8 core specialties.',
    captionHi:
      'ओपीडी परामर्श — 8 प्रमुख विभागों के अंतर्गत चिकित्सक-रोगी परामर्श कक्ष का प्रतीकात्मक चित्र।',
  },
  {
    id: 'gal-4',
    src: HOSPITAL_IMAGES.emergency,
    categoryEn: 'Emergency',
    categoryHi: 'आपातकालीन सेवा',
    titleEn: '24/7 Emergency & Ambulance Bay (Illustrative)',
    titleHi: '24/7 आपातकालीन एवं एम्बुलेंस प्रवेश (प्रतीकात्मक)',
    captionEn:
      'Emergency Entrance — Illustrative 24/7 Emergency Department and dedicated ambulance access bay.',
    captionHi:
      'आपातकालीन प्रवेश — 24/7 आपातकालीन विभाग और एम्बुलेंस प्रवेश का प्रतीकात्मक दृश्य।',
  },
  {
    id: 'gal-5',
    src: HOSPITAL_IMAGES.diagnostics,
    categoryEn: 'Diagnostics',
    categoryHi: 'डायग्नोस्टिक्स',
    titleEn: 'CT Scan & Digital Imaging Suite (Illustrative)',
    titleHi: 'सीटी स्कैन एवं डिजिटल इमेजिंग कक्ष (प्रतीकात्मक)',
    captionEn:
      'Diagnostic Imaging — Illustrative suite representing CT Scan, Digital X-Ray, and Ultrasound / USG.',
    captionHi:
      'डायग्नोस्टिक इमेजिंग — सीटी स्कैन, डिजिटल एक्स-रे और अल्ट्रासाउंड सुविधा का प्रतीकात्मक चित्र।',
  },
  {
    id: 'gal-6',
    src: HOSPITAL_IMAGES.ward,
    categoryEn: 'Inpatient Wards',
    categoryHi: 'इनपेशेंट वार्ड',
    titleEn: '50-Bed Inpatient Recovery Ward (Illustrative)',
    titleHi: '50-बेड इनपेशेंट रिकवरी वार्ड (प्रतीकात्मक)',
    captionEn:
      'Inpatient Ward — Illustrative clean, sunlit recovery room supporting 50-bed inpatient care.',
    captionHi:
      'इनपेशेंट वार्ड — 50-बेड भर्ती देखभाल के लिए स्वच्छ और शांत रिकवरी कक्ष का प्रतीकात्मक दृश्य।',
  },
];

export const DEPARTMENT_FEES: Record<string, number> = {
  'General Medicine': 300,
  'General Surgery': 450,
  Orthopaedics: 450,
  Gynaecology: 450,
  Paediatrics: 350,
  Ophthalmology: 350,
  ENT: 350,
  'Emergency & Trauma': 500,
};

export function getConsultationFee(departmentName: string): number {
  return DEPARTMENT_FEES[departmentName] ?? 400;
}

export const INITIAL_DEMO_APPOINTMENTS: Appointment[] = [
  {
    id: 'DH-2026-1041',
    patientName: 'Rajesh Kumar (Demo)',
    phone: '98000-00101',
    age: '42',
    gender: 'Male',
    department: 'General Medicine',
    doctor: 'Dr. Arvind Kumar (Sample)',
    preferredDate: '2026-12-15',
    timeSlot: '10:00 AM – 11:00 AM',
    notes: 'Routine blood sugar and blood pressure follow-up.',
    status: 'Pending',
    consultationFee: 300,
    paymentStatus: 'Pay at Hospital',
    paymentMethod: 'Pay at Counter',
    createdAt: '2026-12-13T09:15:00Z',
  },
  {
    id: 'DH-2026-1042',
    patientName: 'Meena Devi (Demo)',
    phone: '98000-00102',
    age: '31',
    gender: 'Female',
    department: 'Gynaecology',
    doctor: 'Dr. Sunita Verma (Sample)',
    preferredDate: '2026-12-15',
    timeSlot: '11:00 AM – 12:00 PM',
    notes: 'Antenatal checkup and USG review.',
    status: 'Confirmed',
    consultationFee: 450,
    paymentStatus: 'Paid',
    paymentMethod: 'UPI',
    paymentRef: 'PAY-DH-847291',
    paidAt: '2026-12-13T08:41:00Z',
    createdAt: '2026-12-13T08:40:00Z',
  },
  {
    id: 'DH-2026-1043',
    patientName: 'Suresh Mandal (Demo)',
    phone: '98000-00103',
    age: '56',
    gender: 'Male',
    department: 'Ophthalmology',
    doctor: 'Dr. Pranav Mishra (Sample)',
    preferredDate: '2026-12-14',
    timeSlot: '12:00 PM – 01:00 PM',
    notes: 'Vision screening and cataract consultation.',
    status: 'Completed',
    consultationFee: 350,
    paymentStatus: 'Paid',
    paymentMethod: 'Card',
    paymentRef: 'PAY-DH-619304',
    paidAt: '2026-12-12T14:21:00Z',
    createdAt: '2026-12-12T14:20:00Z',
  },
];

export const UI_COPY = {
  en: {
    brandName: 'Dristi Hospital',
    brandLocation: 'Begusarai, Bihar',
    emergencyBadge: '24/7 Emergency',
    navHome: 'Home',
    navAbout: 'About Us',
    navDepartments: 'Departments',
    navDoctors: 'Doctors',
    navFacilities: 'Facilities',
    navAppointments: 'Appointments',
    navEmergency: 'Emergency',
    navGallery: 'Gallery',
    navContact: 'Contact Us',
    navAdmin: 'Admin (Demo)',
    btnBookAppointment: 'Book an Appointment',
    heroTitle: 'Compassionate Multi-Specialty Care in Begusarai',
    heroSubtitle:
      '50-bed multi-specialty hospital delivering 24/7 Emergency & Ambulance care, surgical infrastructure, and digital diagnostics for families across Begusarai, Bihar.',
    statBedsLabel: 'Bed Capacity',
    statBedsValue: '50 Beds',
    statDeptsLabel: 'Medical Departments',
    statDeptsValue: '8 Specialties',
    statEmergencyLabel: 'Emergency & Ambulance',
    statEmergencyValue: '24/7 Open',
    statDiagnosticsLabel: 'Diagnostic Imaging',
    statDiagnosticsValue: 'X-Ray · USG · CT',
    emergencyBannerTitle: '24/7 Emergency & Trauma Care Available',
    emergencyBannerDesc:
      'Immediate triage, ambulance coordination, and diagnostic support in Begusarai, Bihar. Verified emergency phone number to be added soon.',
    contactPreviewDesc:
      'Located in Begusarai, Bihar, India. Full street address, phone, WhatsApp, and email will be published once verified.',
    footerCopyright:
      '© 2026 Dristi Hospital, Begusarai, Bihar. Frontend Demonstration Website.',
  },
  hi: {
    brandName: 'दृष्टि हॉस्पिटल',
    brandLocation: 'बेगूसराय, बिहार',
    emergencyBadge: '24/7 आपातकालीन सेवा',
    navHome: 'होम',
    navAbout: 'हमारे बारे में',
    navDepartments: 'विभाग',
    navDoctors: 'चिकित्सक',
    navFacilities: 'सुविधाएं',
    navAppointments: 'अपॉइंटमेंट',
    navEmergency: 'आपातकाल',
    navGallery: 'गैलरी',
    navContact: 'संपर्क करें',
    navAdmin: 'एडमिन (डेमो)',
    btnBookAppointment: 'अपॉइंटमेंट बुक करें',
    heroTitle: 'बेगूसराय में संवेदनशील बहु-विशेषज्ञ चिकित्सा सेवा',
    heroSubtitle:
      'बेगूसराय, बिहार के परिवारों के लिए 50-बेड का बहु-विशेषज्ञ अस्पताल — 24/7 आपातकालीन और एम्बुलेंस सेवा, ऑपरेशन थिएटर और आधुनिक डिजिटल डायग्नोस्टिक्स।',
    statBedsLabel: 'बेड क्षमता',
    statBedsValue: '50 बेड',
    statDeptsLabel: 'चिकित्सा विभाग',
    statDeptsValue: '8 विशेषज्ञताएं',
    statEmergencyLabel: 'आपातकाल एवं एम्बुलेंस',
    statEmergencyValue: '24/7 उपलब्ध',
    statDiagnosticsLabel: 'डायग्नोस्टिक इमेजिंग',
    statDiagnosticsValue: 'एक्स-रे · यूएसजी · सीटी',
    emergencyBannerTitle: '24/7 आपातकालीन एवं ट्रॉमा सेवा उपलब्ध',
    emergencyBannerDesc:
      'बेगूसराय, बिहार में त्वरित ट्राइएज, एम्बुलेंस समन्वय और डायग्नोस्टिक सहायता। सत्यापित आपातकालीन फोन नंबर जल्द जोड़ा जाएगा।',
    contactPreviewDesc:
      'बेगूसराय, बिहार, भारत में स्थित। पूरा पता, फोन, व्हाट्सएप और ईमेल सत्यापन के बाद प्रकाशित किया जाएगा।',
    footerCopyright:
      '© 2026 दृष्टि हॉस्पिटल, बेगूसराय, बिहार। फ्रंटएंड डेमोंस्ट्रेशन वेबसाइट।',
  },
} as const;

// 345 Specialist, design preview. Page logic first, then the small renderer that draws the template in index.html.
const listen = (e, type, f) => { if (!e.__on) e.__on = {}; if (!(type in e.__on)) e.addEventListener(type, (ev) => e.__on[type] && e.__on[type](ev)); e.__on[type] = f; };
const morph = (old, next) => {
  const want = new Map([...next.childNodes].map((n) => [n.__key, n.nodeName]));
  for (const n of [...old.childNodes]) if (want.get(n.__key) !== n.nodeName) n.remove();
  const have = new Map(); for (const n of old.childNodes) have.set(n.__key, n);
  let at = old.firstChild;
  for (const n of [...next.childNodes]) {
    const o = have.get(n.__key);
    if (o && o.nodeName === n.nodeName) {
      have.delete(n.__key);
      if (o.nodeType === 3) { if (o.data !== n.data) o.data = n.data; }
      else {
        for (const a of [...o.attributes]) if (!n.hasAttribute(a.name)) o.removeAttribute(a.name);
        for (const a of n.attributes) if (o.getAttribute(a.name) !== a.value) o.setAttribute(a.name, a.value);
        for (const t in o.__on || {}) if (!(n.__on && t in n.__on)) o.__on[t] = null;
        for (const t in n.__on || {}) listen(o, t, n.__on[t]);
        if (n.__val !== undefined && o.value !== n.__val) o.value = n.__val;
        morph(o, n);
      }
      if (o === at) at = at.nextSibling; else old.insertBefore(o, at);
    } else old.insertBefore(n, at);
  }
  for (const n of have.values()) n.remove();
};
class DCLogic {
  constructor(p) { this.props = p || {}; this.state = {}; }
  setState(s) { Object.assign(this.state, typeof s === 'function' ? s(this.state) : s); this.__render(); }
  forceUpdate() { this.__render(); }
}

const DOCTORS = {
"kashkooli": {
"name": "Dr Soly Kashkooli",
"role": "Gastroenterologist",
"place": "Balwyn North",
"clinic": "GastroNorth",
"addrs": [
"345 Doncaster Rd, Balwyn North VIC 3104"
],
"tel": "03 9468 9700",
"email": "info@345specialist.au",
"img": "images/kashkooli.jpg",
"big": "images/kashkooli_p.jpg",
"helps": "Reflux, bowel disease, coeliac disease, hepatitis, gastroscopy and colonoscopy",
"keys": "Gut and liver gord heartburn stomach ibd crohn colitis ibs irritable bowel cancer screening liver gastroenterology fmt",
"creds": "MD, FRACP",
"web": "gastronorth.com.au",
"about": [
"Dr Soleiman (Soly) Kashkooli is a gastroenterologist in Melbourne with extensive experience in conditions of the gut and liver.",
"After his specialist training he completed a fellowship in inflammatory bowel disease in Toronto. There he gained further experience in complex cases and in endoscopic balloon dilation of strictures.",
"He has written several peer-reviewed papers, and supervises and trains junior doctors and medical students."
],
"focus": [
"Reflux (GORD)",
"Irritable bowel syndrome",
"Coeliac disease",
"Inflammatory bowel disease, including in pregnancy",
"Liver disease, hepatitis B and C",
"Bowel cancer screening and prevention",
"Gastroscopy and colonoscopy",
"Faecal microbiota transplantation"
],
"path": [
{
"where": "Eastern Health, Melbourne",
"what": "Internal medicine training"
},
{
"where": "Concord Hospital, Sydney",
"what": "Gastroenterology and hepatology training"
},
{
"where": "Mount Sinai Hospital, Toronto",
"what": "Fellowship in inflammatory bowel disease"
}
]
},
"shorakae": {
"name": "Dr Soulmaz Shorakae",
"role": "Endocrinologist",
"place": "Balwyn North",
"clinic": "345 Specialist",
"addrs": [
"345 Doncaster Rd, Balwyn North VIC 3104"
],
"tel": "1300 773 210",
"email": "info@345specialist.au",
"img": "images/shorakae.jpg",
"big": "images/shorakae_p.jpg",
"helps": "Type 1, type 2 and gestational diabetes, PCOS and weight management",
"keys": "Hormones and diabetes thyroid endocrinology obesity polycystic ovary osteoporosis metabolic pregnancy",
"creds": "MD, PhD, FRACP",
"web": "",
"about": [
"Dr Soulmaz Shorakae has a fellowship in endocrinology, and a PhD from Monash University on the mechanisms behind polycystic ovary syndrome (PCOS).",
"She keeps a short waiting list so patients can be assessed quickly. GPs can contact her for advice and referrals."
],
"focus": [
"Type 1 and type 2 diabetes",
"Diabetes in pregnancy",
"PCOS and women’s hormonal health",
"Weight management, with health coaching",
"Care before and after weight-loss surgery",
"Other hormone conditions"
],
"path": [
{
"where": "Monash University",
"what": "PhD on the mechanisms behind PCOS"
},
{
"where": "Endocrine Society of Australia",
"what": "Member"
},
{
"where": "US Endocrine Society",
"what": "Member"
}
]
},
"balasubramaniam": {
"name": "Prof Ramana Balasubramaniam",
"role": "Specialist general surgeon",
"place": "Balwyn North",
"clinic": "345 Medical Centre",
"addrs": [
"345 Doncaster Rd, Balwyn North VIC 3104"
],
"tel": "0493 091 911",
"email": "help@ramana.au",
"img": "images/balasubramaniam.jpg",
"big": "images/balasubramaniam_p.jpg",
"helps": "Simple and complex hernias, hiatus surgery and weight-loss surgery",
"keys": "Hernia and general surgery reflux abdominal wall bariatric obesity hiatal surgeon",
"creds": "MS, DNB, FRCS, FRACS, FACS, FIBC, FISA",
"web": "ramana.au",
"about": [
"Prof Ramana Balasubramaniam, known as Ram, is a Melbourne general surgeon. He focuses on the abdominal wall, the hiatus (the opening in the diaphragm) and surgery for obesity.",
"Most of his work is hernia surgery, from simple repairs to difficult cases sent by other surgeons. These include large midline hernias, hernias that keep coming back, and abdominal walls damaged by repeated operations or infection.",
"The surgeon who sees you in clinic also operates and reviews you afterwards."
],
"focus": [
"Hernia repair, simple and complex",
"Hernias that have come back",
"Abdominal wall surgery",
"Hiatus surgery",
"Surgery for obesity"
],
"path": [
{
"where": "India",
"what": "Surgical training"
},
{
"where": "Three decades in surgery",
"what": "Alongside leading abdominal wall and bariatric surgeons around the world"
},
{
"where": "International Bariatric Club",
"what": "Fellow"
},
{
"where": "Israeli Surgical Association",
"what": "Fellow"
}
]
},
"chen": {
"name": "Dr Yi Chen",
"role": "Cardiothoracic surgeon",
"place": "Balwyn North",
"clinic": "345 Specialist",
"addrs": [
"345 Doncaster Rd, Balwyn North VIC 3104"
],
"tel": "1300 773 210",
"email": "info@345specialist.au",
"img": "images/chen.jpg",
"big": "images/chen_p.jpg",
"helps": "Cardiac and thoracic surgery, including robotic and minimally invasive procedures",
"keys": "Heart and chest surgery lung cancer cardiothoracic valve surgeon",
"creds": "MBBS, FRACS (CTS), PhD",
"web": "",
"about": [
"Dr Yi Chen is a cardiothoracic surgeon in Melbourne with a wide interest in heart and chest surgery, including minimally invasive procedures on the Da Vinci robotic platform. He works closely with respiratory physicians on his patients’ care.",
"His research has been recognised with scholarships and awards, including the RACS Surgeon Scientist and NHMRC Postgraduate Scholarships. He has taught doctors and medical students at Monash University and the University of Washington in Seattle."
],
"focus": [
"Heart surgery",
"Lung and chest surgery",
"Robotic surgery",
"Minimally invasive procedures"
],
"path": [
{
"where": "University of Melbourne",
"what": "Medicine and surgery"
},
{
"where": "The Alfred, Monash Health and Austin Hospital",
"what": "Cardiothoracic surgery training"
},
{
"where": "Monash University",
"what": "PhD"
},
{
"where": "Emory Healthcare, Atlanta",
"what": "Two-year fellowship in robotic surgery and structural heart intervention"
},
{
"where": "Monash Health and Victorian Heart Hospital",
"what": "Consultant surgeon since 2019"
}
]
},
"aminazad": {
"name": "Dr Ali Aminazad",
"role": "Respiratory and sleep physician",
"place": "Balwyn North and Ferntree Gully",
"clinic": "Respiratory Sleep Disorder Centre",
"addrs": [
"345 Doncaster Rd, Balwyn North VIC 3104",
"719 Burwood Hwy, Ferntree Gully VIC 3156"
],
"tel": "1300 773 210",
"email": "admin@rsdc.au",
"img": "images/aminazad.jpg",
"big": "images/aminazad_p.jpg",
"helps": "Lung cancer screening, pleural disease, pulmonary hypertension and sleep disorders",
"keys": "Lungs and sleep sleep apnoea apnea snoring insomnia asthma copd cough breathing respiratory bronchoscopy",
"creds": "MD, FRACP, FCCP, MClinResMeth",
"web": "rsdc.au",
"about": [
"Dr Ali Aminazad is a respiratory and sleep specialist and consultant physician. He set up the Respiratory Sleep Disorder Centre (RSDC) in 2016 so patients could be tested and assessed sooner.",
"At Eastern Health he established the pleural service, helped set up pulmonary hypertension services, advanced the care of sleep disorders and leads the cardiopulmonary exercise testing program.",
"He performs bronchoscopy and ultrasound-guided pleural procedures. He is also involved in lung cancer screening and management, including access to endobronchial ultrasound (EBUS) and CT-guided biopsy.",
"He is active in the American Thoracic Society, the Thoracic Society of Australia and New Zealand and the Australasian Sleep Association. He can admit patients at Epworth Richmond, Eastern hospitals and Knox Private Hospital."
],
"focus": [
"Lung cancer screening",
"Pleural disease",
"Pulmonary hypertension",
"Sleep disorders",
"Bronchoscopy, including ultrasound-guided",
"Cardiopulmonary exercise testing"
],
"path": [
{
"where": "Austin Health",
"what": "Basic physician training. Named Most Outstanding Registrar for teaching in 2008"
},
{
"where": "Monash Medical Centre",
"what": "Advanced training in intensive care"
},
{
"where": "Eastern Health",
"what": "Established the pleural service in 2011"
},
{
"where": "Monash University",
"what": "Teaching associate"
}
]
},
"cheung": {
"name": "Dr Timothy Cheung",
"role": "Respiratory and sleep physician",
"place": "Balwyn North and Ferntree Gully",
"clinic": "Respiratory Sleep Disorder Centre",
"addrs": [
"345 Doncaster Rd, Balwyn North VIC 3104",
"719 Burwood Hwy, Ferntree Gully VIC 3156"
],
"tel": "1300 773 210",
"email": "admin@rsdc.au",
"img": "images/cheung.jpg",
"big": "images/cheung_p.jpg",
"helps": "Airways disease, and finding and treating chronic lung disease early",
"keys": "Lungs and sleep sleep apnoea apnea snoring insomnia asthma copd cough breathing respiratory medicines",
"creds": "B.Pharm (Hons), MBBS, FRACP",
"web": "rsdc.au",
"about": [
"Dr Timothy Cheung is a respiratory physician who looks after a broad range of lung and airway diseases. His clinical and research interests include finding and treating chronic lung disease early.",
"He completed a pharmacy degree with honours before medicine, so he has particular expertise in managing medicines. He is also involved in sleep medicine research at Monash Health."
],
"focus": [
"Lung and airway diseases",
"Finding chronic lung disease early",
"Managing medicines",
"Sleep medicine"
],
"path": [
{
"where": "University of Queensland",
"what": "Medicine, with a Dean’s Commendation for High Achievement"
},
{
"where": "Monash Health and Eastern Health",
"what": "Respiratory medicine training"
},
{
"where": "Monash Health",
"what": "Clinical academic fellow"
}
]
},
"foo": {
"name": "Dr Chuan Foo",
"role": "Specialist respiratory and sleep physician",
"place": "Balwyn North and Ferntree Gully",
"clinic": "Respiratory Sleep Disorder Centre",
"addrs": [
"345 Doncaster Rd, Balwyn North VIC 3104",
"719 Burwood Hwy, Ferntree Gully VIC 3156"
],
"tel": "1300 773 210",
"email": "admin@rsdc.au",
"img": "images/foo.jpg",
"big": "images/foo_p.jpg",
"helps": "Asthma, COPD, lung nodules, pleural disease and sleep apnoea",
"keys": "Lungs and sleep apnea snoring insomnia ild cough breathing respiratory interventional lung cancer mandarin chinese",
"creds": "MBBS (Hons), PhD, FRACP",
"web": "rsdc.au/dr-chuan-foo",
"about": [
"Dr Chuan Foo is a respiratory and sleep specialist with an interest in interventional pulmonology.",
"He graduated from Monash University with first class honours, and holds three fellowships from the Royal Australasian College of Physicians: general medicine, respiratory medicine and sleep medicine. He then completed a clinical fellowship in pleural and interventional pulmonology at Addenbrooke’s Hospital in Cambridge, UK.",
"He is a staff specialist at Eastern Health. He is currently enrolled in a PhD at Monash University, looking at how useful new imaging techniques are in lung disease.",
"He manages a wide range of respiratory and sleep conditions, and can offer access to clinical trials and to pleural and interventional procedures. He speaks English and Mandarin."
],
"focus": [
"Asthma and COPD",
"Interstitial lung disease",
"Pleural disease",
"Lung nodules",
"Obstructive sleep apnoea",
"Pleural and interventional procedures"
],
"path": [
{
"where": "Monash University",
"what": "Medicine, first class honours"
},
{
"where": "Royal Australasian College of Physicians",
"what": "Fellowships in general, respiratory and sleep medicine"
},
{
"where": "Addenbrooke’s Hospital, Cambridge",
"what": "Fellowship in pleural and interventional pulmonology"
},
{
"where": "Eastern Health",
"what": "Staff specialist"
}
]
},
"makki": {
"name": "Dr Shahab Makki",
"role": "Respiratory and sleep physician",
"place": "Balwyn North and Ferntree Gully",
"clinic": "Respiratory Sleep Disorder Centre",
"addrs": [
"345 Doncaster Rd, Balwyn North VIC 3104",
"719 Burwood Hwy, Ferntree Gully VIC 3156"
],
"tel": "1300 773 210",
"email": "admin@rsdc.au",
"img": "images/makki.jpg",
"big": "images/makki_p.jpg",
"helps": "General respiratory medicine, bronchoscopy and pleural procedures",
"keys": "Lungs and sleep sleep apnoea apnea snoring insomnia asthma copd cough breathing",
"creds": "FRACP",
"web": "rsdc.au/dr-shahab-makki",
"about": [
"Dr Shahab Makki is an experienced specialist in general and respiratory medicine at RSDC, registered with AHPRA in respiratory and sleep medicine.",
"He trained at NRITLD, a respiratory centre in Iran. After graduating in 2009 he stayed on as a senior lecturer, looking after lung transplant patients and teaching medical students and junior doctors. He also has six years of experience in intensive care.",
"Since moving to Australia he has worked in Rockhampton and Darwin, and in Melbourne, Hamilton and Ballarat."
],
"focus": [
"General respiratory medicine",
"General medicine",
"Bronchoscopy",
"Ultrasound-guided pleural procedures",
"Complex and critical illness"
],
"path": [
{
"where": "NRITLD, Iran",
"what": "Respiratory specialty training, then senior lecturer"
},
{
"where": "Rockhampton Base Hospital",
"what": "General medicine, 14 months"
},
{
"where": "Royal Darwin Hospital",
"what": "Respiratory and sleep medicine, 17 months"
}
]
},
"mcmodie": {
"name": "Dr Salar Mcmodie",
"role": "Neurologist and movement disorders specialist",
"place": "Wantirna",
"clinic": "Ultimate Neurology",
"addrs": [
"Knox Private Hospital, Suite 1A, 262 Mountain Hwy, Wantirna VIC 3152"
],
"tel": "03 9056 5563",
"email": "info@ultimateneurology.com.au",
"img": "images/mcmodie.jpg",
"big": "images/mcmodie_p.jpg",
"helps": "Parkinson’s disease, tremor, migraine, epilepsy, vertigo and stroke",
"keys": "Brain and nerves headache neurology dystonia spasticity neuropathy balance botox movement",
"creds": "MD, FRACP",
"web": "ultimateneurology.com.au/dr-salar-mcmodie",
"about": [
"Dr Salar Mcmodie is an adult neurologist with a special interest in movement disorders, particularly advanced Parkinson’s disease.",
"He spent a fellowship year in movement disorders at The Alfred, where he also worked on clinical trials and research into Parkinson’s disease and PSP.",
"He gives botulinum toxin injections for movement disorders, migraine, spasticity and excessive underarm sweating."
],
"focus": [
"Parkinson’s disease",
"Tremor and dystonia",
"Spasticity",
"Walking and balance problems",
"Botulinum toxin injections",
"Migraine and headache",
"Epilepsy",
"Vertigo and neuropathy",
"Stroke"
],
"path": [
{
"where": "Victorian hospitals",
"what": "Physician and neurology training"
},
{
"where": "The Alfred",
"what": "Fellowship in movement disorders"
}
]
},
"bhagwat": {
"name": "Dr Krishna Bhagwat",
"role": "Cardiothoracic surgeon",
"place": "Wantirna",
"clinic": "Knox Private Hospital",
"addrs": [
"Heart of Melbourne Cardiology, Suite 5a, 262 Mountain Hwy, Wantirna VIC 3152"
],
"tel": "1300 122 888",
"email": "contact@hom.com.au",
"img": "images/bhagwat.jpg",
"big": "images/bhagwat_p.jpg",
"helps": "Lung, pleural and chest wall surgery, using keyhole and robotic techniques",
"keys": "Chest surgery lung cancer cardiothoracic surgeon",
"creds": "FRACS (CTS), MCh (CTS), MS (G Surg), MBBS",
"web": "krishnabhagwat.com.au",
"about": [
"Dr Krishna Bhagwat is a Melbourne thoracic surgeon with extensive experience in minimally invasive and robotic-assisted chest surgery.",
"He works only on conditions of the chest, with a particular interest in cancer. He uses keyhole and uniportal VATS techniques to reduce pain after surgery and help patients recover sooner.",
"He is available at several hospitals across Melbourne, and trains junior doctors."
],
"focus": [
"Lung surgery",
"Pleural disease",
"Mediastinal disease, between the lungs",
"Chest wall disease",
"Cancers of the chest",
"Keyhole and robotic surgery"
],
"path": [
{
"where": "Royal Australasian College of Surgeons",
"what": "Supervisor of surgical education and training"
}
]
},
"senthi": {
"name": "A/Prof Sasha Senthi",
"role": "Associate Professor of Radiation Oncology",
"place": "Mulgrave",
"clinic": "Icon Cancer Centre",
"addrs": [
"Mulgrave"
],
"tel": "03 8726 1600",
"email": "sasha.senthi@icon.team",
"img": "images/senthi.jpg",
"big": "images/senthi_p.jpg",
"helps": "Stereotactic radiotherapy for early and advanced lung cancer",
"keys": "Lung cancer radiotherapy oncology radiation sabr sbrt",
"creds": "BHB, MBChB, FRANZCR, PhD, MPH (Harvard)",
"web": "iconcancercentre.com.au/doctor/sasha-senthi",
"about": [
"A/Prof Sasha Senthi is a lung cancer radiation oncologist and clinical researcher in stereotactic radiotherapy (also called SABR or SBRT).",
"He treats people at every stage of lung cancer. This includes early cancer found by screening, in people who can’t have surgery or want to avoid it, and stage IV cancer that has spread. He has published several studies on this treatment in people whose cancer has spread.",
"He has chaired the scientific committee of the Trans Tasman Radiation Oncology Group (TROG) and served on its board. At Monash University he mentors other radiation oncologists and researchers."
],
"focus": [
"Early-stage lung cancer",
"Advanced lung cancer",
"Stereotactic radiotherapy"
],
"path": [
{
"where": "Peter MacCallum Cancer Centre",
"what": "Specialist training"
},
{
"where": "Amsterdam UMC",
"what": "PhD and fellowship in stereotactic radiotherapy"
},
{
"where": "Harvard University",
"what": "Master’s degree, with a project to bring advanced treatment to more people, particularly in regional Victoria"
},
{
"where": "Monash University",
"what": "Laboratory research on radiotherapy with immunotherapy"
}
]
},
"behzadigohar": {
"name": "Dr Ramin Behzadigohar",
"role": "Medical oncologist (cancer specialist)",
"place": "Moorabbin",
"clinic": "PASO Medical",
"addrs": [
"Holmesglen Private Hospital, 490 South Rd, Moorabbin VIC 3189"
],
"tel": "03 9989 0690",
"email": "info@345specialist.au",
"img": "images/behzadigohar.jpg",
"big": "images/behzadigohar_p.jpg",
"helps": "Gastrointestinal, breast and genitourinary cancers",
"keys": "Cancer treatment oncology chemotherapy bowel prostate bladder kidney",
"creds": "MD, FRACP",
"web": "specialists.healthscope.com.au/specialist/ramin-behzadigohar-med0001526131",
"about": [
"Dr Ramin Behzadigohar is a medical oncologist. He graduated in medicine in 2006 and joined PASO Medical as a consultant in 2017.",
"He has a keen interest in research. He worked on many phase 1, 2 and 3 clinical trials during his training, and now works mainly on early phase trials.",
"He is a member of the Medical Oncology Group of Australia and the American Society of Clinical Oncology."
],
"focus": [
"Gastrointestinal cancer",
"Breast cancer",
"Genitourinary cancer"
],
"path": [
{
"where": "Eastern Health",
"what": "Basic physician training"
},
{
"where": "St Vincent’s, Royal Melbourne and Monash Medical Centre",
"what": "Medical oncology training"
},
{
"where": "Monash Health Translation Precinct",
"what": "Clinical research fellow"
}
]
},
"tourani": {
"name": "Dr Affie Tourani",
"role": "Obstetrician and gynaecologist",
"place": "Chadstone",
"clinic": "Dr Tourani",
"addrs": [
"66 Waverley Rd, Chadstone VIC 3148"
],
"tel": "03 9088 4285",
"email": "admin@drtourani.com.au",
"img": "images/tourani.jpg",
"big": "images/tourani_p.jpg",
"helps": "Pregnancy care and gynaecology. Speaks Farsi",
"keys": "Pregnancy and gynaecology obstetrics birth women persian period uterus ovary",
"creds": "MD, FRANZCOG",
"web": "drtourani.com.au/dr-affie-tourani",
"about": [
"Dr Affie Tourani is an obstetrician and gynaecologist with more than 10 years of experience as a consultant, and appointments at public and private hospitals across Melbourne.",
"She has worked in hospitals overseas and in Australia, caring for patients from many social and cultural backgrounds.",
"A mother of two young children, she aims to make pregnancy as smooth as possible for her patients. She speaks fluent Farsi (Persian)."
],
"focus": [
"Pregnancy care",
"Gynaecology",
"Farsi (Persian) spoken"
],
"path": [
{
"where": "Royal Women’s Hospital, Mercy Health and Western Health",
"what": "Obstetrics and gynaecology"
},
{
"where": "Eastern Health",
"what": "Trainee supervisor"
}
]
},
"zargar": {
"name": "A/Prof Homi Zargar",
"role": "Urological surgeon",
"place": "Maribyrnong",
"clinic": "Homi Zargar",
"addrs": [
"2/132 La Scala Ave, Maribyrnong VIC 3032"
],
"tel": "1300 927 427",
"email": "appointments@homizargar.com.au",
"img": "images/zargar.jpg",
"big": "images/zargar_p.jpg",
"helps": "Kidney stones, enlarged prostate, raised PSA and urological cancers",
"keys": "Kidney, bladder and prostate urology blood urine surgeon cancer",
"creds": "MBChB, FRACS (Urol)",
"web": "homizargar.com.au",
"about": [
"A/Prof Homi Zargar is a urological surgeon with fellowship training in urological cancer, and in advanced keyhole and robotic surgery.",
"Originally from Iran and trained in New Zealand, he has practised in Melbourne since July 2015. He is a strong advocate of patient-centred care.",
"He consults at Kew Urology, Epworth Richmond, Epworth Eastern, Holmesglen Hospital and Western Urology."
],
"focus": [
"Urological cancers",
"Kidney stones",
"Enlarged prostate",
"Raised PSA",
"Blood in the urine",
"Keyhole and robotic surgery"
],
"path": [
{
"where": "New Zealand",
"what": "Urology training"
},
{
"where": "Western Health",
"what": "Consultant urologist"
},
{
"where": "University of Melbourne",
"what": "Associate professor, department of surgery"
},
{
"where": "Epworth Richmond and Western Private Hospital",
"what": "Private appointments"
}
]
},
"radfar": {
"name": "Dr Leila Radfar",
"role": "General practitioner, skin cancer screening",
"place": "Balwyn North",
"clinic": "345 Specialist",
"addrs": [
"345 Doncaster Rd, Balwyn North VIC 3104"
],
"tel": "1300 773 210",
"email": "info@345specialist.au",
"img": "images/radfar.jpg",
"big": "images/radfar_p.jpg",
"helps": "Skin cancer screening and treatment, and minor surgical procedures",
"keys": "Skin cancer mole melanoma lump spot gp doctor leilha french farsi persian preventative",
"creds": "MD, FRACGP",
"web": "",
"about": [
"Dr Leila Radfar is an experienced doctor with a special interest in preventative health, including skin cancer screening and treatment.",
"She started as a trainee doctor in plastic and reconstructive surgery at the Royal Melbourne Hospital in 2008, and moved to general practice in 2013. She gained her qualifications in skin cancer medicine and surgery in 2017.",
"She cares for the whole person, and encourages her patients to sleep well, eat a healthy diet and stay active. She speaks fluent French and Persian."
],
"focus": [
"Skin cancer screening",
"Skin cancer treatment",
"Minor surgical procedures",
"Preventative health",
"French and Persian spoken"
],
"path": [
{
"where": "Royal Melbourne Hospital",
"what": "Trainee doctor in plastic and reconstructive surgery, from 2008"
},
{
"where": "General practice",
"what": "Since 2013"
},
{
"where": "Skin Cancer College of Australia",
"what": "Qualifications in skin cancer medicine and surgery, 2017"
}
]
}
};
const SERVICES = [
{
"id": "respiratory",
"name": "Respiratory and Sleep Specialist",
"d": "m480-518-83 83q-8.8 9-20.9 9-12.1 0-21.1-9.05-9-9.06-9-21.5 0-12.45 9-21.45l95-94v-278q0-12.75 8.68-21.38 8.67-8.62 21.5-8.62 12.82 0 21.32 8.62 8.5 8.63 8.5 21.38v278l95 95q9 8.8 9 20.9 0 12.1-9.05 21.1-9.06 9-21.5 9-12.45 0-21.45-9l-82-83ZM190-120q-46 0-78-32t-32-78v-174q0-5 1-10.5t3-10.5l104-269q12-31 40.07-48.5t60.82-17.5q42.11 0 71.61 29.57T390-659v29q0 12.75-8.68 21.37-8.67 8.63-21.5 8.63-12.82 0-21.32-8.63-8.5-8.62-8.5-21.37v-29q0-17.19-12.83-29.1-12.82-11.9-29.92-11.9-14.25 0-26.25 6.5T244-674L140-405v175q0 21.25 14.38 35.62Q168.75-180 190-180h140q21.25 0 35.63-14.38Q380-208.75 380-230v-40q0-12.75 8.68-21.38 8.67-8.62 21.5-8.62 12.82 0 21.32 8.62 8.5 8.63 8.5 21.38v40q0 46-32.08 78-32.09 32-77.92 32H190Zm580 0H630q-45.83 0-77.92-32Q520-184 520-230v-40q0-12.75 8.68-21.38 8.67-8.62 21.5-8.62 12.82 0 21.32 8.62 8.5 8.63 8.5 21.38v40q0 21.25 14.38 35.62Q608.75-180 630-180h140q21.25 0 35.63-14.38Q820-208.75 820-230v-175L716-674q-5-13-17-19.5t-26-6.5q-17 0-30 11.9-13 11.91-13 29.1v29q0 12.75-8.68 21.37-8.67 8.63-21.5 8.63-12.82 0-21.32-8.63-8.5-8.62-8.5-21.37v-29q0-41.86 29.52-71.43Q629.03-760 671.2-760q32.8 0 60.8 17.5t40 48.5l104 269q2 5 3 10.5t1 10.5v174q0 46-32.08 78-32.09 32-77.92 32ZM355-435Zm250 0Z",
"desc": "Conditions of the lungs and breathing, and sleep disorders.",
"intro": "Diagnoses and treats conditions of the lungs and breathing, as well as sleep disorders such as sleep apnoea and insomnia.",
"keys": "asthma copd cough breath apnea snore snoring tired bronchoscopy mandarin chinese",
"docs": [
"aminazad",
"cheung",
"foo",
"makki"
]
},
{
"id": "lung-cancer",
"name": "Lung Cancer Screening",
"d": "M480-480ZM80-600v-140q0-24 18-42t42-18h680q24 0 42 18t18 42v230q0 12.75-8.68 21.37-8.67 8.63-21.5 8.63-12.82 0-21.32-8.63-8.5-8.62-8.5-21.37v-230H140v140q0 12.75-8.68 21.37-8.67 8.63-21.5 8.63-12.82 0-21.32-8.63Q80-587.25 80-600Zm60 440q-24 0-42-18t-18-42v-140q0-12.75 8.68-21.38 8.67-8.62 21.5-8.62 12.82 0 21.32 8.62 8.5 8.63 8.5 21.38v140h230q12.75 0 21.38 8.68 8.62 8.67 8.62 21.5 0 12.82-8.62 21.32-8.63 8.5-21.38 8.5H140Zm140-130q-9 0-16-4t-12-12l-71-144h-71q-12.75 0-21.37-8.68-8.63-8.67-8.63-21.5 0-12.82 8.63-21.32Q97.25-510 110-510h90q8.17 0 15.23 4.64 7.06 4.63 10.77 12.36l54 106 133-266q4-8 11.38-11.5 7.38-3.5 15.5-3.5 8.12 0 15.62 3.5T467-653l87 176q-15.93 1.87-29.97 8.44Q510-462 497-452l-57-120-134 266q-3.61 8-10.83 12-7.23 4-15.17 4ZM510-40q-20.83 0-35.42-14.58Q460-69.17 460-90v-134q0-5 1-10.5t3-10.5l48-129q7.8-20.35 25.57-33.17Q555.33-420 577-420h83v-50q0-12.75 8.68-21.38 8.67-8.62 21.5-8.62 12.82 0 21.32 8.62 8.5 8.63 8.5 21.38v50h82q21.67 0 39.43 12.83Q859.2-394.35 867-374l49 129q2 5 3 10.5t1 10.5v134q0 20.83-15 35.42Q890-40 870-40h-80q-20.83 0-35.42-14.58Q740-69.17 740-90v-20q0-12.75 8.68-21.38 8.67-8.62 21.5-8.62 12.82 0 21.32 8.62 8.5 8.63 8.5 21.38v10h60v-124l-51-136h-89v52l40 41q8 9 8.5 21t-8.5 21q-9 9-21 9t-21-9l-28-28-29 29q-9 9-21.5 8.5T618-225q-9-9-8.5-21t9.5-21l41-41v-52h-90l-50 136v124h60v-10q0-12.75 8.68-21.38 8.67-8.62 21.5-8.62 12.82 0 21.32 8.62 8.5 8.63 8.5 21.38v20q0 20.83-15 35.42Q610-40 590-40h-80Zm180-190Zm-71-37 41-41v-52 52l-41 41Zm141 0-40-41v-52 52l40 41Z",
"desc": "Tests that look for lung cancer early, often before symptoms.",
"intro": "Specialised tests that find lung cancer early, often before symptoms appear, which improves treatment outcomes.",
"keys": "smoking smoker nodule ct scan tumour",
"docs": [
"senthi",
"bhagwat",
"aminazad",
"behzadigohar",
"cheung",
"foo",
"makki"
],
"alt": {
"aminazad": {
"clinic": "Lung Care Centre (LCSP)",
"web": "lungcare.au"
}
}
},
{
"id": "neurology",
"name": "Neurology",
"d": "M385-120q-51 0-86.5-38T258-244q-59-5-98.5-49.5T120-402q0-22 5.5-42.5T142-484q-11-18-16.5-38t-5.5-43q0-60 41.5-103t98.5-50q2-51 38.5-86.5T386-840q29 0 51.5 10.5T480-799q20-20 42-30.5t51-10.5q50 0 86 35.5t39 86.5q58 5 100 48.5T840-565q0 23-6 43.5T817-483q11 20 17 42t6 43q0 64-39.5 106.5T702-244q-5 48-41 86t-86 38q-30 0-52-10t-43-30q-21 20-43 30t-52 10Zm125-600v480q0 25 19.5 42.5T576-180q26 0 45-23t21-47q-23-8-43-21.5T565-305q-8-11-6-22.5t13-19.5q11-8 22.5-6t19.5 13q13 18 32 27.5t42 9.5q38 0 65-26t27-69q0-9-2-18.5t-4-19.5q-18 13-39.5 19.5T690-410q-13 0-21.5-8.5T660-440q0-13 8.5-21.5T690-470q38 0 64-28t26-67q0-38-28-65t-64-29q-10 24-28.5 42.5T617-589q-12 5-23-.5T579-607q-4-12 1-23.5t17-15.5q18-6 29.5-24t11.5-41q0-29-19-49t-45-20q-26 0-45 17.5T510-720Zm-60 480v-480q0-25-18.5-42.5T386-780q-26 0-45.5 20T321-711q0 23 11 40.5t29 23.5q12 4 17.5 15.5T380-609q-5 12-16.5 18t-23.5 1q-24-8-42-26.5T270-659q-35 3-62.5 29.5T180-565q0 39 26 67t64 28q13 0 21.5 8.5T300-440q0 13-8.5 21.5T270-410q-23 0-44.5-7T186-436q-3 8-4.5 17t-1.5 18q0 43 26.5 70.5T271-303q22 0 41.5-10t32.5-27q8-10 20-12.5t22 5.5q10 8 12.5 20t-5.5 22q-14 20-33.5 33.5T318-250q2 24 21 47t46 23q27 0 46-17.5t19-42.5Zm30-240Z",
"desc": "Disorders of the brain, spinal cord, nerves and muscles.",
"intro": "Diagnoses and treats disorders of the nervous system, including the brain, spinal cord, nerves and muscles.",
"keys": "head headache dizzy dizziness stroke parkinson balance memory migraine tremor epilepsy vertigo dystonia spasticity neuropathy botox",
"docs": [
"mcmodie"
]
},
{
"id": "urology",
"name": "Urology",
"d": "M430-120v50q0 12.75-8.68 21.37-8.67 8.63-21.5 8.63-12.82 0-21.32-8.63Q370-57.25 370-70v-50h-14q-22 0-38.5-14T297-170l-20-120q-5-28 13.35-49 18.36-21 46.65-21h14l19-52q-11 6-24 9t-26 3q-99 0-169.5-66.5T80-630v-60q0-97 70.5-163.5T320-920q45.83 0 77.92 32.12 32.08 32.12 32.08 78T397.92-732q-32.09 32-77.92 32h-40q-12 0-21-8.68-9-8.67-9-21.5 0-12.82 8.63-21.32 8.62-8.5 21.37-8.5h40q21.25 0 35.63-14.32Q370-788.65 370-809.82q0-21.18-14.37-35.68Q341.25-860 320-860q-74.25 0-127.12 49Q140-762 140-690v60q0 72 52.88 121 52.87 49 127.12 49 21.25 0 35.63-14.32Q370-488.65 370-509.82q0-21.18-14.37-35.68Q341.25-560 320-560h-40q-12 0-21-8.68-9-8.67-9-21.5 0-12.82 8.63-21.32 8.62-8.5 21.37-8.5h40q45.83 0 77.92 32.08Q430-555.83 430-510v150h100v-150q0-45.83 32.08-77.92Q594.17-620 640-620h40q12.75 0 21.38 8.68 8.62 8.67 8.62 21.5 0 12.82-8.62 21.32-8.63 8.5-21.38 8.5h-40q-21.25 0-35.62 14.32Q590-531.35 590-510.18q0 21.18 14.38 35.68Q618.75-460 640-460q74.25 0 127.13-49Q820-558 820-630v-60q0-72-52.87-121-52.88-49-127.13-49-21.25 0-35.62 14.32Q590-831.35 590-810.18q0 21.18 14.38 35.68Q618.75-760 640-760h40q12.75 0 21.38 8.68 8.62 8.67 8.62 21.5 0 12.82-8.62 21.32-8.63 8.5-21.38 8.5h-40q-45.83 0-77.92-32.12-32.08-32.12-32.08-78T562.08-888q32.09-32 77.92-32 99 0 169.5 66.5T880-690v60q0 97-70.5 163.5T640-400q-13 0-25.5-3t-24.5-9v52h33q28.29 0 46.65 21Q688-318 683-290l-20 120q-4 22-20.5 36T604-120h-14v50q0 12.75-8.68 21.37-8.67 8.63-21.5 8.63-12.82 0-21.32-8.63Q530-57.25 530-70v-50H430Zm-94-180 20 120h248l20-120H336Zm0 0 20 120-20-120Z",
"desc": "The urinary tract in men and women, and the male reproductive system.",
"intro": "Treats conditions of the urinary tract in both men and women, and of the male reproductive system.",
"keys": "kidney stones bladder prostate psa urine blood wee",
"docs": [
"zargar"
]
},
{
"id": "gastro",
"name": "Gastroenterology",
"d": "M120-320q0-45.83 32.08-77.92Q184.17-430 230-430h80q75 0 102.5-33t27.5-77q0-32-17.25-51T380-610q-24.75 0-42.37-17.63Q320-645.25 320-670v-180q0-12.75 8.68-21.38 8.67-8.62 21.5-8.62 12.82 0 21.32 8.62 8.5 8.63 8.5 21.38v180q50 0 85 36.5t35 93.5q0 69-45 119.5T310-370h-80q-21.25 0-35.62 14.37Q180-341.25 180-320v210q0 12.75-8.68 21.37-8.67 8.63-21.5 8.63-12.82 0-21.32-8.63Q120-97.25 120-110v-210Zm180 160q0-45.83 32.08-77.92Q364.17-270 410-270h160q88 0 149-61t61-149v-40q0-88-66-149t-154-61q-24.75 0-42.37-17.63Q500-765.25 500-790v-60q0-12.75 8.68-21.38 8.67-8.62 21.5-8.62 12.82 0 21.32 8.62 8.5 8.63 8.5 21.38v60q112 0 196 79t84 191v40q0 112-79 191t-191 79H410q-21.25 0-35.62 14.37Q360-181.25 360-160v50q0 12.75-8.68 21.37-8.67 8.63-21.5 8.63-12.82 0-21.32-8.63Q300-97.25 300-110v-50ZM180-80v-240q0-21.25 14.38-35.63Q208.75-370 230-370h80q100 0 145-50.5T500-540q0-57-34.5-93.5T380-670v-210 210q51 0 85.5 36.5T500-540q0 69-45 119.5T310-370h-80q-21.25 0-35.62 14.37Q180-341.25 180-320v240Z",
"desc": "The digestive system, including the stomach, intestines, liver and pancreas.",
"intro": "Treats disorders of the digestive system, including the oesophagus, stomach, intestines, liver and pancreas.",
"keys": "gut bowel belly tummy heartburn reflux gord coeliac ibs ibd crohn colitis hepatitis gastroscopy colonoscopy",
"docs": [
"kashkooli"
]
},
{
"id": "oncology",
"name": "Oncology",
"d": "M120-320q0-45.83 32.08-77.92Q184.17-430 230-430h80q75 0 102.5-33t27.5-77q0-32-17.25-51T380-610q-24.75 0-42.37-17.63Q320-645.25 320-670v-180q0-12.75 8.68-21.38 8.67-8.62 21.5-8.62 12.82 0 21.32 8.62 8.5 8.63 8.5 21.38v180h-1 1q50 0 85 36.5t35 93.5q0 69-45 119.5T310-370h-80q-21.25 0-35.62 14.37Q180-341.25 180-320v210q0 12.75-8.68 21.37-8.67 8.63-21.5 8.63-12.82 0-21.32-8.63Q120-97.25 120-110v-210Zm260-350v-210 210h-1 1q50 0 85 36.5t35 93.5q0 69-45 119.5T310-370h-80q-21.25 0-35.62 14.37Q180-341.25 180-320v240-240q0-21.25 14.38-35.63Q208.75-370 230-370h80q100 0 145-50.5T500-540q0-57-35-93.5T380-670h-1 1Zm460 225q-14-11-28.6-21.02Q796.79-476.03 780-483v-37q0-88-66-149t-154-61q-24.75 0-42.37-17.63Q500-765.25 500-790v-60q0-12.75 8.68-21.38 8.67-8.62 21.5-8.62 12.82 0 21.32 8.62 8.5 8.63 8.5 21.38v60q112 0 196 79t84 191v75ZM360-160v50q0 12.75-8.68 21.37-8.67 8.63-21.5 8.63-12.82 0-21.32-8.63Q300-97.25 300-110v-50q0-45.83 32.08-77.92Q364.17-270 410-270h50q0 16 2 30.92 2 14.91 6 29.08h-58q-21.25 0-35.62 14.37Q360-181.25 360-160Zm394-47q26-26 26-64t-26-64q-26-26-64-26t-64 26q-26 26-26 64t26 64q26 26 64 26t64-26Zm-64 86q-63 0-106.5-43.5T540-271q0-63 43.5-106.5T690-421q63 0 106.5 43.5T840-271q0 24.08-7 45.54T813-186l78 78q9 9 9 21t-9 21q-9 9-21 9t-21-9l-78-78q-17 11-37.32 17-20.31 6-43.68 6Z",
"desc": "Diagnosis, treatment and prevention of cancer.",
"intro": "The branch of medicine that diagnoses, treats and helps prevent cancer.",
"keys": "tumour chemo chemotherapy radiotherapy breast bowel lung prostate",
"docs": [
"senthi",
"behzadigohar"
]
},
{
"id": "gynaecology",
"name": "Gynaecology",
"d": "M328-232.21q0-21.79 6.02-42.56Q340.04-295.54 353-314q8-13 13-26.78 5-13.78 5-29.22 0-17.09-6-32.05Q359-417 351-432q-8-18-14.5-37.02Q330-488.03 330-508v-162q0-29.17-18.5-49.58Q293-740 265-740q-26 0-44.5 16.5T200-683q34.87 13.08 57.44 43.77Q280-608.54 280-570.31 280-520 245-485t-85 35q-50 0-85-35t-35-85q0-45 28.5-78t71.5-40q4-48 39.94-80 35.93-32 85.06-32 7.67 0 15.33 1 7.67 1 14.4 3 42.27-25 89.06-34.5 46.78-9.5 95.98-9.5 48.23 0 95.23 9.5 47 9.5 89.27 34.5 6.73-2 14.4-3 7.66-1 15.33-1 49 0 85 31.5t40 79.5q43 7 72 40.5t29 78.5q0 50-35 85t-85 35q-50 0-85-35t-35-85q0-39 22-69.5t57-43.5q-2-25-20.67-41-18.66-16-44.33-16-27.12 0-45.56 20.42Q630-699.17 630-670v162q0 19.95-7 38.95-7 19-16 37.05-7 14.97-12.5 29.94-5.5 14.98-5.5 32.09 0 14.97 4.5 29.47Q598-326 606-314q13 18 19.5 39.21 6.5 21.2 6.5 42.88 0 17.91-4.24 34.89Q623.53-180.04 616-164l-18 35q-6 15-23.5 18l-17.5 3q-10-10-14.5-23t1.5-25l17-35q5-10 8-20.13 3-10.12 3-21.37 0-13.5-4-25.5t-12-23q-14-20-20.5-42.25t-6.5-45.43q0-21.32 6.5-40.82T552-448q7-14 12.5-29.15Q570-492.29 570-508v-162.41q0-25.64 9-48.62Q588-742 604-759q-29-11-60.46-16-31.47-5-63.5-5-32.04 0-63.54 5T356-759q16 17 25 39.97 9 22.98 9 48.62V-508q0 16 5 31t13 29q9 19 16 38.5t7 40.58q0 22.92-7.24 45.38Q416.52-301.07 403-281q-8 11-11.5 23.25t-3.5 25.61q0 11.14 2.5 21.14t7.5 20l17 35q5 11 1 23t-15 17q-11 5-22.5 1.5T361-129l-18-35q-7.94-16.11-11.47-33.16-3.53-17.05-3.53-35.05ZM202.5-527.5Q220-545 220-570t-17.5-42.5Q185-630 160-630t-42.5 17.5Q100-595 100-570t17.5 42.5Q135-510 160-510t42.5-17.5Zm640 0Q860-545 860-570t-17.5-42.5Q825-630 800-630t-42.5 17.5Q740-595 740-570t17.5 42.5Q775-510 800-510t42.5-17.5ZM800-570Zm-640 0Z",
"desc": "The health of the female reproductive system.",
"intro": "Looks after the health of the female reproductive system, including the uterus, ovaries and vagina.",
"keys": "gynecology obstetrics obstetrician pregnancy pregnant women baby birth period farsi persian",
"docs": [
"tourani"
]
},
{
"id": "cpap",
"name": "CPAP Clinic",
"d": "M500-660h200v-120H500v120ZM202.5-277.5Q220-295 220-320t-17.5-42.5Q185-380 160-380t-42.5 17.5Q100-345 100-320t17.5 42.5Q135-260 160-260t42.5-17.5ZM480-130q-73.49 0-139.25-22.5Q275-175 221-217q-14 8-29 12.5t-32 4.5q-50 0-85-35t-35-85q0-25.56 10.5-47.78Q61-390 78-407q-6-17-11.13-34.03Q61.73-458.07 58-476q-2-12 5-22t19.97-12q12.96-2 22.5 6 9.53 8 11.53 21 2 11.65 5.5 23.82Q126-447 130-436q7-2 14.39-3 7.4-1 15.61-1 50 0 85 35t35 85q0 16.87-4 31.94Q272-273 264-259q40 29 86.85 46.06Q397.7-195.88 450-191v-209q0-21.25-14.37-35.63Q421.25-450 400-450q-63 0-106.5-43.5T250-600q0-63 43.5-106.5T400-750h40v-30q0-24.75 17.63-42.38Q475.25-840 500-840h200q24.75 0 42.38 17.62Q760-804.75 760-780v30h40q12.75 0 21.38 8.68 8.62 8.67 8.62 21.5 0 12.82-8.62 21.32-8.63 8.5-21.38 8.5h-40v30q0 24.75-17.62 42.37Q724.75-600 700-600H500q-24.75 0-42.37-17.63Q440-635.25 440-660v-30h-40q-38 0-64 26t-26 64q0 38 26 64t64 26q45.83 0 77.92 32.08Q510-445.83 510-400v209q96-8 173.5-60T805-384l-23-11q-6-3-9.5-7.5t-5-9.5q-1.5-5-1.5-11t3-12q3-6 7.38-9.57 4.39-3.57 9.5-5Q791-451 797-451q6 0 12 3l20 10q3.67-11 7.33-22 3.67-11 5.67-22 3.05-13 12.57-21.5 9.53-8.5 22.48-6.5Q890-508 897-498t5 22q-4 17-8.5 33T883-411l15 7q5.78 3 9.39 7.5 3.61 4.5 5.11 9.5 1.5 5 1.5 11t-3 12q-3 6-7.38 9.33-4.39 3.34-9.5 5Q889-348 883-348q-6 0-12-3l-12-6q-55 102-156.06 164.5Q601.87-130 480-130Zm20-530v-120 120ZM160-320Z",
"desc": "Services for people using CPAP therapy, mainly for sleep apnoea.",
"intro": "Services for people who use CPAP (continuous positive airway pressure) therapy, mainly to manage sleep apnoea.",
"keys": "mask machine snoring apnea",
"docs": [
"aminazad",
"cheung",
"foo",
"makki"
],
"own": true
},
{
"id": "lung-function",
"name": "Lung Function Testing",
"d": "M743-631q-26 26-58 38.5T619-580q-34 0-66-12.5T495-631l-75-75q-17-17-37.5-25t-42.5-8q-22 0-42.5 8T260-706l-47 47q-9 9-21 8.5t-21-9.5q-9-9-9-21.5t9-21.5l46-46q26-26 58-38.5t65-12.5q33 0 64.5 12.5T462-749l75 75q17 17 37.5 25.5T618-640q23 0 44-8.5t38-25.5l47-47q9-9 21.5-9t21.5 9q9 9 9 21.5t-9 21.5l-47 47Zm0 210q-26 26-58 38.5T619-370q-34 0-66-12.5T495-421l-75-75q-17-17-37.5-25t-42.5-8q-22 0-42.5 8T260-496l-47 47q-9 9-21 9t-21-9q-9-9-9.5-21.5T170-492l47-47q26-26 58-38.5t65-12.5q33 0 64.5 12.5T462-539l75 75q17 17 38 25.5t44 8.5q23 0 43.5-8.5T700-464l47-47q9-9 21.5-9t21.5 9q9 9 9 21.5t-9 21.5l-47 47Zm-1 210q-26 26-57.5 38.5T619-160q-34 0-66-12.5T495-211l-76-75q-17-17-37.5-25t-42.5-8q-22 0-42.5 8T259-286l-47 47q-9 9-21 9t-21-9q-9-9-8.5-21t8.5-21l47-48q26-26 57.5-38.5T339-380q33 0 65 12.5t58 38.5l75 75q17 17 38 25.5t44 8.5q23 0 43.5-8.5T700-254l47-47q9-9 21-8.5t21 9.5q9 9 9 21t-9 21l-47 47Z",
"desc": "Tests that measure how well your lungs work.",
"intro": "A series of tests that measure how well your lungs work: how much air you can breathe in and out, and how efficiently they pass oxygen to your blood.",
"keys": "spirometry breathing asthma",
"docs": [
"aminazad",
"cheung",
"foo",
"makki"
],
"own": true
},
{
"id": "sleep-study",
"name": "Sleep Study",
"d": "M856-617q-13 0-21.5-8.5T824-647q-5-33-19-62.5T768-762l-40 66q-9 16-20 35t-24 32q-12 12-28.5 12T627-629q-12-12-11.5-28t12.5-28q13-13 31.5-24.5T694-730l67-39q-24-23-54.5-38T641-826q-11-2-18-10.5t-7-20.5q0-12 8-21.5t20-7.5q94 10 161 75t79 159q2 14-6 24.5T856-617ZM483-80q-84 0-157.5-32t-128-86.5Q143-253 111-326.5T79-484q0-129 74.5-234T351-865q11-4 21.5-2t18.5 8q6 5 9.5 15t2.5 24q-3 85 27 161.5T520-522q60 60 137 90.5T819-404q14-1 23.5 2.5T858-391q6 8 8 18t-2 21q-42 122-146.5 197T483-80Zm0-60q100 0 182-57t132-145q-90-8-173-41.5T477-480q-63-63-96-145.5T340-797q-88 48-144.5 130.5T139-484q0 143 100.5 243.5T483-140Zm-6-340Z",
"desc": "Monitors your body during sleep to diagnose sleep disorders.",
"intro": "Also called polysomnography. A full test that monitors your body during sleep, to diagnose disorders such as sleep apnoea, restless legs syndrome and narcolepsy.",
"keys": "snoring apnea insomnia tired",
"docs": [
"aminazad",
"cheung",
"foo",
"makki"
],
"own": true
},
{
"id": "cardiothoracic",
"name": "Cardiothoracic Surgeon",
"d": "M480-735q42-54 89-79.5T670-840q89 0 149.5 60.5T880-629q0 8 .5 15t-.5 15q0 13-9.5 21.5T848-569q-13 0-22-9.5t-9-22.5q1-7 2-13.5t1-14.5q0-66-42-108.5T670-780q-48 0-88.5 27.5T513-677q-5 10-14.5 14.5T479-658q-10 0-19-5t-14-15q-27-48-68-75t-88-27q-66 0-108 42.5T140-629q0 8 1 14.5t2 13.5q0 13-9 22.5t-22 9.5q-13 0-22.5-8.5T80-599q-1-8-.5-15t.5-15q0-90 60.5-150.5T290-840q57 0 105.5 27t84.5 78Zm0 607q-11 0-21.5-3.5T440-143q-64-59-114.5-107.5T236-341q-10-11-8-22t10-19q8-8 19.5-9t20.5 9q38 40 87.5 88T480-186q65-60 114-108t87-88q9-10 20.5-8.5T721-381q8 8 10 19.5t-8 22.5q-38 42-89 89.5T520-143q-8 8-18.5 11.5T480-128Zm-38-202q9 0 16-5.5t10-14.5l61-181 46 68q5 6 11 9.5t14 3.5h280q13 0 21.5-8.5T910-480q0-13-8.5-21.5T880-510H617l-72-106q-5-7-12-10t-15-3q-9 0-16.5 5.5T491-609l-60 181-47-69q-5-6-10.5-9.5T360-510H80q-13 0-21.5 8.5T50-480q0 13 8.5 21.5T80-450h262l72 107q5 7 12.5 10t15.5 3Zm38-153Z",
"desc": "Operations on the heart, lungs and other chest organs.",
"intro": "Operates on the heart, lungs and other organs in the chest. Treats conditions such as heart disease, lung cancer and congenital defects, often with advanced surgical techniques.",
"keys": "valve surgery thoracic",
"docs": [
"chen",
"bhagwat"
]
},
{
"id": "general-surgery",
"name": "General Surgeon",
"d": "M850-120H477q-15 0-22.5-9.5T447-150q0-11 7.5-20.5T477-180h373q13 0 21.5 8.5T880-150q0 13-8.5 21.5T850-120ZM517-367q-9 9-21 9t-21-9L367-475q-9-9-9-21t9-21l308-308q7-7 15-10t17-3q9 0 16.5 3t14.5 10l87 87q7 7 10 14.5t3 16.5q0 9-3 17t-10 15L517-367Zm-21-64 276-276-65-65-276 276 65 65ZM390-188q-32 32-74.5 50T227-120h-24q-35 0-67-10t-61-29q-8-5-12-13.5T59-190q0-8 3.5-16t9.5-14l212-211q9-9 21-9t21 9l83 83q14 14 22 32t8 38q0 20-8 38.5T409-207l-19 19Zm-187 8h24q34 0 65.5-13t55.5-37l20-20q12-12 10.5-28.5T365-307l-60-60-176 175q18 6 36.5 9t37.5 3Zm569-527-65-65 65 65ZM305-367Z",
"desc": "Surgery on the abdomen, digestive system and soft tissues.",
"intro": "Performs surgery to diagnose and treat a wide range of conditions of the abdomen, digestive system and soft tissues, as well as emergency injuries.",
"keys": "operation hernia hiatus obesity weight loss bariatric lump surgery",
"docs": [
"balasubramaniam"
]
},
{
"id": "endocrinology",
"name": "Endocrinology",
"d": "M432.5-277.5Q450-295 450-320q0-50-32.5-97T330-497v177q0 25 17.5 42.5T390-260q25 0 42.5-17.5Zm180 0Q630-295 630-320v-177q-55 33-87.5 80T510-320q0 25 17.5 42.5T570-260q25 0 42.5-17.5ZM160-326v-447q-15-17-28-36.5T108-849q-5-10 0-20.5t16-15.5q11-5 23-.5t18 15.5q48 87 131.5 136.5T480-684q100 0 182.5-48.5T793-866q7-12 19-18t24-1q11 5 15.5 17t-1.5 23q-11 20-23.5 37.5T800-773v447q0 38 18 70t49 52q10 7 13.5 18.5T880-163q-4 11-14 16t-20 0q-48-27-77-74.5T740-326v-389q-55 44-121.5 67.5T480-624q-72 0-138.5-23.5T220-715v389q0 57-29.5 104.5T113-147q-10 5-20 0t-14-16q-4-11 0-22.5T93-204q31-20 49-52t18-70Zm230 126q-50 0-85-35t-35-85v-222q0-11 8.5-18t19.5-4l26 6q51 13 91.5 44.5T480-437q24-45 64.5-76.5T636-558l26-6q11-3 19.5 4t8.5 18v222q0 50-35 85t-85 35q-27 0-50-11t-40-30q-17 19-40 30t-50 11Zm180-120Zm-180 0Z",
"desc": "Disorders of the hormones and endocrine glands.",
"intro": "Diagnoses and treats disorders of the hormones and endocrine glands, such as diabetes, thyroid disorders, hormonal imbalances, osteoporosis and metabolic diseases.",
"keys": "sugar obesity weight pcos polycystic ovary diabetic",
"docs": [
"shorakae"
]
},
{
"id": "skin-cancer",
"name": "Skin Cancer Screening",
"d": "M110-120q-12.75 0-21.37-8.63Q80-137.25 80-150v-350q0-24.75 17.63-42.38Q115.25-560 140-560h190q5.88 0 11.4 2.29 5.51 2.3 9.56 6.5 4.04 4.21 6.54 9.75 2.5 5.55 2.5 11.46v50q0 50 35 85t85 35q50 0 85-35t35-85v-50q0-5.88 2.29-11.4 2.3-5.51 6.5-9.56 4.21-4.04 9.75-6.54 5.55-2.5 11.46-2.5h190q24.75 0 42.38 17.62Q880-524.75 880-500v350q0 12.75-8.62 21.37Q862.75-120 850-120H110Zm30-60h680v-320H660v20q0 74.7-52.71 127.35Q554.58-300 479.79-300 405-300 352.5-352.65T300-480v-20H140v320Zm339.82-280q-12.82 0-21.32-8.63-8.5-8.62-8.5-21.37 0-107 24.5-210T580-872q10-8 21.91-6.97 11.9 1.03 20.09 9.97 8 10 7.5 22T619-827q-72 60-90.5 151.31Q510-584.39 510-490q0 12.75-8.68 21.37-8.67 8.63-21.5 8.63ZM251.5-348.5Q260-357 260-370t-8.5-21.5Q243-400 230-400t-21.5 8.5Q200-383 200-370t8.5 21.5Q217-340 230-340t21.5-8.5Zm40 100Q300-257 300-270t-8.5-21.5Q283-300 270-300t-21.5 8.5Q240-283 240-270t8.5 21.5Q257-240 270-240t21.5-8.5Zm460-100Q760-357 760-370t-8.5-21.5Q743-400 730-400t-21.5 8.5Q700-383 700-370t8.5 21.5Q717-340 730-340t21.5-8.5ZM140-180h680-680Z",
"desc": "Screening for skin cancer, and treatment if it is found.",
"intro": "Screening for skin cancer and treatment if it is found, including minor surgical procedures.",
"keys": "mole melanoma spot lump skin check gp farsi persian french",
"docs": [
"radfar"
]
},
{
"id": "derma",
"name": "Derma Cosmetika",
"d": "M452-84q-69-12-136-47.5t-119.5-95Q144-286 112-370T80-565v-10q0-11 8.5-19.5T108-603h10q53 0 113 20.5T337-530q8-79 40-163.5T455-845q10-14 25-14t25 14q46 67 78 151.5T623-530q46-30 106-51.5T842-603h10q11 0 19.5 8.5T880-575v10q0 111-32 195t-84.5 143.5Q711-167 644-131.5T508-84q-11 2-28 2t-28-2Zm36-57q-11-185-108.5-281T141-542q-2 0 0 0 13 191 113 286.5T488-141q1 1-.5.5t.5-.5Zm-93-351q23 20 46.5 50t37.5 56q14-26 38.5-56t47.5-50q5-67-20.5-138T480-775q-1-1 0 0-40 75-65 145t-20 138Zm118 170q12 38 21 76.5t14 87.5q47-17 93-45.5t83.5-74.5q37.5-46 63-111T819-542q0-2 0 0-106 17-187 75.5T513-322Z",
"desc": "Professional skincare and cosmetic treatments.",
"intro": "Professional skincare and cosmetic treatments to improve skin health, restore radiance and support skin over the long term. Services cover skin rejuvenation, hydration, cleansing, anti-ageing and a range of skin concerns, with quality dermocosmetic products and a personalised approach.",
"keys": "face beauty dermatology wrinkles",
"docs": []
},
{
"id": "chiro",
"name": "Explore Health Chiro",
"d": "M480-72q-88 0-150.5-20.5T264-115q-11-5-17.5-15t-6.5-22v-50h-50q-13 0-21.5-8.5T160-232v-60q0-13 8.5-21.5T190-322h50v-100h-50q-13 0-21.5-8.5T160-452v-60q0-13 8.5-21.5T190-542h50v-100h-50q-13 0-21.5-8.5T160-672v-60q0-13 8.5-21.5T190-762h50v-70q0-22 18-33t38-3q1 0 55 18t129 18q75 0 129-18t55-18q20-8 38 3t18 33v70h50q13 0 21.5 8.5T800-732v60q0 13-8.5 21.5T770-642h-50v100h50q13 0 21.5 8.5T800-512v60q0 13-8.5 21.5T770-422h-50v100h50q13 0 21.5 8.5T800-292v60q0 13-8.5 21.5T770-202h-50v50q0 12-6.5 22T696-115q-3 2-65.5 22.5T480-72Zm0-527q56 0 103.5-9.5T660-628v-175q-38 11-86 21t-94 10q-46 0-94-10t-86-21v175q29 10 77 19.5t103 9.5Zm103.5 224q47.5-10 76.5-20v-170q-35 9-80.5 17.5T480-539q-54 0-99.5-8T300-565v170q29 10 76.5 20T480-365q56 0 103.5-10ZM480-132q54 0 102.5-11.5T660-165v-166q-35 10-81 18t-99 8q-53 0-99-8t-81-18v166q29 10 78 21.5T480-132Z",
"desc": "Chiropractic care for spinal health, posture and joint mobility.",
"intro": "Professional chiropractic care to improve spinal health, posture, joint mobility and overall wellbeing. Individualised treatment helps manage back and neck pain, muscle tension, joint discomfort and restricted movement, with a focus on long-term musculoskeletal health and an active lifestyle.",
"keys": "spine chiropractor",
"docs": []
}
];
const MAPS = 'https://www.google.com/maps/search/?api=1&query=';
const SOFT = ['a', 'an', 'and', 'the', 'my', 'of', 'in', 'for', 'with', 'dr', 'doctor', 'doctors', 'specialist', 'specialists', 'pain', 'problem', 'problems', 'near'];
const distance = (a, b) => {
  let row = [...Array(b.length + 1).keys()];
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    row = next;
  }
  return row[b.length];
};
const fieldsOf = (d) => [[100, d.name], [60, d.role], [50, d.focus.join(' ') + ' ' + d.helps], [30, d.keys], [20, d.place + ' ' + d.clinic]];
const textOf = (s) => s.name + ' ' + s.desc + ' ' + s.intro + ' ' + s.keys;
const VOCAB_ALL = (SERVICES.map(textOf).join(' ') + ' ' + Object.values(DOCTORS).map((d) => fieldsOf(d).map((f) => f[1]).join(' ')).join(' ')).toLowerCase().split(/[^a-z0-9]+/);
const VOCAB = [...new Set(VOCAB_ALL.filter((w) => w.length > 3))];
const WORDS = new Set(VOCAB_ALL);
const pat = (w) => w + (WORDS.has(w) || WORDS.has(w + 's') ? '(?:s|es)?\\b' : '[a-z0-9]*');
const starts = (text, w) => new RegExp('\\b' + pat(w), 'i').test(text);
class Component extends DCLogic {
  match(words) {
    const all = (text) => words.length > 0 && words.every((w) => starts(text, w));
    const services = SERVICES.filter((s) => all(textOf(s))).map((s) => ({ s, rank: all(s.name) ? 0 : 1 })).sort((a, b) => a.rank - b.rank);
    const named = services.filter((x) => x.rank === 0).map((x) => x.s);
    const order = [...new Set(SERVICES.flatMap((s) => s.docs))];
    const docs = order.map((id) => {
      const f = fieldsOf(DOCTORS[id]);
      const hit = f.find(([, t]) => all(t)) || (all(f.map((x) => x[1]).join(' ')) ? [10] : null);
      const via = named.find((s) => s.docs.includes(id));
      const home = via || services.map((x) => x.s).find((s) => s.docs.includes(id)) || SERVICES.find((s) => s.docs.includes(id));
      return { id, service: home.id, score: hit ? hit[0] : via ? 15 : 0 };
    }).filter((d) => d.score).sort((a, b) => b.score - a.score);
    if (!docs.length) for (const { s } of services) for (const id of s.docs) if (!docs.some((d) => d.id === id)) docs.push({ id, service: s.id, score: 5 });
    return { docs, services: services.map((x) => x.s), words, fixed: '' };
  }
  search(q) {
    const ok = (r) => r.docs.length || r.services.length;
    const words = q.replace(/[^a-z0-9 ]+/g, ' ').split(/\s+/).filter(Boolean).map((w) => w.length > 3 && w.endsWith('s') ? w.slice(0, -1) : w);
    let r = this.match(words);
    if (ok(r)) return r;
    const core = words.filter((w) => !SOFT.includes(w));
    r = this.match(core);
    if (ok(r) || !core.length) return r;
    const fixed = core.map((w) => {
      if (w.length < 4 || VOCAB.some((v) => v.startsWith(w))) return w;
      const near = VOCAB.filter((v) => v[0] === w[0]).map((v) => [distance(w, v), v]).sort((a, b) => a[0] - b[0])[0];
      return near && near[0] <= (w.length < 6 ? 1 : 2) ? near[1] : w;
    });
    r = this.match(fixed);
    if (ok(r)) return { ...r, fixed: fixed.join(' ') };
    for (const w of fixed) { r = this.match([w]); if (ok(r)) return { ...r, fixed: w }; }
    return r;
  }
  state = { view: '', service: '', doctor: '', q: null, dir: '', trail: [], menu: false };
  componentDidMount() {
    this.outside = (e) => {
      if (!this.state.menu) return;
      if (e.type === 'keydown') { if (e.key === 'Escape') { this.setState({ menu: false }); const b = document.getElementById('services-button'); if (b) b.focus(); } return; }
      if (e.target.closest && !e.target.closest('.top')) this.setState({ menu: false });
    };
    document.addEventListener('keydown', this.outside);
    document.addEventListener('focusin', this.outside);
  }
  componentWillUnmount() {
    document.removeEventListener('keydown', this.outside);
    document.removeEventListener('focusin', this.outside);
  }
  at() {
    const st = this.state;
    return { view: st.view || this.props.start || 'home', service: st.service || this.props.service || 'respiratory', doctor: st.doctor || this.props.doctor || 'kashkooli' };
  }
  go(next, e, dir = 'push') {
    if (e && e.preventDefault) e.preventDefault();
    const field = document.getElementById('q');
    if (field && field === document.activeElement) field.blur();
    const here = { ...this.at(), y: window.scrollY };
    this.setState((st) => ({ ...next, dir, menu: false, trail: dir === 'push' ? [...st.trail, here] : [] }));
    setTimeout(() => window.scrollTo(0, 0), 0);
  }
  parent(searching) {
    const t = this.state.trail;
    if (t.length) return t[t.length - 1];
    return this.at().view === 'profile' && !searching ? { view: 'service', y: 0 } : { view: searching ? 'search' : 'home', y: 0 };
  }
  back(searching) {
    const { y, ...to } = this.parent(searching);
    this.setState((st) => ({ ...to, dir: 'pop', trail: st.trail.slice(0, -1) }));
    setTimeout(() => window.scrollTo(0, y), 0);
  }
  renderVals() {
    const st = this.state;
    const { view, service: sid, doctor: did } = this.at();
    const doc = (id, service) => {
      const s = SERVICES.find((x) => x.id === service);
      const d = { ...DOCTORS[id], ...((s.alt || {})[id] || {}) };
      return { ...d, id, call: 'tel:' + d.tel.replace(/ /g, ''), callAria: 'Call ' + d.name + ' on ' + d.tel, aria: 'View profile of ' + d.name, mailAria: 'Email ' + d.name + ' at ' + d.email,
        open: () => this.go({ view: 'profile', doctor: id, service }) };
    };
    const plural = (n) => n === 1 ? '1 specialist' : n + ' specialists';
    const find = this.props.find;
    const typed = st.q === null ? (find && find !== 'none' ? find : '') : st.q;
    const q = typed.trim().toLowerCase();
    const searching = q.length > 1;
    const found = searching ? this.search(q) : { docs: [], services: [], words: [], fixed: '' };
    const bits = (t) => {
      if (!found.words.length) return [{ t, c: '' }];
      const re = new RegExp('(\\b(?:' + found.words.map(pat).join('|') + '))', 'ig');
      return t.split(re).map((x, i) => ({ t: x, c: i % 2 ? 'hit' : '' })).filter((x) => x.t);
    };
    const card = (s) => ({
      name: s.name, nameBits: bits(s.name), desc: s.desc, d: s.d, faces: s.docs.map((i) => ({ img: DOCTORS[i].img })),
      facesClass: s.docs.length ? 'faces' : 'faces none', one: s.docs.length === 1 ? DOCTORS[s.docs[0]].name : '',
      go: s.docs.length ? 'View ' + plural(s.docs.length) : 'View details', short: s.docs.length === 1 ? DOCTORS[s.docs[0]].name : s.docs.length ? plural(s.docs.length) : 'View details', aria: s.name + ', view ' + (s.docs.length ? plural(s.docs.length) : 'details'),
      open: () => this.go({ view: 'service', service: s.id }) });
    const cards = SERVICES.map(card);
    const hitServices = found.services.map(card);
    const surname = (id) => DOCTORS[id].name.split(' ').pop();
    const allDocs = Object.keys(DOCTORS).filter((id) => SERVICES.some((s) => s.docs.includes(id))).sort((a, b) => surname(a).localeCompare(surname(b))).map((id) => ({ id, service: SERVICES.find((s) => s.docs.includes(id)).id }));
    const row = ({ id, service }) => {
      const d = doc(id, service);
      const why = d.focus.filter((t) => bits(t).some((b) => b.c)).slice(0, 3);
      return { ...d, nameBits: bits(d.name), roleBits: bits(d.role), placeBits: bits(d.place), whyBits: bits(why.length ? why.join(', ') : d.helps) };
    };
    const hitDocs = found.docs.map(row);
    const up = this.parent(searching);
    const results = 'Results for “' + typed.trim() + '”';
    const backLabel = up.view === 'service' ? SERVICES.find((s) => s.id === (up.service || sid)).name : up.view === 'profile' ? DOCTORS[up.doctor].name : searching ? results : up.view === 'search' ? 'Search' : 'All services';
    const count = (n, one) => n + ' ' + one + (n === 1 ? '' : 's');
    const total = [hitDocs.length && count(hitDocs.length, 'doctor'), hitServices.length && count(hitServices.length, 'service')].filter(Boolean).join(' and ');
    const cur = SERVICES.find((s) => s.id === sid);
    const p = doc(did, sid);
    const peers = cur.docs.filter((i) => i !== did).map((i) => doc(i, sid));
    return {
      top: 'top site' + (st.menu ? ' open' : '') + (view === 'home' ? ' at-home' : ''), scrim: 'scrim site' + (st.menu ? ' open' : ''), menuOpen: st.menu,
      toggleMenu: () => this.setState((x) => ({ menu: !x.menu })), closeMenu: () => this.setState({ menu: false }),
      servicesCurrent: view === 'service' || view === 'profile' ? 'true' : 'false', footGrid: 'fgrid' + (view === 'contact' || view === 'profile' ? ' alone' : ''),
      menu: SERVICES.map((s) => ({ name: s.name, d: s.d, cur: view === 'service' && s.id === sid ? 'page' : 'false', open: (e) => this.go({ view: 'service', service: s.id }, e) })),
      goFind: (e) => {
        const calm = window.matchMedia('(prefers-reduced-motion:reduce)').matches;
        if (view === 'home') { this.setState({ menu: false }); window.scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' }); } else this.go({ view: 'home' }, e, 'tab');
        setTimeout(() => { const i = document.getElementById('q'); if (i) { i.focus({ preventScroll: true }); i.select(); } }, 60);
      },
      isHome: view === 'home' || view === 'search', isFind: view === 'search', notFind: view !== 'search', directory: view === 'search' && !searching, allDocs: view === 'search' && !searching ? allDocs.map(row) : [],
      isRoot: view !== 'service' && view !== 'profile', isInner: view === 'service' || view === 'profile', hasTabs: view !== 'profile',
      appbar: 'appbar' + (view === 'service' ? ' dark' : view === 'profile' ? ' clear' : ''), screen: 'screen ' + ({ push: 'push', pop: 'pop', tab: 'fade' }[st.dir] || ''),
      back: () => this.back(searching), backLabel, backAria: 'Back to ' + backLabel,
      tabHome: view === 'home' || view === 'service' ? 'page' : 'false', tabSearch: view === 'search' ? 'page' : 'false', goSearch: (e) => this.go({ view: 'search' }, e, 'tab'),
      onSearchFocus: () => { if (view === 'home' && window.matchMedia('(max-width:820px)').matches) { this.setState({ view: 'search', dir: '', trail: [] }); setTimeout(() => window.scrollTo(0, 0), 0); } }, isService: view === 'service', isProfile: view === 'profile', isAbout: view === 'about', isContact: view === 'contact', footInfo: view !== 'contact' && view !== 'profile',
      cards, q: typed, searching, browse: !searching && view !== 'search', hitDocs, hitServices, hasHitDocs: hitDocs.length > 0, hasHitServices: hitServices.length > 0,
      hasHits: !!total, nothing: searching && !total, resClass: 'res' + (!hitServices.length ? ' only-docs' : !hitDocs.length ? ' only-svcs' : ''),
      found: !searching ? '' : !total ? 'Nothing found' : found.fixed ? 'No exact match. Showing ' + total + ' for “' + found.fixed + '”' : total,
      fromSearch: searching, backToResults: (e) => this.go({ view: 'home' }, e, 'tab'),
      onSearchKey: (e) => { if (e.key === 'Enter') e.target.blur(); },
      onSearch: (e) => this.setState({ q: e.target.value }), clear: () => { this.setState({ q: '' }); const i = document.getElementById('q'); if (i) i.focus({ preventScroll: true }); },
      manyDocs: hitServices.length > 0 && hitDocs.length > 1, jumpText: 'See ' + (hitServices.length === 1 ? '1 service' : hitServices.length + ' services'),
      jump: () => { const e = document.getElementById('found-services'); if (e) e.scrollIntoView({ block: 'start' }); },
      s: { ...cur, has: cur.docs.length > 0, count: plural(cur.docs.length), docs: cur.docs.map((i) => doc(i, sid)) },
      others: SERVICES.filter((s) => s.id !== sid).map((s) => ({ name: s.name, d: s.d, open: () => this.go({ view: 'service', service: s.id }) })),
      p: { ...p, mail: 'mailto:' + p.email, url: 'https://' + p.web, site: p.web.split('/')[0], siteAria: 'Website of ' + p.name + ', ' + p.web.split('/')[0], lead: p.about[0], more: p.about.slice(1),
        sites: p.addrs.map((a) => ({ addr: a, gap: p.addrs.length > 1 ? '10px' : '0', aria: 'Get directions to ' + a,
          dir: MAPS + encodeURIComponent(p.addrs.length > 1 ? a : p.clinic + ' ' + a) })) },
      peers, hasPeers: peers.length > 0,
      goHome: (e) => this.go({ view: 'home', q: '' }, e, 'tab'), backToService: (e) => this.go({ view: 'service', service: sid }, e, 'tab'),
      homeCurrent: view === 'home' ? 'page' : 'false', aboutCurrent: view === 'about' ? 'page' : 'false', contactCurrent: view === 'contact' ? 'page' : 'false',
      goAbout: (e) => this.go({ view: 'about' }, e, 'tab'), goContact: (e) => this.go({ view: 'contact' }, e, 'tab')
    };
  }
}

// Every page has its own address, so the browser's back button and shared links work.
const pathOf = ({ view, service, doctor }) => '#/' + ({ home: '', service: 'service/' + service, profile: 'service/' + service + '/' + doctor }[view] ?? view);
const stateOf = (hash) => {
  const [view, service, doctor] = hash.replace(/^#\/?/, '').split('/');
  if (['search', 'about', 'contact'].includes(view)) return { view };
  const s = view === 'service' && SERVICES.find((x) => x.id === service);
  if (!s) return { view: 'home' };
  return s.docs.includes(doctor) ? { view: 'profile', service, doctor } : { view: 'service', service };
};
class Site extends Component {
  snap() { const { view, service, doctor } = this.at(); return { view, service, doctor, q: this.state.q, trail: this.state.trail }; }
  setState(s) {
    const before = this.snap(), from = pathOf(before), y = window.scrollY;
    super.setState(s);
    const now = this.snap(), to = pathOf(now);
    if (this.restoring || from === to) return;
    history.replaceState({ ...before, y }, '', from);
    history.pushState({ ...now, y: 0 }, '', to);
    this.name();
  }
  back(searching) { if (this.state.trail.length) history.back(); else super.back(searching); }
  restore(st) {
    this.restoring = true;
    this.setState({ trail: [], ...(st || stateOf(location.hash)), dir: 'pop', menu: false });
    this.restoring = false;
    this.name();
    setTimeout(() => window.scrollTo(0, (st && st.y) || 0), 0);
  }
  name() {
    const { view, service, doctor } = this.at();
    const t = { search: 'Search', about: 'About us', contact: 'Contact us', service: SERVICES.find((s) => s.id === service).name, profile: DOCTORS[doctor].name }[view];
    document.title = (t ? t + ', ' : '') + '345 Specialist, design preview';
  }
}

const tpl = document.getElementById('page'), root = document.getElementById('root');
const site = new Site({});
const get = (sc, p) => { const v = p.trim().split('.').reduce((o, k) => (o == null ? undefined : o[k]), sc); if (p.trim() === 'true') return true; if (p.trim() === 'false') return false; return v; };
const whole = /^\s*\{\{([^}]+)\}\}\s*$/;
const sub = (s, sc) => s.replace(/\{\{([^}]+)\}\}/g, (_, p) => { const v = get(sc, p); return v == null ? '' : v; });
let ids = 0;
const walk = (node, sc, out, loop = '') => {
  for (const n of node.childNodes) {
    n.__id = n.__id || ++ids; const key = n.__id + loop;
    if (n.nodeType === 3) { const x = document.createTextNode(sub(n.textContent, sc)); x.__key = key; out.appendChild(x); continue; }
    if (n.nodeType !== 1) continue;
    const t = n.localName;
    if (t === 'sc-for') { const l = get(sc, n.getAttribute('list').match(whole)[1]) || []; l.forEach((v, i) => walk(n, { ...sc, [n.getAttribute('as')]: v, $index: i }, out, loop + ':' + i)); continue; }
    if (t === 'sc-if') { const v = get(sc, n.getAttribute('value').match(whole)[1]); if (v) walk(n, sc, out, loop); continue; }
    const e = document.createElementNS(n.namespaceURI, t); e.__key = key;
    let val;
    for (const a of n.attributes) {
      const m = a.value.match(whole);
      if (/^on[a-z]+$/.test(a.name) && m) { const f = get(sc, m[1]); listen(e, a.name === 'onchange' ? (t === 'select' ? 'change' : 'input') : a.name.slice(2), f); continue; }
      if (a.name === 'value' && m) { val = get(sc, m[1]); if (t === 'option') e.setAttribute('value', val); continue; }
      e.setAttribute(a.name, sub(a.value, sc));
    }
    walk(n, sc, e);
    if (val !== undefined && t !== 'option') e.value = e.__val = val;
    out.appendChild(e);
  }
};
site.__render = () => {
  const f = document.createDocumentFragment();
  walk(tpl.content, site.renderVals(), f);
  morph(root, f);
};
history.scrollRestoration = 'manual';
Object.assign(site.state, history.state && history.state.view ? { ...history.state } : stateOf(location.hash));
delete site.state.y;
history.replaceState({ ...site.snap(), y: (history.state && history.state.y) || 0 }, '', pathOf(site.at()));
site.__render();
site.name();
site.componentDidMount();
window.scrollTo(0, history.state.y);
addEventListener('popstate', (e) => site.restore(e.state));

/* ==========================================================================
   PAEDIATRICS HAQ — FINAL YEAR MBBS Q-BANK
   Distinct Storage Prefix: haq_paediatrics_
   Firestore Collection: haq_paediatrics_users/{uid}
   ========================================================================== */

const STORAGE_PREFIX = "haq_paediatrics_";
const KEYS = {
  STATE: `${STORAGE_PREFIX}state`,
  IMAGES: `${STORAGE_PREFIX}images`,
  PREFS: `${STORAGE_PREFIX}prefs`,
  FIREBASE_CFG: `${STORAGE_PREFIX}firebase_cfg`,
  API_KEYS: `${STORAGE_PREFIX}api_keys`
};

// Empty by default so user can populate their own notes
const INITIAL_STATE = {};
const INITIAL_IMAGES = {};

// Complete Paediatrics HAQ Syllabus Dataset (15 Chapters)
const HAQS = [
  // 1. GROWTH AND DEVELOPMENT
  { id: "gd-1", chapter: "Growth and Development", type: "LAQ", stars: 6, marks: "LAQ", text: "1. A) Define Growth And Development. Describe various factors affecting growth and development. B) Write short note on parameters of growth assessment. C) Laws Of Growth (3M)" },
  { id: "gd-2", chapter: "Growth and Development", type: "SAQ", stars: 5, marks: "3M", text: "2. A) Assessment of Physical Growth (Anthropometry, head circumference, Mid Arm circumference) B) Age independent anthropometric indices (3M)" },
  { id: "gd-3", chapter: "Growth and Development", type: "SAQ", stars: 5, marks: "SAQ", text: "3. Write short note on Growth charts." },
  { id: "gd-4", chapter: "Growth and Development", type: "SAQ", stars: 3, marks: "SAQ", text: "4. Short stature – define, causes, proportionate vs disproportionate, management." },
  { id: "gd-5", chapter: "Growth and Development", type: "VSAQ", stars: 1, marks: "3M", text: "5. Failure to thrive (3M)" },
  { id: "gd-6", chapter: "Growth and Development", type: "SAQ", stars: 1, marks: "SAQ", text: "6. Write short note on obesity." },
  { id: "gd-7", chapter: "Growth and Development", type: "SAQ", stars: 4, marks: "SAQ", text: "7. A) Microcephaly - Define, Causes B) Macrocephaly - Define, Causes" },
  { id: "gd-8", chapter: "Growth and Development", type: "VSAQ", stars: 1, marks: "3M", text: "8. Rules of development (3M)" },
  { id: "gd-9", chapter: "Growth and Development", type: "SAQ", stars: 7, marks: "FAQ", text: "9. Developmental Milestones [gross, visual, language, social] in: A) 6 months B) 9 months C) 1 year D) 2 years E) 4 years" },
  { id: "gd-10", chapter: "Growth and Development", type: "SAQ", stars: 4, marks: "SAQ", text: "10. Red flag signs of Autism." },
  { id: "gd-11", chapter: "Growth and Development", type: "SAQ", stars: 1, marks: "SAQ", text: "11. Global developmental delay (GDD)." },
  { id: "gd-12", chapter: "Growth and Development", type: "SAQ", stars: 1, marks: "SAQ", text: "12. Approach to a child with delayed speech." },

  // 2. ADOLESCENCE & BEHAVIORAL DISORDERS
  { id: "abd-1", chapter: "Adolescence & Behavioral Disorders", type: "VSAQ", stars: 1, marks: "3M", text: "1. Tanner Staging / Sexual Maturity Rating (SMR) in: A) Girls (3M) B) Boys (3M)" },
  { id: "abd-2", chapter: "Adolescence & Behavioral Disorders", type: "SAQ", stars: 5, marks: "SAQ", text: "2. Behavioral Disorders: A) Pica B) Temper Tantrums C) Breath Holding Spells D) Thumb Sucking E) Enuresis" },
  { id: "abd-3", chapter: "Adolescence & Behavioral Disorders", type: "SAQ", stars: 3, marks: "SAQ", text: "3. Attention Deficit Hyperactivity Disorder (ADHD) – C/F and Management." },

  // 3. FLUID ELECTROLYTE DISTURBANCE & ACID BASE BALANCE
  { id: "feb-1", chapter: "Fluid Electrolyte & Acid Base Balance", type: "SAQ", stars: 4, marks: "SAQ", text: "1. Causes and treatment of hyponatremia." },
  { id: "feb-2", chapter: "Fluid Electrolyte & Acid Base Balance", type: "SAQ", stars: 6, marks: "SAQ", text: "2. Hyperkalemia – Clinical Features, ECG Changes, Causes and Treatment." },
  { id: "feb-3", chapter: "Fluid Electrolyte & Acid Base Balance", type: "SAQ", stars: 1, marks: "SAQ", text: "3. Hypokalemia – Causes and C/F." },
  { id: "feb-4", chapter: "Fluid Electrolyte & Acid Base Balance", type: "SAQ", stars: 1, marks: "SAQ", text: "4. Metabolic Acidosis." },
  { id: "feb-5", chapter: "Fluid Electrolyte & Acid Base Balance", type: "SAQ", stars: 1, marks: "SAQ", text: "5. Metabolic Alkalosis." },
  { id: "feb-6", chapter: "Fluid Electrolyte & Acid Base Balance", type: "VSAQ", stars: 1, marks: "3M", text: "6. Indications of IV NaHCO3 (3M)" },

  // 4. NUTRITION
  { id: "nut-1", chapter: "Nutrition", type: "LAQ", stars: 10, marks: "15M", text: "1. Define and Classify PEM. Write the Etiopathology, Clinical Features and Management of Protein Energy Malnutrition (PEM)." },
  { id: "nut-2", chapter: "Nutrition", type: "SAQ", stars: 4, marks: "SAQ", text: "2. Kwashiorkor vs Marasmus." },
  { id: "nut-3", chapter: "Nutrition", type: "SAQ", stars: 3, marks: "SAQ", text: "3. 10 steps of treatment of Severe Acute Malnutrition (SAM)." },
  { id: "nut-4", chapter: "Nutrition", type: "VSAQ", stars: 1, marks: "3M", text: "4. Re-feeding syndrome (3M)" },
  { id: "nut-5", chapter: "Nutrition", type: "SAQ", stars: 1, marks: "SAQ", text: "5. Stunting vs Wasting." },

  // 5. MICRONUTRIENTS IN HEALTH AND DISEASE
  { id: "mic-1", chapter: "Micronutrients in Health and Disease", type: "SAQ", stars: 4, marks: "SAQ", text: "1. Vitamin-A deficiency: pathophysiology, causes, C/F, WHO classification of xerophthalmia and treatment." },
  { id: "mic-2", chapter: "Micronutrients in Health and Disease", type: "SAQ", stars: 4, marks: "SAQ", text: "2. Nutritional Rickets / Vitamin-D deficiency: A) Etiopathogenesis B) Staging C) Clinical Features and Diagnosis D) Radiological Features E) Treatment" },
  { id: "mic-3", chapter: "Micronutrients in Health and Disease", type: "SAQ", stars: 4, marks: "SAQ", text: "3. Vitamin-K deficiency / Hemorrhagic Disease of Newborn." },
  { id: "mic-4", chapter: "Micronutrients in Health and Disease", type: "SAQ", stars: 4, marks: "SAQ", text: "4. Scurvy / Vit-C deficiency - causes, C/F, Radiological features, diagnosis & treatment." },
  { id: "mic-5", chapter: "Micronutrients in Health and Disease", type: "SAQ", stars: 4, marks: "SAQ", text: "5. A) Hypervitaminosis D B) Hypervitaminosis A" },

  // 6. NEWBORN INFANT
  { id: "nb-1", chapter: "Newborn Infant", type: "LAQ", stars: 11, marks: "LAQ", text: "1. A) Define Physiological Jaundice in a Newborn. B) Briefly write about causes of Pathological Jaundice & criteria to diagnose. C) Physiological vs Pathological Jaundice. D) Describe treatment of unconjugated hyperbilirubinemia." },
  { id: "nb-2", chapter: "Newborn Infant", type: "SAQ", stars: 4, marks: "SAQ", text: "2. A) Write about Breast-Feeding - Types, Advantages B) 10 Steps of Successful Breast-Feeding" },
  { id: "nb-3", chapter: "Newborn Infant", type: "SAQ", stars: 1, marks: "SAQ", text: "3. Baby Friendly Hospital Initiative (BFHI)." },
  { id: "nb-4", chapter: "Newborn Infant", type: "SAQ", stars: 8, marks: "SAQ", text: "4. Write short note on Neonatal Resuscitation." },
  { id: "nb-5", chapter: "Newborn Infant", type: "SAQ", stars: 4, marks: "SAQ", text: "5. Birth injuries - A) Cephalhematoma B) Caput Succedaneum" },
  { id: "nb-6", chapter: "Newborn Infant", type: "SAQ", stars: 1, marks: "SAQ", text: "6. Write short note on Management of Hypothermia." },
  { id: "nb-7", chapter: "Newborn Infant", type: "SAQ", stars: 4, marks: "SAQ", text: "7. Kangaroo Mother Care (KMC) - components and benefits." },
  { id: "nb-8", chapter: "Newborn Infant", type: "SAQ", stars: 3, marks: "SAQ", text: "8. ARDS (Acute Respiratory Distress Syndrome) – risk factors, Etiopathogenesis, C/F, diagnosis & management." },
  { id: "nb-9", chapter: "Newborn Infant", type: "VSAQ", stars: 1, marks: "3M", text: "9. Meconium aspiration syndrome (3M)" },
  { id: "nb-10", chapter: "Newborn Infant", type: "SAQ", stars: 1, marks: "SAQ", text: "10. Hypoglycemia – define, risk factors, C/F and management." },
  { id: "nb-11", chapter: "Newborn Infant", type: "SAQ", stars: 1, marks: "SAQ", text: "11. Congenital Diaphragmatic Hernia." },
  { id: "nb-12", chapter: "Newborn Infant", type: "SAQ", stars: 3, marks: "SAQ", text: "12. APGAR Score in Newborn." },
  { id: "nb-13", chapter: "Newborn Infant", type: "SAQ", stars: 3, marks: "SAQ", text: "13. Primitive Reflexes in Newborn (Moro's Reflex, ATNR)." },
  { id: "nb-14", chapter: "Newborn Infant", type: "SAQ", stars: 4, marks: "SAQ", text: "14. Neonatal Sepsis - Causes, C/F, investigations and Management." },
  { id: "nb-15", chapter: "Newborn Infant", type: "VSAQ", stars: 3, marks: "3M", text: "15. A) Phototherapy - indication & adverse effects (3M) B) What is Kernicterus?" },
  { id: "nb-16", chapter: "Newborn Infant", type: "VSAQ", stars: 1, marks: "3M", text: "16. Causes of Lactational Failure (3M)" },
  { id: "nb-17", chapter: "Newborn Infant", type: "VSAQ", stars: 1, marks: "3M", text: "17. High risk Neonate (3M)" },
  { id: "nb-18", chapter: "Newborn Infant", type: "SAQ", stars: 5, marks: "SAQ", text: "18. A) Define Preterm Baby B) Factors affecting Prematurity C) Complications of Prematurity." },

  // 7. IMMUNIZATION AND IMMUNODEFICIENCY
  { id: "imm-1", chapter: "Immunization & Immunodeficiency", type: "SAQ", stars: 4, marks: "6M", text: "1. National Immunization Schedule (6M)" },
  { id: "imm-2", chapter: "Immunization & Immunodeficiency", type: "VSAQ", stars: 4, marks: "3M", text: "2. Vaccines (type, indications, dosage schedule & side effects - 3M each): A) BCG & complications B) Pulse polio + OPV vs IPV C) DPT D) Hepatitis B E) Rotavirus F) JE G) HiB H) Rabies PEP I) MMR J) Pneumococcal" },

  // 8. RHEUMATOLOGICAL DISORDERS
  { id: "rheu-1", chapter: "Rheumatological Disorders", type: "SAQ", stars: 3, marks: "SAQ", text: "1. Juvenile idiopathic arthritis (JIA) - C/F, Lab investigations & Management." },
  { id: "rheu-2", chapter: "Rheumatological Disorders", type: "SAQ", stars: 4, marks: "SAQ", text: "2. Systemic Lupus Erythematosus (SLE)." },
  { id: "rheu-3", chapter: "Rheumatological Disorders", type: "SAQ", stars: 7, marks: "SAQ", text: "3. Write short note on Kawasaki Disease." },

  // 9. INFECTIONS AND INFESTATIONS
  { id: "inf-1", chapter: "Infections and Infestations", type: "VSAQ", stars: 4, marks: "3M", text: "1. Causes, D/D of Maculopapular Rash (3M)" },
  { id: "inf-2", chapter: "Infections and Infestations", type: "SAQ", stars: 6, marks: "SAQ", text: "2. A) Measles - Clinical Features, Prevention and Neurological Complications B) Chicken pox Complications." },
  { id: "inf-3", chapter: "Infections and Infestations", type: "SAQ", stars: 3, marks: "3M", text: "3. A) Hepatitis-B - C/F, Diagnosis and Treatment B) Management of a Newborn of a Hep-B positive Mother (3M)" },
  { id: "inf-4", chapter: "Infections and Infestations", type: "SAQ", stars: 4, marks: "SAQ", text: "4. A) List warning signs of Dengue Fever B) Dengue Hemorrhagic Fever (DHF) - Etiology, C/F & management." },
  { id: "inf-5", chapter: "Infections and Infestations", type: "SAQ", stars: 3, marks: "SAQ", text: "5. A) Strategies to reduce Vertical Transmission of HIV B) Immunization of HIV infected Child." },
  { id: "inf-6", chapter: "Infections and Infestations", type: "SAQ", stars: 5, marks: "SAQ", text: "6. Enteric Fever / Typhoid - Clinical Features, Complications, Investigations, Treatment & prevention [Widal test interpretation]." },
  { id: "inf-7", chapter: "Infections and Infestations", type: "VSAQ", stars: 3, marks: "3M", text: "7. A) Interpretation and Significance of Mantoux test / Tuberculin test (3M) B) DOTS strategy." },
  { id: "inf-8", chapter: "Infections and Infestations", type: "SAQ", stars: 4, marks: "SAQ", text: "8. Cerebral Malaria - C/F, D/D and Treatment." },
  { id: "inf-9", chapter: "Infections and Infestations", type: "VSAQ", stars: 1, marks: "3M", text: "9. Complications of Falciparum Malaria (3M)" },
  { id: "inf-10", chapter: "Infections and Infestations", type: "SAQ", stars: 4, marks: "SAQ", text: "10. Congenital Rubella Syndrome." },
  { id: "inf-11", chapter: "Infections and Infestations", type: "VSAQ", stars: 3, marks: "3M", text: "11. Mention the Clinical Manifestations of Ascaris Lumbricoides (3M)" },
  { id: "inf-12", chapter: "Infections and Infestations", type: "SAQ", stars: 1, marks: "SAQ", text: "12. Clinical Features and Complications of Pertussis." },

  // 10. GIT & LIVER DISEASES
  { id: "git-1", chapter: "GIT & Liver Diseases", type: "LAQ", stars: 11, marks: "LAQ", text: "1. Acute Watery Diarrhea in Children: A) Causes B) Pathogenesis C) Clinical Features & Complications D) Assessment and Management of Dehydration [WHO Plan-A, Plan-B, Plan-C - 3M each]." },
  { id: "git-2", chapter: "GIT & Liver Diseases", type: "LAQ", stars: 3, marks: "LAQ", text: "2. Infantile Hypertrophic Pyloric Stenosis." },
  { id: "git-3", chapter: "GIT & Liver Diseases", type: "SAQ", stars: 4, marks: "SAQ", text: "3. A) Oral Rehydration Solution (ORS) B) Super ORS." },
  { id: "git-4", chapter: "GIT & Liver Diseases", type: "SAQ", stars: 1, marks: "SAQ", text: "4. Persistent Diarrhea." },
  { id: "git-5", chapter: "GIT & Liver Diseases", type: "VSAQ", stars: 1, marks: "3M", text: "5. C/F of Hypernatremic Diarrhea (3M)" },
  { id: "git-6", chapter: "GIT & Liver Diseases", type: "VSAQ", stars: 1, marks: "3M", text: "6. Stages of Hepatic Encephalopathy (3M)" },
  { id: "git-7", chapter: "GIT & Liver Diseases", type: "SAQ", stars: 1, marks: "SAQ", text: "7. Approach to a child with Hematemesis." },
  { id: "git-8", chapter: "GIT & Liver Diseases", type: "SAQ", stars: 1, marks: "SAQ", text: "8. Acute Viral Hepatitis." },

  // 11. HEMATOLOGICAL DISORDERS
  { id: "hem-1", chapter: "Hematological Disorders", type: "LAQ", stars: 6, marks: "LAQ", text: "1. A) Define and classify anaemia. B) Write the causes, clinical features, lab investigations and management of Iron Deficiency Anaemia in children." },
  { id: "hem-2", chapter: "Hematological Disorders", type: "LAQ", stars: 4, marks: "15M", text: "2. A) Classify Hemolytic Anemias & Approach to Hemolytic Anemias B) Write Etiopathogenesis, Clinical Features & management of Beta-Thalassemia." },
  { id: "hem-3", chapter: "Hematological Disorders", type: "SAQ", stars: 1, marks: "SAQ", text: "3. Megaloblastic Anemia - Causes, C/F & Management." },
  { id: "hem-4", chapter: "Hematological Disorders", type: "VSAQ", stars: 1, marks: "3M", text: "4. Hereditary spherocytosis (3M)" },
  { id: "hem-5", chapter: "Hematological Disorders", type: "SAQ", stars: 3, marks: "SAQ", text: "5. Thrombocytopenia - Causes, C/F and Management." },
  { id: "hem-6", chapter: "Hematological Disorders", type: "SAQ", stars: 3, marks: "SAQ", text: "6. Acute Immune Thrombocytopenic Purpura / ITP - Etiology, C/F & Management." },
  { id: "hem-7", chapter: "Hematological Disorders", type: "VSAQ", stars: 6, marks: "3M", text: "7. Peripheral Smear in (3M each): A) Iron Deficiency Anemia B) Megaloblastic Anemia C) Thalassemia Major D) ALL" },
  { id: "hem-8", chapter: "Hematological Disorders", type: "SAQ", stars: 3, marks: "SAQ", text: "8. Acute Lymphocytic Leukemia (ALL) - C/F, lab diagnosis, treatment." },
  { id: "hem-9", chapter: "Hematological Disorders", type: "VSAQ", stars: 1, marks: "3M", text: "9. Von Willebrand Disease (3M)" },
  { id: "hem-10", chapter: "Hematological Disorders", type: "SAQ", stars: 4, marks: "SAQ", text: "10. A) Rh Isoimmunization (Anti-D) B) Prevention of Rh-incompatibility." },

  // 12. DISORDERS OF RESPIRATORY SYSTEM
  { id: "resp-1", chapter: "Disorders of Respiratory System", type: "LAQ", stars: 8, marks: "LAQ", text: "1. Pneumonia in children: A) Classify B) Etiology C) Clinical Features D) Diagnosis & Management E) Acute Respiratory Infection (ARI) Control Program." },
  { id: "resp-2", chapter: "Disorders of Respiratory System", type: "VSAQ", stars: 1, marks: "3M", text: "2. Causes of Wheezing in children (3M)" },
  { id: "resp-3", chapter: "Disorders of Respiratory System", type: "SAQ", stars: 3, marks: "SAQ", text: "3. Write short note on Croup - D/D, Investigations & Treatment." },
  { id: "resp-4", chapter: "Disorders of Respiratory System", type: "SAQ", stars: 4, marks: "SAQ", text: "4. Acute Upper Respiratory Tract Infection - Etiology, C/F & management." },
  { id: "resp-5", chapter: "Disorders of Respiratory System", type: "SAQ", stars: 4, marks: "SAQ", text: "5. Bronchiolitis - Etiopathogenesis, C/F, Diagnosis & Management, Complications." },
  { id: "resp-6", chapter: "Disorders of Respiratory System", type: "SAQ", stars: 4, marks: "SAQ", text: "6. Clinical Features & Management of Status Asthmaticus." },
  { id: "resp-7", chapter: "Disorders of Respiratory System", type: "SAQ", stars: 1, marks: "SAQ", text: "7. Foreign Body Aspiration - Radiological findings & management." },
  { id: "resp-8", chapter: "Disorders of Respiratory System", type: "SAQ", stars: 1, marks: "SAQ", text: "8. Acute Respiratory Distress Syndrome." },

  // 13. DISORDERS OF CARDIOVASCULAR SYSTEM
  { id: "cvs-1", chapter: "Disorders of Cardiovascular System", type: "SAQ", stars: 4, marks: "SAQ", text: "1. Congestive Cardiac Failure (CCF) - causes, C/F, principles of management." },
  { id: "cvs-2", chapter: "Disorders of Cardiovascular System", type: "SAQ", stars: 4, marks: "SAQ", text: "2. Etiology, clinical features and management of Cyanotic Spells." },
  { id: "cvs-3", chapter: "Disorders of Cardiovascular System", type: "SAQ", stars: 4, marks: "SAQ", text: "3. Ventricular Septal Defect (VSD) - Hemodynamics, Clinical features, Management and Complications." },
  { id: "cvs-4", chapter: "Disorders of Cardiovascular System", type: "SAQ", stars: 4, marks: "SAQ", text: "4. Patent Ductus Arteriosus (PDA) - Hemodynamics, Clinical features, Mx & Complications." },
  { id: "cvs-5", chapter: "Disorders of Cardiovascular System", type: "SAQ", stars: 4, marks: "SAQ", text: "5. Tetralogy of Fallot (TOF): A) Components B) Hemodynamics & Clinical Features C) Radiological Findings (3M) D) Management of Cyanotic spells in TOF." },
  { id: "cvs-6", chapter: "Disorders of Cardiovascular System", type: "LAQ", stars: 5, marks: "15M", text: "6. Acute Rheumatic Fever (ARF): A) Causes B) Clinical features C) Modified Jones Criteria (3M) D) Management E) Prophylaxis (Primary & Secondary - 3M)." },

  // 14. ENDOCRINE AND METABOLIC DISORDERS
  { id: "endo-1", chapter: "Endocrine & Metabolic Disorders", type: "SAQ", stars: 3, marks: "SAQ", text: "1. Obesity in childhood - define, causes & management." },
  { id: "endo-2", chapter: "Endocrine & Metabolic Disorders", type: "SAQ", stars: 4, marks: "SAQ", text: "2. Congenital Hypothyroidism (cretinism) - Causes, C/F, Diagnosis & Treatment." },
  { id: "endo-3", chapter: "Endocrine & Metabolic Disorders", type: "SAQ", stars: 4, marks: "SAQ", text: "3. Juvenile Diabetic Ketoacidosis (DKA) - C/F, investigations and Treatment." },
  { id: "endo-4", chapter: "Endocrine & Metabolic Disorders", type: "VSAQ", stars: 1, marks: "3M", text: "4. Kussmaul's Breathing (3M)" },

  // 15. DISORDERS OF KIDNEY & URINARY TRACT
  { id: "ren-1", chapter: "Disorders of Kidney & Urinary Tract", type: "LAQ", stars: 7, marks: "LAQ", text: "1. Nephrotic Syndrome in Children: A) Etiopathogenesis B) Clinical Features C) Lab Diagnosis D) Management E) Management of Minimal Lesion Idiopathic Nephrotic Syndrome." },
  { id: "ren-2", chapter: "Disorders of Kidney & Urinary Tract", type: "SAQ", stars: 4, marks: "SAQ", text: "2. Approach to a child with Hematuria." },
  { id: "ren-3", chapter: "Disorders of Kidney & Urinary Tract", type: "SAQ", stars: 4, marks: "SAQ", text: "3. Causes of: A) Hematuria B) Proteinuria C) Albuminuria." },
  { id: "ren-4", chapter: "Disorders of Kidney & Urinary Tract", type: "SAQ", stars: 5, marks: "SAQ", text: "4. Acute PSGN - Predisposing Factors, Clinical features (3M), complications & Management." },
  { id: "ren-5", chapter: "Disorders of Kidney & Urinary Tract", type: "SAQ", stars: 3, marks: "SAQ", text: "5. Recurrent UTIs in Children - Causes, Investigations and management." },
  { id: "ren-6", chapter: "Disorders of Kidney & Urinary Tract", type: "SAQ", stars: 6, marks: "SAQ", text: "6. Management of Acute Renal Failure + Complications." },
  { id: "ren-7", chapter: "Disorders of Kidney & Urinary Tract", type: "SAQ", stars: 4, marks: "SAQ", text: "7. Nocturnal Enuresis - Define, Causes and Management." },
  { id: "ren-8", chapter: "Disorders of Kidney & Urinary Tract", type: "VSAQ", stars: 1, marks: "3M", text: "8. Side Effects of Steroid Therapy (3M)" },
  { id: "ren-9", chapter: "Disorders of Kidney & Urinary Tract", type: "SAQ", stars: 5, marks: "SAQ", text: "9. Write briefly about Generalized Anasarca." },

  // 16. DISEASES OF CENTRAL NERVOUS SYSTEM
  { id: "cns-1", chapter: "Diseases of Central Nervous System", type: "LAQ", stars: 7, marks: "LAQ", text: "1. Pyogenic Meningitis - Etiology, Clinical Features, Diagnosis, Complications & Management." },
  { id: "cns-2", chapter: "Diseases of Central Nervous System", type: "LAQ", stars: 5, marks: "LAQ", text: "2. Tuberculous Meningitis - Etiopathogenesis, Stages, C/F, Diagnosis, Management & Long-Term Complications." },
  { id: "cns-3", chapter: "Diseases of Central Nervous System", type: "SAQ", stars: 4, marks: "SAQ", text: "3. Management of Status Epilepticus." },
  { id: "cns-4", chapter: "Diseases of Central Nervous System", type: "SAQ", stars: 5, marks: "SAQ", text: "4. A) Enumerate Causes of Convulsions in Children B) Investigation and Management of a Child with Convulsive Disorder." },
  { id: "cns-5", chapter: "Diseases of Central Nervous System", type: "SAQ", stars: 3, marks: "SAQ", text: "5. Causes (any 6) & Treatment of Neonatal Seizures." },
  { id: "cns-6", chapter: "Diseases of Central Nervous System", type: "SAQ", stars: 4, marks: "SAQ", text: "6. Simple Febrile Seizures - Define, C/F & Management." },
  { id: "cns-7", chapter: "Diseases of Central Nervous System", type: "VSAQ", stars: 1, marks: "3M", text: "7. Absence seizures (3M)" },
  { id: "cns-8", chapter: "Diseases of Central Nervous System", type: "VSAQ", stars: 4, marks: "3M", text: "8. CSF findings in (3M each): A) Pyogenic Meningitis B) Tuberculous Meningitis." },
  { id: "cns-9", chapter: "Diseases of Central Nervous System", type: "SAQ", stars: 4, marks: "SAQ", text: "9. Cerebral Palsy: A) Causes & Classification B) Clinical Features C) Investigations and Treatment D) Complications." },
  { id: "cns-10", chapter: "Diseases of Central Nervous System", type: "SAQ", stars: 3, marks: "SAQ", text: "10. Hydrocephalus - causes & C/F." },
  { id: "cns-11", chapter: "Diseases of Central Nervous System", type: "VSAQ", stars: 1, marks: "3M", text: "11. A) Kernig's sign (3M) B) Crackpot sign (3M)" },
  { id: "cns-12", chapter: "Diseases of Central Nervous System", type: "VSAQ", stars: 1, marks: "3M", text: "12. Spina Bifida (3M)" },
  { id: "cns-13", chapter: "Diseases of Central Nervous System", type: "VSAQ", stars: 1, marks: "3M", text: "13. Preventable Causes of Mental Retardation (3M)" },
  { id: "cns-14", chapter: "Diseases of Central Nervous System", type: "VSAQ", stars: 1, marks: "3M", text: "14. Asymmetric Tonic Neck Reflex (3M)" },

  // 17. NEUROMUSCULAR, GENETIC & POISONINGS
  { id: "nmd-1", chapter: "Neuromuscular, Genetic & Poisonings", type: "SAQ", stars: 3, marks: "SAQ", text: "1. Causes of Acute Flaccid Paralysis (AFP)." },
  { id: "nmd-2", chapter: "Neuromuscular, Genetic & Poisonings", type: "SAQ", stars: 1, marks: "SAQ", text: "2. Duchenne Muscular Dystrophy." },
  { id: "nmd-3", chapter: "Neuromuscular, Genetic & Poisonings", type: "SAQ", stars: 4, marks: "SAQ", text: "3. Down's Syndrome - clinical features, chromosomal abnormalities, antenatal diagnosis, genetic counseling, risk of recurrence in siblings." },
  { id: "nmd-4", chapter: "Neuromuscular, Genetic & Poisonings", type: "SAQ", stars: 1, marks: "SAQ", text: "4. Turner syndrome, Klinefelter's syndrome, X-linked inheritance, Autosomal dominant disorders & Genetic counselling." },
  { id: "nmd-5", chapter: "Neuromuscular, Genetic & Poisonings", type: "SAQ", stars: 1, marks: "SAQ", text: "5. Principles of Management of Accidental Poisoning." },
  { id: "nmd-6", chapter: "Neuromuscular, Genetic & Poisonings", type: "SAQ", stars: 4, marks: "SAQ", text: "6. Kerosene oil Poisoning." },
  { id: "nmd-7", chapter: "Neuromuscular, Genetic & Poisonings", type: "SAQ", stars: 1, marks: "SAQ", text: "7. Management of Snake Bite in Children." },
  { id: "nmd-8", chapter: "Neuromuscular, Genetic & Poisonings", type: "SAQ", stars: 4, marks: "SAQ", text: "8. Organophosphorus (OP) poisoning - C/F and Treatment." },
  { id: "nmd-9", chapter: "Neuromuscular, Genetic & Poisonings", type: "SAQ", stars: 3, marks: "SAQ", text: "9. Management of Scorpion Sting." },

  // 18. IMNCI & MISCELLANEOUS
  { id: "misc-1", chapter: "IMNCI & Miscellaneous", type: "SAQ", stars: 4, marks: "SAQ", text: "1. A) Infant Mortality Rate (IMR) - Define, Factors, Measures B) Perinatal Mortality C) Neonatal Mortality Rate (NMR) D) U-5 Mortality Rate." },
  { id: "misc-2", chapter: "IMNCI & Miscellaneous", type: "SAQ", stars: 1, marks: "SAQ", text: "2. IMNCI - aim & principles & National Rural Health Mission (NRHM)." },
  { id: "misc-3", chapter: "IMNCI & Miscellaneous", type: "SAQ", stars: 1, marks: "SAQ", text: "3. Treatment of Scabies." },
  { id: "misc-4", chapter: "IMNCI & Miscellaneous", type: "SAQ", stars: 3, marks: "SAQ", text: "4. Etiopathogenesis and Management of Shock." },
  { id: "misc-5", chapter: "IMNCI & Miscellaneous", type: "SAQ", stars: 4, marks: "SAQ", text: "5. Lumbar Puncture - Indications and Complications." },
  { id: "misc-6", chapter: "IMNCI & Miscellaneous", type: "SAQ", stars: 1, marks: "SAQ", text: "6. Erb's palsy and Klumpke's palsy." },
  { id: "misc-7", chapter: "IMNCI & Miscellaneous", type: "SAQ", stars: 4, marks: "SAQ", text: "7. Anterior Fontanelle - Significance." },
  { id: "misc-8", chapter: "IMNCI & Miscellaneous", type: "SAQ", stars: 1, marks: "SAQ", text: "8. Digoxin toxicity & its treatment." },
  { id: "misc-9", chapter: "IMNCI & Miscellaneous", type: "SAQ", stars: 1, marks: "SAQ", text: "9. D/D of Continuous Murmur." }
];

/* ==========================================================================
   APPLICATION STATE & PREFERENCES
   ========================================================================== */
let appState = loadJson(KEYS.STATE, structuredClone(INITIAL_STATE));
let appImages = loadJson(KEYS.IMAGES, structuredClone(INITIAL_IMAGES));
let userPrefs = Object.assign({
  theme: "paper",
  fontSize: 17,
  spacing: "relaxed",
  width: "65ch",
  speechRate: 1.0,
  autoNext: false,
  selectedVoiceURI: "",
  audioTarget: "active" // "active" | "crisp" | "revision" | "detailed"
}, loadJson(KEYS.PREFS, {}));

let currentFilter = "all";
let currentChapter = "all";
let currentWeightage = "all";
let currentSort = "syllabus";
let searchQuery = "";

let filteredList = [...HAQS];
let currentQIndex = 0;
let activeAnswerTab = "detailed"; // "detailed" | "crisp" | "revision"
let currentMode = "classic"; // "classic" | "stream" | "recall"
let isEditing = false;
let outlineCollapsed = false;

// Audio & TTS State
let ttsState = {
  isPlaying: false,
  isPaused: false,
  utterance: null,
  spokenText: "",
  wordBoundaries: [], // [{ start, end, wordIdx }]
  queue: [],
  playingQueue: false
};

// Cleaner Modal State
let cleanerTarget = { qId: null, imgIdx: null, origImg: null };

// Firebase Refs
let db = null;
let currentUser = null;

function loadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveState() {
  localStorage.setItem(KEYS.STATE, JSON.stringify(appState));
  syncToFirestore();
}

function saveImages() {
  try {
    localStorage.setItem(KEYS.IMAGES, JSON.stringify(appImages));
  } catch (e) {
    alert("Storage quota warning: Consider exporting a JSON backup or compressing large diagrams.");
  }
}

function savePrefs() {
  localStorage.setItem(KEYS.PREFS, JSON.stringify(userPrefs));
}

function getQData(qId) {
  if (!appState[qId]) {
    appState[qId] = {
      done: false,
      confidence: null, // "easy" | "med" | "hard"
      answers: { detailed: "", crisp: "", revision: "" }
    };
  }
  return appState[qId];
}

/* ==========================================================================
   VOICE & AUDIO ENHANCEMENT 1: "Speak-Clean Text" Formatter
   ========================================================================== */
function formatTextForSpeech(rawText, options = {}) {
  if (!rawText) return { spokenText: "", wordBoundaries: [] };

  let text = String(rawText);

  // 1. Expand common medical/exam shorthand into natural spoken words
  const medicalReplacements = [
    [/\bC\/F\b/gi, "clinical features"],
    [/\bD\/D\b|Δs\b/gi, "differential diagnosis"],
    [/\bMx\b/g, "management"],
    [/\bRx\b/g, "treatment"],
    [/\bH\/O\b/gi, "history of"],
    [/\bK\/C\/O\b/gi, "known case of"],
    [/\bb\/w\b/gi, "between"],
    [/\bw\.r\.t\.?\b/gi, "with respect to"],
    [/\bS\/S\b/gi, "signs and symptoms"],
    [/\bIx\b/g, "investigations"],
    [/\bCx\b/g, "complications"],
    [/\bDx\b/g, "diagnosis"],
    [/\bTx\b/g, "treatment"],
    [/\bPt\b/g, "patient"],
    [/\bPts\b/g, "patients"],
    [/->|→|⇒/g, " leads to "]
  ];

  for (const [pattern, replacement] of medicalReplacements) {
    text = text.replace(pattern, replacement);
  }

  // 2. Strip Markdown formatting & symbol clutter
  text = text
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/^#{1,6}\s*/gm, "")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1")
    .replace(/__([^_]+)__/g, "$1")
    .replace(/_([^_]+)_/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");

  // 3. Ensure bullet lines & short heading lines end with a period so TTS pauses naturally
  const lines = text.split(/\r?\n/).map(line => {
    let cleaned = line.replace(/^\s*[-*•+]\s+/, "").trim();
    if (!cleaned) return "";
    if (!/[.?!:;]$/.test(cleaned)) {
      cleaned += ".";
    }
    return cleaned;
  }).filter(Boolean);

  const spokenText = lines.join(" ").replace(/\s+/g, " ").trim();

  // 4. Build exact word-index character boundaries for karaoke & tap-to-start
  const wordBoundaries = [];
  const tokenRegex = /\S+/g;
  let match;
  let idx = 0;
  while ((match = tokenRegex.exec(spokenText)) !== null) {
    wordBoundaries.push({
      wordIdx: idx++,
      start: match.index,
      end: match.index + match[0].length,
      word: match[0]
    });
  }

  return { spokenText, wordBoundaries };
}

/* ==========================================================================
   VOICE & AUDIO ENHANCEMENT 2: Prioritize Natural / Neural Voices
   ========================================================================== */
function loadVoices() {
  const select = document.getElementById("ttsVoiceSelect");
  if (!select || !("speechSynthesis" in window)) return;

  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return;

  const preferredKeywords = ["natural", "neural", "enhanced", "premium", "siri", "google uk english", "google us english"];
  const isPreferred = (v) => preferredKeywords.some(kw => v.name.toLowerCase().includes(kw));

  const englishVoices = voices.filter(v => v.lang && v.lang.toLowerCase().startsWith("en"));
  const otherVoices = voices.filter(v => !v.lang || !v.lang.toLowerCase().startsWith("en"));

  const preferredEn = englishVoices.filter(isPreferred);
  const standardEn = englishVoices.filter(v => !isPreferred(v));

  select.innerHTML = "";

  const appendGroup = (label, list, prefix = "") => {
    if (!list.length) return;
    const group = document.createElement("optgroup");
    group.label = label;
    list.forEach(v => {
      const opt = document.createElement("option");
      opt.value = v.voiceURI;
      opt.textContent = `${prefix}${v.name} (${v.lang})`;
      group.appendChild(opt);
    });
    select.appendChild(group);
  };

  appendGroup("★ Natural & Neural Voices (Recommended)", preferredEn, "★ ");
  appendGroup("Standard English Voices", standardEn);
  appendGroup("Other Languages", otherVoices);

  // Auto-select best preferred voice if user hasn't manually chosen one yet
  if (userPrefs.selectedVoiceURI && voices.some(v => v.voiceURI === userPrefs.selectedVoiceURI)) {
    select.value = userPrefs.selectedVoiceURI;
  } else if (preferredEn.length > 0) {
    select.value = preferredEn[0].voiceURI;
    userPrefs.selectedVoiceURI = preferredEn[0].voiceURI;
    savePrefs();
  } else if (standardEn.length > 0) {
    select.value = standardEn[0].voiceURI;
  }
}

if ("speechSynthesis" in window) {
  window.speechSynthesis.onvoiceschanged = loadVoices;
}

/* ==========================================================================
   VOICE & AUDIO ENHANCEMENT 3: Separate Crisp / Revision Audio Target & Speeds
   ========================================================================== */
const SPEED_PRESETS = [1.0, 1.15, 1.25, 1.5, 1.75, 0.85];

function getAudioSourceText(question) {
  const qData = getQData(question.id);
  const target = userPrefs.audioTarget || "active";
  const tabKey = target === "active" ? activeAnswerTab : target;
  const content = (qData.answers[tabKey] || "").trim();

  if (!content) {
    // Fallback if selected target is empty
    const fallbackText = qData.answers[activeAnswerTab] || qData.answers.detailed || qData.answers.crisp || qData.answers.revision || question.text;
    return fallbackText;
  }
  return content;
}

function cycleSpeechSpeed() {
  const cur = Number(userPrefs.speechRate) || 1.0;
  const idx = SPEED_PRESETS.findIndex(s => Math.abs(s - cur) < 0.01);
  const next = SPEED_PRESETS[(idx + 1) % SPEED_PRESETS.length];
  userPrefs.speechRate = next;
  savePrefs();
  updateSpeedLabels();

  // If currently playing, restart smoothly from current word at new speed
  if (ttsState.isPlaying && !ttsState.isPaused) {
    const activeEl = document.querySelector(".tts-word.active-word");
    const wordIdx = activeEl ? Number(activeEl.dataset.wordIdx) : 0;
    startFromWordIndex(wordIdx);
  }
}

function updateSpeedLabels() {
  const label = `${Number(userPrefs.speechRate).toFixed(2).replace(/\.00$/, ".0")}x`;
  document.getElementById("dockBtnSpeed").textContent = label;
  document.getElementById("sideBtnSpeed").textContent = label;
}

/* ==========================================================================
   SPEECH PLAYBACK & KARAOKE HIGHLIGHTING
   ========================================================================== */
function renderAnswerWithKaraoke(rawText) {
  const view = document.getElementById("answerView");
  if (!rawText || !rawText.trim()) {
    view.innerHTML = `<p class="status-muted">No notes yet for this tab. Click <strong>✏️ Edit</strong> or use <strong>••• → Generate with Gemini/OpenAI</strong>.</p>`;
    return;
  }

  // If audio target differs from active tab, render standard formatted HTML;
  // otherwise tokenize words so tapping any word starts speech right there.
  const target = userPrefs.audioTarget || "active";
  const isTargetMatchingView = target === "active" || target === activeAnswerTab;

  if (!isTargetMatchingView) {
    view.innerHTML = markdownToHtml(rawText);
    return;
  }

  const { spokenText, wordBoundaries } = formatTextForSpeech(rawText);
  ttsState.spokenText = spokenText;
  ttsState.wordBoundaries = wordBoundaries;

  // Render interactive word tokens preserving line breaks
  const lines = rawText.split(/\r?\n/);
  let globalWordIdx = 0;
  const htmlLines = lines.map(line => {
    const trimmed = line.trim();
    if (!trimmed) return "";
    const isHeading = /^#{1,3}\s+/.test(trimmed);
    const cleanDisplay = trimmed.replace(/^#{1,3}\s+/, "");
    const words = cleanDisplay.split(/\s+/).map(w => {
      const span = `<span class="tts-word" data-word-idx="${globalWordIdx}">${escapeHtml(w)}</span>`;
      globalWordIdx++;
      return span;
    }).join(" ");
    return isHeading ? `<h3>${words}</h3>` : `<p>${words}</p>`;
  });

  view.innerHTML = htmlLines.join("");
}

function startFromWordIndex(startWordIdx = 0) {
  if (!("speechSynthesis" in window)) {
    alert("Speech synthesis is not supported in this browser.");
    return;
  }

  window.speechSynthesis.cancel();
  const question = filteredList[currentQIndex];
  if (!question) return;

  const rawSource = getAudioSourceText(question);
  const { spokenText, wordBoundaries } = formatTextForSpeech(rawSource);
  ttsState.spokenText = spokenText;
  ttsState.wordBoundaries = wordBoundaries;

  if (!spokenText) return;

  const safeIdx = Math.max(0, Math.min(startWordIdx, wordBoundaries.length - 1));
  const charOffset = wordBoundaries[safeIdx] ? wordBoundaries[safeIdx].start : 0;
  const sliceToSpeak = spokenText.slice(charOffset);

  const utterance = new SpeechSynthesisUtterance(sliceToSpeak);
  const voices = window.speechSynthesis.getVoices();
  const chosenVoice = voices.find(v => v.voiceURI === userPrefs.selectedVoiceURI);
  if (chosenVoice) utterance.voice = chosenVoice;
  utterance.rate = Number(userPrefs.speechRate) || 1.0;

  utterance.onboundary = (event) => {
    if (event.name === "word") {
      const absoluteChar = charOffset + event.charIndex;
      const found = wordBoundaries.find(b => absoluteChar >= b.start && absoluteChar <= b.end + 1);
      if (found) {
        highlightWordToken(found.wordIdx);
      }
    }
  };

  utterance.onend = () => {
    clearWordHighlights();
    ttsState.isPlaying = false;
    ttsState.isPaused = false;
    updatePlayButtons();

    if (ttsState.playingQueue && ttsState.queue.length > 0) {
      const nextId = ttsState.queue.shift();
      updateQueueBadge();
      const idx = filteredList.findIndex(q => q.id === nextId);
      if (idx !== -1) {
        openReader(idx);
        setTimeout(() => startFromWordIndex(0), 300);
      }
    } else if (userPrefs.autoNext && currentQIndex < filteredList.length - 1) {
      openReader(currentQIndex + 1);
      setTimeout(() => startFromWordIndex(0), 350);
    }
  };

  ttsState.utterance = utterance;
  ttsState.isPlaying = true;
  ttsState.isPaused = false;
  updatePlayButtons();
  window.speechSynthesis.speak(utterance);
}

function togglePlayPauseAudio() {
  if (!("speechSynthesis" in window)) return;
  if (ttsState.isPlaying && !ttsState.isPaused) {
    window.speechSynthesis.pause();
    ttsState.isPaused = true;
    updatePlayButtons();
  } else if (ttsState.isPaused) {
    window.speechSynthesis.resume();
    ttsState.isPaused = false;
    updatePlayButtons();
  } else {
    startFromWordIndex(0);
  }
}

function stopAudio() {
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
  ttsState.isPlaying = false;
  ttsState.isPaused = false;
  ttsState.playingQueue = false;
  clearWordHighlights();
  updatePlayButtons();
}

function highlightWordToken(wordIdx) {
  document.querySelectorAll(".tts-word.active-word").forEach(el => el.classList.remove("active-word"));
  const target = document.querySelector(`.tts-word[data-word-idx="${wordIdx}"]`);
  if (target) {
    target.classList.add("active-word");
    target.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
}

function clearWordHighlights() {
  document.querySelectorAll(".tts-word.active-word").forEach(el => el.classList.remove("active-word"));
}

function updatePlayButtons() {
  const isActivelySpeaking = ttsState.isPlaying && !ttsState.isPaused;
  document.getElementById("dockBtnPlayPause").textContent = isActivelySpeaking ? "⏸️ Pause" : "▶️ Play";
  document.getElementById("sideBtnPlayPause").textContent = isActivelySpeaking ? "⏸️" : "▶️";
}

/* ==========================================================================
   SCREEN 1: Q-BANK RENDERING, FILTERING & SPRINT SORTING
   ========================================================================== */
function populateChapterSelect() {
  const select = document.getElementById("chapterFilterSelect");
  const chapters = [...new Set(HAQS.map(q => q.chapter))];
  chapters.forEach(ch => {
    const opt = document.createElement("option");
    opt.value = ch;
    opt.textContent = ch;
    select.appendChild(opt);
  });
}

function applyFiltersAndRender() {
  const query = searchQuery.trim().toLowerCase();

  let list = HAQS.filter(q => {
    const data = getQData(q.id);

    if (currentFilter === "pending" && data.done) return false;
    if (currentFilter === "completed" && !data.done) return false;
    if (["easy", "med", "hard"].includes(currentFilter) && data.confidence !== currentFilter) return false;

    if (currentChapter !== "all" && q.chapter !== currentChapter) return false;

    if (currentWeightage === "LAQ" && q.type !== "LAQ") return false;
    if (currentWeightage === "SAQ" && q.type === "LAQ") return false;
    if (currentWeightage === "high-repeat" && q.stars < 4) return false;

    if (query) {
      const notesBlob = `${data.answers.detailed} ${data.answers.crisp} ${data.answers.revision}`.toLowerCase();
      const matchText = q.text.toLowerCase().includes(query) ||
                        q.chapter.toLowerCase().includes(query) ||
                        notesBlob.includes(query);
      if (!matchText) return false;
    }

    return true;
  });

  // 3-Month Sprint Sorting
  if (currentSort === "hard-first") {
    const rank = { hard: 0, med: 1, easy: 3 };
    list.sort((a, b) => {
      const da = getQData(a.id);
      const db = getQData(b.id);
      const ra = da.confidence ? rank[da.confidence] : 2;
      const rb = db.confidence ? rank[db.confidence] : 2;
      return ra - rb || b.stars - a.stars;
    });
  } else if (currentSort === "repeat-desc") {
    list.sort((a, b) => b.stars - a.stars);
  } else if (currentSort === "shuffle-weak") {
    list = list.filter(q => !getQData(q.id).done || getQData(q.id).confidence === "hard");
    for (let i = list.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [list[i], list[j]] = [list[j], list[i]];
    }
  }

  filteredList = list;
  renderQBankList(list);
  updateStats();
}

function updateStats() {
  const total = HAQS.length;
  const completed = HAQS.filter(q => getQData(q.id).done).length;
  const pct = total ? Math.round((completed / total) * 100) : 0;

  document.getElementById("statCompleted").textContent = completed;
  document.getElementById("statTotal").textContent = total;
  document.getElementById("statPercent").textContent = `(${pct}%)`;
}

function renderQBankList(list) {
  const container = document.getElementById("qbankContainer");
  if (!list.length) {
    container.innerHTML = `<p class="status-muted" style="text-align:center;padding:32px;">No Paediatrics questions match your current filter.</p>`;
    return;
  }

  // Group by chapter when in syllabus order
  if (currentSort === "syllabus") {
    const groups = new Map();
    list.forEach((q, idx) => {
      if (!groups.has(q.chapter)) groups.set(q.chapter, []);
      groups.get(q.chapter).push({ q, idx });
    });

    container.innerHTML = [...groups.entries()].map(([chapter, items]) => `
      <section class="chapter-group">
        <div class="chapter-heading">
          <span>${escapeHtml(chapter)}</span>
          <span>${items.length} Qs</span>
        </div>
        ${items.map(({ q, idx }) => renderQuestionCardHtml(q, idx)).join("")}
      </section>
    `).join("");
  } else {
    container.innerHTML = list.map((q, idx) => renderQuestionCardHtml(q, idx)).join("");
  }
}

function renderQuestionCardHtml(q, filteredIdx) {
  const data = getQData(q.id);
  const starsStr = "★".repeat(Math.min(q.stars, 8)) + (q.stars > 8 ? ` (${q.stars}★)` : "");
  const hasNotes = Boolean(data.answers.detailed || data.answers.crisp || data.answers.revision);
  const imgCount = (appImages[q.id] || []).length;

  return `
    <article class="question-row ${data.done ? "is-done" : ""}" data-filtered-idx="${filteredIdx}">
      <div class="q-row-left">
        <button class="q-check-btn ${data.done ? "checked" : ""}" data-toggle-id="${q.id}" title="Mark Done">
          ${data.done ? "✓" : ""}
        </button>
        <div>
          <div class="q-title-text">${escapeHtml(q.text)}</div>
          <div class="q-sub-meta">
            <span class="tag-pill ${q.type === "LAQ" ? "tag-laq" : ""}">${q.type} (${q.marks})</span>
            <span class="tag-pill tag-stars">${starsStr}</span>
            <span>${escapeHtml(q.chapter)}</span>
            ${hasNotes ? `<span class="tag-pill">📝 Notes</span>` : ""}
            ${imgCount ? `<span class="tag-pill">🖼️ ${imgCount}</span>` : ""}
          </div>
        </div>
      </div>
      <div class="q-row-right">
        <span class="conf-indicator ${data.confidence || ""}" title="Confidence: ${data.confidence || "Unrated"}"></span>
      </div>
    </article>
  `;
}

/* ==========================================================================
   SCREEN 2 & 3: READER MODAL, TABS, STUDY MODES & DIAGRAMS
   ========================================================================== */
function openReader(filteredIdx) {
  if (filteredIdx < 0 || filteredIdx >= filteredList.length) return;
  stopAudio();
  currentQIndex = filteredIdx;
  isEditing = false;

  document.getElementById("screenReader").hidden = false;
  renderReader();
}

function closeReader() {
  stopAudio();
  document.body.classList.remove("focus-mode");
  document.getElementById("screenReader").hidden = true;
  applyFiltersAndRender();
}

function renderReader() {
  const q = filteredList[currentQIndex];
  if (!q) return;
  const data = getQData(q.id);

  document.getElementById("readerCounter").textContent = `${currentQIndex + 1} / ${filteredList.length}`;
  document.getElementById("readerChapterBadge").textContent = q.chapter;
  document.getElementById("readerTypeBadge").textContent = `${q.type} • ${q.marks}`;
  document.getElementById("readerStarsBadge").textContent = `${"★".repeat(Math.min(q.stars, 8))} (${q.stars}x Repeat)`;
  document.getElementById("readerQuestionTitle").textContent = q.text;

  // Done & Confidence Traffic Light
  const doneBtn = document.getElementById("btnToggleDone");
  doneBtn.classList.toggle("active", Boolean(data.done));
  doneBtn.textContent = data.done ? "✓ Completed" : "✓ Done";

  document.querySelectorAll(".tl-dot").forEach(dot => {
    dot.classList.toggle("active", dot.dataset.conf === data.confidence);
  });

  // Tabs
  document.querySelectorAll(".ans-tab").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.tab === activeAnswerTab);
  });

  // Editor vs View
  const view = document.getElementById("answerView");
  const editor = document.getElementById("answerEditor");
  const activeText = data.answers[activeAnswerTab] || "";

  if (isEditing) {
    view.hidden = true;
    editor.hidden = false;
    document.getElementById("answerTextarea").value = activeText;
  } else {
    view.hidden = false;
    editor.hidden = true;
    renderAnswerWithKaraoke(activeText);
  }

  // Recall Blur Handling
  const recallBanner = document.getElementById("recallBanner");
  if (currentMode === "recall") {
    recallBanner.hidden = false;
    view.classList.add("recall-blurred");
  } else {
    recallBanner.hidden = true;
    view.classList.remove("recall-blurred");
  }

  renderDiagrams(q.id);
}

function renderDiagrams(qId) {
  const imgs = appImages[qId] || [];
  document.getElementById("diagramCount").textContent = imgs.length;
  const gallery = document.getElementById("diagramGallery");
  const companion = document.getElementById("companionPanel");

  if (!imgs.length) {
    gallery.innerHTML = `<p class="status-muted">No diagrams attached yet. Upload, paste (Ctrl/Cmd+V), or search Google Images.</p>`;
    companion.hidden = true;
    return;
  }

  gallery.innerHTML = imgs.map((src, idx) => `
    <div class="diagram-card">
      <img src="${src}" alt="Diagram ${idx + 1}" data-zoom-src="${src}" />
      <div class="diagram-card-actions">
        <button class="btn-icon" data-pin-idx="${idx}" title="Pin to Companion">📌</button>
        <button class="btn-icon" data-clean-idx="${idx}" title="Clean/Whiten Scan">✨</button>
        <button class="btn-icon" data-del-img="${idx}" title="Delete Diagram">🗑️</button>
      </div>
    </div>
  `).join("");

  // Show first diagram in sticky companion card automatically
  document.getElementById("companionImg").src = imgs[0];
  companion.hidden = false;
}

/* ==========================================================================
   AI GENERATION (GEMINI / OPENAI) & PDF/TXT IMPORT
   ========================================================================== */
async function generateAnswerWithAI(provider) {
  const q = filteredList[currentQIndex];
  const apiKeys = loadJson(KEYS.API_KEYS, {});
  const key = provider === "gemini" ? apiKeys.gemini : apiKeys.openai;

  if (!key) {
    alert(`Please enter your ${provider.toUpperCase()} API key inside the ☁️ Sync / Settings modal first.`);
    document.getElementById("syncModal").hidden = false;
    return;
  }

  const styleInstruction = activeAnswerTab === "crisp"
    ? "Write concise, high-yield exam bullet points with bold keywords suitable for rapid revision."
    : activeAnswerTab === "revision"
      ? "Write ultra-short 60-second memory triggers, mnemonics, and numerical cutoffs."
      : "Write a structured Final Year MBBS university exam answer with headings (Definition, Etiology, Pathogenesis, Clinical Features, Investigations, Management).";

  const prompt = `Subject: Paediatrics (Final Year MBBS). Question: "${q.text}". ${styleInstruction}`;
  const view = document.getElementById("answerView");
  view.innerHTML = `<p>⏳ Generating ${activeAnswerTab} answer via ${provider.toUpperCase()}...</p>`;

  try {
    let generated = "";
    if (provider === "gemini") {
      const resp = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(key)}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
      });
      const json = await resp.json();
      generated = json?.candidates?.[0]?.content?.parts?.[0]?.text || "";
    } else {
      const resp = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${key}`
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          messages: [{ role: "user", content: prompt }]
        })
      });
      const json = await resp.json();
      generated = json?.choices?.[0]?.message?.content || "";
    }

    if (!generated) throw new Error("Empty response from AI provider.");
    getQData(q.id).answers[activeAnswerTab] = generated;
    saveState();
    renderReader();
  } catch (err) {
    alert(`AI Generation failed: ${err.message}`);
    renderReader();
  }
}

/* ==========================================================================
   IMAGE CLEANER MODAL (BRIGHTNESS / CONTRAST / SHARPEN)
   ========================================================================== */
function openImageCleaner(qId, imgIdx) {
  const src = (appImages[qId] || [])[imgIdx];
  if (!src) return;
  const img = new Image();
  img.onload = () => {
    cleanerTarget = { qId, imgIdx, origImg: img };
    document.getElementById("cleanBrightness").value = 110;
    document.getElementById("cleanContrast").value = 130;
    document.getElementById("cleanSharpen").value = 30;
    renderCleanerCanvas();
    document.getElementById("imageCleanerModal").hidden = false;
  };
  img.src = src;
}

function renderCleanerCanvas() {
  const { origImg } = cleanerTarget;
  if (!origImg) return;
  const canvas = document.getElementById("cleanerCanvas");
  const ctx = canvas.getContext("2d");
  canvas.width = origImg.width;
  canvas.height = origImg.height;

  const b = document.getElementById("cleanBrightness").value;
  const c = document.getElementById("cleanContrast").value;
  ctx.filter = `brightness(${b}%) contrast(${c}%)`;
  ctx.drawImage(origImg, 0, 0);
}

/* ==========================================================================
   FIREBASE FIRESTORE SYNC & JSON BACKUP
   ========================================================================== */
function initFirebaseFromSavedConfig() {
  const rawCfg = localStorage.getItem(KEYS.FIREBASE_CFG);
  if (!rawCfg || typeof firebase === "undefined") return;
  try {
    const cfg = JSON.parse(rawCfg);
    if (!firebase.apps.length) firebase.initializeApp(cfg);
    db = firebase.firestore();
    firebase.auth().signInAnonymously().then(cred => {
      currentUser = cred.user;
      document.getElementById("firebaseStatusText").textContent = `Connected (${currentUser.uid.slice(0, 6)}...)`;
      pullFromFirestore();
    });
  } catch (e) {
    console.warn("Firebase init skipped:", e.message);
  }
}

async function syncToFirestore() {
  if (!db || !currentUser) return;
  try {
    await db.collection("haq_paediatrics_users").doc(currentUser.uid).set({
      state: appState,
      updatedAt: Date.now()
    }, { merge: true });
  } catch (e) {
    console.warn("Firestore sync error:", e);
  }
}

async function pullFromFirestore() {
  if (!db || !currentUser) return;
  const doc = await db.collection("haq_paediatrics_users").doc(currentUser.uid).get();
  if (doc.exists && doc.data().state) {
    appState = Object.assign({}, appState, doc.data().state);
    localStorage.setItem(KEYS.STATE, JSON.stringify(appState));
    applyFiltersAndRender();
  }
}

function exportBackupJson() {
  const payload = {
    subject: "Paediatrics",
    exportedAt: new Date().toISOString(),
    state: appState,
    images: appImages
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `Paediatrics_HAQ_Backup_${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
}

/* ==========================================================================
   HELPERS & EVENT LISTENERS
   ========================================================================== */
function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, m => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[m]));
}

function markdownToHtml(md) {
  return escapeHtml(md)
    .replace(/^### (.*$)/gim, "<h3>$1</h3>")
    .replace(/^## (.*$)/gim, "<h2>$1</h2>")
    .replace(/^# (.*$)/gim, "<h1>$1</h1>")
    .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.*?)\*/g, "<em>$1</em>")
    .replace(/^\s*[-*•]\s+(.*$)/gim, "<li>$1</li>")
    .replace(/\n/g, "<br>");
}

function applyTheme(themeName) {
  document.documentElement.setAttribute("data-theme", themeName);
  document.getElementById("globalThemeSelect").value = themeName;
  document.querySelectorAll(".swatch-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.theme === themeName);
  });
}

function updateQueueBadge() {
  document.getElementById("queueCount").textContent = ttsState.queue.length;
}

document.addEventListener("DOMContentLoaded", () => {
  populateChapterSelect();
  applyTheme(userPrefs.theme);
  document.documentElement.style.setProperty("--reader-font-size", `${userPrefs.fontSize}px`);
  document.getElementById("fontSizeSlider").value = userPrefs.fontSize;
  document.getElementById("fontSizeVal").textContent = userPrefs.fontSize;
  document.getElementById("audioSourceSelect").value = userPrefs.audioTarget || "active";
  updateSpeedLabels();
  loadVoices();
  applyFiltersAndRender();
  initFirebaseFromSavedConfig();

  // Build Aa Theme Swatches
  const themes = ["paper", "sepia", "mint", "slate", "dark", "amoled", "nord", "solarized", "rose"];
  const swatchWrap = document.getElementById("aaThemeSwatches");
  swatchWrap.innerHTML = themes.map(t => `<button class="swatch-btn ${t === userPrefs.theme ? "active" : ""}" data-theme="${t}">${t}</button>`).join("");

  // Screen 1 Filters
  document.getElementById("statusFilterGroup").addEventListener("click", e => {
    const pill = e.target.closest(".pill");
    if (!pill) return;
    document.querySelectorAll(".pill").forEach(p => p.classList.remove("active"));
    pill.classList.add("active");
    currentFilter = pill.dataset.filter;
    applyFiltersAndRender();
  });

  document.getElementById("chapterFilterSelect").addEventListener("change", e => {
    currentChapter = e.target.value;
    applyFiltersAndRender();
  });

  document.getElementById("weightageFilterSelect").addEventListener("change", e => {
    currentWeightage = e.target.value;
    applyFiltersAndRender();
  });

  document.getElementById("sortOrderSelect").addEventListener("change", e => {
    currentSort = e.target.value;
    applyFiltersAndRender();
  });

  const searchInput = document.getElementById("searchInput");
  const clearSearchBtn = document.getElementById("btnClearSearch");
  searchInput.addEventListener("input", e => {
    searchQuery = e.target.value;
    clearSearchBtn.hidden = !searchQuery;
    applyFiltersAndRender();
  });
  clearSearchBtn.addEventListener("click", () => {
    searchQuery = "";
    searchInput.value = "";
    clearSearchBtn.hidden = true;
    applyFiltersAndRender();
  });

  // Theme & Save File
  document.getElementById("globalThemeSelect").addEventListener("change", e => applyTheme(e.target.value));
  document.getElementById("btnSetDefaultTheme").addEventListener("click", () => {
    userPrefs.theme = document.getElementById("globalThemeSelect").value;
    savePrefs();
    alert(`Saved "${userPrefs.theme}" as your default Paediatrics theme.`);
  });
  document.getElementById("btnSaveFile").addEventListener("click", exportBackupJson);

  // Q-Bank Card Clicks
  document.getElementById("qbankContainer").addEventListener("click", e => {
    const checkBtn = e.target.closest("[data-toggle-id]");
    if (checkBtn) {
      e.stopPropagation();
      const id = checkBtn.dataset.toggleId;
      const d = getQData(id);
      d.done = !d.done;
      saveState();
      applyFiltersAndRender();
      return;
    }
    const row = e.target.closest(".question-row");
    if (row) {
      openReader(Number(row.dataset.filteredIdx));
    }
  });

  // Reader Topbar Controls
  document.getElementById("btnBackToBank").addEventListener("click", closeReader);
  document.getElementById("btnPrevQ").addEventListener("click", () => openReader(currentQIndex - 1));
  document.getElementById("btnNextQ").addEventListener("click", () => openReader(currentQIndex + 1));

  document.getElementById("btnToggleDone").addEventListener("click", () => {
    const q = filteredList[currentQIndex];
    const d = getQData(q.id);
    d.done = !d.done;
    saveState();
    renderReader();
  });

  document.querySelectorAll(".tl-dot").forEach(dot => {
    dot.addEventListener("click", () => {
      const q = filteredList[currentQIndex];
      const d = getQData(q.id);
      d.confidence = dot.dataset.conf;
      if (dot.dataset.conf === "hard") {
        d.done = true; // Red dot also marks question completed
      }
      saveState();
      renderReader();
    });
  });

  // 3-Way Study Mode Switch
  document.querySelectorAll(".mode-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".mode-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentMode = btn.dataset.mode;
      const modal = document.getElementById("screenReader");
      const streamBar = document.getElementById("streamStudioBar");
      modal.classList.toggle("stream-active", currentMode === "stream");
      streamBar.hidden = currentMode !== "stream";
      renderReader();
    });
  });

  document.getElementById("streamThemeSelect").addEventListener("change", e => {
    const modal = document.getElementById("screenReader");
    modal.classList.remove("stream-cyber", "stream-typewriter", "stream-zen", "stream-terminal");
    modal.classList.add(`stream-${e.target.value}`);
  });

  document.getElementById("btnRevealRecall").addEventListener("click", () => {
    document.getElementById("answerView").classList.remove("recall-blurred");
  });

  // Aa Popover
  document.getElementById("btnToggleAa").addEventListener("click", () => {
    const pop = document.getElementById("aaPopover");
    pop.hidden = !pop.hidden;
  });

  swatchWrap.addEventListener("click", e => {
    const btn = e.target.closest(".swatch-btn");
    if (!btn) return;
    userPrefs.theme = btn.dataset.theme;
    savePrefs();
    applyTheme(userPrefs.theme);
  });

  document.getElementById("fontSizeSlider").addEventListener("input", e => {
    userPrefs.fontSize = Number(e.target.value);
    document.getElementById("fontSizeVal").textContent = userPrefs.fontSize;
    document.documentElement.style.setProperty("--reader-font-size", `${userPrefs.fontSize}px`);
    savePrefs();
  });

  document.querySelectorAll("[data-spacing]").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-spacing]").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const col = document.getElementById("readerMainColumn");
      col.classList.remove("spacing-relaxed", "spacing-compact");
      col.classList.add(`spacing-${btn.dataset.spacing}`);
    });
  });

  document.querySelectorAll("[data-width]").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-width]").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const col = document.getElementById("readerMainColumn");
      col.classList.remove("width-65ch", "width-full");
      col.classList.add(`width-${btn.dataset.width}`);
    });
  });

  document.getElementById("btnFocusMode").addEventListener("click", () => {
    document.body.classList.toggle("focus-mode");
  });

  // Answer Tabs & Study Tools
  document.querySelectorAll(".ans-tab").forEach(btn => {
    btn.addEventListener("click", () => {
      stopAudio();
      activeAnswerTab = btn.dataset.tab;
      isEditing = false;
      renderReader();
    });
  });

  document.getElementById("btnOutlineToggle").addEventListener("click", () => {
    outlineCollapsed = !outlineCollapsed;
    document.getElementById("answerView").classList.toggle("outline-collapsed", outlineCollapsed);
  });

  document.getElementById("btnEditToggle").addEventListener("click", () => {
    isEditing = !isEditing;
    renderReader();
  });

  document.getElementById("btnSaveEdit").addEventListener("click", () => {
    const q = filteredList[currentQIndex];
    getQData(q.id).answers[activeAnswerTab] = document.getElementById("answerTextarea").value;
    saveState();
    isEditing = false;
    renderReader();
  });

  document.getElementById("btnCancelEdit").addEventListener("click", () => {
    isEditing = false;
    renderReader();
  });

  // ••• Menu Actions
  document.getElementById("btnMoreMenu").addEventListener("click", () => {
    const menu = document.getElementById("moreMenuDropdown");
    menu.hidden = !menu.hidden;
  });

  document.getElementById("actAiGemini").addEventListener("click", () => {
    document.getElementById("moreMenuDropdown").hidden = true;
    generateAnswerWithAI("gemini");
  });

  document.getElementById("actAiOpenAI").addEventListener("click", () => {
    document.getElementById("moreMenuDropdown").hidden = true;
    generateAnswerWithAI("openai");
  });

  document.getElementById("actImportFile").addEventListener("click", () => {
    document.getElementById("moreMenuDropdown").hidden = true;
    document.getElementById("docImportInput").click();
  });

  document.getElementById("docImportInput").addEventListener("change", async e => {
    const file = e.target.files[0];
    if (!file) return;
    const text = await file.text();
    const q = filteredList[currentQIndex];
    getQData(q.id).answers[activeAnswerTab] = text;
    saveState();
    renderReader();
  });

  document.getElementById("actPasteClipboard").addEventListener("click", async () => {
    document.getElementById("moreMenuDropdown").hidden = true;
    const clip = await navigator.clipboard.readText();
    const q = filteredList[currentQIndex];
    getQData(q.id).answers[activeAnswerTab] = clip;
    saveState();
    renderReader();
  });

  document.getElementById("actClearTab").addEventListener("click", () => {
    document.getElementById("moreMenuDropdown").hidden = true;
    const q = filteredList[currentQIndex];
    getQData(q.id).answers[activeAnswerTab] = "";
    saveState();
    renderReader();
  });

  document.getElementById("actDeleteAllAns").addEventListener("click", () => {
    document.getElementById("moreMenuDropdown").hidden = true;
    if (!confirm("Delete Detailed, Crisp, and Revision notes for this question?")) return;
    const q = filteredList[currentQIndex];
    getQData(q.id).answers = { detailed: "", crisp: "", revision: "" };
    saveState();
    renderReader();
  });

  // Tap-to-start from any word
  document.getElementById("answerView").addEventListener("click", e => {
    const wordEl = e.target.closest(".tts-word");
    if (wordEl) {
      startFromWordIndex(Number(wordEl.dataset.wordIdx));
    }
  });

  // Diagrams & Companion Panel
  document.getElementById("diagramsToggleHeader").addEventListener("click", () => {
    const body = document.getElementById("diagramsBody");
    body.hidden = !body.hidden;
    document.getElementById("diagramsChevron").textContent = body.hidden ? "▶" : "▼";
  });

  document.getElementById("diagramFileInput").addEventListener("change", e => {
    const q = filteredList[currentQIndex];
    if (!appImages[q.id]) appImages[q.id] = [];
    Array.from(e.target.files).forEach(file => {
      const reader = new FileReader();
      reader.onload = ev => {
        appImages[q.id].push(ev.target.result);
        saveImages();
        renderDiagrams(q.id);
      };
      reader.readAsDataURL(file);
    });
  });

  document.getElementById("btnGoogleImageSearch").addEventListener("click", () => {
    const q = filteredList[currentQIndex];
    const query = encodeURIComponent(`paediatrics ${q.text.slice(0, 65)} diagram flowchart`);
    window.open(`https://www.google.com/search?tbm=isch&q=${query}`, "_blank");
  });

  document.getElementById("diagramGallery").addEventListener("click", e => {
    const q = filteredList[currentQIndex];
    const zoomImg = e.target.closest("[data-zoom-src]");
    if (zoomImg) {
      document.getElementById("lightboxImg").src = zoomImg.dataset.zoomSrc;
      document.getElementById("lightboxModal").hidden = false;
      return;
    }
    const pinBtn = e.target.closest("[data-pin-idx]");
    if (pinBtn) {
      const src = appImages[q.id][Number(pinBtn.dataset.pinIdx)];
      document.getElementById("companionImg").src = src;
      document.getElementById("companionPanel").hidden = false;
      return;
    }
    const cleanBtn = e.target.closest("[data-clean-idx]");
    if (cleanBtn) {
      openImageCleaner(q.id, Number(cleanBtn.dataset.cleanIdx));
      return;
    }
    const delBtn = e.target.closest("[data-del-img]");
    if (delBtn) {
      appImages[q.id].splice(Number(delBtn.dataset.delImg), 1);
      saveImages();
      renderDiagrams(q.id);
    }
  });

  document.getElementById("btnCloseCompanion").addEventListener("click", () => {
    document.getElementById("companionPanel").hidden = true;
  });
  document.getElementById("btnCompanionZoom").addEventListener("click", () => {
    document.getElementById("lightboxImg").src = document.getElementById("companionImg").src;
    document.getElementById("lightboxModal").hidden = false;
  });
  document.getElementById("btnCompanionClean").addEventListener("click", () => {
    const q = filteredList[currentQIndex];
    openImageCleaner(q.id, 0);
  });

  ["cleanBrightness", "cleanContrast", "cleanSharpen"].forEach(id => {
    document.getElementById(id).addEventListener("input", renderCleanerCanvas);
  });

  document.getElementById("btnApplyCleanImage").addEventListener("click", () => {
    const canvas = document.getElementById("cleanerCanvas");
    const { qId, imgIdx } = cleanerTarget;
    appImages[qId][imgIdx] = canvas.toDataURL("image/jpeg", 0.9);
    saveImages();
    document.getElementById("imageCleanerModal").hidden = true;
    renderDiagrams(qId);
  });

  // Audio Dock & Floating Side Controls
  document.getElementById("dockBtnPlayPause").addEventListener("click", togglePlayPauseAudio);
  document.getElementById("sideBtnPlayPause").addEventListener("click", togglePlayPauseAudio);
  document.getElementById("dockBtnStop").addEventListener("click", stopAudio);
  document.getElementById("sideBtnStop").addEventListener("click", stopAudio);
  document.getElementById("dockBtnSpeed").addEventListener("click", cycleSpeechSpeed);
  document.getElementById("sideBtnSpeed").addEventListener("click", cycleSpeechSpeed);

  document.getElementById("dockBtnAutoNext").addEventListener("click", e => {
    userPrefs.autoNext = !userPrefs.autoNext;
    savePrefs();
    e.target.textContent = `🔁 Auto-Next: ${userPrefs.autoNext ? "On" : "Off"}`;
  });

  document.getElementById("audioSourceSelect").addEventListener("change", e => {
    userPrefs.audioTarget = e.target.value;
    savePrefs();
    if (ttsState.isPlaying) {
      startFromWordIndex(0);
    } else {
      renderReader();
    }
  });

  document.getElementById("ttsVoiceSelect").addEventListener("change", e => {
    userPrefs.selectedVoiceURI = e.target.value;
    savePrefs();
    if (ttsState.isPlaying && !ttsState.isPaused) {
      startFromWordIndex(0);
    }
  });

  document.getElementById("btnAddToQueue").addEventListener("click", () => {
    const q = filteredList[currentQIndex];
    if (!ttsState.queue.includes(q.id)) {
      ttsState.queue.push(q.id);
      updateQueueBadge();
    }
  });

  document.getElementById("btnPlayQueue").addEventListener("click", () => {
    if (!ttsState.queue.length) {
      alert("Queue is empty. Click '+ Queue' on questions you want to listen to sequentially.");
      return;
    }
    ttsState.playingQueue = true;
    const firstId = ttsState.queue.shift();
    updateQueueBadge();
    const idx = filteredList.findIndex(q => q.id === firstId);
    if (idx !== -1) {
      openReader(idx);
      startFromWordIndex(0);
    }
  });

  document.getElementById("mp3FileInput").addEventListener("change", e => {
    const file = e.target.files[0];
    if (!file) return;
    const player = document.getElementById("localMp3Player");
    player.src = URL.createObjectURL(file);
    player.hidden = false;
    player.play();
  });

  // Sync & Settings Modal
  document.getElementById("btnOpenSyncModal").addEventListener("click", () => {
    const apiKeys = loadJson(KEYS.API_KEYS, {});
    document.getElementById("geminiApiKeyInput").value = apiKeys.gemini || "";
    document.getElementById("openaiApiKeyInput").value = apiKeys.openai || "";
    document.getElementById("firebaseConfigInput").value = localStorage.getItem(KEYS.FIREBASE_CFG) || "";
    document.getElementById("syncModal").hidden = false;
  });

  ["geminiApiKeyInput", "openaiApiKeyInput"].forEach(id => {
    document.getElementById(id).addEventListener("change", () => {
      const keys = {
        gemini: document.getElementById("geminiApiKeyInput").value.trim(),
        openai: document.getElementById("openaiApiKeyInput").value.trim()
      };
      localStorage.setItem(KEYS.API_KEYS, JSON.stringify(keys));
    });
  });

  document.getElementById("btnExportJsonModal").addEventListener("click", exportBackupJson);
  document.getElementById("importJsonInput").addEventListener("change", async e => {
    const file = e.target.files[0];
    if (!file) return;
    const imported = JSON.parse(await file.text());
    if (imported.state) appState = imported.state;
    if (imported.images) appImages = imported.images;
    saveState();
    saveImages();
    applyFiltersAndRender();
    alert("Paediatrics HAQ backup restored!");
  });

  document.getElementById("btnFirebaseConnect").addEventListener("click", () => {
    const cfgRaw = document.getElementById("firebaseConfigInput").value.trim();
    localStorage.setItem(KEYS.FIREBASE_CFG, cfgRaw);
    initFirebaseFromSavedConfig();
  });

  document.getElementById("btnBulkWipe").addEventListener("click", () => {
    if (!confirm("Wipe all Paediatrics progress, notes, and diagrams? Your Medicine Q-bank will NOT be affected.")) return;
    appState = structuredClone(INITIAL_STATE);
    appImages = structuredClone(INITIAL_IMAGES);
    localStorage.removeItem(KEYS.STATE);
    localStorage.removeItem(KEYS.IMAGES);
    applyFiltersAndRender();
    document.getElementById("syncModal").hidden = true;
  });

  document.querySelectorAll(".close-modal").forEach(btn => {
    btn.addEventListener("click", () => {
      document.getElementById(btn.dataset.close).hidden = true;
    });
  });
});
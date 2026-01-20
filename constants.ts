
import { ContentData } from './types';

export const CONTENT: Record<'en' | 'mm', ContentData> = {
  en: {
    header: {
      title: "HIV Clinical Management Guidelines",
      subtitle: "Integrated Management of OIs and NCDs",
      version: "6th Edition"
    },
    intro: "Clinicians in Myanmar should manage opportunistic infections (OIs) and non-communicable comorbidities through integrated screening, prophylaxis, and specific treatment protocols. Late diagnosis remains the primary factor for HIV-related morbidity and mortality.",
    sections: {
      ois: {
        title: "Management of Major OIs",
        intro: "Prevention, diagnosis, and treatment must often be addressed before or alongside ART initiation.",
        items: {
          tb: {
            title: "Tuberculosis (TB)",
            content: [
              "Screening: 4-symptom screen at every visit (cough, fever, weight loss, night sweats).",
              "Diagnosis: GeneXpert (sputum molecular test). LF-LAM for ill patients or CD4 <100.",
              "Treatment: 2 months HRZE followed by 4 months HR.",
              "ART Timing: Start TB treatment first, then ART within 2 weeks (delay 4-8 weeks for TB Meningitis).",
              "TPT Prophylaxis: 3HP (rifapentine + isoniazid) for 3 months."
            ]
          },
          crypto: {
            title: "Cryptococcal Disease",
            content: [
              "Screening: CrAg screening for adults/adolescents with CD4 <100.",
              "Treatment: Single high dose (10 mg/kg) Liposomal Amphotericin B + 14 days flucytosine and fluconazole.",
              "ART Timing: Defer ART by 4–6 weeks to avoid IRIS."
            ]
          },
          histo: {
            title: "Histoplasmosis & Talaromycosis",
            content: [
              "Histoplasmosis: Diagnosed via antigen. Severe cases: Liposomal Ampho B (2 weeks). Start ART ASAP if no CNS involvement.",
              "Talaromycosis: Common in Myanmar. Skin scraping for Giemsa staining. Severe cases: IV Ampho B (2 weeks) followed by Itraconazole."
            ]
          },
          prophylaxis: {
            title: "General Prophylaxis",
            content: "Cotrimoxazole: Recommended for adults with WHO stage 3/4 or CD4 ≤350. Recommended for all infants, children, and adolescents regardless of CD4."
          }
        }
      },
      ncds: {
        title: "NCDs & Comorbidities",
        intro: "Managing NCDs is essential as effective ART increases survival.",
        items: {
          assessment: {
            title: "General Assessment",
            content: [
              "Screening: Hypertension, Diabetes, and CVD risk (age >40).",
              "Lifestyle: Nutrition assessment, smoking cessation, and exercise promotion."
            ]
          },
          mentalHealth: {
            title: "Mental Health",
            content: "Depression assessment should be standard. It significantly impacts treatment adherence."
          },
          cervicalCancer: {
            title: "Cervical Cancer",
            content: [
              "Screening: HPV DNA detection (age >25), every 3-5 years.",
              "Vaccination: Prioritized for HIV+ girls (age 9-11), 3-dose schedule."
            ]
          },
          hepatitis: {
            title: "Viral Hepatitis",
            content: [
              "Screening: HBsAg and HCV screening for all newly diagnosed.",
              "HIV/HBV: Use TDF + 3TC/FTC in ART regimen.",
              "HCV: Monitor drug-drug interactions, especially with Efavirenz."
            ]
          },
          others: {
            title: "Other Conditions",
            content: [
              "Drug Use: Needle programs and Opioid Agonist Maintenance Therapy (OAMT).",
              "STIs: Comprehensive screening and treatment for all adults/adolescents."
            ]
          }
        }
      }
    }
  },
  mm: {
    header: {
      title: "HIV ဆေးဘက်ဆိုင်ရာ စီမံခန့်ခွဲမှု လမ်းညွှန်ချက်များ",
      subtitle: "အခွင့်ကောင်းရ ကူးစက်ရောဂါများ နှင့် နာတာရှည်ရောဂါများ စီမံခန့်ခွဲမှု",
      version: "၆ ကြိမ်မြောက် ထုတ်ဝေခြင်း"
    },
    intro: "မြန်မာနိုင်ငံရှိ ဆေးဘက်ဆိုင်ရာ ကျွမ်းကျင်သူများသည် HIV လူနာများတွင် ဖြစ်ပွားတတ်သော ကူးစက်ရောဂါများ (OIs) နှင့် အခြားရောဂါများကို စစ်ဆေးခြင်း၊ ကြိုတင်ကာကွယ်ခြင်း နှင့် ကုသရေးဆိုင်ရာ လုပ်ထုံးလုပ်နည်းများအတိုင်း စနစ်တကျ စီမံခန့်ခွဲရမည်။ HIV နှင့် ဆက်စပ်သော သေဆုံးမှုများ၏ အဓိက အကြောင်းရင်းမှာ ရောဂါကို နောက်ကျမှ သိရှိခြင်း ဖြစ်သည်။",
    sections: {
      ois: {
        title: "အဓိက ကူးစက်ရောဂါများ (OIs) စီမံခန့်ခွဲမှု",
        intro: "HIV ဆေး (ART) မစတင်မီ သို့မဟုတ် စတင်ချိန်တွင် ကူးစက်ရောဂါများကို ကြိုတင်ကာကွယ်ရန်နှင့် ကုသရန် အရေးကြီးသည်။",
        items: {
          tb: {
            title: "တီဘီရောဂါ (TB)",
            content: [
              "စစ်ဆေးခြင်း: လာရောက်ပြသတိုင်း လက္ခဏာ ၄ မျိုး (ချောင်းဆိုး၊ ဖျား၊ ကိုယ်အလေးချိန်ကျ၊ ညဘက်ချွေးထွက်) စစ်ဆေးပါ။",
              "ရောဂါရှာဖွေခြင်း: GeneXpert စက်ဖြင့် စစ်ဆေးပါ။ အခြေအနေဆိုးသောလူနာ သို့မဟုတ် CD4 <100 များတွင် LF-LAM (ဆီး) စစ်ဆေးပါ။",
              "ကုသခြင်း: HRZE (၂ လ) နှင့် HR (၄ လ) ဆေးများ တိုက်ကျွေးပါ။",
              "ဆေးစတင်ချိန်: တီဘီဆေးကို အရင်စပါ။ ၂ ပတ်အတွင်း ART စတင်ပါ။ (တီဘီ ဦးနှောက်အမြှေးရောင်ဖြစ်ပါက ၄-၈ ပတ် ဆိုင်းငံ့ပါ)။",
              "ကာကွယ်ဆေး: ၃HP (rifapentine + isoniazid) ကို ၃ လ တိုက်ကျွေးပါ။"
            ]
          },
          crypto: {
            title: "ခရစ်ပတိုကောကပ်စ် (Cryptococcal)",
            content: [
              "စစ်ဆေးခြင်း: CD4 <100 ရှိသော လူကြီး/လူငယ်များတွင် CrAg စစ်ဆေးပါ။",
              "ကုသခြင်း: Liposomal Amphotericin B (10 mg/kg) တစ်ကြိမ် နှင့် flucytosine/fluconazole (၁၄ ရက်) ပေးပါ။",
              "ဆေးစတင်ချိန်: IRIS ဖြစ်နိုင်ခြေရှိ၍ ART ဆေးကို ၄-၆ ပတ် ဆိုင်းငံ့ပါ။"
            ]
          },
          histo: {
            title: "ဟစ္စတိုပလာစမိုးဆစ် နှင့် တာလာရိုမိုင်ကိုးဆစ်",
            content: [
              "ဟစ္စတိုပလာစမိုးဆစ်: အင်တီဂျင်ဖြင့် စစ်ဆေးပါ။ ဆိုးရွားပါက Liposomal Ampho B (၂ ပတ်) ပေးပါ။ ဦးနှောက်မထိခိုက်လျှင် ART ကို အမြန်စပါ။",
              "တာလာရိုမိုင်ကိုးဆစ်: မြန်မာနိုင်ငံတွင် အဖြစ်များသည်။ အရေပြားခြစ်ထုတ်ပြီး Giemsa staining ဖြင့် စစ်ဆေးပါ။ IV Ampho B (၂ ပတ်) နှင့် Itraconazole ပေးပါ။"
            ]
          },
          prophylaxis: {
            title: "အထွေထွေ ကာကွယ်ခြင်း",
            content: "Cotrimoxazole: WHO stage 3/4 သို့မဟုတ် CD4 ≤350 ရှိသူများအတွက် အကြံပြုသည်။ ကလေးသူငယ်များအားလုံးအတွက် CD4 ပမာဏမရွေး တိုက်ကျွေးရန် အကြံပြုသည်။"
          }
        }
      },
      ncds: {
        title: "နာတာရှည်ရောဂါများ နှင့် အခြားရောဂါများ",
        intro: "HIV လူနာများ အသက်ရှည်လာသည်နှင့်အမျှ နာတာရှည်ရောဂါများကို စီမံခန့်ခွဲရန် လိုအပ်လာသည်။",
        items: {
          assessment: {
            title: "အထွေထွေ စစ်ဆေးခြင်း",
            content: [
              "စစ်ဆေးခြင်း: သွေးတိုး၊ ဆီးချို နှင့် နှလုံးသွေးကြောရောဂါ (အသက် ၄၀ ကျော်)။",
              "နေထိုင်မှု: အာဟာရစစ်ဆေးခြင်း၊ ဆေးလိပ်ဖြတ်ခြင်း နှင့် လေ့ကျင့်ခန်းလုပ်ရန် တိုက်တွန်းခြင်း။"
            ]
          },
          mentalHealth: {
            title: "စိတ်ကျန်းမာရေး",
            content: "စိတ်ကျရောဂါ စစ်ဆေးမှုကို ပုံမှန်ပြုလုပ်ရမည်။ ၎င်းသည် ဆေးသောက်မှု မှန်ကန်ရေးအတွက် အရေးကြီးသည်။"
          },
          cervicalCancer: {
            title: "သားအိမ်ခေါင်းကင်ဆာ",
            content: [
              "စစ်ဆေးခြင်း: အသက် ၂၅ နှစ်မှစ၍ ၃-၅ နှစ်တစ်ကြိမ် HPV DNA စစ်ဆေးပါ။",
              "ကာကွယ်ဆေး: အသက် ၉-၁၁ နှစ် အမျိုးသမီးငယ်များကို ဦးစားပေးထိုးနှံပါ (၃ ကြိမ်)။"
            ]
          },
          hepatitis: {
            title: "အသည်းရောင် အသားဝါရောဂါ",
            content: [
              "စစ်ဆေးခြင်း: လူနာသစ်အားလုံးကို HBsAg နှင့် HCV စစ်ဆေးပါ။",
              "HIV/HBV: ART ဆေးတွင် TDF + 3TC/FTC ပါဝင်ရမည်။",
              "HCV: ART ဆေးများနှင့် ဓာတ်ပြုမှုကို သတိပြုပါ (အထူးသဖြင့် Efavirenz)။"
            ]
          },
          others: {
            title: "အခြားအခြေအနေများ",
            content: [
              "မူးယစ်ဆေးသုံးစွဲသူများ: ဆေးထိုးအပ်ဖလှယ်ခြင်း နှင့် OAMT ကုထုံးများ ပံ့ပိုးပေးပါ။",
              "ကာမဆက်ဆံရာမှတစ်ဆင့် ကူးစက်တတ်သောရောဂါများ (STIs): ပုံမှန်စစ်ဆေးကုသပါ။"
            ]
          }
        }
      }
    }
  }
};

import { lavender } from "./palettes";
import type { SiteProfile } from "./types";

export const nkala = {
  brand: "Sinawe Psychology",
  practitioner: "Zusiphe Nkala",
  role: "Clinical psychologist",
  headline: "Space to be heard.",
  introduction: "Psychological care for adults, adolescents and children from age five, in Richmond, Johannesburg, and online where appropriate.",
  biography: [
    "Zusiphe Nkala is a clinical psychologist who works with children, adolescents and adults. She offers sessions in English, isiZulu and isiXhosa.",
    "Her areas of interest include complex trauma, anxiety, depression, identity and belonging, including LGBTQIA+ experiences. She also works with parents and caregivers and welcomes enquiries about therapy for couples and psychological assessments.",
    "At your first appointment, you can ask how therapy works, talk through what brings you to the practice and discuss what support might be a good fit.",
  ],
  portrait: { src: "/images/psychologist-portrait.webp", width: 1085, height: 1450 },
  textileAccent: "xhosa-inspired",
  address: { street: "18 Menton Road", suburb: "Richmond", city: "Johannesburg", region: "Gauteng" },
  email: "zusiphenkala13@gmail.com",
  payment: "The practice sees self-paying and medical aid clients. Ask the practice how billing works for your appointment and check benefits, pre-authorisation and any co-payment with your scheme.",
  languageNames: ["English", "isiZulu", "isiXhosa"],
  guides: [
    {
      slug: "isizulu", lang: "zu-ZA", name: "isiZulu", title: "Ukwelashwa kwengqondo ngesiZulu",
      introduction: "UZusiphe Nkala uyisazi sokusebenza kwengqondo esiseRichmond, eGoli. Ungakhuluma naye ngesiZulu, ngesiXhosa noma ngesiNgisi.",
      servicesTitle: "Ubani ongathola usizo?",
      services: "Ubonelela abantu abadala, abasha kanye nezingane ezineminyaka emihlanu nangaphezulu. Imihlangano ingaba mathupha noma nge-inthanethi uma kufaneleka.",
      appointmentsTitle: "Ungaqala kanjani?",
      appointments: "Xhumana nehhovisi ubuze ngokubonana, izindleko nolimi oluthandayo. Ekuboneni kokuqala ningaxoxa ngalokho okukulethe lapha, nokuthi yini oyilindele.",
      contactLabel: "Xhumana nehhovisi",
    },
    {
      slug: "isixhosa", lang: "xh-ZA", name: "isiXhosa", title: "Unyango lwengqondo ngesiXhosa",
      introduction: "UZusiphe Nkala yingcali yezengqondo eseRichmond, eRhawutini. Ungathetha naye ngesiXhosa, ngesiZulu okanye ngesiNgesi.",
      servicesTitle: "Ngubani onokufumana inkxaso?",
      services: "Unceda abantu abadala, abafikisayo nabantwana abaneminyaka emihlanu nangaphezulu. Iindibano zinokuba bubuso ngobuso okanye nge-intanethi xa kufanelekile.",
      appointmentsTitle: "Uqala njani?",
      appointments: "Qhagamshelana neofisi ubuze ngedinga, ngeendleko nangolwimi olukhethayo. Kwintlanganiso yokuqala ningathetha ngesizathu sokuza kwakho nangento olindele ukuyifumana.",
      contactLabel: "Qhagamshelana neofisi",
    },
  ],
  services: [
    {
      slug: "adult-therapy", title: "Adult therapy", featured: true,
      summary: "Individual therapy for adults navigating anxiety, low mood, trauma, life changes or questions of identity and belonging.",
      focus: "Sessions can make room to discuss work, relationships, culture, identity and past experiences. You can bring a specific concern or start with a sense that something has become hard to manage.",
      firstVisit: "You’ll talk about what brought you in, what you’d like support with and what an ongoing course of therapy could look like. You can also ask about confidentiality and the practical side of appointments.",
      format: "In person in Richmond, Johannesburg, or online where clinically appropriate.",
      legacyIds: ["trauma-and-stress", "anxiety-and-wellbeing", "identity-and-belonging", "life-transitions", "major-life-disruptions"],
    },
    {
      slug: "child-and-play-therapy", title: "Child and play therapy", featured: true, enquiry: true,
      summary: "Psychological support for children from age five, with time for parents and caregivers to ask questions.",
      focus: "Play gives children another way to communicate experiences and feelings. The psychologist will discuss what has been happening at home or school and how play or other age-appropriate activities could be used.",
      firstVisit: "The practice will explain who should attend first, what consent is needed and how caregivers may be involved. You can ask how your child’s privacy and safety are handled.",
      format: "Ask the practice about the appointment format and who needs to attend.",
    },
    {
      slug: "adolescent-therapy", title: "Adolescent therapy", featured: true, enquiry: true,
      summary: "A space for teenagers to talk through emotional changes, school pressures, relationships or questions of identity.",
      focus: "The psychologist works with young people to understand the concerns they want to talk about and the support they need, taking their stage of development into account.",
      firstVisit: "The practice will explain consent, confidentiality and caregiver involvement before care begins. Young people and caregivers can ask questions about how sessions are organised.",
      format: "Contact the practice to discuss timing and whether an online or in-person appointment is suitable.",
    },
    {
      slug: "couples-therapy", title: "Couples therapy", enquiry: true,
      summary: "Joint sessions to explore relationship concerns and recurring communication patterns.",
      focus: "Couples can bring concerns about communication, conflict, closeness or changes affecting the relationship. The psychologist will discuss whether joint sessions suit your situation.",
      firstVisit: "Ask who should attend, how the practice handles confidentiality in joint sessions and what to expect at the consultation.",
      format: "Contact the practice about appointment formats and fees.",
      legacyIds: ["relationships-and-attachment"],
    },
    {
      slug: "parental-guidance", title: "Parental guidance", enquiry: true,
      summary: "Consultations for parents and caregivers who want to understand and support their child.",
      focus: "A consultation can explore a child’s needs, what the family is noticing and practical ways caregivers might respond at home.",
      firstVisit: "The practice will explain which caregivers should attend and whether a separate child appointment may be useful.",
      format: "Contact the practice for current availability.",
    },
    {
      slug: "dbt-groups", title: "DBT skills groups", enquiry: true,
      summary: "Enquiries about groups that teach skills from dialectical behaviour therapy (DBT).",
      focus: "Skills groups can cover managing intense emotions, getting through difficult moments and communicating needs in relationships.",
      firstVisit: "The practice can explain any upcoming group, who it is designed for, how suitability is assessed and what participation involves.",
      format: "Group dates, fees and enrolment are confirmed by the practice.",
    },
    {
      slug: "psychological-assessments", title: "Psychological assessments", enquiry: true,
      summary: "Enquiries about a psychological assessment for a specific question or referral.",
      focus: "The practice first considers the purpose of the assessment and whether it offers the right service. Referring professionals can contact the practice to discuss scope and a secure way to send information.",
      firstVisit: "Ask what the assessment involves, who should attend and when fees, timing and any report will be confirmed.",
      format: "Contact the practice to confirm scope and availability before sending records.",
    },
    {
      slug: "online-therapy", title: "Online therapy",
      summary: "Video appointments where the format is suitable and a private space is available.",
      focus: "The practice can discuss whether a video appointment suits your needs and your location. Plan for an internet connection and a space where you can speak privately.",
      firstVisit: "The practice will explain how to join, what to do if your connection drops and whether in-person care may be more appropriate.",
      format: "Choose an online session if offered, or ask the practice about current options.",
    },
  ],
  faqs: [
    { q: "Can I arrange therapy for my child?", a: "The practice sees children from age five. Contact the practice to discuss who should attend and what consent is needed before making an appointment." },
    { q: "Will I hear everything my child says in therapy?", a: "Ask the psychologist how updates, privacy and safety will work for your child. Age, circumstances and the child’s needs can affect what is shared." },
    { q: "Can I have therapy online?", a: "The practice offers online sessions where appropriate. Ask about suitability, availability and privacy before scheduling a video appointment." },
  ],
  articles: [
    {
      slug: "preparing-for-first-session", title: "Preparing for a first therapy session",
      description: "What you might want to ask and how to get ready for a first appointment.",
      sections: [
        { title: "Bring your questions", body: "You might want to ask about the session length, fees, confidentiality or how often you would meet. It can help to write down one or two things you’d like to understand better, even if you’re still finding the words." },
        { title: "Know where to go", body: "Check the address or joining instructions in your confirmation. If you are attending online, set aside a private space and test your sound in advance. Contact the practice if you need help with arrangements." },
      ],
    },
    {
      slug: "what-trauma-informed-means", title: "What trauma-informed care can mean in practice",
      description: "Questions you can ask about choice, pacing and what happens in a session.",
      sections: [
        { title: "Ask how sessions are paced", body: "You can ask the psychologist how they decide what to discuss and what happens if you want to pause or come back to a topic later. A first appointment can include a conversation about how to work together." },
        { title: "Make room for practical questions", body: "Privacy, language, appointment format and who can see your records can all affect how comfortable you feel. Bring these questions up when arranging your appointment or when you meet the psychologist." },
      ],
    },
    {
      slug: "belonging-and-identity", title: "Talking about identity and belonging in therapy",
      description: "How to make space for language, family, culture and identity in a first conversation.",
      sections: [
        { title: "Use the words that feel right to you", body: "You can ask to speak in a language you’re comfortable with and share how you’d like to be addressed. You can also tell the psychologist if a word or assumption misses something important about your experience." },
        { title: "Decide where to start", body: "Some people begin with a recent situation. Others begin with a longer-standing question about identity, relationships or family expectations. You can start wherever the conversation feels manageable." },
      ],
    },
    {
      slug: "why-looking-back-helps", title: "Talking about past experiences in therapy",
      description: "Questions you can ask about whether, when and how to discuss the past.",
      sections: [
        { title: "Start with what matters today", body: "You can describe what you want support with now and ask whether it would be useful to talk about past experiences. You can also say when you would prefer to pause or focus on something else." },
        { title: "Discuss what to expect", body: "Ask how your psychologist will check in with you during and after a difficult conversation. If you’re unsure what to share at a first appointment, you can begin by asking how sessions are usually structured." },
      ],
    },
    {
      slug: "anxiety-in-the-body", title: "How to describe your experience of anxiety",
      description: "A starting point for a conversation about worry and the physical sensations that can come with it.",
      sections: [
        { title: "Describe what you notice", body: "You can tell the psychologist where you were, what was happening and what you noticed in your thoughts or body. It is fine if you are unsure what caused a sensation or when it began." },
        { title: "Bring up your questions", body: "You can ask how the psychologist explores anxiety and whether a different kind of assessment or support might be appropriate for you." },
      ],
    },
  ],
  palette: lavender,
} satisfies SiteProfile;

import type { EnglishFaq, EnglishPage } from '@/lib/en-pages';

const onlineFaq: EnglishFaq = {
  question: 'Can I send my documents online?',
  answer: 'Yes. Send a clear photo or PDF of your document via WhatsApp or e-mail. We review it and reply with the price, the delivery time and whether a sworn, notarized or apostilled translation is needed. Originals are only required when the receiving authority asks for them.',
};

export const englishExtraPages: readonly EnglishPage[] = [
  {
    slug: 'translation-from-abroad-turkey',
    trPath: '/yurt-disindan-noter-onayli-tercume',
    eyebrow: 'TRANSLATION FROM ABROAD',
    title: 'Notarized Turkish Translation from Abroad',
    description: 'Need a notarized Turkish translation for an authority in Turkey while living abroad? Send your documents online; sworn translation and notarization in Istanbul.',
    intro: 'If you live outside Turkey and need a document translated into Turkish for a Turkish authority, you do not have to travel. Send us a scan, and a sworn translator in Istanbul prepares the translation, which is then certified by a Turkish notary.',
    image: '/yp-metropol/document.webp',
    highlights: ['Send documents online from any country', 'Sworn translators registered in Turkey', 'Notarization in Istanbul', 'Apostille and order of steps checked in advance'],
    keywords: ['notarized turkish translation from abroad', 'turkish translation online notarized', 'translate documents into turkish for turkey', 'certified turkish translation online', 'turkish notarized translation uk usa germany'],
    sections: [
      {
        title: 'How it works',
        paragraphs: [
          'Send a scan or photo of your document and tell us which Turkish authority will receive it. We check the language, the document type and the purpose and send you a quote.',
          'Once you confirm, a sworn translator translates the document and the translation is certified by a Turkish notary. You receive a scanned copy by e-mail; delivery of the signed and stamped original is arranged with you.',
        ],
        bullets: ['Send the document online', 'Tell us the authority and purpose', 'Confirm the quote', 'Sworn translation and notarization', 'Digital copy and delivery'],
      },
      {
        title: 'When foreign documents need a Turkish translation',
        paragraphs: ['Foreign documents usually need a notarized Turkish translation for the following procedures. Always confirm the exact requirement with the receiving office.'],
        bullets: ['Buying or selling property (title deed / tapu)', 'Inheritance procedures', 'Registering a foreign marriage, birth or divorce in Turkey', 'Recognition of foreign court decisions', 'Diploma recognition (denklik)', 'Banking and notary procedures'],
      },
      {
        title: 'Apostille first, then translation',
        paragraphs: ['A document issued in a Hague Convention country normally needs an apostille from the issuing country before it can be used in Turkey. The document and its apostille are then translated into Turkish together and notarized in Turkey.'],
      },
      {
        title: 'Using Turkish translations outside Turkey',
        paragraphs: ['A translation notarized in Turkey is designed for Turkish authorities. Authorities in other countries may require a translation by a translator sworn in their own country. Please check with them before ordering.'],
      },
    ],
    faqs: [
      { question: 'Do I need to come to Turkey?', answer: 'In most cases, no. Translation and notarization are completed in Istanbul. If an original is required, we tell you after reviewing the document; it can also be handed over by a relative or representative in Turkey.' },
      { question: 'Is the apostille translated as well?', answer: 'Yes. The apostille is part of the document and is translated into Turkish with it.' },
      onlineFaq,
    ],
  },
  {
    slug: 'online-interpreter',
    trPath: '/online-tercuman',
    eyebrow: 'ONLINE INTERPRETING',
    title: 'Online Interpreter for Zoom, Teams and Google Meet',
    description: 'Turkish online interpreters for Zoom, Microsoft Teams and Google Meet meetings: business calls, lawyer meetings, interviews and webinars. 20+ languages.',
    intro: 'Our interpreters join your online meetings and interpret between Turkish and your language, wherever the participants are. The interpreter is selected according to the subject of the meeting.',
    image: '/yp-metropol/interpreting.webp',
    highlights: ['Interpreter joins your meeting online', 'Turkish and 20+ languages', 'Business, legal and private meetings', 'Works across time zones'],
    keywords: ['online interpreter turkish', 'turkish interpreter zoom', 'remote interpreter turkey', 'online turkish english interpreter', 'video call interpreter turkish'],
    sections: [
      {
        title: 'How it works',
        paragraphs: ['Send us the date, time and time zone, the language pair, the topic and the platform. We assign a suitable interpreter, who joins your meeting via the link you share. Agendas or presentations sent in advance help the interpreter prepare.'],
        bullets: ['Share date, time zone and languages', 'Send the meeting link', 'Share preparation documents', 'The interpreter joins online'],
      },
      {
        title: 'Typical meetings',
        paragraphs: ['Online interpreting is used whenever participants speak different languages.'],
        bullets: ['Meetings with Turkish suppliers and partners', 'Calls with lawyers, real estate agents and advisers in Turkey', 'Job interviews', 'Training sessions and webinars', 'Family and inheritance matters'],
      },
      {
        title: 'Consecutive or simultaneous?',
        paragraphs: ['Small meetings usually work best with consecutive interpreting. For larger events, simultaneous interpreting is assessed together with the platform’s language channel features.'],
      },
    ],
    faqs: [
      { question: 'Which platforms do you work with?', answer: 'Zoom, Microsoft Teams, Google Meet and other common platforms. Mention your platform when you request a quote.' },
      { question: 'How far in advance should I book?', answer: 'As early as possible. Short-notice requests are checked for availability.' },
      onlineFaq,
    ],
  },
  {
    slug: 'title-deed-translator-istanbul',
    trPath: '/tapu-tercumani',
    eyebrow: 'PROPERTY IN TURKEY',
    title: 'Title Deed (Tapu) Translator in Istanbul',
    description: 'Sworn interpreter for your title deed (tapu) appointment, passport and power of attorney translations for buying property in Istanbul. Agents welcome.',
    intro: 'When a foreigner who does not speak Turkish buys or sells property in Turkey, the land registry (tapu) office usually requires a sworn interpreter at the appointment. We provide interpreters and translate the documents you need.',
    image: '/yp-metropol/interpreting.webp',
    highlights: ['Sworn interpreters for tapu appointments', 'Passport and power of attorney translations', 'Powers of attorney from abroad with apostille', 'We work with agents and lawyers'],
    keywords: ['tapu translator istanbul', 'title deed translator istanbul', 'interpreter for property purchase turkey', 'translator land registry istanbul', 'power of attorney turkey property translation'],
    sections: [
      {
        title: 'Interpreter at the land registry',
        paragraphs: ['If the buyer or seller does not speak Turkish, a sworn interpreter with valid identification normally has to attend the tapu appointment. We confirm the specific office’s requirements in advance with you or your agent.'],
      },
      {
        title: 'Buying through a power of attorney',
        paragraphs: [
          'If you cannot attend, a representative can complete the transaction with a power of attorney. It can be issued at a Turkish notary with an interpreter.',
          'A power of attorney signed before a notary abroad usually needs an apostille, and is then translated into Turkish and notarized in Turkey. Powers of attorney issued at a Turkish consulate are already in Turkish.',
        ],
      },
      {
        title: 'Documents often translated',
        paragraphs: ['Requirements depend on the transaction. Frequently translated documents include:'],
        bullets: ['Passport (notarized translation)', 'Power of attorney', 'Marriage certificate for joint ownership', 'Inheritance documents'],
      },
    ],
    faqs: [
      { question: 'Is an interpreter always required at the tapu office?', answer: 'If you do not speak Turkish, it is normally required. Requirements can vary between offices, so we check in advance.' },
      { question: 'Do you work with real estate agents?', answer: 'Yes. Agents and lawyers can coordinate appointments and translations with us directly.' },
      onlineFaq,
    ],
  },
  {
    slug: 'power-of-attorney-translation-turkey',
    eyebrow: 'POWER OF ATTORNEY',
    title: 'Power of Attorney Translation for Turkey',
    description: 'Translation of a power of attorney for use in Turkey: apostille check, sworn Turkish translation and notarization in Istanbul. Send your document online.',
    intro: 'A power of attorney signed abroad can be used in Turkey once it carries an apostille (or consular legalization) and has a notarized Turkish translation. We check the document and prepare the translation in the required format.',
    image: '/yp-metropol/document.webp',
    highlights: ['Apostille checked before translation', 'Sworn Turkish translation', 'Notarization in Istanbul', 'Names checked against Turkish records'],
    keywords: ['power of attorney translation turkey', 'poa translation turkish', 'apostille power of attorney turkey', 'notarized power of attorney translation istanbul'],
    sections: [
      {
        title: 'Steps for a power of attorney from abroad',
        paragraphs: ['A foreign power of attorney is normally signed before a notary, apostilled in the issuing country, translated into Turkish and notarized in Turkey. We review the wording before translation so that the scope matches the intended transaction.'],
        bullets: ['Sign before a notary abroad', 'Obtain the apostille', 'Send us the document', 'Sworn translation and notarization in Turkey'],
      },
      {
        title: 'Common uses',
        paragraphs: ['Powers of attorney are often used for:'],
        bullets: ['Property purchase or sale', 'Inheritance procedures', 'Company formation and bank matters', 'Court cases and lawyer representation', 'Vehicle sales'],
      },
      {
        title: 'Check names and details',
        paragraphs: ['Names, passport numbers and dates must match exactly across the power of attorney, the translation and Turkish records. Please share how your name appears in Turkish documents, if any.'],
      },
    ],
    faqs: [
      { question: 'Is a power of attorney from a Turkish consulate translated?', answer: 'No. Powers of attorney issued at a Turkish consulate are drafted in Turkish and usually need no translation.' },
      onlineFaq,
    ],
  },
  {
    slug: 'turkish-citizenship-documents-translation',
    trPath: '/yatirim-yoluyla-vatandaslik-tercume',
    eyebrow: 'TURKISH CITIZENSHIP',
    title: 'Translation for Turkish Citizenship Applications',
    description: 'Sworn and notarized Turkish translation of birth, marriage and identity documents for Turkish citizenship by investment and other citizenship applications.',
    intro: 'Turkish citizenship applications, including citizenship by investment, require foreign civil documents translated into Turkish, usually with notarization and an apostille or legalization. We prepare these translations and check that names match across all documents.',
    image: '/yp-metropol/document.webp',
    highlights: ['Birth, marriage and family documents', 'Name consistency checked across files', 'Notarization in Istanbul', 'Work with lawyers and consultants'],
    keywords: ['turkish citizenship documents translation', 'citizenship by investment turkey translation', 'birth certificate translation turkish citizenship', 'notarized translation citizenship turkey'],
    sections: [
      {
        title: 'Documents often translated',
        paragraphs: ['The exact list depends on the application and current requirements. Frequently translated documents include:'],
        bullets: ['Passports of the applicant and family members', 'Birth certificates', 'Marriage certificate', 'Divorce decree, if applicable', 'Name change documents'],
      },
      {
        title: 'Consistency matters',
        paragraphs: ['Names, dates and places of birth should be written consistently in every translation. We use one transliteration across the whole file and follow your passport spelling.'],
      },
      {
        title: 'Working with your lawyer',
        paragraphs: ['Lawyers and consultants handling the application can send documents to us directly. We can coordinate delivery times with their submission plan.'],
      },
    ],
    faqs: [
      { question: 'Do documents need an apostille?', answer: 'Foreign documents normally need an apostille or consular legalization from the issuing country before translation. Your lawyer or the receiving office can confirm the current requirement.' },
      onlineFaq,
    ],
  },
  {
    slug: 'criminal-record-translation-turkey',
    eyebrow: 'CRIMINAL RECORD',
    title: 'Criminal Record Certificate Translation in Turkey',
    description: 'Sworn and notarized translation of police and criminal record certificates for use in Turkey or abroad: ACRO, FBI, police clearance and Turkish adli sicil.',
    intro: 'Criminal record certificates are frequently required for residence, work, marriage and citizenship procedures. We translate foreign police certificates into Turkish and Turkish criminal records (adli sicil kaydı) into other languages.',
    image: '/yp-metropol/document.webp',
    highlights: ['Foreign certificates into Turkish', 'Turkish adli sicil into 20+ languages', 'Notarization and apostille guidance', 'Fast delivery for appointments'],
    keywords: ['criminal record translation turkey', 'police clearance translation turkish', 'adli sicil kaydi translation', 'fbi background check translation turkey'],
    sections: [
      {
        title: 'Foreign certificates for Turkey',
        paragraphs: ['Police certificates from abroad usually need an apostille from the issuing country, a sworn Turkish translation and notarization before Turkish authorities accept them.'],
      },
      {
        title: 'Turkish criminal records for abroad',
        paragraphs: ['A Turkish criminal record (adli sicil kaydı) obtained from e-Devlet can be translated into the required language. Depending on the destination, an apostille on the original and notarization of the translation may be needed.'],
      },
      {
        title: 'Validity dates',
        paragraphs: ['Many authorities accept criminal record certificates only for a limited period after issue. Check the validity period before ordering the translation.'],
      },
    ],
    faqs: [
      { question: 'Can you translate a barcoded e-Devlet document?', answer: 'Yes. The barcode and verification details are reflected in the translation so that the receiving authority can verify the original.' },
      onlineFaq,
    ],
  },
  {
    slug: 'diploma-translation-turkey',
    trPath: '/diploma-transkript-tercumesi',
    eyebrow: 'DIPLOMA TRANSLATION',
    title: 'Diploma and Transcript Translation in Turkey',
    description: 'Sworn and notarized translation of diplomas and transcripts for Turkish universities, YÖK recognition, work permits and applications abroad.',
    intro: 'We translate diplomas, transcripts and diploma supplements for Turkish universities, recognition (denklik) procedures, employers and applications abroad, keeping course names, grades and stamps faithful to the original.',
    image: '/yp-metropol/document.webp',
    highlights: ['Diplomas, transcripts and supplements', 'Course names and grades checked', 'Notarization and apostille guidance', 'Names matched to your passport'],
    keywords: ['diploma translation turkey', 'transcript translation istanbul', 'yok denklik translation', 'sworn diploma translation turkish'],
    sections: [
      {
        title: 'For use in Turkey',
        paragraphs: ['Foreign diplomas usually need an apostille from the issuing country, a sworn Turkish translation and notarization for Turkish universities and recognition procedures.'],
      },
      {
        title: 'For use abroad',
        paragraphs: ['Turkish diplomas and transcripts can be translated into English, German, French and other languages. Some institutions abroad require an apostille or their own certified translators; please check their requirements.'],
      },
    ],
    faqs: [
      { question: 'Are grades and course names translated?', answer: 'Yes. Every course name, grade, credit and stamp is translated, and the layout follows the original as closely as possible.' },
      onlineFaq,
    ],
  },
];

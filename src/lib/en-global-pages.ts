/** Global English pages (31.12.2026): search phrases taken from Google suggestions, not covered by the other /en pages. */
import type { EnglishFaq, EnglishPage } from '@/lib/en-pages';

const image = '/yp-metropol/home/document-review-v2.webp';
const priceFaq: EnglishFaq = {
  question: 'How much does it cost and how long does it take?',
  answer: 'It depends on the language, the number of pages and whether notarization is needed. Send a scan on WhatsApp or by e-mail and you will receive a price and a delivery time before any work starts.',
};

export const englishGlobalPages: readonly EnglishPage[] = [
  {
    slug: 'turkish-to-english-certified-translation',
    eyebrow: 'TURKISH TO ENGLISH',
    title: 'Certified Turkish to English Translation',
    description: 'Certified Turkish to English translation of official documents for use abroad. What the UK and US usually ask for, how to order online from any country.',
    intro: 'You have a Turkish document and an office abroad wants it in English. We translate Turkish official documents into English in Istanbul and deliver them with the certification your receiving office describes. The wording of that certification matters more than most people expect.',
    image,
    highlights: ['Civil records, court papers, diplomas, company files', 'Certification wording matched to the request', 'Names written exactly as in the passport', 'Order online from any country'],
    keywords: ['certified turkish to english translation', 'turkish to english document translation services', 'certified translation turkish', 'official translation turkish to english', 'certified turkish translator'],
    sections: [
      { title: '“Certified” does not mean the same thing everywhere', paragraphs: ['In Turkey, official translations are made by a sworn translator and are often confirmed by a notary. Many English-speaking countries work differently: they want a signed statement from the translator or the translation company.', 'That is why we ask one question before we start: which office will receive the document, and what exactly did it ask for?'] },
      { title: 'United Kingdom and United States', paragraphs: ['For a certified translation in the UK, the translator normally confirms in writing that it is a true and accurate translation of the original, and adds the date, a full name and contact details.', 'US immigration (USCIS) asks for a full English translation together with the translator’s signed statement that the translation is complete and accurate and that the translator is competent in both languages. Notarization is not part of that rule, although another US office may still ask for it.'] },
      { title: 'Documents we translate from Turkish', paragraphs: ['Send every page, including the back and any stamps. A missing stamp is one of the usual reasons a file comes back.'], bullets: ['Birth, marriage and population registry records', 'Court decisions and divorce judgments', 'Criminal record certificates', 'Diplomas and transcripts', 'Trade registry gazettes and tax certificates', 'Bank statements, payslips and employment letters'] },
      { title: 'Ordering from abroad', paragraphs: ['You do not need to visit the office. We work from a clear scan and send the finished translation digitally; if you need the signed paper copy, we plan the delivery with you.'], bullets: ['Send a scan of all pages', 'Forward the request letter from the receiving office', 'Check the spelling of names in the draft', 'Receive the certified translation'] },
      { title: 'When you should ask for a local translator instead', paragraphs: ['Some authorities only accept translators registered in their own country. If the letter you received says so, tell us. It is better to know before you pay for a translation that will not be accepted.'] },
    ],
    faqs: [
      { question: 'Do I need a notarized translation or a certified one?', answer: 'For Turkish authorities a notarized translation is common. For UK and US offices a certified translation with a signed statement is usually what is meant. Follow the wording of the office that will receive the document.' },
      { question: 'Does the original need an apostille?', answer: 'Sometimes. If the foreign office asks for a legalised original, the Turkish document gets its apostille in Turkey first and the apostille is translated together with it.' },
      priceFaq,
    ],
  },
  {
    slug: 'turkish-marriage-certificate-translation',
    eyebrow: 'MARRIAGE CERTIFICATE',
    title: 'Turkish Marriage Certificate Translation',
    description: 'Turkish marriage certificate translation into English and other languages. Which Turkish document to request, when Formül B is enough and when to translate.',
    intro: 'Married in Turkey and now dealing with a visa, a name change or a registration abroad? Before paying for a translation, check which Turkish marriage document you hold. There are three, and offices abroad rarely mean the same one.',
    image: '/yp-metropol/document.webp',
    highlights: ['Which of the three documents you need', 'Formül B checked first', 'Name changes explained in the translation', 'Scans accepted from abroad'],
    keywords: ['turkish marriage certificate translation', 'translate turkish marriage certificate to english', 'marriage certificate translation uk', 'marriage certificate translation certified', 'formul b turkey marriage'],
    sections: [
      { title: 'The three Turkish marriage documents', paragraphs: ['The red family booklet you received at the ceremony is not always accepted on its own. Civil registry offices can issue other records.'], bullets: ['Evlilik cüzdanı: the family booklet handed over at the wedding', 'Formül B: a multilingual extract issued by the civil registry office', 'Nüfus kayıt örneği: a population registry extract that shows marital status and family links'] },
      { title: 'When Formül B may save you a translation', paragraphs: ['Formül B is based on an international convention and is printed in several languages. In countries that are party to the convention, such as Germany, Austria, Switzerland and France, it is generally used without a further translation.', 'The United Kingdom and the United States are not party to it. Offices there usually still want a certified English translation.'] },
      { title: 'Surname after marriage', paragraphs: ['If the passport and the marriage record show different surnames, we keep both spellings exactly as they appear and do not “correct” them. A short translator’s note can point to the record that explains the change.'] },
      { title: 'Foreign marriage certificates for use in Turkey', paragraphs: ['The other direction is just as common: a marriage abroad has to be registered in Turkey. The certificate normally gets an apostille in the country of issue, then the certificate and the apostille are translated into Turkish and notarized here.'] },
    ],
    faqs: [
      { question: 'Can I translate only the photo page of the family booklet?', answer: 'We recommend translating every page that carries an entry or a stamp. Partial translations are often rejected.' },
      { question: 'Where do I get Formül B?', answer: 'From a civil registry office (nüfus müdürlüğü) in Turkey or through a Turkish consulate abroad. Ask the office which channel applies to you.' },
      priceFaq,
    ],
  },
  {
    slug: 'divorce-decree-translation-turkey',
    eyebrow: 'DIVORCE JUDGMENT',
    title: 'Divorce Decree Translation for Turkey',
    description: 'Divorce decree translation into Turkish for recognition or registration in Turkey, and Turkish divorce judgments into English. Finality note and apostille.',
    intro: 'A divorce granted abroad does not appear in the Turkish registry by itself, and a Turkish judgment means little to a foreign office until it can be read. In both directions one detail decides whether the file moves: proof that the decision is final.',
    image: '/yp-metropol/document.webp',
    highlights: ['Foreign decree into Turkish, notarized', 'Turkish judgment into English', 'Finality note checked before translation', 'Works alongside your lawyer'],
    keywords: ['divorce decree translation turkey', 'divorce certificate in turkey', 'foreign divorce recognition turkey documents', 'turkish divorce judgment translation', 'translate divorce decree turkish'],
    sections: [
      { title: 'Foreign divorce, Turkish registry', paragraphs: ['Depending on the case, a foreign divorce is either registered through an administrative application or recognised by a Turkish court. Which route is open to you is a legal question; please ask a lawyer or the civil registry office.', 'The translation work is similar in both cases: the complete decision, its finality note and the apostille are translated into Turkish and notarized.'] },
      { title: 'Is the decision final?', paragraphs: ['A judgment without a finality note is a common reason for delay. The note may be a stamp on the last page, a separate certificate or, in England and Wales, the final order (formerly the decree absolute). Send whatever you have and we will tell you what we can see on the paper.'] },
      { title: 'Turkish judgments for use abroad', paragraphs: ['Turkey does not hand out a small “divorce certificate” the way some countries do. What you hold is a court judgment with a finality annotation (kesinleşme şerhi). A population registry extract showing the new marital status can also be useful.'], bullets: ['Reasoned judgment with finality annotation', 'Population registry extract', 'Protocol between the parties, if attached to the decision', 'Apostille, if the foreign office asks for it'] },
      { title: 'Confidential handling', paragraphs: ['Divorce files contain names of children, income and addresses. Send only the pages the office asked for. We will tell you if a page you left out is referred to in the decision.'] },
    ],
    faqs: [
      { question: 'Do you give legal advice on recognition?', answer: 'No. We translate the documents and arrange notarization. Procedure and deadlines should be confirmed with a lawyer.' },
      { question: 'Must the whole judgment be translated?', answer: 'For Turkish courts and registry offices a complete translation is the safe choice. Some foreign offices accept an extract; ask them in writing.' },
      priceFaq,
    ],
  },
  {
    slug: 'turkey-student-visa-documents-translation',
    eyebrow: 'STUDENT VISA & UNIVERSITY',
    title: 'Turkey Student Visa Documents: Translation',
    description: 'Translation of student documents for Turkey: diploma, transcript, bank statement, birth certificate. What universities, consulates and denklik offices look at.',
    intro: 'Students coming to Turkey hand the same papers to three different places: the university, the Turkish consulate and, after arrival, the residence permit and equivalence offices. A translation prepared with all three in mind saves you from paying twice.',
    image,
    highlights: ['Diploma and transcript with grading scale', 'Bank and sponsorship letters', 'One translation planned for several offices', 'Send files from your home country'],
    keywords: ['turkey student visa documents', 'student visa turkey requirements', 'turkey student visa documents checklist', 'diploma translation for turkish university', 'transcript translation turkey'],
    sections: [
      { title: 'Who asks for what', paragraphs: ['Lists differ by nationality, university and consulate, and they change. Use this as a starting point and compare it with the list you were given.'], bullets: ['University: diploma, transcript, passport, sometimes a language certificate', 'Consulate: acceptance letter, passport, proof of funds, accommodation, insurance', 'Residence permit: student certificate, address, insurance, and for minors parental consent', 'Equivalence (denklik): school diploma and transcripts'] },
      { title: 'Which papers usually need Turkish', paragraphs: ['Many universities accept documents issued in English for the application itself and ask for a notarized Turkish translation at registration. Documents in other languages normally need translation from the start.'] },
      { title: 'Apostille before you travel', paragraphs: ['Diplomas and birth certificates are legalised in the country that issued them. Once you are in Istanbul, going back for an apostille is expensive. If your country is not in the Apostille Convention, the document goes through the consular route instead.'] },
      { title: 'Grades, titles and dates', paragraphs: ['We keep the original grading scale and add an explanation instead of converting marks. Converting them is the job of the university or the equivalence office.'] },
    ],
    faqs: [
      { question: 'Do you arrange student visas?', answer: 'No. We translate the documents and arrange notarization. Visa decisions belong to the consulate.' },
      { question: 'I am under 18. What else is needed?', answer: 'Offices usually ask for consent from the parents and a birth certificate showing their names. If the consent is signed abroad, ask whether it needs an apostille.' },
      priceFaq,
    ],
  },
  {
    slug: 'turkey-work-permit-documents-translation',
    eyebrow: 'WORK PERMIT',
    title: 'Turkey Work Permit Documents: Translation',
    description: 'Work permit documents for Turkey: diploma, employment contract, passport and professional certificates translated into Turkish, for employers and employees.',
    intro: 'In Turkey the employer usually files the work permit application, but the papers belong to the employee and are often still abroad. We translate them from scans so that both sides can work on the same file.',
    image,
    highlights: ['For HR teams and foreign employees', 'Diplomas and professional certificates', 'Job titles kept consistent across documents', 'Multilingual company files'],
    keywords: ['turkey work permit documents required', 'turkey work visa documents', 'turkish work permit application', 'turkish work permit requirements', 'employment contract translation turkey'],
    sections: [
      { title: 'Two ways to apply', paragraphs: ['Applications are made either from abroad, through a Turkish consulate together with the employer’s online application, or from inside Turkey for people who already hold a suitable residence permit. The Ministry of Labour publishes the current conditions; check them before you collect papers.'] },
      { title: 'Documents that come up most often', paragraphs: ['The exact list depends on the job and the sector.'], bullets: ['Passport', 'Employment contract', 'Diploma, and for some professions an equivalence decision', 'Professional licence or certificate', 'Reference letters', 'Company documents on the employer’s side'] },
      { title: 'One job title, everywhere', paragraphs: ['If the contract says “site engineer” and the diploma translation says something else, the file raises questions. We agree on the Turkish title with the employer first and use it in every document.'] },
      { title: 'For HR departments', paragraphs: ['If you bring several employees to Turkey, we keep a term list for your company so that later files read the same way. Send us your template contract and we will prepare a bilingual version for your lawyer to approve.'] },
    ],
    faqs: [
      { question: 'Do you submit the application?', answer: 'No. The employer or its adviser submits it. We prepare the translations and arrange notarization when it is required.' },
      { question: 'Does the diploma need an apostille?', answer: 'It is often requested, especially for regulated professions. Confirm with the ministry or your adviser before the diploma leaves the issuing country.' },
      priceFaq,
    ],
  },
];

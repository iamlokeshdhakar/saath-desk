/**
 * Questions answered on the homepage and the sector pages.
 * Answers marked CONFIRM describe terms that aren't settled yet:
 * read them and change the wording before launch if it doesn't match how you work.
 */
export interface Faq {
  q: string;
  a: string;
}

export const faqApprove: Faq = {
  q: 'Do we approve every post?',
  a: 'Yes. You see every post before it goes up, with the visual, caption and hashtags. Change anything, drop anything. Nothing goes live without your yes.',
};

/** Settled 30 December 2026: each client chooses who posts, Saath or their own team. */
export const faqLogin: Faq = {
  q: 'Do you need our Instagram login?',
  a: 'No, we never need your password. You choose who posts. If you want to post yourself, we hand over each post ready to go. If you want us to post, you give us limited access to your page and can remove it any day. Either way, only what you have approved goes up.',
};

/** CONFIRM: notice period and contract terms are not decided yet. */
export const faqStop: Faq = {
  q: 'Can we stop any time?',
  a: 'Yes. We’ll agree any notice period with you in writing before we start, so there are no surprises.',
};

export const faqLanguage: Faq = {
  q: 'Do you write in Hindi and Hinglish?',
  a: 'Yes. English, Hindi or Hinglish, whichever your patients or parents read most easily. Often it’s English with one phrase in the language people speak at home.',
};

export const faqWho: Faq = {
  q: 'Who do you work with?',
  a: 'Private hospitals, clinics and individual doctors, and schools, preschools and coaching centres. We work in India first, because the rules we know well are India’s.',
};

export const faqAi: Faq = {
  q: 'Do you use AI images?',
  a: 'No AI-made patients, doctors or children, ever. Our visuals are typeset, drawn or photographed.',
};

export const faqStories: Faq = {
  q: 'Can you share our patients’ stories or our students’ photos?',
  a: 'We never post a patient’s photo, story or review, even with consent. Under the NMC’s guidelines, patient success stories and before-and-after photos can’t be used to promote a doctor or hospital. Student photos go up only with a parent’s written consent for that use.',
};

export const faqLegal: Faq = {
  q: 'Is this legal advice?',
  a: 'No. We follow the published rules closely and name our sources, but for a decision about your own situation, please speak to your legal adviser or your council.',
};

/** The homepage questions, in order. */
export const homeFaqs: Faq[] = [faqWho, faqApprove, faqLogin, faqStop, faqAi, faqStories, faqLanguage, faqLegal];

/** Settled answers only (no CONFIRM ones): these go into the search engines' FAQ data. */
export const settledFaqs = (faqs: Faq[]) => faqs.filter((f) => f !== faqStop);

export const sectorFaqs: Faq[] = [faqApprove, faqLogin, faqStop, faqLanguage];

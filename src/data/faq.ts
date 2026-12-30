/**
 * Questions answered on the homepage and the sector pages.
 * Answers marked CONFIRM describe terms that aren't settled yet:
 * read them and change the wording before launch if it doesn't match how you work.
 */
export interface Faq {
  q: string;
  a: string;
}

export const faqGet: Faq = {
  q: 'What do we get every month?',
  a: 'The whole content job: the research, a plan with a reason for every post, reels, carousels, graphics and captions, publishing if you want us to do it, and a review at the end. How many of each is agreed with you in writing before we start.',
};

/** No price on the site. */
export const faqCost: Faq = {
  q: 'How do you charge?',
  a: 'One fixed fee a month, given to you in writing before anything starts. It depends on how much content you need. It never depends on how many patients or admissions you get.',
};

export const faqResults: Faq = {
  q: 'Will this bring us more patients or admissions?',
  a: 'We don’t promise that. What we can do is make sure that someone who opens your page finds a clear answer to what they came to ask. Each month you see what people saved, shared and asked, and what we change because of it.',
};

export const faqTime: Faq = {
  q: 'How much of our time does it take?',
  a: 'One talk at the start of the month, your yes on the plan and on each post, and a short review at the end. If we need to film, we also need a place and a time that suits you. We do the rest.',
};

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

export const faqAi: Faq = {
  q: 'Do you use AI images?',
  a: 'No AI-made patients, doctors or children, ever. Our visuals are typeset, drawn or photographed.',
};

export const faqStories: Faq = {
  q: 'Can you share our patients’ stories or our students’ photos?',
  a: 'We never post a patient’s photo, story or review, even with consent. Under the NMC’s guidelines, patient success stories and before-and-after photos can’t be used to promote a doctor or hospital. Student photos go up only with a parent’s written consent for that use.',
};

/** The homepage questions, in order. */
export const homeFaqs: Faq[] = [faqGet, faqCost, faqResults, faqTime, faqApprove, faqLogin, faqStories, faqAi, faqLanguage, faqStop];

/** Settled answers only (no CONFIRM ones): these go into the search engines' FAQ data. */
export const settledFaqs = (faqs: Faq[]) => faqs.filter((f) => f !== faqStop);

export const sectorFaqs: Faq[] = [faqGet, faqCost, faqResults, faqTime, faqApprove, faqLogin, faqLanguage, faqStop];

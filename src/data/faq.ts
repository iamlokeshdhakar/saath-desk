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
  a: 'The whole content job for your Instagram and Facebook pages: the research, a plan with a reason for every post, reels, carousels, graphics and captions, publishing if you want us to do it, and a review at the end. In our sample months, that is 4 reels, 4 carousels and 4 graphics. How many you get is agreed with you in writing before we start.',
};

/** No price on the site. */
export const faqCost: Faq = {
  q: 'How do you charge?',
  a: 'One fixed fee a month. It depends on how much content you need, and never on how many patients or admissions you get. The first month is at a lower fee, so you can see how we work. Both fees are given to you in writing before anything starts.',
};

export const faqResults: Faq = {
  q: 'Will this bring us more patients or admissions?',
  a: 'We don’t promise that. What we can do is make sure that someone who opens your page finds a clear answer to what they came to ask. Each month you see what people saved, shared and asked, and what we change because of it.',
};

export const faqTime: Faq = {
  q: 'How much of our time does it take?',
  a: 'About two hours a month, or three if you post yourself: one talk at the start of the month, your yes on the plan and on each post, and a short review at the end. If we need to film, we also need a place and a time that suits you. We do the rest.',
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
  q: 'Can we stop, and what stays ours?',
  a: 'Yes, you can stop. If there is a notice period, it is in writing before we start. Your page, your password, your photos and your files stay yours, even if we stop working together.',
};

export const faqLanguage: Faq = {
  q: 'Do you write in Hindi and Hinglish?',
  a: 'Yes. English, Hindi or Hinglish, whichever your patients or parents read most easily. Often it’s English with one phrase in the language people speak at home.',
};

export const faqAi: Faq = {
  q: 'Do you use AI-made people in posts?',
  a: 'No AI-made patients, doctors or children, ever.',
};

export const faqStories: Faq = {
  q: 'Can you share our patients’ stories or our students’ photos?',
  a: 'We never post a patient’s photo, story or review, even with consent. Under the NMC’s guidelines, patient success stories and before-and-after photos can’t be used to promote a doctor or hospital. Student photos go up only with a parent’s written consent for that use.',
};

export const faqWork: Faq = {
  q: 'Can we see your work before we decide?',
  a: 'Yes. The posts on this site and on our Instagram page are ones we made. Send us your page too, and we’ll tell you three things a patient or a parent would notice. The first look is free.',
};

/** CONFIRM: healthcare page only. Clause wording read again on 31 December 2026. Not legal advice. */
export const faqDoctor: Faq = {
  q: 'Can a doctor work with a content partner?',
  a: 'The NMC’s October 2026 guidelines say a doctor may not engage a third party to market medical services (8.1(ii)). They also allow health education that doesn’t promote a practice (5.1). They don’t spell out how this applies to a doctor’s own page. So with doctors we start with a talk, stay with health education and plain facts, and settle this point before any paid work.',
};

/** The homepage questions, in order. */
export const homeFaqs: Faq[] = [faqGet, faqWork, faqCost, faqResults, faqTime, faqApprove, faqLogin, faqStories, faqAi, faqLanguage, faqStop];

/** Settled answers only (no CONFIRM ones): these go into the search engines' FAQ data. */
export const settledFaqs = (faqs: Faq[]) => faqs.filter((f) => f !== faqStop && f !== faqDoctor);

export const sectorFaqs: Faq[] = [faqGet, faqWork, faqCost, faqResults, faqTime, faqApprove, faqLogin, faqLanguage, faqStop];

/** The healthcare page also answers the question a careful doctor asks first. */
export const healthcareFaqs: Faq[] = [faqGet, faqWork, faqDoctor, ...sectorFaqs.slice(2)];

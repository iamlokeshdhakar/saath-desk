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

/** CONFIRM: right now posts are handed over ready to post, with no login needed. */
export const faqLogin: Faq = {
  q: 'Do you need our Instagram login?',
  a: 'No. We hand over each post ready to go, and you or your team post it from your own account. If you’d later like us to schedule posts for you, we’ll agree how access works first.',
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

export const sectorFaqs: Faq[] = [faqApprove, faqLogin, faqStop, faqLanguage];

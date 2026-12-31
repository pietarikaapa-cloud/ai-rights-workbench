/* ALL THE CONTENT OF THE TOOL. Edit this file when the law or the reading list changes. */
const CHECKED = '26 December 2026';
const C = 'https://www.legislation.gov.uk/ukpga/1988/48/', E = 'https://eur-lex.europa.eu/eli/';
const LAWS = {
  ukcopy: ['UK', 'Copyright act, section 16', 'Only the owner can copy, share or adapt a substantial part.', C + 'section/16'],
  ukrec: ['UK', 'Copyright act, section 5A', 'Gives a sound recording its own copyright, separate from the song.', C + 'section/5A'],
  uk11: ['UK', 'Copyright act, section 11', 'The author owns the work first, though an employer owns work made as part of a job.', C + 'section/11'],
  uk29: ['UK', 'Copyright act, section 29', 'Fair dealing for non-commercial research and private study.', C + 'section/29'],
  uk29A: ['UK', 'Copyright act, section 29A', 'Text and data mining for non-commercial research.', C + 'section/29A'],
  uk30: ['UK', 'Copyright act, section 30', 'Fair dealing for criticism, review, quotation and news reporting.', C + 'section/30'],
  uk30A: ['UK', 'Copyright act, section 30A', 'Fair dealing for caricature, parody or pastiche.', C + 'section/30A'],
  uk31: ['UK', 'Copyright act, section 31', 'Allows incidental inclusion, though not music added on purpose.', C + 'section/31'],
  uk32: ['UK', 'Copyright act, section 32', 'Fair dealing to illustrate teaching.', C + 'section/32'],
  uk9: ['UK', 'Copyright act, section 9', 'Says who the author is, including for computer-generated works.', C + 'section/9'],
  uktm: ['UK', 'Trade Marks Act, section 10', 'Limits use of registered names and logos in trade.', 'https://www.legislation.gov.uk/ukpga/1994/26/section/10'],
  ukgdpr: ['UK', 'Data Protection Act 2018 and UK GDPR', 'An identifiable face or voice is personal data.', 'https://www.legislation.gov.uk/ukpga/2018/12/contents'],
  ukpass: ['UK', 'Passing off and privacy case law', 'Used against false endorsement and misuse of private information.', 'https://ppc.land/uk-to-consult-on-ai-replicas-of-performers-voices-and-faces/'],
  ukint: ['UK', 'Data (Use and Access) Act, section 138', 'Makes creating sexual images of an adult without consent a crime.', 'https://www.legislation.gov.uk/ukpga/2025/18/section/138'],
  ukmis: ['UK', 'Government report on copyright and AI', 'Confirms there is no general AI label law, and proposes ending section 9(3).', 'https://www.gov.uk/government/publications/report-and-impact-assessment-on-copyright-and-artificial-intelligence/report-on-copyright-and-artificial-intelligence'],
  ukgetty: ['UK', 'Getty v Stability AI, 2026', 'Held that an AI model holding no copies is not itself an infringing copy.', 'https://www.twobirds.com/en/insights/2026/uk/getty-v-stability-ai-court-of-appeal-dismisses-secondary-copyright-infringement-appeal'],
  eucopy: ['EU', 'Copyright directive 2001/29', 'Sets rights to copy and share, with exceptions such as quotation and parody.', E + 'dir/2001/29/oj'],
  eupel: ['EU', 'Pelham II ruling, 2026', 'Defines pastiche as a recognisable creative dialogue with an earlier work.', 'https://ipcuria.eu/case?reference=C-590%2F23'],
  eudsm: ['EU', 'Digital copyright directive 2019/790', 'Covers teaching use, data mining for AI, and platform liability under Article 17.', E + 'dir/2019/790/oj'],
  eutm: ['EU', 'Trade mark regulation', 'Protects registered EU names and logos in trade.', E + 'reg/2017/1001/oj'],
  eugdpr: ['EU', 'GDPR', 'An identifiable face or voice is personal data.', E + 'reg/2016/679/oj'],
  euimg: ['EU', 'National image rights', 'Germany and France protect a person’s image directly, and Denmark is debating a new law.', 'https://www.biometricupdate.com/202610/denmark-moves-to-give-people-legal-control-over-deepfake-likenesses'],
  eu50: ['EU', 'AI Act, Article 50', 'Requires deepfakes and some AI news text to be disclosed.', 'https://artificialintelligenceact.eu/article/50/'],
  eu53: ['EU', 'AI Act, Article 53', 'Makes AI model companies publish a summary of their training content.', 'https://artificialintelligenceact.eu/article/53/']
};

/* Plain labels for the laws whose names say little. Anything not listed here shows its own name. */
const SHORT = {
  ukcopy: 'Copying and sharing (section 16)', ukrec: 'Sound recordings (section 5A)', uk9: 'Who counts as author (section 9)', uk11: 'Who owns it (section 11)',
  uk29: 'Research and private study (section 29)', uk29A: 'Text and data mining (section 29A)', uk30: 'Criticism, review and quotation (section 30)',
  uk30A: 'Parody and pastiche (section 30A)', uk32: 'Teaching (section 32)', uktm: 'Trade mark use (section 10)',
  eucopy: 'Copyright directive (2001/29)', eudsm: 'Digital single market directive', eupel: 'Pastiche (Pelham II ruling)', eu50: 'Labelling AI content (AI Act, Article 50)', eu53: 'Duties on AI model makers (AI Act, Article 53)'
};

/* Words the tool looks for in titles, file names and pictures: [part to suggest, what to call it, words split by |]. Leave out everyday words such as Apple or Shell. */
const CLUE_WORDS = [
  ['work', 'a picture agency or stock library', 'getty ?images|shutterstock|i?stock ?photo|alamy|adobe stock|dreamstime|depositphotos|123rf|reuters|pa images'],
  ['work', 'a film or television clip', 'official trailer|teaser trailer|trailer|movie clip|film clip|full movie|full episode|deleted scene'],
  ['music', 'a song', 'official music video|music video|official audio|official video|lyric video|lyrics|remix|mashup|cover song|cover version|karaoke|soundtrack|instrumental|live session|vevo|feat\\.?|ft\\.'],
  ['character', 'a known character', 'batman|superman|wonder woman|spider-?man|iron man|the hulk|deadpool|joker|darth vader|yoda|harry potter|hogwarts|mickey mouse|minnie mouse|donald duck|winnie[- ]the[- ]pooh|elsa|shrek|minions?|super mario|pok[eé]mon|pikachu|hello kitty|james bond|sherlock holmes|bugs bunny|homer simpson|the simpsons|spongebob|peppa pig|paddington|barbie|naruto|totoro|sonic the hedgehog|lara croft'],
  ['logo', 'a brand', 'nike|adidas|puma|reebok|gucci|prada|chanel|louis vuitton|zara|coca[- ]?cola|pepsi|mcdonald[’\']?s|burger king|starbucks|kfc|red bull|heineken|google|youtube|facebook|instagram|tiktok|netflix|disney\\+?|spotify|amazon|microsoft|samsung|sony|playstation|xbox|nintendo|lego|ikea|bbc|toyota|bmw|mercedes|ferrari|tesla|norrvik'],
  ['person', 'a real person', 'interview|press conference|podcast|speech by|deep ?fakes?|voice clon(?:e|ing)|face ?swap'],
  ['style', 'an artist’s style', '(?:in the )?style of|inspired by|studio ghibli|ghibli[- ]style|van gogh|picasso|banksy|warhol|basquiat|frida kahlo|hockney|kusama'],
  ['ai', 'AI', 'ai[- ]generated|made with ai|generated (?:by|with) ai|ai (?:cover|art|video|film|music|song|voice)|deep ?fakes?|midjourney|dall[-·]?e|stable diffusion|chatgpt|sora|runway|suno|udio|elevenlabs|firefly']
];

/* What a piece of work can contain. "own" and "found" are the wording on the two check pages. */
const PARTS = {
  mine: { name: 'Your own contribution' },
  work: { name: 'Someone else’s work', own: 'Someone else’s images, footage or text', whole: 'The work itself' },
  music: { name: 'Music', own: 'Music or a sound recording', found: 'Music or a sound recording' },
  character: { name: 'Known character', own: 'A known character', found: 'A known character' },
  logo: { name: 'Logo or brand', own: 'A logo or brand', found: 'A logo or brand' },
  person: { name: 'Real person', own: 'A real person’s face or voice', found: 'A real person’s face or voice' },
  style: { name: 'Artist’s style', own: 'The style of a known artist', found: 'The style of a known artist' },
  ai: { name: 'Made by AI', own: 'Something made by AI', found: 'Something made by AI' }
};
/* What the student wants to do. The second value groups them for the rules below. */
const USES = {
  own: [['class', 'Hand it in as coursework'], ['share', 'Post it online'], ['sell', 'Sell it or make it for a client']],
  found: [['quote', 'Write about it or quote it'], ['reuse', 'Use part of it in my own work'], ['repost', 'Repost it'], ['tool', 'Put it into an AI tool']]
};
/* Heading for the results, by use, and how each part is named in the opening sentence. */
const BEFORE = { class: 'Before you hand it in', share: 'Before you post it', sell: 'Before you sell it', quote: 'Before you quote it', reuse: 'Before you use it', repost: 'Before you repost it', tool: 'Before you put it into an AI tool' };
const BRIEF = { work: 'someone else’s material', music: 'the music', character: 'the character', logo: 'the logo', person: 'the person’s face or voice', style: 'the artist’s style', ai: 'the AI-made parts' };
const WORDS = ['Probably fine', 'Conditions apply', 'Permission needed'];

/* Returns the answer for one part: [level, what to do, for study and research, UK laws, EU laws, optional status wording]. */
function check(part, use) {
  const sell = use === 'sell', open = ['share', 'reuse', 'repost', 'sell'].includes(use);
  const study = {
    work: 'You can copy a fair amount for non-commercial research and private study, with credit. Mining text and data for non-commercial research is also allowed if you have lawful access.',
    music: 'The UK exception for research and private study covers recordings too, so you can analyse a track and quote short extracts with credit.',
    character: 'You can show and discuss the character to make an academic point, using no more than you need and crediting the source.',
    logo: 'Showing a logo in order to discuss it is generally low risk.',
    person: 'Public interviews and appearances can be cited. If you film or record people for your own research, follow your university’s ethics process first.',
    style: 'You are free to analyse and compare styles. Reproduce only the images you need, with credit.',
    ai: 'Record the tool, prompt and date so that others can follow how the material was made.'
  }[part];

  if (part === 'mine') return [0, 'Copyright covers your original work as soon as it is recorded, with no need to register it in the UK or EU. A contract with a client, employer or university can change who owns it.', 'Keep dated drafts and project files, which help to show how you made it.', ['uk9', 'uk11'], ['eucopy'], 'Yours already'];

  if (['work', 'music', 'character'].includes(part)) {
    const uk = part === 'music' ? ['ukcopy', 'ukrec'] : ['ukcopy'], tm = part === 'character';
    if (use === 'class') return [1, 'Use only what you need and credit the source. Get permission before the work goes beyond your course.', study, [...uk, 'uk32', 'uk30'], ['eucopy', 'eudsm']];
    if (use === 'quote') return [1, 'Quote no more than you need, make a genuine point about it, and credit the source.', study, [...uk, 'uk29', 'uk30'], ['eucopy']];
    if (use === 'tool') return [2, 'Uploading makes a copy, so get the owner’s permission and read the tool’s terms. Research that is not commercial has a little more room.', study, [...uk, 'uk29A'], ['eucopy', 'eudsm']];
    const ask = { work: 'Find the owner, or their agency or archive, and ask for a licence that covers where the work will appear.', music: 'Ask the publisher for a synchronisation licence and the record label for a master licence, or switch to library music.', character: 'Ask the studio or publisher’s licensing department, or redesign it as your own character.' }[part];
    return [2, ask + ' Quotation, parody and pastiche can be exceptions, but the limits are narrow.', study, [...uk, 'uk30', 'uk30A', ...(tm ? ['uktm'] : [])], ['eucopy', 'eupel', ...(tm ? ['eutm'] : [])]];
  }
  if (part === 'logo') return [sell ? 2 : open || use === 'tool' ? 1 : 0, sell ? 'Ask the brand for written permission, or blur or replace the logo.' : open ? 'Avoid suggesting that the brand supports you or is involved. Remove the logo if it isn’t needed.' : use === 'tool' ? 'A logo can be a copyright work as well as a trade mark, so avoid asking the tool to imitate or alter it for public use.' : 'Trade mark law is mostly about commercial use, so this is unlikely to be a problem.', study, ['uktm', 'ukcopy'], ['eutm', 'eucopy']];
  if (part === 'person') {
    const uk = ['ukgdpr', 'ukpass'], eu = ['eugdpr', 'euimg'];
    if (use === 'class') return [1, 'Ask the person first and keep a record of what they agreed to.', study, uk, eu];
    if (use === 'quote') return [1, 'Writing about someone is usually fine if it is accurate and fair. Take more care with private people and private details.', study, uk, eu];
    if (use === 'tool') return [2, 'Don’t upload someone’s face or voice without their agreement. Making sexual images of an adult without consent is a crime in the UK, even if they are never shared.', study, [...uk, 'ukint'], [...eu, 'eu50'], 'Agreement needed'];
    return [2, 'Get a signed release form that says where the material will appear and whether AI may alter it.', study, uk, eu, 'Agreement needed'];
  }
  if (part === 'style') return [open || use === 'tool' ? 1 : 0, open || use === 'tool' ? 'Style itself is free to use, but copying parts of particular works is not. Compare it with the artist’s known pieces, and don’t suggest they were involved.' : 'Style itself is free to use and discuss.', study, open ? ['ukcopy', 'ukpass'] : ['ukcopy'], ['eucopy']];

  const owner = ' The AI-made parts may not be yours: EU law looks for human creative choices, and the UK rule is under review.';
  if (use === 'class') return [1, 'Declare it under your university’s rules on AI.' + owner, study, ['uk9', 'ukmis'], ['eucopy', 'eu50'], 'Declare it'];
  if (use === 'share') return [1, 'Check the platform’s rules on labelling, especially if it could pass as real.' + owner, study, ['uk9', 'ukmis'], ['eucopy', 'eu50'], 'Consider a label'];
  if (sell) return [1, 'Check the tool’s terms allow commercial use. Under EU rules, realistic AI images, audio or video used professionally must be clearly labelled.' + owner, study, ['uk9', 'ukmis', 'ukgetty'], ['eucopy', 'eu50', 'eu53'], 'Label it if it looks real'];
  if (use === 'quote') return [0, 'Say that it was made by AI, and don’t treat it as evidence of a real event.', study, ['uk9'], ['eucopy', 'eu50']];
  return [1, 'It may have no clear owner, but it could still contain parts of someone else’s work. Find out which tool made it, and tell people it is AI.', study, ['uk9', 'ukgetty'], ['eucopy', 'eu50', 'eu53']];
}

/* LAW PAGE. Each topic lists law keys from LAWS, then guides as [name, note, link]. */
const LAW_PAGE = [
  ['start', 'Start here', [], [
    ['Exceptions to copyright', 'The UK government’s guide to what you can do without permission.', 'https://www.gov.uk/guidance/exceptions-to-copyright'],
    ['CopyrightUser', 'Plain guidance on UK copyright for creators, from CREATe and Bournemouth University.', 'https://www.copyrightuser.org'],
    ['CopyrightExceptions.eu', 'Compares exceptions across EU countries.', 'https://copyrightexceptions.eu'],
    ['Code of Fair Practice for film education', 'What film teachers and students regard as fair use of clips in the UK.', 'https://learningonscreen.ac.uk/resources/guides/code-of-fair-practice']]],
  ['work', 'Images, footage and text', ['ukcopy', 'uk11', 'uk29', 'uk29A', 'uk30', 'uk32', 'eucopy', 'eudsm'], []],
  ['music', 'Music', ['ukrec', 'uk31', 'eupel'], [
    ['Production music', 'PRS for Music explains library music that is ready to license.', 'https://prsformusic.com/licences/using-production-music/about-production-music'],
    ['A short guide to music licensing', 'Watershed’s introduction for filmmakers.', 'https://watershed.co.uk/filmhub/guides_resources/a-short-guide-to-music-licensing-with-prsformusic-2/']]],
  ['character', 'Characters, parody and pastiche', ['uk30A', 'eupel'], [
    ['Characters as copyright works', 'Commentary on the UK case about Del Boy from Only Fools and Horses.', 'https://mediawrites.twobirds.com/post/102j2zd/literary-characters-as-copyright-works-breaking-new-ground-in-the-uk-as-the-cou']]],
  ['logo', 'Logos and brands', ['uktm', 'eutm'], [
    ['Search for a trade mark', 'The UK register of names and logos.', 'https://trademarks.ipo.gov.uk/ipo-tmtext']]],
  ['person', 'Real people', ['ukgdpr', 'ukpass', 'ukint', 'eugdpr', 'euimg'], [
    ['Contributor release form', 'A template and questions answered, from Into Film.', 'https://www.intofilm.org/resources/214'],
    ['Consent in programmes', 'How Channel 4 expects producers to handle it.', 'https://www.channel4.com/4compliance/regulatory-considerations/consent']]],
  ['style', 'Artistic style', [], [
    ['US Copyright Office on AI', 'Reports that discuss style and authorship, useful for comparison.', 'https://www.copyright.gov/ai/']]],
  ['ai', 'Artificial intelligence', ['uk9', 'ukmis', 'eu50', 'eu53'], [
    ['Questions on Article 50', 'The European Commission’s answers on labelling AI content.', 'https://digital-strategy.ec.europa.eu/en/faqs/transparency-obligations-under-article-50-ai-act']]],
  ['cases', 'Recent AI cases', ['ukgetty'], [
    ['Like Company v Google', 'The first EU top-court case on generative AI. An advisory opinion came in November 2026 and judgment is awaited.', 'https://curia.europa.eu/site/upload/docs/application/pdf/2026-11/cp260155en.pdf'],
    ['GEMA v OpenAI', 'A Munich court on song lyrics held in an AI model, November 2025. Under appeal when last checked.', 'https://www.osborneclarke.com/insights/gema-vs-openai-ai-memorisation-reproduction-relevant-copyright-law-and-tdm-exception-does'],
    ['GEMA v Suno', 'A Munich court on AI-generated music, July 2026. Not final when last checked.', 'https://www.simmons-simmons.com/en/publications/cmszvaaz6003oug849s2sqawl/gema-v-suno-ai-key-eu-decision-on-ai-training-outputs-and-copyright']]]
];

/* SCHOLARSHIP PAGE. [authors, year, title, where, link, one line on why to read it] */
const READING = [
  ['work', 'Borrowing and fair dealing', [
    ['Rosati, E.', '2025', 'Infringing AI: Liability for AI-generated outputs under international, EU, and UK copyright law', 'European Journal of Risk Regulation, 16(2), 603–627', 'https://www.cambridge.org/core/product/C568C6B717E9CFC45FB52E58E54B6BEC', 'Asks who is liable when an AI output copies a protected work.'],
    ['Hudson, E.', '2017', 'The pastiche exception in copyright law: a case of mashed-up drafting?', 'Intellectual Property Quarterly, 2017(4), 346–368', 'https://kclpure.kcl.ac.uk/portal/en/publications/f896cd27-9b7a-4353-bfe2-2264bb4f142b', 'Considers how far the UK pastiche exception could reach.']]],
  ['music', 'Music', [
    ['Sturm, B. L. T., Iglesias, M., Ben-Tal, O., Miron, M. and Gómez, E.', '2019', 'Artificial intelligence and music: open questions of copyright law and engineering praxis', 'Arts, 8(3), 115', 'https://www.mdpi.com/2076-0752/8/3/115', 'Uses a real music-making system to test copyright questions.'],
    ['Campos Valverde, R. and Kaye, D. B. V.', '2026', '“A safe, responsible, and profitable ecosystem of music”: analyzing perceptions and implementation of generative AI in the music industries', 'New Media & Society', 'https://doi.org/10.1177/14614448251411526', 'Compares how different parts of the music industry talk about generative AI.']]],
  ['character', 'Characters and fan culture', [
    ['Flaherty, R.', '2022', 'Fair dealing in a fandemic', 'European Journal of Law and Technology', 'https://ejlt.org/index.php/ejlt/article/download/877/1049/3765', 'Applies UK fair dealing to fan fiction and proposes a test for pastiche.']]],
  ['logo', 'Logos and expression', [
    ['Senftleben, M.', '2022', 'Robustness check: evaluating and strengthening artistic use defences in EU trademark law', 'IIC, 53', 'https://doi.org/10.1007/s40319-022-01182-x', 'Argues that artists need clearer room to use brands in their work.']]],
  ['person', 'Faces, voices and deepfakes', [
    ['Pavis, M.', '2021', 'Rebalancing our regulatory response to deepfakes with performers’ rights', 'Convergence, 27(4), 974–998', 'https://doi.org/10.1177/13548565211033418', 'Shows why performers’ rights struggle with deepfakes, and what might replace them.'],
    ['Bouvard, L., Cooper, E. and Thomas, A.', '2024', 'Evidencing the value of human performance: towards re-thinking performers’ rights for an AI world', 'European Intellectual Property Review, 46(6), 336–345', 'https://eprints.gla.ac.uk/322354', 'Asks how UK performers could be better protected when AI is trained on their work.']]],
  ['style', 'Style and artists', [
    ['Sobel, B. L. W.', '2024', 'Elements of style: copyright, similarity, and generative AI', 'Harvard Journal of Law & Technology, 38', 'https://jolt.law.harvard.edu/assets/articlePDFs/v38/2-Sobel.pdf', 'Questions the common claim that style can never be protected.'],
    ['Jiang, H. H. et al.', '2023', 'AI art and its impact on artists', 'Proceedings of the 2023 AAAI/ACM Conference on AI, Ethics, and Society', 'https://doi.org/10.1145/3600211.3604681', 'Sets out the harms artists report from image generators.']]],
  ['ai', 'AI, authorship and the media industries', [
    ['Craig, C. and Kerr, I.', '2021', 'The death of the AI author', 'Ottawa Law Review, 52(1), 33–86', 'https://www.iankerr.ca/blog/2019/6/14/the-death-of-the-ai-author', 'Argues that calling AI an author misunderstands what authorship is.'],
    ['Hugenholtz, P. B. and Quintais, J. P.', '2021', 'Copyright and artificial creation: does EU copyright law protect AI-assisted output?', 'IIC, 52(9), 1190–1216', 'https://doi.org/10.1007/s40319-021-01115-0', 'Offers a four-step test for when AI-assisted work is protected.'],
    ['Goold, P. R.', '2021', 'The curious case of computer-generated works under the Copyright, Designs and Patents Act 1988', 'Intellectual Property Quarterly, 2021(2), 120–129', 'https://openaccess.city.ac.uk/id/eprint/25814/', 'Questions whether the UK rule on works made by computer is needed at all.'],
    ['Quintais, J. P.', '2025', 'Generative AI, copyright and the AI Act', 'Computer Law & Security Review, 56, 106107', 'https://doi.org/10.1016/j.clsr.2025.106107', 'Explains how the AI Act and EU copyright law fit together.'],
    ['Bender, S. M.', '2025', 'Generative-AI, the media industries, and the disappearance of human creative labour', 'Media Practice and Education', 'https://doi.org/10.1080/25741136.2024.2355597', 'Looks at what is at stake for people working in media.']]],
  ['ethics', 'Ethics: consent, payment and bias', [
    ['Kretschmer, M. et al.', '2025', 'Copyright and AI in the UK: opting-in or opting-out?', 'GRUR International, 74(11), 1055–1070', 'https://doi.org/10.1093/grurint/ikaf093', 'Looks at whether creators should have to agree before AI is trained on their work, or object afterwards.'],
    ['Senftleben, M.', '2023', 'Generative AI and author remuneration', 'IIC, 54(10), 1535–1560', 'https://doi.org/10.1007/s40319-023-01399-4', 'Considers a levy on AI systems as a way of paying human authors.'],
    ['Geiger, C. and Iaia, V.', '2024', 'The forgotten creator: towards a statutory remuneration right for machine learning of generative AI', 'Computer Law & Security Review, 52, 105925', 'https://iris.luiss.it/handle/11385/235699', 'Makes a human rights case for paying creators whose work trains AI.'],
    ['Mantegna, M.', '2024', 'ARTificial: why copyright is not the right policy tool to deal with generative AI', 'Yale Law Journal Forum, 133, 1126', 'https://yalelawjournal.org/forum/artificial-why-copyright-is-not-the-right-policy-tool-to-deal-with-generative-ai', 'Argues that copyright alone can’t address harms such as lost creative work and the treatment of data workers.'],
    ['Levendowski, A.', '2018', 'How copyright law can fix artificial intelligence’s implicit bias problem', 'Washington Law Review, 93, 579', 'https://digitalcommons.law.uw.edu/wlr/vol93/iss2/2', 'Argues that US copyright law can push developers towards easily available but biased data.'],
    ['Dugeri, M.', '2024', 'The cannibalization of culture: generative AI and the appropriation of Indigenous African musical works', 'Journal of Intellectual Property and Information Technology Law, 4(1), 17–67', 'https://journals.strathmore.edu/index.php/jipit/article/view/17/23', 'Examines what happens when AI draws on traditions that copyright was not designed to protect.']]]
];

const POSTER = `<svg xmlns="http://www.w3.org/2000/svg" width="1100" height="760" viewBox="0 0 1100 760"><defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#0d1b24"/><stop offset=".62" stop-color="#2f5a66"/><stop offset="1" stop-color="#d98b4a"/></linearGradient><linearGradient id="f" x1="0" y1="0" x2="1" y2="0"><stop offset=".3" stop-color="#d49a72"/><stop offset=".62" stop-color="#7a4a37"/></linearGradient><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#0d1b24" stop-opacity="0"/><stop offset="1" stop-color="#0a1218"/></linearGradient></defs><rect width="1100" height="760" fill="url(#s)"/><circle cx="550" cy="430" r="120" fill="#f3c98b"/><path fill="#1d3944" d="M0 620V470h70v-60h70v90h60V380h80v110h60V330h16v-40h8v40h46v120h60V360h70v-60h12v-50h8v50h50v150h60v-80h90v110h60V400h80v90h70v-60h80v190z"/><path fill="#12262f" d="M0 660V560h120v-40h90v50h130v-60h70v70h150v-90h90v70h120v-40h100v50h130v-30h100v120z"/><path fill="#f3c98b" d="M372 380h8v12h-8zM392 410h8v12h-8zM480 400h8v12h-8zM505 440h8v12h-8zM520 350h8v12h-8zM640 420h8v12h-8zM690 470h8v12h-8zM610 520h8v12h-8z"/><g><path d="M170 330c-62 60-120 220-132 430h300c-6-200-52-370-112-430z" fill="#7d1f24"/><path d="M226 330c60 60 106 230 112 430h-70c0-180-20-330-52-430z" fill="#a83232"/><path d="M130 372q66-44 134 0l-8 190 18 198H120l18-198z" fill="#0f1a20"/><path d="M130 372q-34 60-28 176l34 6 10-120zM264 372q36 60 30 176l-34 6-12-120z" fill="#18272f"/><ellipse cx="197" cy="300" rx="42" ry="54" fill="#0f1a20"/><path d="M158 286l34 12-30 10zM236 286l-34 12 30 10z" fill="#f3e3c4"/><path d="M197 410l-34 32 34 50 34-50z" fill="#f0b45a"/></g><g transform="translate(20 0)"><path d="M720 760q8-150 110-172l60-24 60 24q104 22 112 172z" fill="#1b2a33"/><path d="M842 500h98v84q-50 44-98 0z" fill="#8a563f"/><path d="M806 378q0-116 86-116t84 116q0 86-34 126-50 44-102 0-34-44-34-126z" fill="url(#f)"/><path d="M798 392q-22-160 96-162 112 2 92 166-6-84-52-102-60 20-114 4-22 30-22 94z" fill="#17120f"/><path d="M826 372q18-12 38-2M916 370q20-10 38 2" stroke="#17120f" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M834 396q14-10 28 0-14 8-28 0zM922 396q14-10 28 0-14 8-28 0z" fill="#17120f"/><path d="M890 394l-8 52 18 4" stroke="#6b3f2e" stroke-width="5" fill="none"/><path d="M864 484q28 10 54 0" stroke="#6b2f2a" stroke-width="7" fill="none" stroke-linecap="round"/></g><rect y="600" width="1100" height="160" fill="url(#g)"/><text x="550" y="128" font-family="Helvetica Neue,Arial,sans-serif" font-weight="700" font-size="82" letter-spacing="14" text-anchor="middle" fill="#f6efe2">THE LAST SIGNAL</text><text x="550" y="176" font-family="Helvetica Neue,Arial,sans-serif" font-size="26" letter-spacing="4" text-anchor="middle" fill="#f3c98b">In cinemas this autumn</text><g transform="translate(452 664)"><rect width="196" height="58" rx="4" fill="#f6efe2"/><circle cx="34" cy="29" r="15" fill="none" stroke="#12262f" stroke-width="7"/><text x="62" y="39" font-family="Helvetica Neue,Arial,sans-serif" font-weight="700" font-size="29" fill="#12262f">Norrvik</text></g></svg>`;
const DANCE = `<svg xmlns="http://www.w3.org/2000/svg" width="1100" height="760" viewBox="0 0 1100 760"><rect width="1100" height="760" fill="#cfd3d1"/><path d="M0 580h1100v180H0z" fill="#6e6259"/><ellipse cx="560" cy="700" rx="230" ry="30" fill="#574d46"/><rect x="70" y="72" width="320" height="300" fill="#2b2723"/><rect x="88" y="90" width="284" height="264" fill="#1d3f8f"/><g fill="none" stroke-width="14" stroke-linecap="round"><path d="M88 250q70-70 140 0t144 0" stroke="#f5d547"/><path d="M88 290q70-70 140 0t144 0" stroke="#58b6d8"/><path d="M150 160a36 36 0 1 1 36 36 18 18 0 1 1 10-34" stroke="#f5d547"/><path d="M290 150a24 24 0 1 1 24 24" stroke="#fff"/></g><path d="M130 354q10-90 26-150 22 70 22 150z" fill="#14351f"/><g stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M520 520l-60 110 30 70M600 520l80 80-10 100" stroke="#2b2d5b" stroke-width="46"/><path d="M494 330l-110-50-20-110M626 330l96 40 60-90" stroke="#c98a63" stroke-width="32"/></g><path d="M478 700h-46q0-22 40-26zM690 712h56q0-24-50-30z" fill="#fff"/><path d="M480 312q80-34 160 0l-20 214H500z" fill="#fff"/><g transform="translate(512 372)"><circle cx="48" cy="48" r="46" fill="#1f4b7a"/><path d="M20 62q28-50 60-34-34 4-40 44z" fill="#fff"/></g><rect x="540" y="258" width="42" height="56" fill="#b3764f"/><ellipse cx="560" cy="204" rx="58" ry="70" fill="#c98a63"/><path d="M500 206q-16-104 62-104t58 104q-22-52-60-50-40-2-60 50z" fill="#1f1512"/><circle cx="494" cy="120" r="28" fill="#1f1512"/><circle cx="626" cy="120" r="28" fill="#1f1512"/><path d="M532 204h18M572 204h18" stroke="#1f1512" stroke-width="8" stroke-linecap="round"/><path d="M536 236q26 24 50 0z" fill="#fff"/><g transform="translate(800 440)"><rect width="230" height="250" rx="16" fill="#26262e"/><circle cx="115" cy="165" r="66" fill="#4b4b58"/><circle cx="115" cy="165" r="30" fill="#17171c"/><circle cx="115" cy="52" r="30" fill="#4b4b58"/></g><g fill="#2b2d5b"><g transform="translate(790 370)"><path d="M0 0l56-12v88a18 15 0 1 1-10-13V18L10 26v62a18 15 0 1 1-10-13z"/></g><g transform="translate(980 340) scale(.8)"><path d="M0 0l56-12v88a18 15 0 1 1-10-13V18L10 26v62a18 15 0 1 1-10-13z"/></g></g></svg>`;

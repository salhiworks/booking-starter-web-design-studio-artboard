import { defineSiteContent } from '@profitstudio/booking-engine';

/**
 * What the owner may change in the dashboard (Website). The defaults are the website's own copy and pictures:
 * until the owner publishes, the page shows exactly these. Services, prices, lengths, hours, the address, phone
 * and email are NOT here — they come from the engine.
 *
 * Never rename or reuse a field id once the site is live: the owner's text is stored under it. Add a new id.
 * This file is also imported by vite.config.ts (Node), so it imports nothing local. Default picture `src` values
 * are keys of src/content/photoVariants.ts. A list item cannot have a default picture (the engine refuses it).
 */
const EMPHASIS = 'Wrap a word or two in *asterisks* to mark them in your brand colour.';
const PROJECT = 'Optional: a picture of a finished website of yours. It replaces the example page.';

export const siteContent = defineSiteContent({
  sections: [
    {
      id: 'brand',
      label: 'Brand',
      description: 'Your name or logo and your colour.',
      fields: [
        { type: 'text', id: 'brand.wordmark', label: 'Name', help: 'Shown in the header. Its last letter is always a little out of line.', default: 'Studio Nudge', maxLength: 24, required: true },
        { type: 'image', id: 'brand.logo', label: 'Logo', help: 'Optional. Replaces the name in the header.', default: null, aspectRatio: 4 },
        { type: 'color', id: 'brand.accent', label: 'Brand colour', help: 'The first screen, buttons and highlights. Text on it is chosen for you.', default: '#c8ff2e' },
      ],
    },
    {
      id: 'hero',
      label: 'First screen',
      description: 'One page shown three times: as a sketch, as a design, and live.',
      fields: [
        {
          type: 'text',
          id: 'hero.title',
          label: 'Headline',
          help: 'Two short sentences of about the same length. The object stands on the second one.',
          default: 'You make teapots. We make websites.',
          maxLength: 80,
          required: true,
        },
        {
          type: 'longText',
          id: 'hero.intro',
          label: 'Introduction',
          default: 'A small web design studio in Berlin, for companies that are busy making something else.',
          maxLength: 180,
        },
        { type: 'text', id: 'hero.cta', label: 'Main button', help: 'Keep the word “Book”.', default: 'Book a call', maxLength: 24, required: true },
        { type: 'text', id: 'hero.service', label: 'Service under the button', help: 'The name of the service whose length and price are shown.', default: 'Say Hello', maxLength: 60 },
        {
          type: 'image',
          id: 'hero.object',
          label: 'The object',
          help: 'One thing a client makes, cut out on a transparent background, with a flat foot.',
          default: { src: '/photos/pot-800.webp', alt: 'A round, handmade, tomato-red teapot', width: 800, height: 538 },
          aspectRatio: 1.486,
        },
        {
          type: 'list',
          id: 'hero.stages',
          label: 'The three stages',
          help: 'In this order: sketch, design, live.',
          itemLabel: 'Stage',
          maxItems: 3,
          fields: [
            { type: 'text', id: 'name', label: 'Name', default: '', maxLength: 12, required: true },
            { type: 'text', id: 'line', label: 'What happens', default: '', maxLength: 90, required: true },
          ],
          default: [
            { name: 'Sketch', line: 'Week two. Boxes and words, to get the order right.' },
            { name: 'Design', line: 'Week three. Colour, type, pictures, all measured.' },
            { name: 'Live', line: 'Week five. It’s yours, and it works.' },
          ],
        },
      ],
    },
    {
      id: 'work',
      label: 'Work',
      description: 'Three example websites. They are invented and the page says so. Replace them with your own work when you have some to show.',
      fields: [
        { type: 'text', id: 'work.title', label: 'Heading', help: EMPHASIS, default: 'Three sites for companies that don’t *exist*.', maxLength: 90, required: true },
        {
          type: 'longText',
          id: 'work.intro',
          label: 'Text',
          default: 'We made them up to show how we think, so there’s nobody to ask how it went. They’re real pages though, not pictures. You can select the words.',
          maxLength: 260,
        },
        { type: 'text', id: 'work.tag', label: 'Label on each example', default: 'Made-up company', maxLength: 32 },
        { type: 'text', id: 'work.a.name', label: 'First: name', default: 'Kessel & Kind, teapots', maxLength: 50, required: true },
        { type: 'longText', id: 'work.a.note', label: 'First: the idea', default: 'Nobody knows how big 900 ml is. Everybody knows how many are coming. So the shop starts there.', maxLength: 200 },
        { type: 'image', id: 'work.a.picture', label: 'First: your own project', help: PROJECT, default: null, aspectRatio: 1.7778 },
        { type: 'text', id: 'work.b.name', label: 'Second: name', default: 'Krähenjoch Hut, 2,140 m', maxLength: 50, required: true },
        { type: 'longText', id: 'work.b.note', label: 'Second: the idea', default: 'People ask a mountain hut two things. Is it open, and is there soup? So that’s the headline, big enough for cold hands.', maxLength: 200 },
        { type: 'image', id: 'work.b.picture', label: 'Second: your own project', help: PROJECT, default: null, aspectRatio: 1.7778 },
        { type: 'text', id: 'work.c.name', label: 'Third: name', default: 'Halb Sieben, a bakery', maxLength: 50, required: true },
        { type: 'longText', id: 'work.c.note', label: 'Third: the idea', default: 'A bakery’s phone rings about one thing: is there any rye left? So the page is the shelf. Here it is at seven, at twenty to ten and just after noon.', maxLength: 220 },
        { type: 'image', id: 'work.c.picture', label: 'Third: your own project', help: PROJECT, default: null, aspectRatio: 1.7778 },
      ],
    },
    {
      id: 'services',
      label: 'Calls and prices',
      description: 'The heading above your services. The services themselves are on the Services page of the dashboard.',
      fields: [
        { type: 'text', id: 'services.title', label: 'Heading', help: EMPHASIS, default: 'Calls and prices', maxLength: 60, required: true },
        { type: 'longText', id: 'services.note', label: 'Text', default: 'A whole website gets its own fixed price, in writing, after we’ve talked. These are the parts you can book today.', maxLength: 220 },
      ],
    },
    {
      id: 'try',
      label: 'Nudge it',
      description: 'The small notice visitors put right with three sliders.',
      fields: [
        { type: 'text', id: 'try.title', label: 'Heading', help: EMPHASIS, default: 'Nearly right. *Nudge* it.', maxLength: 60, required: true },
        { type: 'longText', id: 'try.intro', label: 'Text', default: 'Somebody made this notice in a hurry. Move the three sliders until it stops bothering you.', maxLength: 200 },
        { type: 'text', id: 'try.notice.title', label: 'Notice: heading', default: 'Open kiln on Saturday', maxLength: 40, required: true },
        {
          type: 'longText',
          id: 'try.notice.text',
          label: 'Notice: text',
          default: 'Come and watch us unload it. The pots are still warm, the tea is on, and anything with a crack in it goes for half price. Children welcome, dogs too, if they walk slowly.',
          maxLength: 260,
        },
        { type: 'text', id: 'try.notice.foot', label: 'Notice: last line', default: 'From ten until it’s empty', maxLength: 50 },
        { type: 'longText', id: 'try.done', label: 'When it is right', default: 'There. Small moves, until nothing bothers you. That’s most of our job.', maxLength: 160 },
        { type: 'text', id: 'try.service', label: 'Service to offer then', help: 'The name of one of your services.', default: 'Design Afternoon', maxLength: 60 },
        {
          type: 'image',
          id: 'try.photo',
          label: 'Photograph',
          default: { src: '/photos/nudge-1000.webp', alt: 'Seen from above: a finger pushes a small green paper square into line on a page made of cut paper', width: 1000, height: 667 },
          aspectRatio: 1.5,
        },
      ],
    },
    {
      id: 'weeks',
      label: 'Five weeks',
      description: 'How a project goes, one row per week.',
      fields: [
        { type: 'text', id: 'weeks.title', label: 'Heading', help: EMPHASIS, default: 'How five weeks go', maxLength: 60, required: true },
        { type: 'text', id: 'weeks.us', label: 'Key: your studio', default: 'us', maxLength: 16 },
        { type: 'text', id: 'weeks.you', label: 'Key: the client', default: 'you', maxLength: 16 },
        {
          type: 'list',
          id: 'weeks.items',
          label: 'Weeks',
          itemLabel: 'Week',
          maxItems: 8,
          fields: [
            { type: 'text', id: 'name', label: 'Name', default: '', maxLength: 16, required: true },
            { type: 'text', id: 'us', label: 'What you do', default: '', maxLength: 110, required: true },
            { type: 'text', id: 'you', label: 'What the client does', default: '', maxLength: 90, required: true },
            { type: 'text', id: 'days', label: 'Days you need the client', help: '1 is Monday, 5 is Friday. For example: 1 4. Leave empty for none.', default: '', maxLength: 10 },
          ],
          default: [
            { name: 'Ask', us: 'We ask questions and read whatever you have.', you: 'One long talk, then the photos and the old website.', days: '1 3' },
            { name: 'Sketch', us: 'Boxes and words, no colour, so the order gets settled first.', you: 'Tell us what’s missing.', days: '4' },
            { name: 'Design', us: 'Colour, type and pictures, on a phone before anything else.', you: 'Tell us what bothers you. “Something’s off” is useful.', days: '3 5' },
            { name: 'Build', us: 'It becomes a real website, at a private address.', you: 'Nothing. Make teapots.', days: '' },
            { name: 'Live', us: 'We test it, and show you how to change things yourself.', you: 'Press the button.', days: '4' },
          ],
        },
        { type: 'longText', id: 'weeks.note', label: 'Small print', default: 'That’s a small website. A shop or a booking system takes longer, and we tell you before you decide.', maxLength: 200 },
      ],
    },
    {
      id: 'call',
      label: 'The call',
      description: 'What you ask, and what people ask you.',
      fields: [
        { type: 'text', id: 'call.title', label: 'Heading', help: EMPHASIS, default: 'Don’t tidy up for the call.', maxLength: 60, required: true },
        { type: 'longText', id: 'call.intro', label: 'Text', default: 'It’s a video call, and we like seeing where things get made. No slides, no homework.', maxLength: 200 },
        {
          type: 'image',
          id: 'call.photo',
          label: 'Photograph',
          default: { src: '/photos/call-1500.webp', alt: 'In a pottery, a potter with clay up to the wrists explains something to a laptop that stands on two bags of clay', width: 1500, height: 844 },
          aspectRatio: 1.7778,
        },
        { type: 'text', id: 'call.asks.title', label: 'Your questions: heading', default: 'We’ll ask', maxLength: 30 },
        {
          type: 'list',
          id: 'call.asks',
          label: 'Your questions',
          itemLabel: 'Question',
          maxItems: 7,
          fields: [{ type: 'text', id: 'text', label: 'Question', default: '', maxLength: 90, required: true }],
          default: [
            { text: 'What do you make, and who buys it?' },
            { text: 'What do people ring you about?' },
            { text: 'If the site could do one thing, which one?' },
            { text: 'Whose website do you secretly like?' },
            { text: 'Who changes the opening hours in August?' },
          ],
        },
        { type: 'text', id: 'call.answers.title', label: 'Their questions: heading', default: 'You’ll ask', maxLength: 30 },
        {
          type: 'list',
          id: 'call.answers',
          label: 'Their questions',
          itemLabel: 'Question',
          maxItems: 9,
          fields: [
            { type: 'text', id: 'q', label: 'Question', default: '', maxLength: 80, required: true },
            { type: 'longText', id: 'a', label: 'Answer', default: '', maxLength: 300, rows: 3, required: true },
          ],
          default: [
            { q: 'What does a whole website cost?', a: 'It depends on what it has to do, so we don’t print a number we’d have to take back. After the call you get one fixed price in writing. “No” is a fine answer.' },
            { q: 'Will it belong to me?', a: 'Yes. The design, the words, the address and the logins are in your name from the first day.' },
            { q: 'Can I change things myself?', a: 'Hours, prices, pictures and text, yes. We show you how before it goes live.' },
            { q: 'Do I have to write the text?', a: 'You talk, we write it down, you correct it. That’s quicker than staring at an empty page.' },
            { q: 'I have a website. Start again?', a: 'Often not. Some only need nudging, and we’ll say so.' },
            { q: 'Auf Deutsch?', a: 'Gern. We work in German and English, on the phone and on the website.' },
          ],
        },
      ],
    },
    {
      id: 'book',
      label: 'Booking',
      description: 'The booking section and the title of the booking window.',
      fields: [
        { type: 'text', id: 'book.title', label: 'Heading', help: EMPHASIS, default: 'Book a call', maxLength: 60, required: true },
        { type: 'longText', id: 'book.intro', label: 'Text', default: 'Fill in the gap. We’ll start there.', maxLength: 200 },
        { type: 'text', id: 'book.before', label: 'Before the gap', default: 'You make', maxLength: 20, required: true },
        { type: 'text', id: 'book.example', label: 'Example in the gap', default: 'teapots', maxLength: 16, required: true },
        { type: 'text', id: 'book.after', label: 'After the gap', default: 'We make websites.', maxLength: 30, required: true },
        { type: 'text', id: 'book.note', label: 'How the visitor’s note starts', help: 'What they typed is added after it.', default: 'We make', maxLength: 24, required: true },
      ],
    },
    {
      id: 'visit',
      label: 'Contact',
      description: 'The address and hours come from the Business and Hours pages.',
      fields: [
        { type: 'text', id: 'visit.title', label: 'Heading', help: EMPHASIS, default: 'Calls are by video. We sit here.', maxLength: 60, required: true },
        {
          type: 'longText',
          id: 'visit.note',
          label: 'Text',
          default: 'Mornings are for making and afternoons are for talking. Saturday morning is for people who run a shop all week.',
          maxLength: 260,
        },
        {
          type: 'image',
          id: 'visit.photo',
          label: 'Photograph',
          default: { src: '/photos/studio-800.webp', alt: 'A lit studio window on a Berlin side street at dusk. Inside, someone leans over a long table and moves a piece of paper. A bicycle leans under the window', width: 800, height: 1000 },
          aspectRatio: 0.8,
        },
      ],
    },
    {
      id: 'footer',
      label: 'Footer',
      fields: [{ type: 'text', id: 'footer.tagline', label: 'Line', default: 'Made in Berlin, then moved two pixels to the left.', maxLength: 90 }],
    },
    {
      id: 'seo',
      label: 'Search engines',
      description: 'How the site appears in search results.',
      fields: [
        { type: 'text', id: 'seo.title', label: 'Page title', default: 'Studio Nudge · Web design for small companies, Berlin', maxLength: 70, required: true },
        {
          type: 'longText',
          id: 'seo.description',
          label: 'Description',
          default: 'A small web design studio in Berlin. We design and build websites for companies that are busy making something else. Book a first call online.',
          maxLength: 170,
          required: true,
        },
      ],
    },
  ],
});

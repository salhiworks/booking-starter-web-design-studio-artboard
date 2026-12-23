# Make this starter yours: the Claude Code prompt

Fill in the lines at the top, then paste the whole prompt into a Claude Code session opened in this folder. It changes identity and words only, so it finishes in one short session.

```text
Customize this web design studio website starter for my business.

Business name: <YOUR BUSINESS NAME>
City and area: <CITY, AREA, COUNTRY>
Time zone (IANA): <e.g. Europe/Berlin>
Spelling and currency: <e.g. en-GB, EUR>
What your clients make, as one plain word: <e.g. teapots, guitars, bread: it is the first headline and the object on it>
One thing a client makes, to photograph for the first screen: <e.g. a saddle, a lamp, a jar of jam, with a flat foot>
Up to three projects you may show: <e.g. a screenshot of each, with the client's permission>
How long a small project really takes, week by week: <e.g. five weeks, and on which days you need the client>
What you answer when people ask about cost, ownership and text: <e.g. one fixed price in writing after the first call>

Follow CLAUDE.md (already loaded in this session, no need to open it again).
Open and change only these files; don't explore the rest of the project:
1. src/site.config.ts: name, timezone, and fictional previewContact details in my city.
2. index.html and admin/index.html: the business name, city and description in <title>,
   the meta description and the og tags.
3. src/content/site.ts: rewrite every DEFAULT text for my business, in my spelling:
   - Brand: name
   - First screen: headline, introduction, main button, service under the button, the three stages
   - Work: heading, text, label on each example, first: name, first: the idea, second: name, second: the idea, third: name, third: the idea
   - Calls and prices: heading, text
   - Nudge it: heading, text, notice: heading, notice: text, notice: last line, when it is right, service to offer then
   - Five weeks: heading, key: your studio, key: the client, weeks, small print
   - The call: heading, text, your questions: heading, your questions, their questions: heading, their questions
   - Booking: heading, text, before the gap, example in the gap, after the gap, how the visitor’s note starts
   - Contact: heading, text
   - Footer: line
   - Search engines: page title and description
   Keep field ids, types, limits and pictures.
   Keep the copy as SHORT as the sample: a sentence where the sample has one.
4. src/content/words.ts: only the words that name a booking or a place, if mine differ.
5. Only if the brand colour clearly doesn't fit my business: the default of brand.accent in
   src/content/site.ts and both colours in src/admin-theme.css (text on each at 4.5:1 or more).

Keep the honesty rules:
- There are no clients, awards, numbers, results or reviews on this page, because none exist. The three example websites are labelled “Made-up company”. When you replace one with your own project, the label disappears; ask that client before you show their site.
- The five weeks, the ownership promise, the languages and every answer under “You'll ask” describe an imaginary studio. Read each one and keep only what you really do.
- The page never prints a price for a whole website. It says that a fixed price follows in writing after a call.
- Paid calls are invoiced afterwards. The page never suggests paying online.
- The website does not send a video link by itself: the page says that the studio emails it.
- No prices, lengths or opening hours written into the copy: those are set in the dashboard.

Do not change the layout, the booking flow, src/lib/, src/demo/, supabase/,
booking-engine.lock.json or package.json. Do not invent services, prices, hours, qualifications,
awards or reviews I haven't told you about. When done, run npm run build and fix any error, then
show me the result with npm run dev.
```

## After the prompt

- **Currency and locale:** dashboard → Business. A new database starts at USD / en-US.
- **Services:** dashboard → Services. The page and the booking window sort services by their names: names with “hello”, “project call”, “first call” or “intro” are the free first calls on your colour (To meet), names with “review”, “afternoon”, “check”, “day” or “workshop” are the paid ones (To get something done), and anything else is listed last under Also. The button on the first screen starts the service named in Website → First screen, and the notice offers the one named in Website → Nudge it. After booking, reviews, checks and afternoons are told to have the website open on a phone.
  - End a description with `Good for: …` to show who a service suits on its own line. Describe a situation, never a promised result.
  - A price of 0 is shown as *Free*; "Starting price" shows "from …"; an empty price shows "Ask us".
- **Headings:** wrap a word or two in *asterisks* to emphasise them.
- **Brand colour:** Website → Brand. The page works out readable tones of it by itself.
- **Pictures:** Website → each section. Replace the AI-made sample pictures with your own photographs before you open (see `PHOTOS.md`). The footer's note disappears once none of them is left.
- Delete the teapot shop, the hut and the bakery as soon as you have your own work to show: a picture in Website → Work replaces each one.
- **Online booking:** dashboard → Email & online booking, once email sending works (see `BOOKING_ENGINE.md`). Bookings are confirmed at once; switch to requests in Booking policies if you prefer to check each one.

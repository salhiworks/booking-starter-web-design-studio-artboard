# Design: Artboard

Studio Nudge, a fictional web design studio of two desks in Berlin. One booking is one video call.

## The idea

You watch the page being made. The first screen is a sketch, then a design with its measurements, then it grows until it is the website you are on. It plays once, in about four seconds, and then belongs to the visitor: a switch with three positions goes back and forth.

The visitor makes teapots, or bread, or runs a hut. So the page never explains design. It says "You make teapots. We make websites.", stands a real teapot on the letters, and lets people push it. The studio's name is its promise: the last letter of "Nudge" is always a little out of line, except in the sketch, where nobody has touched it yet.

## Colour

| Name | Value | Used for |
| --- | --- | --- |
| Lime | `#c8ff2e` (`--accent`, the owner's colour) | The first screen, the free calls, the studio's days, the booking. Always with ink on it: 16:1 |
| Canvas | `#e6e6e3` | The drawing table: header and most sections |
| White | `#ffffff` | Paper: the paid calls, the notice, the booking window, the footer |
| Ink | `#101010` | Text, buttons, the five weeks |
| Guide | `#0a5fe0` | Only what a drawing tool draws: outlines, corner points, measurements, focus |
| Pot red | in the photographs | The one warm thing. It returns on a shelf in the call photograph |

Lime comes in whole fields, never as a glow or a gradient. The page goes lime, grey, photographs, lime and white, grey, black, grey, lime, grey, white.

## Type

- **Geist**, 560 to 640, very large and very tight (-0.062em on the first screen). The headline is always two lines, and its size is calculated so that the longer one touches both margins.
- **Fragment Mono**, 12 to 13 px: measurements, week days, "Made-up company", small labels in the booking window. Nothing else.
- The three examples bring their own typefaces, because they are other companies: **Vidaloka** (teapots), **Sofia Sans Extra Condensed** (hut), **Grenze Gotisch** (bakery). They load with the page, so when you delete an example, delete its typeface in `src/main.tsx` too.

## Composition

1. **First screen**: two lines from margin to margin and the pot between them, standing on the small letters. The introduction and Book stand left and right of it, under it on phones.
2. **Work**: three pages for companies that do not exist, each in its own shape. The teapot shop is a wide page that asks how many are coming. The hut runs from edge to edge, in two languages. The bakery is three narrow pages side by side: one shelf at 7:00, 9:40 and 12:10.
3. **Calls and prices**: a lime field with the free calls, a white one with the paid ones. Point at one and it is selected, with corner points and its length.
4. **Nudge it**: a bad notice and three sliders. Below, a finger pushes a lime square into line on a page of cut paper.
5. **Five weeks**: black. Five bars that go down the page like stairs, the client's days hanging under them.
6. **The call**: a potter with clay on both hands. The heading stands in a notch cut out of the photograph.
7. **Book**: the headline again, with a gap to fill in. **Contact**: the lit window from the street. **Footer**: the name across the whole page, its last letter nudged.

## The signature, exactly

- `src/lib/useStages.ts`: sketch for 0.65 s, design for 3.4 s, live. Any press, scroll or Tab ends the playing at once. With reduced motion, or a link to a section, the page starts live.
- It is one page, not three pictures. The board is the real first screen at the size of the window, made smaller with `transform`, so "going live" is simply letting go.
- The numbers on it (window, pot, margins) are read from the page while it is drawn.
- `src/lib/useRock.ts`: the pot is a block that rocks on the two edges of its foot and loses speed at every knock, and the lid hops. Mouse, finger, or the "Nudge the pot" button. It never falls.
- `src/lib/headline.ts`: measures the owner's words in the real typeface and divides them into two lines, or four short ones on phones. Letters that hang below the last line get extra room.

## Motion

The board grows for 0.85 s. The colour comes in from the left, the pot is set down, and it gets one push when the page goes live. The notice follows the sliders. Nothing loops, nothing fades up, nothing moves because the page is scrolled. With reduced motion everything is at rest and complete, and the pot stays put.

## Keep it this way

- Do not type a font size for the headline. Change the words.
- Blue is never a button, a link or a heading.
- No toolbar, no layers list, no cursor with a name on it: this is a drawing table, not somebody's software.
- No clients, logos, awards or results that do not exist. The examples say "Made-up company" until a real project replaces them.
- No price for a whole website on the page. The free call leads to one, in writing.
- Square corners, no shadows, no icons, no small labels above headings.
- Another object needs a transparent background and a flat foot. The lid only hops on the teapot that comes with the design.

## Review rounds

1. **First screen.** The type did not quite reach the right margin: its width is now measured instead of estimated. The pot hovered to the left of the letters: it was moved until its foot stood on them. A brown pot looked dull on lime and was replaced by the red one. On upright tablets a third of the screen was empty, so the headline keeps two long lines there.
2. **The page at 1440.** The lime behind single words was too tall, the notice had a hole under it, the five weeks ran into the window's edge with text far from its name, and the gap in the last headline was so wide that "teapots" and its full stop broke apart. Each was redrawn.
3. **Phones.** The notice was a screen away from its sliders: it now sits above them, so both are in view under a thumb. "Die Hütte ist offen." broke badly and got its own size. The price rows were two pixels wider than the screen.
4. **The booking window.** It became the selected thing on the table: lime head, white panel, blue corner points. The dots under free days were lime on white and hard to see, and are now ink.
5. **Edges.** A phone on its side printed the two headline lines over each other: low windows now keep the height the page needs. A long headline pushed the spout off the screen, a "g" in the last line touched the switch, and pressing Sketch during the sketch did not stop the playing. While the page went live the name was printed twice for a moment, because the drawn header was still leaving: it now goes first. All five fixed. Also looked at: 320 to 1920 wide, 393 × 659 with the demo bar, focus, reduced motion.

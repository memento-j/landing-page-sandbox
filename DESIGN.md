# Design rules: avoid the generic AI look

The page should look like a designer made specific choices for this one
business. Test: if I swapped in another company's name and the design still
fit, it's too generic. The lists below cover common defaults. Don't replace
one default with the next most common one.

## Before coding
1. Write 5 concrete facts about this business (place, regulars, building,
   what it's known for). Mark invented ones as placeholders.
2. Take the visual direction from those facts and my reference sites, not
   from "modern", "clean" or "cozy".
3. Choose ONE memorable element, such as oversized type, an unusual menu
   layout or a distinctive photo crop. Keep everything else quiet.
4. Show me the palette (hex), fonts, type scale and a rough layout for each
   section. Wait for my approval.

## Color
Avoid:
- Purple, indigo or blue-to-pink gradients; gradient text
- Near-black backgrounds with one neon accent
- The default "artisan" palette: cream background, brown text, terracotta
  accent. It's the obvious choice for a café, so find something else.
- Untouched Tailwind palette colors
- Glows, blurred color blobs, glass effects
Do:
- Take colors from something real: tiles, a cup, packaging, a street sign
- One dominant color, one or two supporting, one accent for actions only
- Body text contrast of at least 4.5:1

## Typography
Avoid:
- Inter, Roboto, Poppins, Geist or Space Grotesk as the automatic choice
- The high-contrast serif headline plus plain sans body pairing (Playfair,
  Fraunces, Instrument Serif)
- One italic or colored word in a headline for emphasis
- Small uppercase, letter-spaced labels above every section heading
- Monospace for decoration
Do:
- Pick a typeface with a reason tied to this business, and tell me the reason
- Make size differences decisive: display type at least 4x body size on
  desktop, scaled sensibly on mobile
- Body 16-18px, lines of 45-75 characters
- Set line height and letter spacing by hand for large headings

## Layout
Avoid:
- Centered hero with badge, headline, subhead and two buttons
- Rows of three identical cards with icon, title and two lines of text
- Bento grids, stat rows, logo strips, numbered "how it works" steps
- Every section having the same width, padding and heading-then-grid shape
- Alternating image-left, image-right rows
- Ending on a big colored "Ready to get started?" banner
Do:
- Give each section a layout that fits its content. A menu should read like
  a menu, and hours should be a simple table.
- Vary density: some sections tight and full, others nearly empty
- Use a clear grid, and break it once or twice on purpose
- Prefer left alignment; center only with a reason
- Design the mobile layout separately, not just as stacked desktop columns

## Components and detail
Avoid:
- The same large rounded corners on everything
- A thin border plus soft shadow on every box
- Cards with a colored stripe down one side
- Pill-shaped badges and tags; emoji or icons as decoration
- Untouched shadcn/ui components
Do:
- Group with spacing, alignment and type before reaching for a box
- Pick one corner style and one line style, and stick to them
- Design hover, focus, active and error states
- Use icons only when they help someone do something (map, phone)

## Motion
Be bold by default. Motion can carry the personality of a demo, and it's
easier to pull back than to add more later. Several animated moments per
page are fine, including load sequences, scroll-linked effects and
character-level text animation, as long as each one comes from the
business itself (its place, objects, history or rhythm), not a stock effect.
Do:
- Give each demo a motion idea of its own (e.g. a café in an old tram
  office: ticket-punch dots, blinds going up, a day that runs as you scroll)
- Tie scroll-linked motion to meaning (e.g. a timeline that runs as you
  scroll), and let it reverse when the visitor scrolls back
- Use more than transform and opacity when it helps: clip-path, masks,
  blur, filters
- Offer variations to choose from when trying a new motion idea
- Keep content visible if JavaScript fails; never hide the page behind an
  animation that might not run
- Keep feedback on controls quick (150-250ms); authored moments can run
  longer (up to ~1.5s)
- Respect prefers-reduced-motion: skip straight to the finished state
Still avoid:
- Parallax (the owner decided against it)
- The same generic fade-up repeated on every section
- Anything that blocks or delays reading or tapping (no forced intros,
  no scroll-jacking that fights the wheel or touch)
- Custom cursors, endless marquees, animated stat counters
- Text that scrambles, shuffles or "decodes" through random letters or
  numbers before settling (split-flap, glitch or hacker-text effects). It
  reads as a generic AI-made effect, even when the business has a story
  for it

## Copy
Avoid:
- "Elevate", "unlock", "seamless", "crafted with care", "nestled in",
  "more than just coffee", "where X meets Y"
- "Not just X, it's Y" and rows of short dramatic fragments
- Groups of three adjectives; vague claims like "quality ingredients"
- Buttons that say "Learn more" or "Get started"
Do:
- Use specifics: drink names, prices, street, opening time, who bakes
- Write how the owner would talk to a regular
- Name buttons by what happens: "Get directions", "See the menu"
- Cut any sentence that could appear on a competitor's site

## Images and video (Higgsfield)
Avoid:
- Perfectly centered products, plastic CGI-render surfaces, glossy skin
- Orange-and-teal grading, golden haze, heavy background blur everywhere
- Floating beans, dramatic splashes, swirling steam
- Smiling at the camera; latte art in every shot
- Mess and wear that make a business look neglected: crumbs, stains,
  cup rings, chipped or scuffed surfaces, clutter, dated fittings
- Warped hands, cups or furniture, or garbled text. Reject these.
Do:
- Put camera details in prompts: lens, angle, light source, time of day
- Show places as current, well kept and clean, the way the owner would
  want customers to see them on a good day
- Keep it real rather than staged: natural light, real materials,
  off-center framing, objects placed the way people actually leave them
- Mix wide, medium and close shots, all in the same light and color
- Vary crops and aspect ratios on the page

## Demos index (`/`)
The index is the owner's own page, not a demo, so the business rules above
(5 facts, a business-specific motion idea) don't apply to it. Its job is to
show the demos working.
- One idea: each demo runs live in a frame. Visitors pick Desktop, Tablet or
  Phone, or drag the frame's edge, and watch the real site reflow. "Open"
  grows the frame to fill the window, then goes to the demo. Keep this as
  the page's only animated moment.
- Colors (in `app/(gallery)/_lib/theme.ts`): page #E8E8E3, text #141414,
  secondary text #4A4A46, one cobalt #2340D9 button with white text. No red
  or orange buttons here.
- Type: Archivo with its width axis. Headings wide (125%) and extra bold,
  body at normal width, 17-19px.
- Layout: from 1280px a fixed left rail (about a quarter of the width)
  holds the heading, intro, the list of demos and, at its foot, "Thanks
  for looking." with the links, so the pitch and a live demo fit on one
  screen. Below 1280px it stacks; the demo list
  shows at the top as ruled rows only once there are two or more demos.
- Square corners, thin dark rules, a dashed outline showing the frame's full
  width, and a ruler marking 390 / 768 / 1024 / 1440.
- On phones the frame shows the demo's phone layout and tapping it opens
  the demo; no resize controls.
- Before the live site loads (or without JS) the frame shows a screenshot
  of the demo's first screen.
- Only real, working demos are listed. Add them in
  `app/(gallery)/_lib/demos.ts` with a hero screenshot.

## Review before showing me
1. Screenshot at 390px, 768px and 1440px and look at each one
2. Check every "Avoid" item above and fix what you find
3. Name the three most generic things left on the page and redesign them
4. Remove one decorative element that isn't doing a job
5. Tell me what you changed and why

If I ask for something on an "Avoid" list, my request wins.
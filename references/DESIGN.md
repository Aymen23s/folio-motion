# Folio Motion — design reference

Desktop measurements · 26 December 2026 · Desktop Chrome, 1363 × 936 CSS pixels

Desktop measurements are reference values. The mobile rules in the starter are adaptations.

## 1. The page as a system

One main document contains eight sections. The rendered content measured 1348 px wide and approximately 8449 px high. The primary content column was 1165 px wide with about 92 px on either side. Most panels had 103 px above the content and 66 px below. The video stage stretched across the full panel.

| Section | Anchor | Height | Sticky top | Surface |
| --- | --- | ---: | ---: | --- |
| Introduction | #accueil | 936 | 0 | Warm cream |
| Video work | #montages | 945 | −9 | Dark radial gradient |
| Grading comparisons | #avant-apres | 1586 | −650 | Same dark gradient |
| Featured product | #dropby | 975 | −39 | Forest green gradient |
| Website projects | #sites | 983 | −47 | Warm cream |
| Résumé | #parcours | 1151 | −215 | Ivory |
| Skills | #outils | 936 | 0 | Yellow |
| Contact | #contact | 936 | 0 | Vermilion |

**How the panels stack.** At this viewport the measured sticky offset matched the smaller of zero and the viewport height minus the panel height. For example, the comparison gallery scrolls through 650 px before it sticks. Pinning every section at the top would hide the bottom of the gallery. After the hero was covered, its computed transform corresponded to approximately 90% scale, 7° of X rotation and 1400 px perspective, with black overlay opacity near 0.60. Treat these as observed endpoints. The exact scroll interpolation was not measured.

The first panel has square top corners. Later panels have 34 px top corners, hidden overflow and an upward shadow with a −24 px vertical offset, 50 px blur, −24 px spread and 55% black. Standard reveals start 40 px lower at 98% scale and zero opacity. Opacity transitions over 700 ms. Movement takes 900 ms with cubic-bezier(0.2, 0.8, 0.2, 1). The comparison rows use successive 80 ms delays.

**Persistent controls.** A centered 350 × 52 px glass capsule sits 12 px from the top. Two bold labels flank a red slash tilted 22°. A cursive signature crosses the lower edge. The capsule returns to the introduction. A 48 px circular language button sits separately at the top right. Both have 18 px backdrop blur and 180% saturation. Light and dark treatments change over 450 ms, keeping the labels visible over different surfaces. The capsule uses a translucent white gradient and inset highlights.

The fixed 40 × 254 px right rail has eight 28 px button areas with 2 px gaps and a blurred ivory backing. A dot extends into a red vertical pill for the active panel. Hover reveals a small dark label on the left. English and French labels change in place. Clicking the rail moved the document without changing its displayed base URL.

## 2. Color and type reference

| Use | Observed value |
| --- | --- |
| Main paper / lighter cards | #F3ECE1 / #FFFBF4 |
| Main ink / quieter text | #241B14 / #6E6052 |
| Accent / deeper handwritten red | #E8371F / #B32A16 |
| Sticker and skills panel / dark ink | #FFD25A / #2A1D10 |
| Instant-photo paper / caption | #FFFDF8 / #3A2A1E |
| Dark panel text / body backdrop | #F6EEE3 / #0E0B09 |
| Video and comparison panels | Radial ellipse 120% × 80%, top center, #2A1E16 to #0B0806 by 70% |
| Featured product | 160° gradient, #0E6A4B to #082F22 |
| First project card | 165° gradient, #0F3A2A to #06110C by 58% |
| Second project card | 165° gradient, #8F1F15 to #1C1210 by 58% |
| Contact text / copy hover fill | #FFFFFF / #FFE29A |

| Role | Font | Weight | Size and line height in px |
| --- | --- | ---: | --- |
| Name | Unbounded | 800 | 58 / 62.64 |
| Section heading | Unbounded | 800 | 56 / 60.48 |
| Featured project | Unbounded | 800 | 95.41 / 103.03 |
| Contact invitation | Unbounded | 800 | 81.78 / 88.32 |
| Header labels / summary figures | Unbounded | 700 / 800 | 15 / 15 and 32 / 32 |
| Reel title / role title | Unbounded | 700 | 26 / 28.08 and 18 / 19.44 |
| Body / introduction | Figtree | 400 | 16 / 25.6 and 19 / 30.4 |
| Primary buttons / location chip | Figtree | 700 / 600 | 15 and 14 |
| Greeting / photo captions | Caveat | 700 | 42 / 42 and 20 / 20 |
| Signature | Mrs Saint Delafield | 400 | 42 / 42 |

Main headings use −0.02 em tracking and 1.08 line height. The wide display face carries the hierarchy. Handwriting is reserved for short personal remarks, captions and the signature. Body type has room for longer French sentences.

## 3. Section details

### 01 / Introduction

- Two columns of approximately 555 px with a 55 px gap. The left side has an underlined greeting, name, short biography, video and contact actions, location and four metrics below a dashed rule.
- The actions are 48 px tall with 22 px horizontal padding, 10 px between them and fully rounded ends. The first uses dark ink as fill and the second an outline. Hovering the first lifted it 3 px and turned it −2° in 200 ms.
- The right side is a 555 × 580 px collage. A bottom-aligned cutout portrait overlaps a morphing 433 px red shape anchored bottom right. A 112 px yellow badge spins near the top right.
- Three 156 × 179 px instant-photo frames hold muted looping videos. Each has a 7 px paper inset, a handwritten caption and a translucent tape detail. Top left, lower right and lower left angles are −8°, +7° and −5°. Their positions leave the face unobstructed.
- The name rises by letter over 700 ms with a 350 ms initial delay and 35 ms between letters. The greeting underline draws for 900 ms after 1 second. The signature appears over 1.4 seconds after 1.3 seconds.
- Each frame drops in over 900 ms, starting at 0, 120 and 240 ms. A 5-second sway follows with different start times. The red shape changes over 9 seconds, the badge rotates over 14 seconds and the bottom scroll cue animates over 1.6 seconds. The three preview videos paused offscreen and resumed on return.

### 02 / Video work

Ten clips share one horizontal perspective stage. Eight are vertical and two are wide. The stage has 1000 px perspective. Vertical frames measured 279 × 496 px with 28 px corners. Wide frames measured about 698 × 392 px with 20 px corners. The active frame has a 2 px red outline and a red shadow. The side cards rotate away and fade with distance.

| Position | Approximate depth | Scale | Opacity | Side rotation magnitude |
| --- | ---: | ---: | ---: | ---: |
| Center | 0 | 1 | 1 | 0° |
| First neighbor | −120 px | 0.94 | 0.72 | 42° |
| Second neighbor | −240 px | 0.88 | 0.44 | 58° |
| Distant cards | −312 px | 0.844 | 0.272 | 58° |

The top corners carry a white client label and dark duration badge. A 4 px progress bar follows playback. The active clip has a 46 px sound control. Both wide clips also expose fullscreen controls. A centered title and description change with a 500 ms transition, above ten pagination markers. A separate fixed video layer uses screen blending and a 350 ms opacity transition. Its exact trigger was not established.

Clicking a side card and pressing the right arrow selected successive videos. Clicking the center toggled sound. Leaving the panel paused and muted the clip. Returning kept its selection. Reloading reset it to the first clip. The site invites swiping, but a desktop drag also toggled audio during testing. A future implementation should distinguish dragging from tapping with a movement threshold and suppress the trailing click.

### 03 / Grading comparisons

Six paired stills occupy three rows with roughly 18 px gaps. Rows one and three pair a 4∶5 portrait with a 16∶9 landscape at equal height. Row two has two equal landscapes. Each frame has 18 px corners, a white vertical divider, a circular two-chevron handle and contrasting corner labels. Original footage is on the left, graded footage on the right.

All six controls started at 50%. Dragging the first to 83% left the other five unchanged. The left arrow moved it to 82%. For reuse, keep the image crops aligned and clip the upper layer instead of resizing either image.

### 04 / Featured product

The green panel gives one product more space than the secondary projects. A handwritten note and role label lead into the project name, a short description, two platform status chips, a two-by-two set of facts, five technology tags and an external link. The text and image columns measured approximately 586 and 531 px with a 48 px gap.

The tilted map preview is a screenshot with 22 px corners. The overlaid delivery label bobs over 2.6 seconds and its status dot pulses over 1.4 seconds. A separate horizontal strip of app screenshots repeats over 50 seconds with faded edges. The portfolio links to [DropBy](https://www.dropby.study/). Its map rendering, tracking, database and delivery features belong to the linked product and were outside the portfolio test.

### 05 / Website projects

Two equal cards around 569 × 691 px sit 28 px apart. Each has 30 px corners, a project-specific gradient, a faux browser window, an overlapping phone, a handwritten client note, a heading, short description, technology chips and a bottom-aligned link with a round arrow.

The desktop mockup measures about 432 × 328 px. The phone measures 133 × 289 px and floats over 3.4 seconds. The shop screenshot pans vertically in a 26-second alternating animation. Hovering the card tilts it in perspective and raises the browser preview 4 px at 1.015 scale over 600 ms. The bottom link changes its background and border over 300 ms. Its arrow has a 400 ms spring-like transform.

The two projects link to [the registration platform](https://inscriptions-psi.vercel.app/) and [GetYourPlushy](https://getyourplushy.vercel.app/). The mockups are images, so copying this pattern does not require embedding external apps.

### 06 / Résumé

A wider experience panel sits beside stacked education and language panels. Each cream box has a fine border, 22 px corners and 30 px padding. Four roles follow a vertical line with a highlighted current marker, hollow secondary markers, red dates, bold role labels and short bullet lists. The right column has two education entries, one large result and three language rows with yellow proficiency badges. The date, marker and bullet colors connect this quieter panel to the introduction.

### 07 / Tools and interests

Three rows use stationary category labels, feathered edges and repeating light chips. The code and tools rows have eight distinct chips each and run over 26 seconds. The middle creative row has nine chips and reverses direction over 30 seconds. Each list repeats once to make the loop seamless. Hovering the middle row paused only that row. Eight dark interest chips remain still underneath.

### 08 / Contact

The red closing panel uses a two-line white invitation and short description on the left. On the right are three translucent rows, around 529 × 84 px, with a 12 px gap, 18 px corners and a white border at 35% opacity. Email and phone have 42 px high copy buttons. The third row links to the featured product. The footer sits below a horizontal rule, with identity on the left and a short personal note on the right. The copy hover changed from white to pale yellow. Clipboard writes were not tested.

**Verification before claiming a close match**

1. Compare the desktop build at the reference viewport. Recalculate sticky offsets after the fonts settle and whenever content or viewport height changes. Check that the last comparison and last job remain reachable.
2. Test narrow phones, tablets and landscape separately. Start with stacked columns and a compact alternative to the rail. These are proposals. Mobile breakpoints and iOS touch behavior were not verified on the original.
3. Test swipe, tap, keyboard selection, audio reset, blocked autoplay and fullscreen exit. Pause hidden videos and avoid preloading ten full files at once.
4. Translate assistive labels as well as visible text. Some original carousel and image labels stayed French in English mode. Avoid duplicate announcements for repeating rows. Offer pause controls and a reduced-motion version without forced movement.
5. Verify copy success and failure states and all project destinations. Replace the original portrait, signature, contact data, claims and client work with the intended owner's material.


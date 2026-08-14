# Photo manifest

Every `image-slot` from the design documents is filled with an Unsplash
stand-in chosen against the slot's photographic brief. These are placeholders
for the school's own photography — swap them by overwriting the file in
`public/photos/` (same filename), no code changes needed. Alt text lives in
`src/lib/photos.ts`; update it when the real photo lands.

Slots prefixed `hp-` were commissioned by the homepage; `ad-`, `lr-`, `pc-`
and `staff-` slots arrived with the Round 1/2 subpages and are reused across
routes wherever the design's brief repeats (e.g. the programme photos appear
on /programmes and on each programme page).

Unsplash photos are free to use under the Unsplash License (no attribution
required, but credit is good manners). Source page for any ID below:
`https://unsplash.com/photos/<id>`.

| Slot | File | Unsplash ID | Stands in for |
| --- | --- | --- | --- |
| hp-1 | `public/photos/hp-1.jpg` | `photo-1786292949404-084cbd10c7b1` | Hero — a teacher lifting a child's hands in a bright classroom |
| hp-2 | `public/photos/hp-2.jpg` | `photo-1581861181562-34284733005a` | Two young girls concentrating together over an activity table |
| hp-3 | `public/photos/hp-3.jpg` | `photo-1761208663763-c4d30657c910` | Toddlers playing with toys in a bright playroom |
| hp-4 | `public/photos/hp-4.jpg` | `photo-1777056481869-feac70afe522` | Young children seated at a classroom table |
| hp-5 | `public/photos/hp-5.jpg` | `photo-1607453998825-f3f36da5ab18` | Two young girls sitting on the floor, playing together |
| hp-6 | `public/photos/hp-6.jpg` | `photo-1727473704274-3fbad0dbbd60` | A group of young children working at a desk |
| hp-7 | `public/photos/hp-7.jpg` | `photo-1786293424429-c181dea1d5f3` | A teacher pointing at an illustrated book for a circle of children |
| hp-8 | `public/photos/hp-8.jpg` | `photo-1779881259467-ee4b804f8c6a` | A child climbing a rope net outdoors |
| hp-9 | `public/photos/hp-9.jpg` | `photo-1766898211726-5bdfa62a7143` | Children in uniform arriving along the path to school |
| hp-10 | `public/photos/hp-10.jpg` | `photo-1761208662734-fb46f1398551` | A teacher guiding children at hands-on activity tables |
| hp-11 | `public/photos/hp-11.jpg` | `photo-1779398422654-ea500a9649c3` | Children sitting attentively together on a mat |
| hp-12 | `public/photos/hp-12.jpg` | `photo-1763639700458-38a0fd25335d` | A boy jumping through hoops during outdoor activity |
| hp-13 | `public/photos/hp-13.jpg` | `photo-1536221993589-9edbbca2c7fc` | A child painting with watercolours |
| hp-14 | `public/photos/hp-14.jpg` | `photo-1692609659165-1ec4d8108c0e` | Children sitting close together at the end of the day |
| hp-15 | `public/photos/hp-15.jpg` | `photo-1573497019707-1c04de26e58c` | Portrait placeholder for the principal — warm professional headshot |
| hp-16 | `public/photos/hp-16.jpg` | `photo-1763310225230-6e15b125935a` | A learning room with small tables and chairs |
| hp-17 | `public/photos/hp-17.jpg` | `photo-1564429097439-e400382dc893` | Paints laid out in wooden trays in the art area |
| hp-18 | `public/photos/hp-18.jpg` | `photo-1680178776508-41a276595b0f` | Children choosing books in front of a bookshelf |
| hp-19 | `public/photos/hp-19.jpg` | `photo-1772209177472-fc37fdfd4484` | A colourful outdoor playground with slides and trees |
| hp-20 | `public/photos/hp-20.jpg` | `photo-1761403942462-04b8b97f1fe9` | Children's drawings pinned across a wall |
| hp-21 | `public/photos/hp-21.jpg` | `photo-1603185030522-05d4497bb180` | Candid portrait of a child at school |
| hp-22 | `public/photos/hp-22.jpg` | `photo-1512253080918-79cf0c2e0650` | A girl painting with a pink brush |
| hp-23 | `public/photos/hp-23.jpg` | `photo-1578349035260-9f3d4042f1f7` | A group of children playing with toys on the floor |
| hp-24 | `public/photos/hp-24.jpg` | `photo-1630364898023-ee5637244d14` | Hand-drawn paper bunting strung across the classroom for an event day |
| hp-25 | `public/photos/hp-25.jpg` | `photo-1631512700356-574da7748a44` | A little girl playing on a green slide |
| hp-26 | `public/photos/hp-26.jpg` | `photo-1777056491418-d4ff81a4ad92` | Wide view of children at work in the classroom |
| hp-cta | `public/photos/hp-cta.jpg` | `photo-1542810634-71277d95dcbb` | Children sitting together on the ground outdoors |
| ad-1 | `public/photos/ad-1.jpg` | `photo-1544776193-352d25ca82cd` | An adult and a young child reading through a worksheet together at a school desk |
| lr-7 | `public/photos/lr-7.jpg` | `photo-1770648037680-588368f4da49` | Children's bags and hats hanging on a row of hooks |
| lr-10 | `public/photos/lr-10.jpg` | `photo-1774624345051-8dacfc94dea2` | A child playing a xylophone, with colourful drums behind |
| pc-gate | `public/photos/pc-gate.jpg` | `photo-1516901408257-500ed7566e6a` | A parent walking hand in hand with a small child along a tree-lined path |
| staff-1 | `public/photos/staff-1.jpg` | `photo-1544264796-acfb69e05b37` | Portrait placeholder for a staff member |
| staff-2 | `public/photos/staff-2.jpg` | `photo-1528082414335-adbd64f18d12` | Portrait placeholder for a staff member |
| staff-3 | `public/photos/staff-3.jpg` | `photo-1739917851192-63bd998b373a` | Portrait placeholder for a staff member |

## Slots that must be replaced before launch (not just ideally)

- **hp-15** — placeholder headshot standing in for Principal Khushboo Gupta,
  used on the homepage, /our-school/principals-welcome and /our-school/our-team.
  A stock portrait must not ship as a named real person; swap before launch.
- **staff-1 – staff-3** — placeholder portraits on /our-school/our-team;
  the design requires real names, roles and portraits from the school.
- **hp-16 – hp-20** — facility shots should show the actual CHB Jodhpur
  premises (also used on /facilities and /about).
- **hp-21** — the design notes child photographs appear only where a family
  has given permission; the /life-at-canvas gallery needs a consent record
  per image before publication.

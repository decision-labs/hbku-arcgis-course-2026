# Day 3 concepts

Read this before class. It explains the ideas behind the healthcare access case. Software steps live in the workbook and on the course site. Same plain-language style as `slides/day-02-concepts.md` and `slides/day-04-concepts.md`.

---

## The question

Today we ask where people live relative to mapped public healthcare.

The case uses 42 mapped facilities: 27 Primary Health Care Corporation (PHCC) health centres and 15 Hamad Medical Corporation (HMC) sites. That list may not include every public or private clinic in Qatar. We work with the points we have on the map.

The policy question has two parts.

Which census blocks sit outside a simple distance rule from those facilities?

Of the national population in the census blocks, how much is inside that rule and how much is outside?

---

## Points, areas, and why blocks matter

Facilities are **points**. People live across **areas**.

Census blocks are small polygons. Each block carries a population count for Census 2020. Blocks let us say how many people live in each patch of the country, not just where a dot sits on the map.

Zones and municipalities are larger areas. They are useful context. The access totals in this case come from **block-level** population, summed up.

If we only counted whole blocks as fully in or fully out, we would mis-handle blocks that the distance line cuts in half. That is why the analysis uses an area-weighted share of each block’s population.

---

## A simple access rule: five kilometres

We use a **5 km buffer** around each mapped facility. On the map, that is a circle of 5,000 metres drawn from each point.

The distance is **straight line** on the map, sometimes called Euclidean distance. It is not driving distance. It is not travel time. It is not waiting rooms, beds, or capacity.

That choice is deliberate. A straight-line rule is easy to state and reproduce: “within five kilometres of a mapped facility as the crow flies.” Everyone should hear that limit when they hear the percentages.

Road distance, drive time, and service quality are separate questions. They matter for policy. They are not what today’s headline numbers measure.

---

## Inside and outside

Buffers from all 42 facilities overlap. Any place inside **at least one** buffer counts as inside for this exercise.

Blocks (or the population-weighted parts of blocks) outside every buffer count as outside.

We split block population into a share inside the combined buffer zone and a share outside. Those shares feed the national totals.

Source: Qatar Census 2020, National Planning Council.

---

## What the totals mean

Across the census blocks in this estimate, the total population is **2,846,118** people (Census 2020).

| Group | People | Share |
|-------|--------|-------|
| Within 5 km of a mapped facility | 2,254,665 | 79.2% |
| Outside 5 km | 591,453 | 20.8% |

Read these as **coverage under the straight-line rule**, not as “everyone who can reach care in practice.”

Roughly four in five people in this block-based tally live inside the combined buffers. Roughly one in five lives outside. The outside group is the focus for “who is far on the map” under this definition.

The inside map shows where the in-buffer population piles up. The outside map shows blocks where people live beyond the circles, often toward the edges of the peninsula and away from the dense facility cluster around Doha.

---

## Area-weighting in plain language

Suppose a census block straddles the edge of a buffer circle. Half the block’s area might be inside and half outside.

Area-weighting assigns half of that block’s counted population to inside and half to outside, in proportion to area. Same idea for any split, not only fifty-fifty.

Without that step, a block touching the line would be forced entirely in or entirely out. Totals would jump in arbitrary ways. Area-weighting keeps the question tied to **people**, not just to “did the polygon cross the line.”

Students do not need the formula on the slide. They need the idea: **population follows where people live within the block**, not the block’s centre point alone.

---

## Facility pattern: nearest-neighbour clustering

A separate check asks whether the **facility points** look spread out or clustered compared to a random scatter across the study area.

The case reports an average nearest-neighbour **ratio of 0.86**. Ratios below 1.0 point toward clustering (facilities closer together than a random pattern would suggest).

The **z-score is −1.74**. The **p-value is 0.082**.

In plain words: the p-value is the usual “could this look happen by chance if locations were random?” scale. At the common 5% bar, **0.082 is above 0.05**, so we **do not** treat the clustering as statistically significant. The map may still look clustered to the eye around Doha. The formal test does not clear the usual significance line.

This speaks to **where facilities sit**, not to whether people are underserved. Clustered facilities can still leave gaps between buffers.

---

## Density and distance: a weak link

Another case result relates **population density** (people per square kilometre) to **distance to the nearest mapped facility** (straight-line metres).

The **R² is about 0.05** (0.0525 in the materials; charts may round to 0.05).

R² is “how much of the ups and downs in density line up with distance” in a simple straight-line model. **0.05 is weak.** Distance to the nearest mapped facility does not explain much of how dense different places are.

Do not say that proximity “drives” settlement pattern from this alone. Many other factors shape where people live. The weak R² is a caution against overclaiming.

---

## Optional stretch: drive-time isochrones

A fixed circle ignores roads, traffic, and barriers. An **isochrone** is a zone reachable within a set **drive time** along the road network. It can be a more realistic sketch of “how long to get there.”

The course may offer optional **multi-ring** drive polygons (5, 10, 15, 30, and 60 minutes) from the same mapped facilities for comparison. They use network routing and static speed assumptions. They still omit capacity, queues, and which services each site provides. Use them as a **follow-up check**, not as a replacement for stating clearly that the headline shares use straight-line 5 km.

---

## Limits to say out loud

- The facility layer is incomplete relative to all healthcare in Qatar.
- Straight-line 5 km is a planning shorthand, not lived access.
- Buffers do not measure quality, specialization, or whether PHCC or HMC is the right site for a given need.
- Block totals depend on Census 2020 geography and population fields used in the project.

Honest maps and honest sentences name at least one limit.

---

## Three findings an academic could say

1. Under a straight-line five-kilometre rule around 42 mapped PHCC and HMC facilities, about **79%** of the block-based Census 2020 population falls inside the combined buffers and about **21%** outside, with **591,453** people in the outside tally.

2. Facility locations show **suggestive** spatial clustering (nearest-neighbour ratio 0.86) but the pattern is **not significant at the 5% level** (p = 0.082); visual concentration near Doha should not be over-interpreted as a formal statistical result.

3. **Population density and distance to the nearest mapped facility are only weakly associated** (R² ≈ 0.05), so this case does not support a strong claim that people settle mainly according to how close they are to these mapped sites.

---

*Slides: `slides/day-03.md`. Slide-by-slide script: `slides/day-03-narrative.md`. Source line for layouts: Qatar Census 2020, National Planning Council.*
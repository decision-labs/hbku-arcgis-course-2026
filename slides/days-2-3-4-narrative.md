# Days 2–4: one narrative

Read this aloud or skim between sessions. Concepts and GIS logic only. Toolbox steps live in the workbook and on the course site.

Source lines: Day 2 — Qatar Census 2020 / Qatar Atlas. Day 3 — Qatar Census 2020, National Planning Council. Day 4 — Qatar GISnet, GIS Center, Ministry of Municipality; residential land use, Ministry of Municipality.

---

## Day 2 — Join sector data to zones

Day 2 starts with a policy question about where Qatar’s economically active workforce actually works, and in what mix. Census 2020 gives you counts of economically active people by sector, row by row, one row per zone. The map gives you ninety-one zone polygons for 2020. Until you link them, the table and the map do not talk. Today’s job is that link, then one clean map that supports a sentence you can defend.

The angle is composition across space, not only “where is the biggest labour pool.” You might hypothesize that private-sector employment dominates in some zones. Dominance is a share question. The headline map uses the private sector's share in percent, `Prvt_Pct`, not the raw private count alone. You can still map total economically active people, `Total_Econ`, to orient the room. Doha and nearby zones often stand out on size. The hypothesis map is the share map, because the claim is about dominance.

Conceptually, economic data live in a table: rows are zones, columns are sector counts. Boundaries are polygons, each tagged with `ZONE_NO`. An attribute join copies the sector columns onto the polygon with the same `ZONE_NO`. Match the number on both sides, same census year, same zone system. After a clean join you still have ninety-one polygons. If the count drifts, the key is wrong somewhere. Do not join on municipality names in English or Arabic. Names spell and merge differently. The zone number is the stable key.

Size and composition answer different questions. `Total_Econ` is how many economically active people sit in the zone: a count map shows where the largest pools are. `Prvt_Pct` is private divided by `Total_Econ`, times one hundred: a percent map shows what slice of that pool is private. A zone can be small in total but high in the private sector's share, or the reverse. Always read the legend. Count versus percent. Sector counts describe economically active people, not everyone living in the zone. When `Total_Econ` is tiny, percents get volatile.

Spot-check the table before you narrate from colours alone. Zone 57 shows the private sector's share around 99.3 percent. Zone 21 shows government-establishment share around 71 percent. Zone 61 shows household share at 100 percent on the case slide. Those anchors keep the story honest.

You might hear about spatial join today only as a preview. Spatial join matches features by location, for example which zone contains a point. Day 2 uses attribute join only. Day 4 picks up distance from points. Naming both early keeps them from blending later.

Be clear about limits when you close. One map field backs one main sentence. The join is only as good as `ZONE_NO` and the 2020 geography. If you optional scatter zone population against `Total_Econ`, treat it as association only. It does not prove that population causes employment size or sector mix.

By the end of Day 2, three ideas should stick. After linking 2020 sector counts to ninety-one zones on `ZONE_NO`, the private sector's share varies sharply, including about 99.3 percent in zone 57, while `Total_Econ` shows a different pattern of labour-pool size. Size maps and composition maps must be read separately. The dominance hypothesis lives on the composition map. Modest totals can still show a high private sector's share. Any population-versus-employment chart is descriptive association, not causal proof about labour policy. Today’s deliverable is one share map and three plain sentences. Final map is the share map because the claim is dominance.

---

## Day 3 — Healthcare access and buffers

Day 3 shifts from who works where to how far people live from mapped public healthcare. The case uses forty-two facilities on the map: twenty-seven PHCC health centres and fifteen HMC sites. That list may not include every clinic in Qatar. Red points are HMC, blue are PHCC. They cluster visually around Doha. The policy question has two parts. Which census blocks sit outside a simple distance rule from those sites? And of national block-based population, how much falls inside the rule versus outside?

Facilities are points. People live across areas. Census blocks are small polygons with Census 2020 population. Access totals in this case come from block-level counts summed nationally. Zones and municipalities are context on the wall. The arithmetic is block by block.

The access rule is a five-kilometre buffer around each facility: a circle of five thousand metres, straight line on the map. Euclidean distance. Not driving. Not travel time. Not beds or waiting rooms. Say it every time you quote the headline shares: within five kilometres of a mapped facility as the crow flies. Buffers from all forty-two sites overlap. Inside at least one circle counts as inside. Outside every circle counts as outside.

If a block straddles a buffer edge, you cannot treat the whole block as all in or all out without lying about where people live. Area-weighting splits each block’s population in proportion to area inside versus outside. Without that step, totals jump when a polygon barely crosses the line. The idea students need is that population follows where people live within the block, not the block centre alone.

Across the blocks in this estimate, total population is 2,846,118 people, Census 2020. Within five kilometres of the mapped facilities: 2,254,665 people, 79.2 percent. Outside: 591,453 people, 20.8 percent. Roughly four in five in this tally live inside the combined buffers. Roughly one in five outside. Outside blocks often sit toward peninsula edges, away from the dense facility cluster. These numbers are coverage under the straight-line rule, not proof that everyone can reach care in practice.

A separate check asks whether facility points look clustered compared to a random scatter. The average nearest-neighbour ratio is 0.86. Ratios below 1.0 suggest clustering. The z-score is −1.74. The p-value is 0.082. At the usual five percent bar, 0.082 is above 0.05, so we do not treat clustering as statistically significant. The map may still look concentrated near Doha. The formal test does not clear the line. This is about where facilities sit, not whether people are underserved.

Another result relates population density, people per square kilometre, to straight-line distance to the nearest mapped facility. R² is about 0.05, 0.0525 in the materials. That is weak. Distance to the nearest mapped site does not explain much of how dense places are. Do not claim proximity drives settlement from this alone.

Optional stretch: isochrones are areas reachable within a set drive time along the road network. They can sketch lived travel better than a circle. The course may offer multi-ring drive polygons (five, ten, fifteen, thirty, and sixty minutes) for comparison. They still omit capacity and queues. Use them as a follow-up check, not a replacement for stating that headline shares use straight-line five kilometres.

Close with limits. The facility layer is incomplete. Straight-line five kilometres is planning shorthand. Buffers do not measure quality or which site fits which need. Honest layouts name source, legend, and that distance is straight-line.

Three findings for Day 3. Under straight-line five kilometres around forty-two mapped PHCC and HMC sites, about 79.2 percent of block-based Census 2020 population is inside combined buffers and about 20.8 percent outside, 591,453 people in the outside tally. Facility locations show suggestive clustering, ratio 0.86, but p = 0.082 does not meet the usual five percent bar. Do not over-interpret visual concentration as a formal statistical result. Population density and distance to the nearest mapped facility are only weakly associated, R² about 0.05. This case does not support a strong claim that people settle mainly by proximity to these mapped sites.

---

## Day 4 — Nearest-school distance in Doha

Day 4 asks whether residential locations in some Doha zones sit farther from the nearest mapped school than in others, using straight-line distance. The hypothesis in plain language: some zones show systematically higher mean distance to the nearest of the mapped schools. The null idea, H0: mean distance is effectively similar across zones once schools are scattered as they are. The alternative, H1: at least some zones show higher means. This case is descriptive. Maps and summaries show patterns. They do not formally test H0 versus H1. Students still state what the hypothesis claims and what zone means support or weaken.

The study area is Doha Municipality, fifty-seven zones. One hundred forty-one schools are on the map, sixty-five public and seventy-six private, from Qatar GISnet. Thirty-five thousand two hundred twenty-one residential points approximate residential land-use polygons. They are not households or enrolment. Distance is straight line on QND95, in metres.

For each residential point, measure straight-line distance to the closest of the one hundred forty-one school points. That is nearest-neighbour distance in space, not walking or driving. Each point gets one distance among the thirty-five thousand two hundred twenty-one. Each zone gets a mean across points inside it, `NEAR_DIST`, and a count of how many points contributed, `Join_Count`. Colouring zones uses mean per zone, not the national point mean.

Do not confuse two averages. 545.30 metres is the mean of all residential points. 858.36 metres is the mean of fifty-seven zone means, each zone weights once. Those answer different questions. Null distance is not zero. Zone 58 has no residential points, so `NEAR_DIST` is empty. Zero metres would mean a point on top of a school.

At point level across thirty-five thousand two hundred twenty-one residential proxies, mean nearest-school distance is 545.30 metres, median 412.66 metres, minimum 1.47 metres, maximum 10,941.88 metres. The case uses four hundred metres as an analytical threshold for discussion, not as a national planning standard. Sixteen thousand nine hundred thirteen points, 48.02 percent, fall within four hundred metres. Eighteen thousand three hundred eight points, 51.98 percent, sit beyond. Slightly more than half are beyond four hundred metres under this rule, even with one hundred forty-one mapped schools.

Zone-level means range from 234.93 metres to 10,941.88 metres. The median of zone means is 428.88 metres. The thematic map’s darkest class runs about 4,243.16 metres to 10,941.88 metres. Read the table before you name zones on the map. Zone 50 averages 1,522.53 metres with 3,320 points: high mean with a large sample, a credible “farther zone” example. Zone 28 averages 1,355.22 metres with fifty-eight points. Zone 61 averages 1,292.51 metres with forty-eight. Zone 49 averages 4,243.15 metres with only four points. Zone 57 hits 10,941.88 metres on a single point. That extreme is a warning label, not a peer to zone 50. Means from tiny samples stretch when one point sits far from every school.

Nearest distance uses all one hundred forty-one schools together. The red and blue school map is supply context. The distance map is residential proximity under one nearest-school rule. A zone can sit near many schools on one side and still show a high mean if residential points cluster away from them.

Limits matter on the slide. One hundred forty-one mapped schools may not list every institution families use. Straight-line metres ignore roads, crossings, traffic, and school quality. Residential points are land-use proxies, not children or seats. Zone means hide spread within the zone. Road distance, walking routes, and capacity are out of scope for the headline numbers.

Three findings for Day 4. For thirty-five thousand two hundred twenty-one residential proxy points in Doha, straight-line nearest-school distance averages 545.30 metres, median 412.66 metres, with only 48.02 percent within four hundred metres and 51.98 percent beyond. Proximity is not universal even with one hundred forty-one mapped schools. Mean distance by zone ranges 234.93 metres to 10,941.88 metres, supporting uneven proximity across zones, but `Join_Count` must guide interpretation. Zone 57’s maximum on one point is not the same story as zone 50’s three thousand three hundred twenty. The evidence is descriptive spatial inequality in mean access, not a tested rejection of a formal null. Policy language should separate pattern from proof, and from unmeasured walkability or capacity.

---

*Distilled from `day-02-concepts.md`, `day-03-concepts.md`, `day-04-concepts.md`, and `slides/days-2-3-4-narrative-notes.md`.*
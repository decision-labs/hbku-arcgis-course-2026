# Day 2 plan: sector mix and household makeup

Instructor / design note for a **future exercise** (after Day 2). Day 2 Labs A through E stay unchanged. The course site has a short **Future exercise** callout after optional Lab D (sector mix vs Qatari household share). No Lab F workbook or Moran’s I steps on the site.

---

## Purpose

Ask whether **job-sector composition** across zones lines up with **household makeup**. The idea sits next to Day 2, after students can build sector shares and (optionally) a Qatari household share. Keep it as a separate analysis plan until you decide to teach it.

Source: Qatar Census 2020 / Qatar Atlas.

---

## Question and hypothesis

Each zone has a **sector mix** (how economically active people in that zone split across private, government, and other sectors).

Each zone can also have a **household makeup** indicator: the share of households classified as Qatari households (`Qatari_Hhd_Pct` from optional Lab D). That is a **household** share. It is not the share of residents who are Qatari citizens.

**Hypothesis:** zones with a higher Qatari household share tend to show a different sector mix (for example a higher government share or a lower private sector's share).

Claim association only. Do not claim that household type causes job type, or the reverse.

---

## Inputs already built in class

Use the same **91 zones** and `ZONE_NO`.

| Field | Comes from | Meaning |
|-------|------------|---------|
| `Prvt_Pct` (or another `*_Pct`) | Lab A | Sector share within the zone (e.g. private count / `Total_Econ`) |
| `Qatari_Hhd_Pct` | Optional Lab D | Qatari households / total households aggregated to the zone |

You need both fields on the same zone layer before any scatter or spatial statistic.

---

## Primary method: do the two compositions move together?

This answers the hypothesis directly.

1. Treat each zone as one case.
2. Scatter **Qatari household share** against a **sector share** (start with `Prvt_Pct`; try government share if you want a second view).
3. Report a simple association measure (correlation *r* or R² from a linear fit).
4. Optionally place the two maps side by side, or use a bivariate view, to see where high/high or high/low patterns sit.

This is the same family of idea as the Day 2 population–economy scatter and the Day 3 weak R² slide: composition versus composition (or size), read carefully.

---

## Spatial follow-on: Moran’s I and bivariate LISA

These tools answer **spatial** questions. They do not replace the scatter.

**Global Moran’s I** on one field asks: is that field clustered in space (high values near high values)? Run it separately on `Qatari_Hhd_Pct` and on a sector share if you want to know whether each pattern is patchy.

**Bivariate Moran / LISA** asks: *where* do high household-share zones sit next to high (or low) sector-share zones? That is the spatial reading of the same association idea.

Frame Moran’s I and LISA as advanced spatial science for a later stretch or a research follow-up. They need spatial weights and careful talk about significance. They are easy to overclaim in a short intensive.

---

## What the data cannot say

- Economically active people counted in a zone are not “Qatari jobs by sector.” The pack has no nationality × sector table.
- Qatari **household** share is not Qatari **citizen** population share.
- Zone patterns are ecological. A zone association is not a person-level or household-level story.
- Association is not causation. Housing, land use, and who gets counted as economically active all sit in between.

---

## Explicit non-goals for this document

- No Lab F workbook or step-by-step Moran’s I lab on the course site (the future-exercise callout is prose only).
- No new schema fields or data-pack changes unless you later green-light a full lab.
- No requirement to teach Moran’s I in the three-day workshop.

If you later teach this, keep Labs A and D as the builders, and keep this association as its own short debrief or optional follow-up.

---

## Future exercise (student-facing mirror)

Use this when you introduce the callout on the exercise page or in a Day 2 close.

**Questions (plain English):**

1. Zone by zone, does how economically active people split across sectors (private, government, other) relate to the **share of households headed by a Qatari national** (`Qatari_Hhd_Pct`)? Label it household share in percent on maps and in writing.
2. On the map, do certain sector patterns **cluster** near zones with more Qatari-headed households, or sit apart from them?

**How to frame it:** association and spatial pattern only. No causation. No claim that “Qatari jobs” drive the map; the pack has no nationality × sector table.

**Teaching next:** scatter plus side-by-side maps in class if time; Moran’s I / LISA only if you extend the intensive or assign research reading.

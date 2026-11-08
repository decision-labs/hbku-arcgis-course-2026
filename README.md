# HBKU ArcGIS Pro intensive: December 2026

Five-day ArcGIS Pro course for Hamad Bin Khalifa University, College of Public Policy (CPP). Decision Labs delivers the teaching. Reshma K N (Upwork / SpacialDB) builds the outline, Qatar exercise data, labs, and slide support.

## Purpose

Students learn GIS fundamentals by answering one policy question with Qatar census and related open layers. The week ends with a short group deliverable: one map layout and three policy bullets a CPP reader could use.

This is spatial evidence for public policy, not a software manual tour.

## Audience

- HBKU CPP: Master of Public Policy, Master of Global Health Policy, Master of Social Policy and Program Evaluation (confirm mix with Logan / Bayan)
- Mixed GIS experience. Some Excel or Stata comfort. Many will not have made a map before.
- Instruction in English.

## When and where

- **Target week:** week of 6 December 2026 (Logan asked for earlier than mid-December; confirm campus and hours with Bayan / Logan)
- **Contact time:** about 6 hours per day, with breaks. Last half-day for mini-presentations.
- **Venue:** HBKU lab (confirm ArcGIS Pro version, licenses, and whether GIS Qatar REST is reachable)

## Software (confirm with HBKU before locking labs)

| Item | Placeholder |
|------|-------------|
| ArcGIS Pro | Version TBD (ask lab admin) |
| Extensions | TBD (Spatial Analyst if density / hot spot on day 4) |
| CRS for Qatar layers | Expect QND95; document every layer |
| Offline fallback | File geodatabase + CSV on USB if web services are blocked |

## Course spine (working default)

**Spatial inequality and demographic change** using Census 2020 zones and policy-relevant indicators (population, housing, labor force). Optional day-5 access exercise: schools and metro buffers.

Swap to housing / land use or services-access if HBKU names a different priority. Keep the same day structure.

## Repo layout

| Path | What goes here |
|------|----------------|
| `COURSE-OUTLINE.md` | Sendable 5-day outline (refine for HBKU) |
| `DELIVERABLES.md` | Who owns what (Reshma vs Shoaib) and draft deadlines |
| `readings/` | Policy/GIS papers: index, OA PDFs where legal, GIS workflow diagrams, data-source notes |
| `day-01` … `day-05` | Day packs: links to that day’s lab, slides, notes |
| `labs/` | Step-by-step lab documents (one per day) |
| `slides/` | Lean instructor decks |
| `instructor-notes/` | Common errors, stretch tasks, policy debrief prompts |
| `data/raw/` | Source downloads before cleaning |
| `data/gdb/` | Cleaned file geodatabase for the week |
| `data/csv/` | Tables for joins |
| `data/README.md` | Sources, CRS, field notes |

## Status (9 Nov 2026)

- Repo created. Outline and folder skeleton in place.
- `readings/` added: six policy/GIS papers with workflow notes; OA PDFs where legally downloadable (see `readings/README.md`).
- No exercise data yet. No labs or slides yet.
- Fee and HR paperwork live in chief-of-staff notes (internal). Do not put pricing in this repo.
- Separate thread: Logan / Evren Spring enrichment (4 hours). Do not merge materials.

## Next for Shoaib

1. Confirm teaching dates and lab specs with Bayan / Logan.
2. Kickoff with Reshma: lock spine A, deliverable dates, remote support yes/no.
3. Share this repo or a Drive folder after kickoff.

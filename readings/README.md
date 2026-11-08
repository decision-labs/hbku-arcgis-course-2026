# Policy / GIS readings

Short set of papers that show how GIS supports public-policy claims. Use them in the concept block or policy debrief, or as optional reading before a lab that mirrors the same tools (join, buffer, overlay, density).

PDFs sit in each paper folder when we could download them legally. Paywalled items have metadata and abstract only. Do not add pirated copies.

## Index

| # | Citation | Access | Folder | Why for this course | Teaching day |
|---|----------|--------|--------|---------------------|--------------|
| 1 | Owens et al. 2010. *Smart density…* Int J Health Geogr. [doi](https://doi.org/10.1186/1476-072X-9-8) | OA (CC-BY). PDF in folder | [`01-owens-2010/`](01-owens-2010/) | Shows why census-zone density can mislead, and how circle + road buffers fix it | Day 3-4 |
| 2 | Roslan et al. 2025. GIS walkability, Penang. Planning Malaysia. [doi](https://doi.org/10.21837/pm.v23i35.1675) | OA PDF in folder | [`02-roslan-2025/`](02-roslan-2025/) | Simple buffer + thematic maps for density, intersections, mixed use | Day 4-5 |
| 3 | Hashem 2015. Urban green space equality, Greater Doha. Local Environment. [doi](https://doi.org/10.1080/13549839.2013.855182) | Paywalled (Taylor & Francis). Abstract + metadata only | [`03-hashem-2015/`](03-hashem-2015/) | Qatar case: parks vs population by zone; joins and rates | Day 3-5 |
| 4 | Banick & Kawasoe 2019. Remoteness / access, Nepal. World Bank. [doi](https://doi.org/10.1596/1813-9450-8966) | OA PDF in folder | [`04-banick-kawasoe-2019/`](04-banick-kawasoe-2019/) | Cost-distance / travel-time model for inequality of access | Day 4-5 (stretch) |
| 5 | OECD 2012. *Compact City Policies*. [doi](https://doi.org/10.1787/9789264167865-en) | OA PDF in folder | [`05-oecd-compact-city-2012/`](05-oecd-compact-city-2012/) | Policy language for density, proximity, access; indicator framing | Day 1 (concepts) |
| 6 | Ngolanye et al. 2024. Ethnic segregation, Nairobi. Comput Urban Sci. [doi](https://doi.org/10.1007/s43762-024-00154-w) | OA PDF in folder (KU IR copy; also Springer OA) | [`06-ngolanye-2024/`](06-ngolanye-2024/) | Join census to zones; Local Moran’s I cluster maps for policy targeting | Day 3-4 |

Each folder has `gis-workflow.md` (question, Mermaid GIS flow, layers, steps, outputs, policy claim, day fit, caveats), `ACCESS.md` (how we obtained or could not obtain the PDF), and `data-sources.md` (where the study layers live). Index of downloads and redistribution: [`DATA-SOURCES.md`](DATA-SOURCES.md).

## Shared GIS pattern (all six)

```mermaid
flowchart TB
  question[Policy question]
  layers[Assemble layers]
  joinOrBuffer[Join / buffer / overlay / cost]
  measure[Rate or indicator]
  map[Map + caveat]
  claim[Policy claim]

  question --> layers --> joinOrBuffer --> measure --> map --> claim
```

Paper-specific diagrams sit under **GIS flow** in each `gis-workflow.md`.

## How to use in class

- Day 1: OECD Chapter 1-3 vocabulary (density, proximity, access to services).
- Day 3: Hashem (park ha per 1,000); Owens on why zone choice changes density claims.
- Day 4: Roslan buffers; Banick as “what cost distance looks like” for advanced groups.
- Day 5: Roslan or Hashem for optional school / metro / park access stories; Ngolanye if discussing spatial inequality clusters.

## Legal note

Only open-access or publisher-permitted PDFs are stored. Hashem remains abstract-only until HBKU library access or author permission.

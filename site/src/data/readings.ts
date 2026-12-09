export type Reading = {
  id: string;
  citation: string;
  doi: string;
  /** Site-relative path under public/, or null when paywalled / no course PDF */
  pdfPath: string | null;
  why: string;
  teachingDay: string;
  accessNote: string;
};

export const readings: Reading[] = [
  {
    id: '01-owens-2010',
    citation: 'Owens et al. 2010. Smart density… Int J Health Geogr.',
    doi: 'https://doi.org/10.1186/1476-072X-9-8',
    pdfPath: 'readings/01-owens-2010/owens-et-al-2010.pdf',
    why: 'Shows why census-zone density can mislead, and how circle and road buffers fix it.',
    teachingDay: 'Day 3–4',
    accessNote: 'Open access (CC-BY). Course PDF on this site.',
  },
  {
    id: '02-roslan-2025',
    citation: 'Roslan et al. 2025. GIS walkability, Penang. Planning Malaysia.',
    doi: 'https://doi.org/10.21837/pm.v23i35.1675',
    pdfPath: 'readings/02-roslan-2025/roslan-et-al-2025.pdf',
    why: 'Simple buffer and thematic maps for density, intersections, and mixed use.',
    teachingDay: 'Day 4–5',
    accessNote: 'Open access. Course PDF on this site.',
  },
  {
    id: '03-hashem-2015',
    citation: 'Hashem 2015. Urban green space equality, Greater Doha. Local Environment.',
    doi: 'https://doi.org/10.1080/13549839.2013.855182',
    pdfPath: null,
    why: 'Qatar case: parks vs population by zone; joins and rates.',
    teachingDay: 'Day 3–5',
    accessNote: 'Paywalled. Use the DOI / abstract via HBKU library. No course PDF.',
  },
  {
    id: '04-banick-kawasoe-2019',
    citation: 'Banick & Kawasoe 2019. Remoteness / access, Nepal. World Bank.',
    doi: 'https://doi.org/10.1596/1813-9450-8966',
    pdfPath: 'readings/04-banick-kawasoe-2019/banick-kawasoe-2019-world-bank.pdf',
    why: 'Cost-distance / travel-time model for inequality of access.',
    teachingDay: 'Day 4–5 (stretch)',
    accessNote: 'Open World Bank paper. Course PDF on this site.',
  },
  {
    id: '05-oecd-compact-city-2012',
    citation: 'OECD 2012. Compact City Policies.',
    doi: 'https://doi.org/10.1787/9789264167865-en',
    pdfPath: 'readings/05-oecd-compact-city-2012/oecd-compact-city-policies-2012.pdf',
    why: 'Policy language for density, proximity, and access; indicator framing.',
    teachingDay: 'Day 1 (concepts)',
    accessNote: 'Open OECD report. Course PDF on this site (book-length; prioritize Ch. 1–3).',
  },
  {
    id: '06-ngolanye-2024',
    citation: 'Ngolanye et al. 2024. Ethnic segregation, Nairobi. Comput Urban Sci.',
    doi: 'https://doi.org/10.1007/s43762-024-00154-w',
    pdfPath: 'readings/06-ngolanye-2024/ngolanye-et-al-2024.pdf',
    why: 'Join census to zones; Local Moran’s I cluster maps for policy targeting.',
    teachingDay: 'Day 3–4',
    accessNote: 'Open access (CC BY). Course PDF on this site.',
  },
];

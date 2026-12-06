theme: Fira, 1
footer: HBKU College of Public Policy
slidenumbers: true
autoscale: true

![right fit](day-04/public-private-schools-doha.jpg)

## 65 public schools and 76 private schools

141 schools in Doha Municipality. Red is public. Blue is private.

^ The red points are Doha_Public_Schools. The blue points are Doha_Private_Schools.
^ The outlines are Doha zones.
^ School points are Qatar GISnet POIs, from the GIS Center, Ministry of Municipality. The zones are from the same office.
^ The legend on this export reads Public Schools, Private Schools, and Doha_Zones. Red is public. Blue is private.
^ 65 and 76 are the case counts. Do not count the dots off the picture.

---

## 57 zones

Doha Municipality.

Qatar National Grid (QND95). Distance is in metres.

^ The study area is Doha Municipality, 57 zones.
^ QND95 is the coordinate system on this project. A distance measured on it is in metres.
^ The zone layer in the project is Doha_Zones. The coloured distance layer is Doha_Zones_School_Access.

---

## 35,221 residential points

Each point comes from a residential land-use polygon, through Feature To Point.

The points approximate residential locations. They are not households.

^ The layer is Doha_Residential_Points.
^ Feature To Point already ran. Leave it closed.
^ Residential land use is from the Ministry of Municipality.
^ A point stands in for a polygon. It is not a household.

---

## Straight line, in metres

The Near tool measured planar distance on QND95.

400 m is an analytical threshold in this case.

^ The distance is a straight line from each residential point to the nearest of the 141 schools.
^ Road distance and walking distance are separate measures.
^ 400 m is the threshold this case used. The case deck does not present it as a national standard.
^ Leave the Near tool closed. The distances are already on the points and on the zones.

---

## 545.30 m

Minimum 1.47 m. Median 412.66 m. Maximum 10,941.88 m.

That figure is the mean for 35,221 residential points.

^ These four figures are nearest-school distance on the points.
^ The maximum, 10,941.88 m, is one residential point. Zone 57 on a later slide is that same distance, with a count of 1.
^ The median is 412.66 m, just past the 400 m threshold.

---

## 16,913 points within 400 m

48.02% of the residential points.

Beyond 400 m: 18,308 points, 51.98%.

^ 16,913 plus 18,308 is 35,221.
^ Slightly more than half the points sit beyond 400 m.
^ 400 m is the case threshold from the previous slide.

---

![left fit](day-04/mean-nearest-school-distance-doha.jpg)

## Mean distance by zone

`Doha_Zones_School_Access`, field `NEAR_DIST`.

The darkest class on this export runs from 4,243.16 m to 10,941.88 m.

^ The legend title on the export is "Mean distance to nearest school (m)".
^ The five classes read 234.93 to 502.76, 502.77 to 910.49, 910.50 to 1522.53, 1522.54 to 4243.15, and 4243.16 to 10941.88.
^ Those class bounds match the case figures.
^ Zone numbers are not printed on this export. Read ZONE_NO in the table before you name a dark polygon.
^ The small type at the bottom of the JPEG is the basemap credit. The data source is separate.

---

## 234.93 m to 10,941.88 m

Those two figures are the lowest zone mean and the highest zone mean.

Median of the zone means: 428.88 m. Mean of the zone means: 858.36 m.

^ 234.93 m is the minimum zone mean. 10,941.88 m is the maximum zone mean.
^ 428.88 m is the median of those zone means. 858.36 m is the mean of the zone means.
^ 545.30 m, from the earlier slide, is the mean of the 35,221 points. 858.36 m is the mean of the zone means, so each zone enters once.
^ The maximum zone mean is Zone 57. The next slide gives the count: one residential point.

---

## Zone 50 has 3,320 points

The mean nearest-school distance there is 1,522.53 m.

- Zone 57: 10,941.88 m, 1 point
- Zone 49: 4,243.15 m, 4 points
- Zone 28: 1,355.22 m, 58 points
- Zone 61: 1,292.51 m, 48 points

A mean from 1 point is a weak comparison with a mean from 3,320 points.

^ Zone 50 is the large sample among these higher-distance zones.
^ Zone 57's 10,941.88 m is one residential point. Zone 49 has 4 points. Zone 28 has 58. Zone 61 has 48.
^ Quote a zone from this list only after you have seen ZONE_NO and NEAR_DIST in the table.

---

## Zone 58

No residential points.

`NEAR_DIST` is null, not zero.

^ Null is empty. There is no residential point in Zone 58 to measure.
^ Zero metres would mean a point at a school. That is a different result.
^ On the map, Zone 58 may have no colour. Read the table.

---

## Other measures

- Road distance and walking distance
- School capacity and seats
- Households

^ The distance in this case is the straight line to the nearest of 141 schools.
^ Road distance and walking distance were not measured.
^ School capacity and seats are not in the table.
^ The 35,221 points approximate residential land use. They are not households.

---

## On the map page

- Title
- Legend in metres
- Source: Qatar GISnet, GIS Center, Ministry of Municipality. Residential land use: Ministry of Municipality.
- The distance is a straight line

^ The title names mean nearest-school distance and Doha.
^ If the legend still says NEAR_DIST, label it mean distance to the nearest school, in metres.
^ Write the source as that full line. Residential land use is from the Ministry of Municipality.
^ Add a line that the distance is a straight line.
^ Do not add a census source. This case does not cite one.

---

## Schools and mean distance

![inline fill](day-04/public-private-schools-doha.jpg)![inline fill](day-04/mean-nearest-school-distance-doha.jpg)

Which map shows the schools, and which shows mean nearest-school distance?

^ In this pair, the left map is the schools. Red is public, 65. Blue is private, 76.
^ The right map is mean nearest-school distance by zone. The darkest class runs from 4,243.16 m to 10,941.88 m.
^ Let them say which pattern is which.
^ Then ask which dark zone has 3,320 points. The answer is Zone 50, after they read it in the table: mean 1,522.53 m.

# Arapahoe Basin trail map

Built 2026-10-31 with the shared recipe pipeline (`docs/resort-map-generator.md`) for app resort 38.

## Sources

- **Official trail map:** the resort's 2025 winter trail map,
  <https://www.arapahoebasin.com/uploaded/trailmaps/a%20basin%20map%202025.pdf> (linked from
  <https://www.arapahoebasin.com/trail-maps/>; VistaMap painting, two panels: Frontside & The Beavers looking south, and Zuma Bowl).
  It decides which runs and lifts exist, their names and ratings, and every area, line and gate drawn. It has no text layer, so the
  inventory was read off the picture.
- **Geometry:** OpenStreetMap (ODbL), retrieved 2026-10-31. Elevation: Mapzen Terrarium tiles (USGS).
- **USGS 3DEP lidar** (USGS_LPC_CO_Central_Western_2016_LAS_2018, public domain) for the 15 official runs OpenStreetMap has no line
  for (below).
- **Lift names for the two carpets** and the lift-status pairing: the resort's snow report (its MTN Powder feed, resort 93).
- **Glade areas:** the Forest Service's 2016 Record of Decision (Arapahoe Basin Ski Area Projects, Selected Alternative map,
  <https://www.fs.usda.gov/r02/whiteriver/projects/41664>) and the resort's 2025 Master Development Plan.

## Counts

- 146 official runs and 9 lifts, all drawn (158 run lines after splits into OpenStreetMap pieces).
- Ratings from the map's own symbols: easiest, more difficult, most difficult and EX (extreme terrain). The map has no double black.
- 15 runs drawn from USGS lidar because OpenStreetMap has them only as shaded piste areas (area=yes) or not at all: Lower East Wall,
  Land of the Giants, Falcon, Lenawee Parks, Gentry, Jamie's Face, Cabin Glades, Half Moon Glades, Powder Keg, Bald Spot, Crags,
  Eureka, Miner's Glade, Willy's Wide (OpenStreetMap tags its line as the hike beside it) and Pika Place. Each follows the lidar
  terrain within 25 m of a rough route down the middle of OpenStreetMap's piste area for that run (or its hike line / carpet), with
  its ends joined onto the runs it meets. Approximate.

## Names

- Spellings follow the official map: West Gully (OSM "West Gullly"), Scudder (OSM "Skudder"), The Last Waltz, North Fork (OSM
  "Noth Fork"), Chisholm (OSM "Chisolm Trail", both pieces), Beavers Lift (OSM "Beavers"), Davos Glade, Miner's Glade, TB Glade.
- The map labels the eight Tree Chutes with one label, TREE CHUTES 1-8; OpenStreetMap's 1st to 8th Tree Chute lines carry that name.
- SG 1 to SG 5 are written out as Steep Gully 1 to 5 (the map's abbreviation, as OpenStreetMap names them).
- The two carpets are named as on the resort's lift status: Molly's Magic Carpet and Pika Place Carpet (the map draws their
  conveyor icons without their own labels).
- Rated terrain names (recipe `ratedNames`): PALLAVICINI and THE STEEP GULLIES carry the map's EX.

## Left out (exclusions)

- 19 OpenStreetMap chute lines on the East Wall the official map does not draw: Birthday Chute, Hershey Highway, TJ's Cornice,
  North Falls and South Falls (inside the area the map outlines as CLOSED AREA), and The Humbugs (2), Hidden Chute, 1st and 2nd
  Notch, West and East Vertical, Narrow North Pole, North Pole Coulair, Jet Chute, Sex Favors, Booger Ramp, Booger Snot and Middle
  Y Chute (OpenStreetMap-only names; the map labels that face only with its own runs and the closed area above the Steilhang Hut).
- The huge regional forest multipolygon (relation 18164773, 4,760 ha, 3% inside the map square) is not drawn as woodland.

## Areas, lines and gates (zones.json)

- **Closed Area** (2): below Lenawee Mountain, and above the Steilhang Hut, each joined round the OpenStreetMap chutes on the face
  the map paints, kept 30 m off every official run and hiking route.
- **Controlled Access Gate** lines (9, the key's purple dashed line) and 17 gates: below the East Wall (North Pole Hiking Gate to
  East Gully), along Cornice Run and Pali Cornice, round The Steep Gullies (Castor, The Last Waltz), beside Gauthier and Pali Wog,
  along Loafer, along the Lightning Traverse, beside Elephant's Trunk, Black Bear and Durrance. Each follows the run the map draws it
  beside, 15-25 m off it; each gate stands on an OpenStreetMap run start or end, or (Lightning Trees gate) a reviewed point on the
  Lightning Traverse.
- **Hiking routes** (8, the thin dotted line): North Pole, Willy's Wide and Tree Chutes hiking routes, Steep Gullies Hike Back,
  Zuma Hike Back Trail and the hike back to the Beavers Lift (OpenStreetMap hike ways), the Uphill Access route beside High Noon
  and the Snowshoe Route beside Chisholm and The Landing Strip.
- **Ski Area Boundary**: OpenStreetMap's ski-area outline 15 m outward, from the base east of Chisholm round the East Wall,
  Montezuma Bowl and The Beavers, then beside Grand Portage (30 m west) and back along the Steep Gullies Hike Back to the base by
  Pallavicini. None across the base.
- **Gladed Skiing** (13 areas, 184 acres): the glade runs the official map names (Cabin Glades, Half Moon Glades, North Glade,
  Timber Glades, TB Glade, Davos Glade, Miner's Glade, Lightning Trees, Christmas Trees), West Woods and Dog Woods, and the
  Forest Service's 2016 approved tree-skiing areas A, B and C in The Beavers (thinned by hand in 2017-18, open since November
  2018). From the glade editor suggestion: the forest round those glade runs, cut back 10 m from the groomed (green and blue) runs
  and 6 m from the lifts, inside the boundary, smoothed.
- **Not drawn:** Slow Zone (never shown), Summer Activities (Via Ferrata and Aerial Adventure Park, summer only), Avalauncher
  (a point symbol) and the Skiing Traverse symbols (the traverses themselves are drawn as runs).

## Lift lights

The resort's lift status lists all 9 lifts (MTN Powder feed, read by `scripts/scrapers/arapahoe_basin.js`). Pairs that differ:
Black Mountain Express Lift = Black Mountain Express, Lenawee Express Lift = Lenawee Express, Beavers = Beavers Lift.

## Camera

Looks south like the painting: centre [-105.8752, 39.6318], zoom 13.1, pitch 50, bearing 185 (turned 5 degrees from 180 so the names test settles in time).

## Final check (step 15), 2026-10-31

- **Gates:** the map draws controlled access gates on its purple dashed lines; 17 are drawn, each on its line at the entrance
  (North Pole Hiking Gate, East Wall Traverse, Land of the Giants, the foot of Land of the Giants by East Gully, Face Shot Gully,
  East Woods, Steep Gully 1, Steep Gully 5, The Cellar, Bald Spot, Janitors Only, Christmas Trees, Loafer, Lightning Trees,
  Elephant's Trunk, Black Bear, Durrance). Where the painting draws two gate posts close together they are one gate.
- **Hiking:** 8 dotted routes (hiking routes up North Pole, Willy's Wide and the Tree Chutes; the Steep Gullies, Zuma and Beavers
  hike backs; uphill access; snowshoe route).
- **Boundary:** checked stretch by stretch: base east of Chisholm, east side past the Tree Chutes, the East Wall ridge, round
  Montezuma Bowl, the top and west side of The Beavers, beside Grand Portage, along the Steep Gullies Hike Back to the base. It
  ends at the base on both sides (no line across the base) and stays on the OpenStreetMap outline except beside Grand Portage,
  where it follows the run because the outline swings 200-300 m west of the painted line.
- **Key rows:** Closed Area; Controlled Access Gate (line); Hiking Route, Hike Back Trail, Uphill Access, Snowshoe Route;
  Controlled Access Gate (gate); Gladed Skiing. The boundary carries its wording SKI AREA BOUNDARY along the line.

## Rebuild

```powershell
node scripts/resort-map.mjs check scripts/map-data/resorts/arapahoe-basin/recipe.json
npm run map:build -- scripts/map-data/resorts/arapahoe-basin/recipe.json
```

/*
 * Feni district flood extent, August 2024 (Sentinel-1 SAR, Google Earth Engine)
 *
 * Before = July 2024 median, After = August 2024 minimum (VV, IW, ascending),
 * 100 m focal-median despeckle, flood where (before - after) > 4.25 dB.
 *
 * Requires a table asset named `table` (import it in the Code Editor) that has
 * an ADM2_EN field containing "Feni".
 */

var roi = table.filter(ee.Filter.eq("ADM2_EN","Feni")).geometry()
// Map.centerObject(roi);

var year_start = '2024', year_end = '2025'

function speckel(img){
  return img.focalMedian(100, 'square', 'meters')
  .copyProperties(img, img.propertyNames())
  }

var after = ee.ImageCollection("COPERNICUS/S1_GRD")
.filterBounds(roi)
.filterDate(year_start, year_end)
.filter(ee.Filter.calendarRange(8, 8, 'month'))
.filter(ee.Filter.listContains('transmitterReceiverPolarisation', 'VV'))
.filter(ee.Filter.eq('instrumentMode', 'IW'))
.filter(ee.Filter.eq('orbitProperties_pass', 'ASCENDING'))
.select('VV')
.map(speckel)
.min();

Map.addLayer(after.clip(roi),[],'after', false);


var before = ee.ImageCollection("COPERNICUS/S1_GRD")
.filterBounds(roi)
.filterDate(year_start, year_end)
.filter(ee.Filter.calendarRange(7,7,'month'))
.filter(ee.Filter.listContains('transmitterReceiverPolarisation', 'VV'))
.filter(ee.Filter.eq('instrumentMode', 'IW'))
.filter(ee.Filter.eq('orbitProperties_pass', 'ASCENDING'))
.select('VV')
.map(speckel)
.median();

Map.addLayer(before.clip(roi),[],'before', false)


var change = before.subtract(after).rename('flood')

Map.addLayer(change.clip(roi),[],'flood', false)


print(
  ui.Chart.image.histogram(change, roi, 30)
  )
  
Map.addLayer(change.gt(4.25).clip(roi),[],'flood_thr', false) 


var flood_thr = change.gt(4.25);
var flood_mask = flood_thr.updateMask(flood_thr);
var flood_area = flood_mask.multiply(ee.Image.pixelArea().divide(1e6));
var area_sum = flood_area.reduceRegion({
  reducer: ee.Reducer.sum(), geometry: roi, scale: 100
  }).values().get(0);
  
print('area of flooded region (km2):',ee.Number(area_sum).round())

var floodMask = flood_mask.selfMask();

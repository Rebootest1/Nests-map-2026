var wms_layers = [];

var format__0 = new ol.format.GeoJSON();
var features__0 = format__0.readFeatures(json__0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__0.addFeatures(features__0);
var lyr__0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__0, 
                style: style__0,
                popuplayertitle: 'Суша',
                interactive: false,
                title: '<img src="styles/legend/_0.png" /> Суша'
            });
var format__1 = new ol.format.GeoJSON();
var features__1 = format__1.readFeatures(json__1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__1.addFeatures(features__1);
var lyr__1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__1, 
                style: style__1,
                popuplayertitle: 'Растительность',
                interactive: false,
                title: '<img src="styles/legend/_1.png" /> Растительность'
            });
var format__2 = new ol.format.GeoJSON();
var features__2 = format__2.readFeatures(json__2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__2.addFeatures(features__2);
var lyr__2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__2, 
                style: style__2,
                popuplayertitle: 'Дороги',
                interactive: false,
                title: '<img src="styles/legend/_2.png" /> Дороги'
            });
var format__3 = new ol.format.GeoJSON();
var features__3 = format__3.readFeatures(json__3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__3.addFeatures(features__3);
var lyr__3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__3, 
                style: style__3,
                popuplayertitle: 'Здания',
                interactive: false,
                title: '<img src="styles/legend/_3.png" /> Здания'
            });
var format_2026_4 = new ol.format.GeoJSON();
var features_2026_4 = format_2026_4.readFeatures(json_2026_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_2026_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_2026_4.addFeatures(features_2026_4);
var lyr_2026_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_2026_4, 
                style: style_2026_4,
                popuplayertitle: 'Гнезда 2026',
                interactive: true,
    title: 'Гнезда 2026<br />\
    <img src="styles/legend/2026_4_0.png" /> Серая ворона<br />\
    <img src="styles/legend/2026_4_1.png" /> Домовый воробей<br />\
    <img src="styles/legend/2026_4_2.png" /> Большая синица<br />\
    <img src="styles/legend/2026_4_3.png" /> Лазоревка<br />\
    <img src="styles/legend/2026_4_4.png" /> Неизвестно<br />' });

lyr__0.setVisible(true);lyr__1.setVisible(true);lyr__2.setVisible(true);lyr__3.setVisible(true);lyr_2026_4.setVisible(true);
var layersList = [lyr__0,lyr__1,lyr__2,lyr__3,lyr_2026_4];
lyr__0.set('fieldAliases', {'fid': 'fid', });
lyr__1.set('fieldAliases', {'fid': 'fid', 'NATURAL': 'NATURAL', 'LANDUSE': 'LANDUSE', 'WOOD': 'WOOD', 'NAME': 'NAME', 'NAME_EN': 'NAME_EN', 'NAME_RU': 'NAME_RU', 'OSM_TYPE': 'OSM_TYPE', 'OSM_ID': 'OSM_ID', });
lyr__2.set('fieldAliases', {'fid': 'fid', 'NAME': 'NAME', 'NAME_EN': 'NAME_EN', 'NAME_RU': 'NAME_RU', 'REF': 'REF', 'HIGHWAY': 'HIGHWAY', 'ONEWAY': 'ONEWAY', 'BRIDGE': 'BRIDGE', 'TUNNEL': 'TUNNEL', 'MAXSPEED': 'MAXSPEED', 'LANES': 'LANES', 'WIDTH': 'WIDTH', 'SURFACE': 'SURFACE', 'OSM_TYPE': 'OSM_TYPE', 'OSM_ID': 'OSM_ID', });
lyr__3.set('fieldAliases', {'fid': 'fid', 'BUILDING': 'BUILDING', 'ADDR_CITY': 'ADDR_CITY', 'A_STRT': 'A_STRT', 'A_SBRB': 'A_SBRB', 'A_HSNMBR': 'A_HSNMBR', 'A_PLACE': 'A_PLACE', 'A_PSTCD': 'A_PSTCD', 'B_LEVELS': 'B_LEVELS', 'NAME': 'NAME', 'NAME_EN': 'NAME_EN', 'NAME_RU': 'NAME_RU', 'OSM_TYPE': 'OSM_TYPE', 'OSM_ID': 'OSM_ID', });
lyr_2026_4.set('fieldAliases', {'fid': 'fid', 'Учётчик': 'Учётчик', 'Y': 'Y', 'X': 'X', 'Дата 1 наблюдения': 'Дата 1 наблюдения', 'Местонахождение': 'Местонахождение', 'Высота': 'Высота', 'Материал гнезда': 'Материал гнезда', 'Sp': 'Sp', 'доп': 'доп', 'photo': 'photo', });
lyr__0.set('fieldImages', {'fid': 'TextEdit', });
lyr__1.set('fieldImages', {'fid': 'TextEdit', 'NATURAL': 'TextEdit', 'LANDUSE': 'TextEdit', 'WOOD': 'TextEdit', 'NAME': 'TextEdit', 'NAME_EN': 'TextEdit', 'NAME_RU': 'TextEdit', 'OSM_TYPE': 'TextEdit', 'OSM_ID': 'TextEdit', });
lyr__2.set('fieldImages', {'fid': 'TextEdit', 'NAME': 'TextEdit', 'NAME_EN': 'TextEdit', 'NAME_RU': 'TextEdit', 'REF': 'TextEdit', 'HIGHWAY': 'TextEdit', 'ONEWAY': 'TextEdit', 'BRIDGE': 'TextEdit', 'TUNNEL': 'TextEdit', 'MAXSPEED': 'TextEdit', 'LANES': 'TextEdit', 'WIDTH': 'TextEdit', 'SURFACE': 'TextEdit', 'OSM_TYPE': 'TextEdit', 'OSM_ID': 'TextEdit', });
lyr__3.set('fieldImages', {'fid': 'TextEdit', 'BUILDING': 'TextEdit', 'ADDR_CITY': 'TextEdit', 'A_STRT': 'TextEdit', 'A_SBRB': 'TextEdit', 'A_HSNMBR': 'TextEdit', 'A_PLACE': 'TextEdit', 'A_PSTCD': 'TextEdit', 'B_LEVELS': 'TextEdit', 'NAME': 'TextEdit', 'NAME_EN': 'TextEdit', 'NAME_RU': 'TextEdit', 'OSM_TYPE': 'TextEdit', 'OSM_ID': 'TextEdit', });
lyr_2026_4.set('fieldImages', {'fid': 'TextEdit', 'Учётчик': 'TextEdit', 'Y': 'TextEdit', 'X': 'TextEdit', 'Дата 1 наблюдения': 'TextEdit', 'Местонахождение': 'TextEdit', 'Высота': 'TextEdit', 'Материал гнезда': 'TextEdit', 'Sp': 'TextEdit', 'доп': 'TextEdit', 'photo': 'ExternalResource', });
lyr__0.set('fieldLabels', {'fid': 'no label', });
lyr__1.set('fieldLabels', {'fid': 'no label', 'NATURAL': 'no label', 'LANDUSE': 'no label', 'WOOD': 'no label', 'NAME': 'no label', 'NAME_EN': 'no label', 'NAME_RU': 'no label', 'OSM_TYPE': 'no label', 'OSM_ID': 'no label', });
lyr__2.set('fieldLabels', {'fid': 'no label', 'NAME': 'no label', 'NAME_EN': 'no label', 'NAME_RU': 'no label', 'REF': 'no label', 'HIGHWAY': 'no label', 'ONEWAY': 'no label', 'BRIDGE': 'no label', 'TUNNEL': 'no label', 'MAXSPEED': 'no label', 'LANES': 'no label', 'WIDTH': 'no label', 'SURFACE': 'no label', 'OSM_TYPE': 'no label', 'OSM_ID': 'no label', });
lyr__3.set('fieldLabels', {'fid': 'no label', 'BUILDING': 'no label', 'ADDR_CITY': 'no label', 'A_STRT': 'no label', 'A_SBRB': 'no label', 'A_HSNMBR': 'no label', 'A_PLACE': 'no label', 'A_PSTCD': 'no label', 'B_LEVELS': 'no label', 'NAME': 'no label', 'NAME_EN': 'no label', 'NAME_RU': 'no label', 'OSM_TYPE': 'no label', 'OSM_ID': 'no label', });
lyr_2026_4.set('fieldLabels', {'fid': 'no label', 'Учётчик': 'inline label - visible with data', 'Y': 'hidden field', 'X': 'hidden field', 'Дата 1 наблюдения': 'inline label - visible with data', 'Местонахождение': 'inline label - visible with data', 'Высота': 'inline label - visible with data', 'Материал гнезда': 'inline label - visible with data', 'Sp': 'inline label - visible with data', 'доп': 'inline label - visible with data', 'photo': 'no label', });
lyr_2026_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});
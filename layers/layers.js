ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:4326").setExtent([97.148440, 3.302931, 97.153584, 3.305347]);
var wms_layers = [];


        var lyr_GoogleMaps_0 = new ol.layer.Tile({
            'title': 'Google Maps',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}'
            })
        });
var format_DesaSumatera_1 = new ol.format.GeoJSON();
var features_DesaSumatera_1 = format_DesaSumatera_1.readFeatures(json_DesaSumatera_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_DesaSumatera_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DesaSumatera_1.addFeatures(features_DesaSumatera_1);
var lyr_DesaSumatera_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DesaSumatera_1, 
                style: style_DesaSumatera_1,
                popuplayertitle: 'Desa Sumatera',
                interactive: true,
                title: '<img src="styles/legend/DesaSumatera_1.png" /> Desa Sumatera'
            });
var format_JALAN_2 = new ol.format.GeoJSON();
var features_JALAN_2 = format_JALAN_2.readFeatures(json_JALAN_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_JALAN_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JALAN_2.addFeatures(features_JALAN_2);
var lyr_JALAN_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JALAN_2, 
                style: style_JALAN_2,
                popuplayertitle: 'JALAN',
                interactive: true,
                title: '<img src="styles/legend/JALAN_2.png" /> JALAN'
            });
var format_BANGUNAN_3 = new ol.format.GeoJSON();
var features_BANGUNAN_3 = format_BANGUNAN_3.readFeatures(json_BANGUNAN_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_BANGUNAN_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BANGUNAN_3.addFeatures(features_BANGUNAN_3);
var lyr_BANGUNAN_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BANGUNAN_3, 
                style: style_BANGUNAN_3,
                popuplayertitle: 'BANGUNAN',
                interactive: true,
                title: '<img src="styles/legend/BANGUNAN_3.png" /> BANGUNAN'
            });

lyr_GoogleMaps_0.setVisible(true);lyr_DesaSumatera_1.setVisible(true);lyr_JALAN_2.setVisible(true);lyr_BANGUNAN_3.setVisible(true);
var layersList = [lyr_GoogleMaps_0,lyr_DesaSumatera_1,lyr_JALAN_2,lyr_BANGUNAN_3];
lyr_DesaSumatera_1.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'KD_PROV': 'KD_PROV', 'KD_KABKOTA': 'KD_KABKOTA', 'KD_KEC': 'KD_KEC', 'KD_DESA': 'KD_DESA', 'NM_PROV': 'NM_PROV', 'NM_KABKOTA': 'NM_KABKOTA', 'NM_KEC': 'NM_KEC', 'NM_DESA': 'NM_DESA', 'LUAS_DESA': 'LUAS_DESA', });
lyr_JALAN_2.set('fieldAliases', {'id': 'id', 'JALAN': 'JALAN', 'SUNGAI': 'SUNGAI', });
lyr_BANGUNAN_3.set('fieldAliases', {'id': 'id', 'BANGUNAN': 'BANGUNAN', 'FOTO': 'FOTO', });
lyr_DesaSumatera_1.set('fieldImages', {'OBJECTID': 'TextEdit', 'KD_PROV': 'TextEdit', 'KD_KABKOTA': 'TextEdit', 'KD_KEC': 'TextEdit', 'KD_DESA': 'TextEdit', 'NM_PROV': 'TextEdit', 'NM_KABKOTA': 'TextEdit', 'NM_KEC': 'TextEdit', 'NM_DESA': 'TextEdit', 'LUAS_DESA': 'TextEdit', });
lyr_JALAN_2.set('fieldImages', {'id': '', 'JALAN': '', 'SUNGAI': '', });
lyr_BANGUNAN_3.set('fieldImages', {'id': 'TextEdit', 'BANGUNAN': 'TextEdit', 'FOTO': 'ExternalResource', });
lyr_DesaSumatera_1.set('fieldLabels', {'OBJECTID': 'no label', 'KD_PROV': 'no label', 'KD_KABKOTA': 'no label', 'KD_KEC': 'no label', 'KD_DESA': 'no label', 'NM_PROV': 'no label', 'NM_KABKOTA': 'no label', 'NM_KEC': 'no label', 'NM_DESA': 'no label', 'LUAS_DESA': 'no label', });
lyr_JALAN_2.set('fieldLabels', {'id': 'no label', 'JALAN': 'no label', 'SUNGAI': 'no label', });
lyr_BANGUNAN_3.set('fieldLabels', {'id': 'no label', 'BANGUNAN': 'no label', 'FOTO': 'no label', });
lyr_BANGUNAN_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});
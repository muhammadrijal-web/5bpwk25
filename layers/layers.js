var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_building_1 = new ol.format.GeoJSON();
var features_building_1 = format_building_1.readFeatures(json_building_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_building_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_building_1.addFeatures(features_building_1);
var lyr_building_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_building_1, 
                style: style_building_1,
                popuplayertitle: 'building',
                interactive: true,
                title: '<img src="styles/legend/building_1.png" /> building'
            });
var format_building_2 = new ol.format.GeoJSON();
var features_building_2 = format_building_2.readFeatures(json_building_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_building_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_building_2.addFeatures(features_building_2);
var lyr_building_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_building_2, 
                style: style_building_2,
                popuplayertitle: 'building',
                interactive: true,
                title: '<img src="styles/legend/building_2.png" /> building'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_building_1.setVisible(true);lyr_building_2.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_building_1,lyr_building_2];
lyr_building_1.set('fieldAliases', {'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', });
lyr_building_2.set('fieldAliases', {'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'building': 'building', 'smoking': 'smoking', 'opening_hours': 'opening_hours', 'internet_access': 'internet_access', 'cuisine': 'cuisine', 'wheelchair': 'wheelchair', 'height': 'height', 'description': 'description', 'addr:street': 'addr:street', 'religion': 'religion', 'amenity': 'amenity', 'addr:city': 'addr:city', 'operator:type': 'operator:type', 'nohousenumber': 'nohousenumber', 'name': 'name', 'type': 'type', 'capacity:persons': 'capacity:persons', 'building:structure': 'building:structure', 'building:roof': 'building:roof', 'building:material': 'building:material', 'building:levels': 'building:levels', 'building:floor': 'building:floor', 'building:condition': 'building:condition', 'backup_generator': 'backup_generator', 'addr:full': 'addr:full', 'access:roof': 'access:roof', });
lyr_building_1.set('fieldImages', {'full_id': '', 'osm_id': '', 'osm_type': '', });
lyr_building_2.set('fieldImages', {'full_id': '', 'osm_id': '', 'osm_type': '', 'building': '', 'smoking': '', 'opening_hours': '', 'internet_access': '', 'cuisine': '', 'wheelchair': '', 'height': '', 'description': '', 'addr:street': '', 'religion': '', 'amenity': '', 'addr:city': '', 'operator:type': '', 'nohousenumber': '', 'name': '', 'type': '', 'capacity:persons': '', 'building:structure': '', 'building:roof': '', 'building:material': '', 'building:levels': '', 'building:floor': '', 'building:condition': '', 'backup_generator': '', 'addr:full': '', 'access:roof': '', });
lyr_building_1.set('fieldLabels', {'full_id': 'header label - visible with data', 'osm_id': 'header label - visible with data', 'osm_type': 'header label - visible with data', });
lyr_building_2.set('fieldLabels', {'full_id': 'header label - visible with data', 'osm_id': 'header label - visible with data', 'osm_type': 'header label - visible with data', 'building': 'header label - visible with data', 'smoking': 'header label - visible with data', 'opening_hours': 'header label - visible with data', 'internet_access': 'header label - visible with data', 'cuisine': 'header label - visible with data', 'wheelchair': 'header label - visible with data', 'height': 'header label - visible with data', 'description': 'header label - visible with data', 'addr:street': 'header label - visible with data', 'religion': 'header label - visible with data', 'amenity': 'header label - visible with data', 'addr:city': 'header label - visible with data', 'operator:type': 'header label - visible with data', 'nohousenumber': 'inline label - visible with data', 'name': 'inline label - visible with data', 'type': 'inline label - visible with data', 'capacity:persons': 'inline label - visible with data', 'building:structure': 'inline label - visible with data', 'building:roof': 'inline label - visible with data', 'building:material': 'inline label - visible with data', 'building:levels': 'header label - visible with data', 'building:floor': 'header label - visible with data', 'building:condition': 'header label - visible with data', 'backup_generator': 'header label - visible with data', 'addr:full': 'header label - visible with data', 'access:roof': 'inline label - visible with data', });
lyr_building_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});
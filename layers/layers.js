var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Cajabamba_1 = new ol.format.GeoJSON();
var features_Cajabamba_1 = format_Cajabamba_1.readFeatures(json_Cajabamba_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Cajabamba_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Cajabamba_1.addFeatures(features_Cajabamba_1);
var lyr_Cajabamba_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Cajabamba_1, 
                style: style_Cajabamba_1,
                popuplayertitle: 'Cajabamba',
                interactive: true,
                title: '<img src="styles/legend/Cajabamba_1.png" /> Cajabamba'
            });
var lyr_DEM_Cajabamba_2 = new ol.layer.Image({
        opacity: 1,
        
    title: 'DEM_Cajabamba<br />\
    <img src="styles/legend/DEM_Cajabamba_2_0.png" /> 1029<br />\
    <img src="styles/legend/DEM_Cajabamba_2_1.png" /> 4397<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/DEM_Cajabamba_2.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [-8725561.831265, -866898.076540, -8654100.902592, -819703.332737]
        })
    });
var lyr_Mapadesombras_3 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Mapa de sombras<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/Mapadesombras_3.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [-8725530.909185, -866866.868410, -8654131.824673, -819734.510546]
        })
    });
var lyr_Pendiente_4 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Pendiente<br />\
    <img src="styles/legend/Pendiente_4_0.png" /> 0<br />\
    <img src="styles/legend/Pendiente_4_1.png" /> 8.34548e+08<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/Pendiente_4.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [-8725561.831265, -866898.076540, -8654100.902592, -819703.332737]
        })
    });
var lyr_Aspecto_5 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Aspecto<br />\
    <img src="styles/legend/Aspecto_5_0.png" /> <= 71.9943<br />\
    <img src="styles/legend/Aspecto_5_1.png" /> 71.9943 - 143.9886<br />\
    <img src="styles/legend/Aspecto_5_2.png" /> 143.9886 - 215.9829<br />\
    <img src="styles/legend/Aspecto_5_3.png" /> 215.9829 - 287.9772<br />\
    <img src="styles/legend/Aspecto_5_4.png" /> > 287.9772<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/Aspecto_5.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [-8725561.831265, -866898.076540, -8654100.902592, -819703.332737]
        })
    });
var format_DistritosdeCajabamba_6 = new ol.format.GeoJSON();
var features_DistritosdeCajabamba_6 = format_DistritosdeCajabamba_6.readFeatures(json_DistritosdeCajabamba_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DistritosdeCajabamba_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DistritosdeCajabamba_6.addFeatures(features_DistritosdeCajabamba_6);
var lyr_DistritosdeCajabamba_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DistritosdeCajabamba_6, 
                style: style_DistritosdeCajabamba_6,
                popuplayertitle: 'Distritos de Cajabamba',
                interactive: true,
    title: 'Distritos de Cajabamba<br />\
    <img src="styles/legend/DistritosdeCajabamba_6_0.png" /> CACHACHI<br />\
    <img src="styles/legend/DistritosdeCajabamba_6_1.png" /> CAJABAMBA<br />\
    <img src="styles/legend/DistritosdeCajabamba_6_2.png" /> CONDEBAMBA<br />\
    <img src="styles/legend/DistritosdeCajabamba_6_3.png" /> SITACOCHA<br />\
    <img src="styles/legend/DistritosdeCajabamba_6_4.png" /> <br />' });
var format_CE_cajabamba_7 = new ol.format.GeoJSON();
var features_CE_cajabamba_7 = format_CE_cajabamba_7.readFeatures(json_CE_cajabamba_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_CE_cajabamba_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CE_cajabamba_7.addFeatures(features_CE_cajabamba_7);
var lyr_CE_cajabamba_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CE_cajabamba_7, 
                style: style_CE_cajabamba_7,
                popuplayertitle: 'CE_cajabamba',
                interactive: true,
    title: 'CE_cajabamba<br />\
    <img src="styles/legend/CE_cajabamba_7_0.png" /> Básica Alternativa - Avanzado<br />\
    <img src="styles/legend/CE_cajabamba_7_1.png" /> Básica Alternativa - Inicial e Intermedio<br />\
    <img src="styles/legend/CE_cajabamba_7_2.png" /> Básica Especial - Inicial<br />\
    <img src="styles/legend/CE_cajabamba_7_3.png" /> Básica Especial - Primaria<br />\
    <img src="styles/legend/CE_cajabamba_7_4.png" /> Inicial - Cuna Jardín<br />\
    <img src="styles/legend/CE_cajabamba_7_5.png" /> Inicial - Jardín<br />\
    <img src="styles/legend/CE_cajabamba_7_6.png" /> Inicial No Escolarizado<br />\
    <img src="styles/legend/CE_cajabamba_7_7.png" /> Primaria<br />\
    <img src="styles/legend/CE_cajabamba_7_8.png" /> Secundaria<br />\
    <img src="styles/legend/CE_cajabamba_7_9.png" /> Superior Pedagógica<br />\
    <img src="styles/legend/CE_cajabamba_7_10.png" /> Superior Tecnológica<br />\
    <img src="styles/legend/CE_cajabamba_7_11.png" /> Técnico Productiva - CETPRO<br />\
    <img src="styles/legend/CE_cajabamba_7_12.png" /> <br />' });

lyr_OSMStandard_0.setVisible(true);lyr_Cajabamba_1.setVisible(true);lyr_DEM_Cajabamba_2.setVisible(true);lyr_Mapadesombras_3.setVisible(true);lyr_Pendiente_4.setVisible(true);lyr_Aspecto_5.setVisible(true);lyr_DistritosdeCajabamba_6.setVisible(true);lyr_CE_cajabamba_7.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_Cajabamba_1,lyr_DEM_Cajabamba_2,lyr_Mapadesombras_3,lyr_Pendiente_4,lyr_Aspecto_5,lyr_DistritosdeCajabamba_6,lyr_CE_cajabamba_7];
lyr_Cajabamba_1.set('fieldAliases', {'fid': 'fid', 'osm_id': 'osm_id', 'class': 'class', 'type': 'type', 'name': 'name', 'address': 'address', 'extratags': 'extratags', });
lyr_DistritosdeCajabamba_6.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'IDDIST': 'IDDIST', 'IDDPTO': 'IDDPTO', 'IDPROV': 'IDPROV', 'NOMBDIST': 'Nombre del Distrito', 'NOMBPROV': 'Provincia', 'NOMBDEP': 'NOMBDEP', 'DCTO': 'DCTO', 'LEY': 'LEY', 'FECHA': 'FECHA', 'NOM_CAP': 'NOM_CAP', 'SHAPE_LENG': 'SHAPE_LENG', 'SHAPE_AREA': 'SHAPE_AREA', 'SHAPE_LE_1': 'SHAPE_LE_1', 'SHAPE_AR_1': 'SHAPE_AR_1', 'AREA_MINAM': 'AREA_MINAM', 'inf_web': 'Información de web', 'video': 'Video informativo', 'imagen': 'Imagen turística', });
lyr_CE_cajabamba_7.set('fieldAliases', {'fid': 'fid', 'Código Modular': 'Código Modular', 'Anexo': 'Anexo', 'Nombre de SS.EE.': 'Nombre del Centro Educativo', 'Ubigeo': 'Ubigeo', 'Departamento': 'Departamento', 'Provincia': 'Provincia', 'Distrito': 'Distrito', 'Código DRE/UGEL': 'Código DRE/UGEL', 'DRE / UGEL': 'DRE / UGEL', 'Centro Poblado': 'Centro Poblado', 'Código Centro Poblado': 'Código Centro Poblado', 'Código Local': 'Código Local', 'Dirección': 'Dirección', 'Nivel / Modalidad': 'Nivel educativo', 'Gestion / Dependencia': 'Gestion / Dependencia', 'Altitud': 'Altitud', 'Fuente de coordenadas': 'Fuente de coordenadas', });
lyr_Cajabamba_1.set('fieldImages', {'fid': 'Hidden', 'osm_id': 'Hidden', 'class': 'Hidden', 'type': 'Hidden', 'name': 'Hidden', 'address': 'Hidden', 'extratags': 'Hidden', });
lyr_DistritosdeCajabamba_6.set('fieldImages', {'fid': 'Hidden', 'OBJECTID': 'Hidden', 'IDDIST': 'Hidden', 'IDDPTO': 'Hidden', 'IDPROV': 'Hidden', 'NOMBDIST': 'TextEdit', 'NOMBPROV': 'TextEdit', 'NOMBDEP': 'Hidden', 'DCTO': 'Hidden', 'LEY': 'Hidden', 'FECHA': 'Hidden', 'NOM_CAP': 'Hidden', 'SHAPE_LENG': 'Hidden', 'SHAPE_AREA': 'Hidden', 'SHAPE_LE_1': 'Hidden', 'SHAPE_AR_1': 'Hidden', 'AREA_MINAM': 'Hidden', 'inf_web': 'TextEdit', 'video': 'TextEdit', 'imagen': 'ExternalResource', });
lyr_CE_cajabamba_7.set('fieldImages', {'fid': 'Hidden', 'Código Modular': 'Hidden', 'Anexo': 'Hidden', 'Nombre de SS.EE.': 'TextEdit', 'Ubigeo': 'Hidden', 'Departamento': 'Hidden', 'Provincia': 'TextEdit', 'Distrito': 'TextEdit', 'Código DRE/UGEL': 'Hidden', 'DRE / UGEL': 'Hidden', 'Centro Poblado': 'Hidden', 'Código Centro Poblado': 'Hidden', 'Código Local': 'Hidden', 'Dirección': 'Hidden', 'Nivel / Modalidad': 'TextEdit', 'Gestion / Dependencia': 'Hidden', 'Altitud': 'Hidden', 'Fuente de coordenadas': 'Hidden', });
lyr_Cajabamba_1.set('fieldLabels', {'fid': 'no label', 'osm_id': 'no label', 'class': 'no label', 'type': 'no label', 'name': 'no label', 'address': 'no label', 'extratags': 'no label', });
lyr_DistritosdeCajabamba_6.set('fieldLabels', {'NOMBDIST': 'header label - always visible', 'NOMBPROV': 'header label - always visible', 'inf_web': 'header label - always visible', 'video': 'header label - always visible', 'imagen': 'header label - always visible', });
lyr_CE_cajabamba_7.set('fieldLabels', {'Nombre de SS.EE.': 'inline label - visible with data', 'Provincia': 'header label - always visible', 'Distrito': 'header label - always visible', 'Nivel / Modalidad': 'header label - always visible', });
lyr_CE_cajabamba_7.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});
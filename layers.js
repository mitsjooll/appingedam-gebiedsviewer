var wms_layers = [];


        var lyr_PDOKLuchtfoto_0 = new ol.layer.Tile({
            'title': 'PDOK - Luchtfoto',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.pdok.nl/">Beeldmateriaal.nl / PDOK (CC BY 4.0)</a>',
                url: 'https://service.pdok.nl/hwh/luchtfotorgb/wmts/v1_0/Actueel_ortho25/EPSG:3857/{z}/{x}/{y}.jpeg'
            })
        });

        var lyr_PDOKKleur_1 = new ol.layer.Tile({
            'title': 'PDOK - Kleur',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.pdok.nl/">Kadaster / PDOK</a>',
                url: 'https://service.pdok.nl/brt/achtergrondkaart/wmts/v2_0/standaard/EPSG:3857/{z}/{x}/{y}.png'
            })
        });

        var lyr_PDOKGrijs_2 = new ol.layer.Tile({
            'title': 'PDOK - Grijs',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.pdok.nl/">Kadaster / PDOK</a>',
                url: 'https://service.pdok.nl/brt/achtergrondkaart/wmts/v2_0/grijs/EPSG:3857/{z}/{x}/{y}.png'
            })
        });
var format_Wijken_3 = new ol.format.GeoJSON();
var features_Wijken_3 = format_Wijken_3.readFeatures(json_Wijken_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Wijken_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Wijken_3.addFeatures(features_Wijken_3);
var lyr_Wijken_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Wijken_3, 
                style: style_Wijken_3,
                popuplayertitle: 'Wijken',
                interactive: true,
                title: '<img src="styles/legend/Wijken_3.png" /> Wijken'
            });
var format_Buurten_4 = new ol.format.GeoJSON();
var features_Buurten_4 = format_Buurten_4.readFeatures(json_Buurten_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Buurten_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Buurten_4.addFeatures(features_Buurten_4);
var lyr_Buurten_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Buurten_4, 
                style: style_Buurten_4,
                popuplayertitle: 'Buurten',
                interactive: true,
    title: 'Buurten<br />\
    <img src="styles/legend/Buurten_4_0.png" /> App_Centrum<br />\
    <img src="styles/legend/Buurten_4_1.png" /> App_Noord<br />\
    <img src="styles/legend/Buurten_4_2.png" /> App_NoordWest<br />\
    <img src="styles/legend/Buurten_4_3.png" /> App_ZuidWest<br />\
    <img src="styles/legend/Buurten_4_4.png" /> <br />' });
var format_GebouwenOSM_5 = new ol.format.GeoJSON();
var features_GebouwenOSM_5 = format_GebouwenOSM_5.readFeatures(json_GebouwenOSM_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_GebouwenOSM_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_GebouwenOSM_5.addFeatures(features_GebouwenOSM_5);
var lyr_GebouwenOSM_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_GebouwenOSM_5,
maxResolution:5.600893230452393,
 
                style: style_GebouwenOSM_5,
                popuplayertitle: 'Gebouwen (OSM)',
                interactive: true,
    title: 'Gebouwen (OSM)<br />\
    <img src="styles/legend/GebouwenOSM_5_0.png" /> Gebouwen<br />' });
var format_Grondgebruik_6 = new ol.format.GeoJSON();
var features_Grondgebruik_6 = format_Grondgebruik_6.readFeatures(json_Grondgebruik_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Grondgebruik_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Grondgebruik_6.addFeatures(features_Grondgebruik_6);
var lyr_Grondgebruik_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Grondgebruik_6,
maxResolution:22.403572921809573,
 
                style: style_Grondgebruik_6,
                popuplayertitle: 'Grondgebruik',
                interactive: true,
    title: 'Grondgebruik<br />\
    <img src="styles/legend/Grondgebruik_6_0.png" /> Begraafplaats<br />\
    <img src="styles/legend/Grondgebruik_6_1.png" /> Boerenerf<br />\
    <img src="styles/legend/Grondgebruik_6_2.png" /> Boomgaard<br />\
    <img src="styles/legend/Grondgebruik_6_3.png" /> Bos<br />\
    <img src="styles/legend/Grondgebruik_6_4.png" /> Gras<br />\
    <img src="styles/legend/Grondgebruik_6_5.png" /> Grasland<br />\
    <img src="styles/legend/Grondgebruik_6_6.png" /> Landbouwgrond<br />\
    <img src="styles/legend/Grondgebruik_6_7.png" /> Militair terrein<br />\
    <img src="styles/legend/Grondgebruik_6_8.png" /> Park<br />\
    <img src="styles/legend/Grondgebruik_6_9.png" /> Struweel<br />\
    <img src="styles/legend/Grondgebruik_6_10.png" /> Volkstuinen<br />\
    <img src="styles/legend/Grondgebruik_6_11.png" /> Winkelgebied<br />\
    <img src="styles/legend/Grondgebruik_6_12.png" /> Woongebied<br />' });
var format_BeschermdenatuurOSM_7 = new ol.format.GeoJSON();
var features_BeschermdenatuurOSM_7 = format_BeschermdenatuurOSM_7.readFeatures(json_BeschermdenatuurOSM_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BeschermdenatuurOSM_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BeschermdenatuurOSM_7.addFeatures(features_BeschermdenatuurOSM_7);
var lyr_BeschermdenatuurOSM_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BeschermdenatuurOSM_7,
maxResolution:28.00446615226196,
 
                style: style_BeschermdenatuurOSM_7,
                popuplayertitle: 'Beschermde natuur (OSM)',
                interactive: true,
                title: '<img src="styles/legend/BeschermdenatuurOSM_7.png" /> Beschermde natuur (OSM)'
            });
var format_Natuurlijketerreinen_8 = new ol.format.GeoJSON();
var features_Natuurlijketerreinen_8 = format_Natuurlijketerreinen_8.readFeatures(json_Natuurlijketerreinen_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Natuurlijketerreinen_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Natuurlijketerreinen_8.addFeatures(features_Natuurlijketerreinen_8);
var lyr_Natuurlijketerreinen_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Natuurlijketerreinen_8,
maxResolution:22.403572921809573,
 
                style: style_Natuurlijketerreinen_8,
                popuplayertitle: 'Natuurlijke terreinen',
                interactive: true,
                title: '<img src="styles/legend/Natuurlijketerreinen_8.png" /> Natuurlijke terreinen'
            });
var format_Bomenennatuurlijkeobjecten_9 = new ol.format.GeoJSON();
var features_Bomenennatuurlijkeobjecten_9 = format_Bomenennatuurlijkeobjecten_9.readFeatures(json_Bomenennatuurlijkeobjecten_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Bomenennatuurlijkeobjecten_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Bomenennatuurlijkeobjecten_9.addFeatures(features_Bomenennatuurlijkeobjecten_9);
var lyr_Bomenennatuurlijkeobjecten_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Bomenennatuurlijkeobjecten_9, 
                style: style_Bomenennatuurlijkeobjecten_9,
                popuplayertitle: 'Bomen en natuurlijke objecten',
                interactive: true,
    title: 'Bomen en natuurlijke objecten<br />\
    <img src="styles/legend/Bomenennatuurlijkeobjecten_9_0.png" /> Boom<br />' });
var format_Waterennattenatuur_10 = new ol.format.GeoJSON();
var features_Waterennattenatuur_10 = format_Waterennattenatuur_10.readFeatures(json_Waterennattenatuur_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Waterennattenatuur_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Waterennattenatuur_10.addFeatures(features_Waterennattenatuur_10);
var lyr_Waterennattenatuur_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Waterennattenatuur_10,
maxResolution:22.403572921809573,
 
                style: style_Waterennattenatuur_10,
                popuplayertitle: 'Water en natte natuur',
                interactive: true,
    title: 'Water en natte natuur<br />\
    <img src="styles/legend/Waterennattenatuur_10_0.png" /> Rietland<br />\
    <img src="styles/legend/Waterennattenatuur_10_1.png" /> Water<br />' });
var format_Watergangen_11 = new ol.format.GeoJSON();
var features_Watergangen_11 = format_Watergangen_11.readFeatures(json_Watergangen_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Watergangen_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Watergangen_11.addFeatures(features_Watergangen_11);
var lyr_Watergangen_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Watergangen_11,
maxResolution:22.403572921809573,
 
                style: style_Watergangen_11,
                popuplayertitle: 'Watergangen',
                interactive: true,
    title: 'Watergangen<br />\
    <img src="styles/legend/Watergangen_11_0.png" /> Kanaal<br />\
    <img src="styles/legend/Watergangen_11_1.png" /> Rivier<br />' });
var format_Wegenfietsenwandelpaden_12 = new ol.format.GeoJSON();
var features_Wegenfietsenwandelpaden_12 = format_Wegenfietsenwandelpaden_12.readFeatures(json_Wegenfietsenwandelpaden_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Wegenfietsenwandelpaden_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Wegenfietsenwandelpaden_12.addFeatures(features_Wegenfietsenwandelpaden_12);
var lyr_Wegenfietsenwandelpaden_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Wegenfietsenwandelpaden_12,
maxResolution:22.403572921809573,
 
                style: style_Wegenfietsenwandelpaden_12,
                popuplayertitle: 'Wegen, fiets- en wandelpaden',
                interactive: true,
    title: 'Wegen, fiets- en wandelpaden<br />\
    <img src="styles/legend/Wegenfietsenwandelpaden_12_0.png" /> Busbaan<br />\
    <img src="styles/legend/Wegenfietsenwandelpaden_12_1.png" /> Fietspad<br />\
    <img src="styles/legend/Wegenfietsenwandelpaden_12_2.png" /> Gebiedsweg<br />\
    <img src="styles/legend/Wegenfietsenwandelpaden_12_3.png" /> Hoofdweg<br />\
    <img src="styles/legend/Wegenfietsenwandelpaden_12_4.png" /> Hoofdweg (link)<br />\
    <img src="styles/legend/Wegenfietsenwandelpaden_12_5.png" /> Landbouwpad<br />\
    <img src="styles/legend/Wegenfietsenwandelpaden_12_6.png" /> Landbouwpad (klasse 1)<br />\
    <img src="styles/legend/Wegenfietsenwandelpaden_12_7.png" /> Landbouwpad (klasse 2)<br />\
    <img src="styles/legend/Wegenfietsenwandelpaden_12_8.png" /> Landbouwpad (klasse 3)<br />\
    <img src="styles/legend/Wegenfietsenwandelpaden_12_9.png" /> Landbouwpad (klasse 5)<br />\
    <img src="styles/legend/Wegenfietsenwandelpaden_12_10.png" /> Overige openbare weg<br />\
    <img src="styles/legend/Wegenfietsenwandelpaden_12_11.png" /> Pad<br />\
    <img src="styles/legend/Wegenfietsenwandelpaden_12_12.png" /> Primaire weg<br />\
    <img src="styles/legend/Wegenfietsenwandelpaden_12_13.png" /> Secundaire weg<br />\
    <img src="styles/legend/Wegenfietsenwandelpaden_12_14.png" /> Toegangsweg<br />\
    <img src="styles/legend/Wegenfietsenwandelpaden_12_15.png" /> Trap<br />\
    <img src="styles/legend/Wegenfietsenwandelpaden_12_16.png" /> Voetgangersgebied<br />\
    <img src="styles/legend/Wegenfietsenwandelpaden_12_17.png" /> Voetpad<br />\
    <img src="styles/legend/Wegenfietsenwandelpaden_12_18.png" /> Woonstraat<br />' });
var format_Spoorwegen_13 = new ol.format.GeoJSON();
var features_Spoorwegen_13 = format_Spoorwegen_13.readFeatures(json_Spoorwegen_13, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Spoorwegen_13 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Spoorwegen_13.addFeatures(features_Spoorwegen_13);
var lyr_Spoorwegen_13 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Spoorwegen_13,
maxResolution:22.403572921809573,
 
                style: style_Spoorwegen_13,
                popuplayertitle: 'Spoorwegen',
                interactive: true,
    title: 'Spoorwegen<br />\
    <img src="styles/legend/Spoorwegen_13_0.png" /> Spoorweg<br />' });
var format_Verkeersvoorzieningenterreinen_14 = new ol.format.GeoJSON();
var features_Verkeersvoorzieningenterreinen_14 = format_Verkeersvoorzieningenterreinen_14.readFeatures(json_Verkeersvoorzieningenterreinen_14, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Verkeersvoorzieningenterreinen_14 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Verkeersvoorzieningenterreinen_14.addFeatures(features_Verkeersvoorzieningenterreinen_14);
var lyr_Verkeersvoorzieningenterreinen_14 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Verkeersvoorzieningenterreinen_14,
maxResolution:4.200669922839294,
 
                style: style_Verkeersvoorzieningenterreinen_14,
                popuplayertitle: 'Verkeersvoorzieningen – terreinen',
                interactive: true,
    title: 'Verkeersvoorzieningen – terreinen<br />\
    <img src="styles/legend/Verkeersvoorzieningenterreinen_14_0.png" /> Fietsparkeren<br />\
    <img src="styles/legend/Verkeersvoorzieningenterreinen_14_1.png" /> Jachthaven<br />\
    <img src="styles/legend/Verkeersvoorzieningenterreinen_14_2.png" /> Parkeerplaats<br />\
    <img src="styles/legend/Verkeersvoorzieningenterreinen_14_3.png" /> Steiger<br />' });
var format_Verkeersvoorzieningenpunten_15 = new ol.format.GeoJSON();
var features_Verkeersvoorzieningenpunten_15 = format_Verkeersvoorzieningenpunten_15.readFeatures(json_Verkeersvoorzieningenpunten_15, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Verkeersvoorzieningenpunten_15 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Verkeersvoorzieningenpunten_15.addFeatures(features_Verkeersvoorzieningenpunten_15);
var lyr_Verkeersvoorzieningenpunten_15 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Verkeersvoorzieningenpunten_15, 
                style: style_Verkeersvoorzieningenpunten_15,
                popuplayertitle: 'Verkeersvoorzieningen – punten',
                interactive: true,
    title: 'Verkeersvoorzieningen – punten<br />\
    <img src="styles/legend/Verkeersvoorzieningenpunten_15_0.png" /> Aansluiting<br />\
    <img src="styles/legend/Verkeersvoorzieningenpunten_15_1.png" /> Fietsparkeren<br />\
    <img src="styles/legend/Verkeersvoorzieningenpunten_15_2.png" /> Oversteekplaats<br />\
    <img src="styles/legend/Verkeersvoorzieningenpunten_15_3.png" /> Spoorwegovergang<br />\
    <img src="styles/legend/Verkeersvoorzieningenpunten_15_4.png" /> Trailerhelling<br />\
    <img src="styles/legend/Verkeersvoorzieningenpunten_15_5.png" /> Stopbord<br />\
    <img src="styles/legend/Verkeersvoorzieningenpunten_15_6.png" /> Straatlantaarn<br />\
    <img src="styles/legend/Verkeersvoorzieningenpunten_15_7.png" /> Keerplaats<br />' });
var format_OVenvervoerterreinen_16 = new ol.format.GeoJSON();
var features_OVenvervoerterreinen_16 = format_OVenvervoerterreinen_16.readFeatures(json_OVenvervoerterreinen_16, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_OVenvervoerterreinen_16 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_OVenvervoerterreinen_16.addFeatures(features_OVenvervoerterreinen_16);
var lyr_OVenvervoerterreinen_16 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_OVenvervoerterreinen_16,
maxResolution:8.401339845678589,
 
                style: style_OVenvervoerterreinen_16,
                popuplayertitle: 'OV en vervoer – terreinen',
                interactive: true,
                title: '<img src="styles/legend/OVenvervoerterreinen_16.png" /> OV en vervoer – terreinen'
            });
var format_OVhaltesenvervoerpunten_17 = new ol.format.GeoJSON();
var features_OVhaltesenvervoerpunten_17 = format_OVhaltesenvervoerpunten_17.readFeatures(json_OVhaltesenvervoerpunten_17, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_OVhaltesenvervoerpunten_17 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_OVhaltesenvervoerpunten_17.addFeatures(features_OVhaltesenvervoerpunten_17);
var lyr_OVhaltesenvervoerpunten_17 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_OVhaltesenvervoerpunten_17, 
                style: style_OVhaltesenvervoerpunten_17,
                popuplayertitle: 'OV-haltes en vervoer – punten',
                interactive: true,
    title: 'OV-haltes en vervoer – punten<br />\
    <img src="styles/legend/OVhaltesenvervoerpunten_17_0.png" /> Bushalte<br />\
    <img src="styles/legend/OVhaltesenvervoerpunten_17_1.png" /> Treinstation<br />' });
var format_Plaatsgebieden_18 = new ol.format.GeoJSON();
var features_Plaatsgebieden_18 = format_Plaatsgebieden_18.readFeatures(json_Plaatsgebieden_18, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Plaatsgebieden_18 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Plaatsgebieden_18.addFeatures(features_Plaatsgebieden_18);
var lyr_Plaatsgebieden_18 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Plaatsgebieden_18,
maxResolution:22.403572921809573,
 
                style: style_Plaatsgebieden_18,
                popuplayertitle: 'Plaatsgebieden',
                interactive: true,
                title: '<img src="styles/legend/Plaatsgebieden_18.png" /> Plaatsgebieden'
            });
var format_Plaatsnamen_19 = new ol.format.GeoJSON();
var features_Plaatsnamen_19 = format_Plaatsnamen_19.readFeatures(json_Plaatsnamen_19, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Plaatsnamen_19 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Plaatsnamen_19.addFeatures(features_Plaatsnamen_19);
var lyr_Plaatsnamen_19 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Plaatsnamen_19, 
                style: style_Plaatsnamen_19,
                popuplayertitle: 'Plaatsnamen',
                interactive: true,
    title: 'Plaatsnamen<br />\
    <img src="styles/legend/Plaatsnamen_19_0.png" /> Gehucht<br />\
    <img src="styles/legend/Plaatsnamen_19_1.png" /> Kern<br />' });
var format_Gebedshuizenterreinen_20 = new ol.format.GeoJSON();
var features_Gebedshuizenterreinen_20 = format_Gebedshuizenterreinen_20.readFeatures(json_Gebedshuizenterreinen_20, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Gebedshuizenterreinen_20 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Gebedshuizenterreinen_20.addFeatures(features_Gebedshuizenterreinen_20);
var lyr_Gebedshuizenterreinen_20 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Gebedshuizenterreinen_20,
maxResolution:7.00111653806549,
 
                style: style_Gebedshuizenterreinen_20,
                popuplayertitle: 'Gebedshuizen – terreinen',
                interactive: true,
    title: 'Gebedshuizen – terreinen<br />\
    <img src="styles/legend/Gebedshuizenterreinen_20_0.png" /> Christelijk<br />\
    <img src="styles/legend/Gebedshuizenterreinen_20_1.png" /> Protestants<br />' });
var format_Gebedshuizenpunten_21 = new ol.format.GeoJSON();
var features_Gebedshuizenpunten_21 = format_Gebedshuizenpunten_21.readFeatures(json_Gebedshuizenpunten_21, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Gebedshuizenpunten_21 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Gebedshuizenpunten_21.addFeatures(features_Gebedshuizenpunten_21);
var lyr_Gebedshuizenpunten_21 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Gebedshuizenpunten_21, 
                style: style_Gebedshuizenpunten_21,
                popuplayertitle: 'Gebedshuizen – punten',
                interactive: true,
    title: 'Gebedshuizen – punten<br />\
    <img src="styles/legend/Gebedshuizenpunten_21_0.png" /> Joods<br />' });
var format_Voorzieningenterreinen_22 = new ol.format.GeoJSON();
var features_Voorzieningenterreinen_22 = format_Voorzieningenterreinen_22.readFeatures(json_Voorzieningenterreinen_22, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Voorzieningenterreinen_22 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Voorzieningenterreinen_22.addFeatures(features_Voorzieningenterreinen_22);
var lyr_Voorzieningenterreinen_22 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Voorzieningenterreinen_22,
maxResolution:7.00111653806549,
 
                style: style_Voorzieningenterreinen_22,
                popuplayertitle: 'Voorzieningen – terreinen',
                interactive: true,
    title: 'Voorzieningen – terreinen<br />\
    <img src="styles/legend/Voorzieningenterreinen_22_0.png" /> Erfgoed en toerisme | Kasteel / borg<br />\
    <img src="styles/legend/Voorzieningenterreinen_22_1.png" /> Erfgoed en toerisme | Toren<br />\
    <img src="styles/legend/Voorzieningenterreinen_22_2.png" /> Onderwijs | School<br />\
    <img src="styles/legend/Voorzieningenterreinen_22_3.png" /> Ontmoeting en cultuur | Dorpshuis / ontmoetingsplek<br />\
    <img src="styles/legend/Voorzieningenterreinen_22_4.png" /> Openbare ruimte | Begraafplaats<br />\
    <img src="styles/legend/Voorzieningenterreinen_22_5.png" /> Openbare ruimte | Schuilplek<br />\
    <img src="styles/legend/Voorzieningenterreinen_22_6.png" /> Sport en recreatie | Park<br />\
    <img src="styles/legend/Voorzieningenterreinen_22_7.png" /> Sport en recreatie | Speeltuin<br />\
    <img src="styles/legend/Voorzieningenterreinen_22_8.png" /> Sport en recreatie | Sportcentrum<br />\
    <img src="styles/legend/Voorzieningenterreinen_22_9.png" /> Sport en recreatie | Sportveld<br />' });
var format_Voorzieningenpunten_23 = new ol.format.GeoJSON();
var features_Voorzieningenpunten_23 = format_Voorzieningenpunten_23.readFeatures(json_Voorzieningenpunten_23, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Voorzieningenpunten_23 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Voorzieningenpunten_23.addFeatures(features_Voorzieningenpunten_23);
var lyr_Voorzieningenpunten_23 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Voorzieningenpunten_23, 
                style: style_Voorzieningenpunten_23,
                popuplayertitle: 'Voorzieningen – punten',
                interactive: true,
    title: 'Voorzieningen – punten<br />\
    <img src="styles/legend/Voorzieningenpunten_23_0.png" /> Erfgoed en toerisme | Kunstwerk<br />\
    <img src="styles/legend/Voorzieningenpunten_23_1.png" /> Dienstverlening | Geldautomaat<br />\
    <img src="styles/legend/Voorzieningenpunten_23_2.png" /> Winkels | Bakker<br />\
    <img src="styles/legend/Voorzieningenpunten_23_3.png" /> Dienstverlening | Bank<br />\
    <img src="styles/legend/Voorzieningenpunten_23_4.png" /> Horeca | Bar<br />\
    <img src="styles/legend/Voorzieningenpunten_23_5.png" /> Dienstverlening | Schoonheidssalon<br />\
    <img src="styles/legend/Voorzieningenpunten_23_6.png" /> Openbare ruimte | Bankje<br />\
    <img src="styles/legend/Voorzieningenpunten_23_7.png" /> Winkels | Drankenwinkel<br />\
    <img src="styles/legend/Voorzieningenpunten_23_8.png" /> Dienstverlening | Fietsverhuur<br />\
    <img src="styles/legend/Voorzieningenpunten_23_9.png" /> Winkels | Fietsenwinkel<br />\
    <img src="styles/legend/Voorzieningenpunten_23_10.png" /> Winkels | Boekhandel<br />\
    <img src="styles/legend/Voorzieningenpunten_23_11.png" /> Winkels | Slager<br />\
    <img src="styles/legend/Voorzieningenpunten_23_12.png" /> Horeca | Café<br />\
    <img src="styles/legend/Voorzieningenpunten_23_13.png" /> Erfgoed en toerisme | Camping<br />\
    <img src="styles/legend/Voorzieningenpunten_23_14.png" /> Zorg | Drogisterij<br />\
    <img src="styles/legend/Voorzieningenpunten_23_15.png" /> Winkels | Kledingwinkel<br />\
    <img src="styles/legend/Voorzieningenpunten_23_16.png" /> Openbare ruimte | Zendmast<br />\
    <img src="styles/legend/Voorzieningenpunten_23_17.png" /> Ontmoeting en cultuur | Dorpshuis / ontmoetingsplek<br />\
    <img src="styles/legend/Voorzieningenpunten_23_18.png" /> Zorg | Tandarts<br />\
    <img src="styles/legend/Voorzieningenpunten_23_19.png" /> Winkels | Warenhuis<br />\
    <img src="styles/legend/Voorzieningenpunten_23_20.png" /> Winkels | Bouwmarkt<br />\
    <img src="styles/legend/Voorzieningenpunten_23_21.png" /> Horeca | Snackbar / fastfood<br />\
    <img src="styles/legend/Voorzieningenpunten_23_22.png" /> Veiligheid | Brandweer<br />\
    <img src="styles/legend/Voorzieningenpunten_23_23.png" /> Sport en recreatie | Fitnesscentrum<br />\
    <img src="styles/legend/Voorzieningenpunten_23_24.png" /> Winkels | Bloemist<br />\
    <img src="styles/legend/Voorzieningenpunten_23_25.png" /> Winkels | Cadeauwinkel<br />\
    <img src="styles/legend/Voorzieningenpunten_23_26.png" /> Dienstverlening | Kapper<br />\
    <img src="styles/legend/Voorzieningenpunten_23_27.png" /> Erfgoed en toerisme | Hotel<br />\
    <img src="styles/legend/Voorzieningenpunten_23_28.png" /> Winkels | Juwelier<br />\
    <img src="styles/legend/Voorzieningenpunten_23_29.png" /> Onderwijs | Kinderopvang<br />\
    <img src="styles/legend/Voorzieningenpunten_23_30.png" /> Ontmoeting en cultuur | Bibliotheek<br />\
    <img src="styles/legend/Voorzieningenpunten_23_31.png" /> Ontmoeting en cultuur | Markt<br />\
    <img src="styles/legend/Voorzieningenpunten_23_32.png" /> Winkels | Telefoonwinkel<br />\
    <img src="styles/legend/Voorzieningenpunten_23_33.png" /> Erfgoed en toerisme | Museum<br />\
    <img src="styles/legend/Voorzieningenpunten_23_34.png" /> Winkels | Kiosk / lectuur<br />\
    <img src="styles/legend/Voorzieningenpunten_23_35.png" /> Zorg | Verpleeghuis<br />\
    <img src="styles/legend/Voorzieningenpunten_23_36.png" /> Zorg | Opticien<br />\
    <img src="styles/legend/Voorzieningenpunten_23_37.png" /> Zorg | Apotheek<br />\
    <img src="styles/legend/Voorzieningenpunten_23_38.png" /> Sport en recreatie | Speeltuin<br />\
    <img src="styles/legend/Voorzieningenpunten_23_39.png" /> Veiligheid | Politie<br />\
    <img src="styles/legend/Voorzieningenpunten_23_40.png" /> Dienstverlening | Brievenbus<br />\
    <img src="styles/legend/Voorzieningenpunten_23_41.png" /> Dienstverlening | Postkantoor<br />\
    <img src="styles/legend/Voorzieningenpunten_23_42.png" /> Horeca | Kroeg<br />\
    <img src="styles/legend/Voorzieningenpunten_23_43.png" /> Openbare ruimte | Recyclingpunt<br />\
    <img src="styles/legend/Voorzieningenpunten_23_44.png" /> Openbare ruimte | Glasbak<br />\
    <img src="styles/legend/Voorzieningenpunten_23_45.png" /> Horeca | Restaurant<br />\
    <img src="styles/legend/Voorzieningenpunten_23_46.png" /> Onderwijs | School<br />\
    <img src="styles/legend/Voorzieningenpunten_23_47.png" /> Openbare ruimte | Schuilplek<br />\
    <img src="styles/legend/Voorzieningenpunten_23_48.png" /> Winkels | Schoenenwinkel<br />\
    <img src="styles/legend/Voorzieningenpunten_23_49.png" /> Winkels | Sportwinkel<br />\
    <img src="styles/legend/Voorzieningenpunten_23_50.png" /> Winkels | Supermarkt<br />\
    <img src="styles/legend/Voorzieningenpunten_23_51.png" /> Openbare ruimte | Openbaar toilet<br />\
    <img src="styles/legend/Voorzieningenpunten_23_52.png" /> Erfgoed en toerisme | Toeristische informatie<br />\
    <img src="styles/legend/Voorzieningenpunten_23_53.png" /> Ontmoeting en cultuur | Gemeentehuis<br />\
    <img src="styles/legend/Voorzieningenpunten_23_54.png" /> Winkels | Speelgoedwinkel<br />\
    <img src="styles/legend/Voorzieningenpunten_23_55.png" /> Openbare ruimte | Automaat<br />\
    <img src="styles/legend/Voorzieningenpunten_23_56.png" /> Erfgoed en toerisme | Uitzichtpunt<br />\
    <img src="styles/legend/Voorzieningenpunten_23_57.png" /> Openbare ruimte | Afvalbak<br />\
    <img src="styles/legend/Voorzieningenpunten_23_58.png" /> Sport en recreatie | Dierentuin<br />' });
var format_OVlijnen_24 = new ol.format.GeoJSON();
var features_OVlijnen_24 = format_OVlijnen_24.readFeatures(json_OVlijnen_24, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_OVlijnen_24 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_OVlijnen_24.addFeatures(features_OVlijnen_24);
var lyr_OVlijnen_24 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_OVlijnen_24, 
                style: style_OVlijnen_24,
                popuplayertitle: 'OV-lijnen',
                interactive: true,
                title: '<img src="styles/legend/OVlijnen_24.png" /> OV-lijnen'
            });
var format_Adressen_25 = new ol.format.GeoJSON();
var features_Adressen_25 = format_Adressen_25.readFeatures(json_Adressen_25, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Adressen_25 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Adressen_25.addFeatures(features_Adressen_25);
var lyr_Adressen_25 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Adressen_25, 
                style: style_Adressen_25,
                popuplayertitle: 'Adressen',
                interactive: true,
    title: 'Adressen<br />\
    <img src="styles/legend/Adressen_25_0.png" /> App_Centrum<br />\
    <img src="styles/legend/Adressen_25_1.png" /> App_Noord<br />\
    <img src="styles/legend/Adressen_25_2.png" /> App_NoordWest<br />\
    <img src="styles/legend/Adressen_25_3.png" /> App_ZuidWest<br />\
    <img src="styles/legend/Adressen_25_4.png" /> <br />' });
var group_Bebouwingengrenzen = new ol.layer.Group({
                                layers: [lyr_GebouwenOSM_5,],
                                fold: 'close',
                                title: 'Bebouwing en grenzen'});
var group_Groenenlandschap = new ol.layer.Group({
                                layers: [lyr_Grondgebruik_6,lyr_BeschermdenatuurOSM_7,lyr_Natuurlijketerreinen_8,lyr_Bomenennatuurlijkeobjecten_9,],
                                fold: 'close',
                                title: 'Groen en landschap'});
var group_Water = new ol.layer.Group({
                                layers: [lyr_Waterennattenatuur_10,lyr_Watergangen_11,],
                                fold: 'close',
                                title: 'Water'});
var group_Mobiliteit = new ol.layer.Group({
                                layers: [lyr_Wegenfietsenwandelpaden_12,lyr_Spoorwegen_13,lyr_Verkeersvoorzieningenterreinen_14,lyr_Verkeersvoorzieningenpunten_15,lyr_OVenvervoerterreinen_16,lyr_OVhaltesenvervoerpunten_17,],
                                fold: 'close',
                                title: 'Mobiliteit'});
var group_Identiteitenerfgoed = new ol.layer.Group({
                                layers: [lyr_Plaatsgebieden_18,lyr_Plaatsnamen_19,lyr_Gebedshuizenterreinen_20,lyr_Gebedshuizenpunten_21,],
                                fold: 'close',
                                title: 'Identiteit en erfgoed'});
var group_Voorzieningen = new ol.layer.Group({
                                layers: [lyr_Voorzieningenterreinen_22,lyr_Voorzieningenpunten_23,],
                                fold: 'close',
                                title: 'Voorzieningen'});

lyr_PDOKLuchtfoto_0.setVisible(false);lyr_PDOKKleur_1.setVisible(false);lyr_PDOKGrijs_2.setVisible(true);lyr_Wijken_3.setVisible(true);lyr_Buurten_4.setVisible(true);lyr_GebouwenOSM_5.setVisible(true);lyr_Grondgebruik_6.setVisible(true);lyr_BeschermdenatuurOSM_7.setVisible(true);lyr_Natuurlijketerreinen_8.setVisible(true);lyr_Bomenennatuurlijkeobjecten_9.setVisible(true);lyr_Waterennattenatuur_10.setVisible(true);lyr_Watergangen_11.setVisible(true);lyr_Wegenfietsenwandelpaden_12.setVisible(true);lyr_Spoorwegen_13.setVisible(true);lyr_Verkeersvoorzieningenterreinen_14.setVisible(true);lyr_Verkeersvoorzieningenpunten_15.setVisible(true);lyr_OVenvervoerterreinen_16.setVisible(true);lyr_OVhaltesenvervoerpunten_17.setVisible(true);lyr_Plaatsgebieden_18.setVisible(false);lyr_Plaatsnamen_19.setVisible(true);lyr_Gebedshuizenterreinen_20.setVisible(true);lyr_Gebedshuizenpunten_21.setVisible(true);lyr_Voorzieningenterreinen_22.setVisible(true);lyr_Voorzieningenpunten_23.setVisible(true);lyr_OVlijnen_24.setVisible(true);lyr_Adressen_25.setVisible(true);
var layersList = [lyr_PDOKLuchtfoto_0,lyr_PDOKKleur_1,lyr_PDOKGrijs_2,lyr_Wijken_3,lyr_Buurten_4,group_Bebouwingengrenzen,group_Groenenlandschap,group_Water,group_Mobiliteit,group_Identiteitenerfgoed,group_Voorzieningen,lyr_OVlijnen_24,lyr_Adressen_25];
lyr_Wijken_3.set('fieldAliases', {'wijknaam': 'Wijk', 'gemeentenaam': 'Gemeente', 'aantal_inwoners': 'Inwoners', 'percentage_personen_0_tot_15_jaar': '0–14 jaar (%)', 'percentage_personen_65_jaar_en_ouder': '65+ (%)', 'aantal_huishoudens': 'Huishoudens', 'woningvoorraad': 'Woningen', 'gemiddelde_woningwaarde': 'Gemiddelde woningwaarde', 'percentage_koopwoningen': 'Koopwoningen (%)', 'percentage_huurwoningen': 'Huurwoningen (%)', 'oppervlakte_totaal_in_ha': 'Oppervlakte (ha)', 'jaar': 'Peiljaar', });
lyr_Buurten_4.set('fieldAliases', {'buurtnaam': 'Buurt', 'gemeentenaam': 'Gemeente', 'aantal_inwoners': 'Inwoners', 'percentage_personen_0_tot_15_jaar': '0–14 jaar (%)', 'percentage_personen_65_jaar_en_ouder': '65+ (%)', 'aantal_huishoudens': 'Huishoudens', 'woningvoorraad': 'Woningen', 'gemiddelde_woningwaarde': 'Gemiddelde woningwaarde', 'percentage_koopwoningen': 'Koopwoningen (%)', 'percentage_huurwoningen': 'Huurwoningen (%)', 'oppervlakte_totaal_in_ha': 'Oppervlakte (ha)', 'jaar': 'Peiljaar', 'Wijk_Visie': 'Wijkvisie', });
lyr_GebouwenOSM_5.set('fieldAliases', {'fclass': 'Type (bron)', 'name': 'Naam', 'type': 'Gebouwtype', 'objecttype_web': 'Type voorziening / object', });
lyr_Grondgebruik_6.set('fieldAliases', {'fclass': 'Type (bron)', 'name': 'Naam', 'objecttype_web': 'Type voorziening / object', });
lyr_BeschermdenatuurOSM_7.set('fieldAliases', {'fclass': 'Type (bron)', 'objecttype_web': 'Type voorziening / object', });
lyr_Natuurlijketerreinen_8.set('fieldAliases', {'fclass': 'Type (bron)', 'name': 'Naam', 'objecttype_web': 'Type voorziening / object', });
lyr_Bomenennatuurlijkeobjecten_9.set('fieldAliases', {'fclass': 'Type (bron)', 'name': 'Naam', 'objecttype_web': 'Type voorziening / object', });
lyr_Waterennattenatuur_10.set('fieldAliases', {'fclass': 'Type (bron)', 'name': 'Naam', 'objecttype_web': 'Type voorziening / object', });
lyr_Watergangen_11.set('fieldAliases', {'fclass': 'Type (bron)', 'name': 'Naam', 'objecttype_web': 'Type voorziening / object', });
lyr_Wegenfietsenwandelpaden_12.set('fieldAliases', {'fclass': 'Type (bron)', 'name': 'Naam', 'ref': 'Wegnummer', 'maxspeed': 'Maximumsnelheid', 'objecttype_web': 'Type voorziening / object', });
lyr_Spoorwegen_13.set('fieldAliases', {'fclass': 'Type (bron)', 'name': 'Naam', 'objecttype_web': 'Type voorziening / object', });
lyr_Verkeersvoorzieningenterreinen_14.set('fieldAliases', {'fclass': 'Type (bron)', 'name': 'Naam', 'objecttype_web': 'Type voorziening / object', });
lyr_Verkeersvoorzieningenpunten_15.set('fieldAliases', {'fclass': 'Type (bron)', 'name': 'Naam', 'objecttype_web': 'Type voorziening / object', });
lyr_OVenvervoerterreinen_16.set('fieldAliases', {'fclass': 'Type (bron)', 'name': 'Naam', 'objecttype_web': 'Type voorziening / object', });
lyr_OVhaltesenvervoerpunten_17.set('fieldAliases', {'fclass': 'Type (bron)', 'name': 'Naam', 'objecttype_web': 'Type voorziening / object', });
lyr_Plaatsgebieden_18.set('fieldAliases', {'fclass': 'Type (bron)', 'population': 'Inwoners', 'name': 'Naam', 'objecttype_web': 'Type voorziening / object', });
lyr_Plaatsnamen_19.set('fieldAliases', {'fclass': 'Type (bron)', 'population': 'Inwoners', 'name': 'Naam', 'objecttype_web': 'Type voorziening / object', });
lyr_Gebedshuizenterreinen_20.set('fieldAliases', {'fclass': 'Type (bron)', 'name': 'Naam', 'objecttype_web': 'Type voorziening / object', });
lyr_Gebedshuizenpunten_21.set('fieldAliases', {'fclass': 'Type (bron)', 'name': 'Naam', 'objecttype_web': 'Type voorziening / object', });
lyr_Voorzieningenterreinen_22.set('fieldAliases', {'fclass': 'Type (bron)', 'name': 'Naam', 'objecttype_web': 'Type voorziening / object', });
lyr_Voorzieningenpunten_23.set('fieldAliases', {'fclass': 'Type (bron)', 'name': 'Naam', 'objecttype_web': 'Type voorziening / object', });
lyr_OVlijnen_24.set('fieldAliases', {'Routenaam': 'Route', 'Vervoermiddel': 'Vervoermiddel', 'Lijnsoort': 'Lijnsoort', 'Lijnnummer': 'Lijnnummer', 'Vervoerder': 'Vervoerder', 'Van': 'Van', 'Naar': 'Naar', 'Frequentie_spits': 'Frequentie spits', 'Frequentie_dal': 'Frequentie dal', 'Frequentie_avond': 'Frequentie avond', 'Frequentie_zaterdag': 'Frequentie zaterdag', 'Frequentie_zondag': 'Frequentie zondag', 'Periode': 'Periode', });
lyr_Adressen_25.set('fieldAliases', {'adresseerbaar_object_type': 'Objecttype', 'huisletter': 'Huisletter', 'huisnummer': 'Huisnummer', 'openbare_ruimte_naam': 'Straat', 'postcode': 'Postcode', 'toevoeging': 'Toevoeging', 'woonplaats_naam': 'Woonplaats', 'Wijk_Visie': 'Wijkvisie', 'adres_web': 'Adres', });
lyr_Wijken_3.set('fieldImages', {'wijknaam': 'TextEdit', 'gemeentenaam': 'TextEdit', 'aantal_inwoners': 'TextEdit', 'percentage_personen_0_tot_15_jaar': 'TextEdit', 'percentage_personen_65_jaar_en_ouder': 'TextEdit', 'aantal_huishoudens': 'TextEdit', 'woningvoorraad': 'TextEdit', 'gemiddelde_woningwaarde': 'TextEdit', 'percentage_koopwoningen': 'TextEdit', 'percentage_huurwoningen': 'TextEdit', 'oppervlakte_totaal_in_ha': 'TextEdit', 'jaar': 'TextEdit', });
lyr_Buurten_4.set('fieldImages', {'buurtnaam': 'TextEdit', 'gemeentenaam': 'TextEdit', 'aantal_inwoners': 'TextEdit', 'percentage_personen_0_tot_15_jaar': 'TextEdit', 'percentage_personen_65_jaar_en_ouder': 'TextEdit', 'aantal_huishoudens': 'TextEdit', 'woningvoorraad': 'TextEdit', 'gemiddelde_woningwaarde': 'TextEdit', 'percentage_koopwoningen': 'TextEdit', 'percentage_huurwoningen': 'TextEdit', 'oppervlakte_totaal_in_ha': 'TextEdit', 'jaar': 'TextEdit', 'Wijk_Visie': 'TextEdit', });
lyr_GebouwenOSM_5.set('fieldImages', {'fclass': 'TextEdit', 'name': 'TextEdit', 'type': 'TextEdit', 'objecttype_web': 'TextEdit', });
lyr_Grondgebruik_6.set('fieldImages', {'fclass': 'TextEdit', 'name': 'TextEdit', 'objecttype_web': 'TextEdit', });
lyr_BeschermdenatuurOSM_7.set('fieldImages', {'fclass': 'TextEdit', 'objecttype_web': 'TextEdit', });
lyr_Natuurlijketerreinen_8.set('fieldImages', {'fclass': 'TextEdit', 'name': 'TextEdit', 'objecttype_web': 'TextEdit', });
lyr_Bomenennatuurlijkeobjecten_9.set('fieldImages', {'fclass': 'TextEdit', 'name': 'TextEdit', 'objecttype_web': 'TextEdit', });
lyr_Waterennattenatuur_10.set('fieldImages', {'fclass': 'TextEdit', 'name': 'TextEdit', 'objecttype_web': 'TextEdit', });
lyr_Watergangen_11.set('fieldImages', {'fclass': 'TextEdit', 'name': 'TextEdit', 'objecttype_web': 'TextEdit', });
lyr_Wegenfietsenwandelpaden_12.set('fieldImages', {'fclass': 'TextEdit', 'name': 'TextEdit', 'ref': 'TextEdit', 'maxspeed': 'TextEdit', 'objecttype_web': 'TextEdit', });
lyr_Spoorwegen_13.set('fieldImages', {'fclass': 'TextEdit', 'name': 'TextEdit', 'objecttype_web': 'TextEdit', });
lyr_Verkeersvoorzieningenterreinen_14.set('fieldImages', {'fclass': 'TextEdit', 'name': 'TextEdit', 'objecttype_web': 'TextEdit', });
lyr_Verkeersvoorzieningenpunten_15.set('fieldImages', {'fclass': 'TextEdit', 'name': 'TextEdit', 'objecttype_web': 'TextEdit', });
lyr_OVenvervoerterreinen_16.set('fieldImages', {'fclass': 'TextEdit', 'name': 'TextEdit', 'objecttype_web': 'TextEdit', });
lyr_OVhaltesenvervoerpunten_17.set('fieldImages', {'fclass': 'TextEdit', 'name': 'TextEdit', 'objecttype_web': 'TextEdit', });
lyr_Plaatsgebieden_18.set('fieldImages', {'fclass': 'TextEdit', 'population': 'TextEdit', 'name': 'TextEdit', 'objecttype_web': 'TextEdit', });
lyr_Plaatsnamen_19.set('fieldImages', {'fclass': 'TextEdit', 'population': 'TextEdit', 'name': 'TextEdit', 'objecttype_web': 'TextEdit', });
lyr_Gebedshuizenterreinen_20.set('fieldImages', {'fclass': 'TextEdit', 'name': 'TextEdit', 'objecttype_web': 'TextEdit', });
lyr_Gebedshuizenpunten_21.set('fieldImages', {'fclass': 'TextEdit', 'name': 'TextEdit', 'objecttype_web': 'TextEdit', });
lyr_Voorzieningenterreinen_22.set('fieldImages', {'fclass': 'TextEdit', 'name': 'TextEdit', 'objecttype_web': 'TextEdit', });
lyr_Voorzieningenpunten_23.set('fieldImages', {'fclass': 'TextEdit', 'name': 'TextEdit', 'objecttype_web': 'TextEdit', });
lyr_OVlijnen_24.set('fieldImages', {'Routenaam': 'TextEdit', 'Vervoermiddel': 'TextEdit', 'Lijnsoort': 'TextEdit', 'Lijnnummer': 'TextEdit', 'Vervoerder': 'TextEdit', 'Van': 'TextEdit', 'Naar': 'TextEdit', 'Frequentie_spits': 'TextEdit', 'Frequentie_dal': 'TextEdit', 'Frequentie_avond': 'TextEdit', 'Frequentie_zaterdag': 'TextEdit', 'Frequentie_zondag': 'TextEdit', 'Periode': 'TextEdit', });
lyr_Adressen_25.set('fieldImages', {'adresseerbaar_object_type': 'TextEdit', 'huisletter': 'TextEdit', 'huisnummer': 'TextEdit', 'openbare_ruimte_naam': 'TextEdit', 'postcode': 'TextEdit', 'toevoeging': 'TextEdit', 'woonplaats_naam': 'TextEdit', 'Wijk_Visie': 'TextEdit', 'adres_web': 'TextEdit', });
lyr_Wijken_3.set('fieldLabels', {'wijknaam': 'inline label - visible with data', 'gemeentenaam': 'inline label - visible with data', 'aantal_inwoners': 'inline label - visible with data', 'percentage_personen_0_tot_15_jaar': 'inline label - visible with data', 'percentage_personen_65_jaar_en_ouder': 'inline label - visible with data', 'aantal_huishoudens': 'inline label - visible with data', 'woningvoorraad': 'inline label - visible with data', 'gemiddelde_woningwaarde': 'inline label - visible with data', 'percentage_koopwoningen': 'inline label - visible with data', 'percentage_huurwoningen': 'inline label - visible with data', 'oppervlakte_totaal_in_ha': 'inline label - visible with data', 'jaar': 'inline label - visible with data', });
lyr_Buurten_4.set('fieldLabels', {'buurtnaam': 'inline label - visible with data', 'gemeentenaam': 'inline label - visible with data', 'aantal_inwoners': 'inline label - visible with data', 'percentage_personen_0_tot_15_jaar': 'inline label - visible with data', 'percentage_personen_65_jaar_en_ouder': 'inline label - visible with data', 'aantal_huishoudens': 'inline label - visible with data', 'woningvoorraad': 'inline label - visible with data', 'gemiddelde_woningwaarde': 'inline label - visible with data', 'percentage_koopwoningen': 'inline label - visible with data', 'percentage_huurwoningen': 'inline label - visible with data', 'oppervlakte_totaal_in_ha': 'inline label - visible with data', 'jaar': 'inline label - visible with data', 'Wijk_Visie': 'inline label - visible with data', });
lyr_GebouwenOSM_5.set('fieldLabels', {'fclass': 'hidden field', 'name': 'inline label - visible with data', 'type': 'inline label - visible with data', 'objecttype_web': 'inline label - visible with data', });
lyr_Grondgebruik_6.set('fieldLabels', {'fclass': 'hidden field', 'name': 'inline label - visible with data', 'objecttype_web': 'inline label - visible with data', });
lyr_BeschermdenatuurOSM_7.set('fieldLabels', {'fclass': 'hidden field', 'objecttype_web': 'inline label - visible with data', });
lyr_Natuurlijketerreinen_8.set('fieldLabels', {'fclass': 'hidden field', 'name': 'inline label - visible with data', 'objecttype_web': 'inline label - visible with data', });
lyr_Bomenennatuurlijkeobjecten_9.set('fieldLabels', {'fclass': 'hidden field', 'name': 'inline label - visible with data', 'objecttype_web': 'inline label - visible with data', });
lyr_Waterennattenatuur_10.set('fieldLabels', {'fclass': 'hidden field', 'name': 'inline label - visible with data', 'objecttype_web': 'inline label - visible with data', });
lyr_Watergangen_11.set('fieldLabels', {'fclass': 'hidden field', 'name': 'inline label - visible with data', 'objecttype_web': 'inline label - visible with data', });
lyr_Wegenfietsenwandelpaden_12.set('fieldLabels', {'fclass': 'hidden field', 'name': 'inline label - visible with data', 'ref': 'inline label - visible with data', 'maxspeed': 'inline label - visible with data', 'objecttype_web': 'inline label - visible with data', });
lyr_Spoorwegen_13.set('fieldLabels', {'fclass': 'hidden field', 'name': 'inline label - visible with data', 'objecttype_web': 'inline label - visible with data', });
lyr_Verkeersvoorzieningenterreinen_14.set('fieldLabels', {'fclass': 'hidden field', 'name': 'inline label - visible with data', 'objecttype_web': 'inline label - visible with data', });
lyr_Verkeersvoorzieningenpunten_15.set('fieldLabels', {'fclass': 'hidden field', 'name': 'inline label - visible with data', 'objecttype_web': 'inline label - visible with data', });
lyr_OVenvervoerterreinen_16.set('fieldLabels', {'fclass': 'hidden field', 'name': 'inline label - visible with data', 'objecttype_web': 'inline label - visible with data', });
lyr_OVhaltesenvervoerpunten_17.set('fieldLabels', {'fclass': 'hidden field', 'name': 'inline label - visible with data', 'objecttype_web': 'inline label - visible with data', });
lyr_Plaatsgebieden_18.set('fieldLabels', {'fclass': 'hidden field', 'population': 'inline label - visible with data', 'name': 'inline label - visible with data', 'objecttype_web': 'inline label - visible with data', });
lyr_Plaatsnamen_19.set('fieldLabels', {'fclass': 'hidden field', 'population': 'inline label - visible with data', 'name': 'inline label - visible with data', 'objecttype_web': 'inline label - visible with data', });
lyr_Gebedshuizenterreinen_20.set('fieldLabels', {'fclass': 'hidden field', 'name': 'inline label - visible with data', 'objecttype_web': 'inline label - visible with data', });
lyr_Gebedshuizenpunten_21.set('fieldLabels', {'fclass': 'hidden field', 'name': 'inline label - visible with data', 'objecttype_web': 'inline label - visible with data', });
lyr_Voorzieningenterreinen_22.set('fieldLabels', {'fclass': 'hidden field', 'name': 'inline label - visible with data', 'objecttype_web': 'inline label - visible with data', });
lyr_Voorzieningenpunten_23.set('fieldLabels', {'fclass': 'hidden field', 'name': 'inline label - visible with data', 'objecttype_web': 'inline label - visible with data', });
lyr_OVlijnen_24.set('fieldLabels', {'Routenaam': 'inline label - visible with data', 'Vervoermiddel': 'inline label - visible with data', 'Lijnsoort': 'inline label - visible with data', 'Lijnnummer': 'inline label - visible with data', 'Vervoerder': 'inline label - visible with data', 'Van': 'inline label - visible with data', 'Naar': 'inline label - visible with data', 'Frequentie_spits': 'inline label - visible with data', 'Frequentie_dal': 'inline label - visible with data', 'Frequentie_avond': 'inline label - visible with data', 'Frequentie_zaterdag': 'inline label - visible with data', 'Frequentie_zondag': 'inline label - visible with data', 'Periode': 'inline label - visible with data', });
lyr_Adressen_25.set('fieldLabels', {'adresseerbaar_object_type': 'inline label - visible with data', 'huisletter': 'inline label - visible with data', 'huisnummer': 'inline label - visible with data', 'openbare_ruimte_naam': 'inline label - visible with data', 'postcode': 'inline label - visible with data', 'toevoeging': 'inline label - visible with data', 'woonplaats_naam': 'inline label - visible with data', 'Wijk_Visie': 'inline label - visible with data', 'adres_web': 'inline label - visible with data', });
lyr_Adressen_25.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});
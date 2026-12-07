var size = 0;
var placement = 'point';
function categories_Wegenfietsenwandelpaden_12(feature, value, size, resolution, labelText,
                       labelFont, labelFill, bufferColor, bufferWidth,
                       placement, textAlign, offsetX, offsetY, overflow, repeat) {
    var valueStr = (value !== null && value !== undefined) ? value.toString() : 'default';
    switch(valueStr) {
        case 'busway':
            return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(121,101,171,1.0)', lineDash: null, lineCap: 'round', lineJoin: 'round', width: 1.5959999999999999}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case 'cycleway':
            return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(41,157,134,1.0)', lineDash: null, lineCap: 'round', lineJoin: 'round', width: 1.8239999999999998}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case 'tertiary':
            return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(180,162,138,1.0)', lineDash: null, lineCap: 'round', lineJoin: 'round', width: 1.634}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case 'trunk':
            return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(197,130,50,1.0)', lineDash: null, lineCap: 'round', lineJoin: 'round', width: 3.04}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case 'trunk_link':
            return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(197,130,50,1.0)', lineDash: null, lineCap: 'round', lineJoin: 'round', width: 3.04}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case 'track':
            return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(174,155,115,1.0)', lineDash: [3.8,1.9], lineCap: 'round', lineJoin: 'round', width: 0.95}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case 'track_grade1':
            return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(174,155,115,1.0)', lineDash: null, lineCap: 'round', lineJoin: 'round', width: 0.95}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case 'track_grade2':
            return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(174,155,115,1.0)', lineDash: null, lineCap: 'round', lineJoin: 'round', width: 0.95}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case 'track_grade3':
            return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(174,155,115,1.0)', lineDash: null, lineCap: 'round', lineJoin: 'round', width: 0.95}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case 'track_grade5':
            return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(174,155,115,1.0)', lineDash: null, lineCap: 'round', lineJoin: 'round', width: 0.95}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case 'unclassified':
            return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(153,153,153,1.0)', lineDash: null, lineCap: 'round', lineJoin: 'round', width: 1.064}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case 'path':
            return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(139,109,82,1.0)', lineDash: [4.56,2.28], lineCap: 'round', lineJoin: 'round', width: 1.14}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case 'primary':
            return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(204,142,53,1.0)', lineDash: null, lineCap: 'round', lineJoin: 'round', width: 2.4699999999999998}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case 'secondary':
            return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(222,169,78,1.0)', lineDash: null, lineCap: 'round', lineJoin: 'round', width: 2.09}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case 'service':
            return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(183,183,183,1.0)', lineDash: null, lineCap: 'round', lineJoin: 'round', width: 0.6839999999999999}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case 'steps':
            return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(139,109,82,1.0)', lineDash: [4.56,2.28], lineCap: 'round', lineJoin: 'round', width: 1.14}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case 'pedestrian':
            return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(139,109,82,1.0)', lineDash: null, lineCap: 'round', lineJoin: 'round', width: 1.444}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case 'footway':
            return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(139,109,82,1.0)', lineDash: [5.319999999999999,2.6599999999999997], lineCap: 'round', lineJoin: 'round', width: 1.3299999999999998}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case 'residential':
            return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(136,136,136,1.0)', lineDash: null, lineCap: 'round', lineJoin: 'round', width: 1.14}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;
    }};

var style_Wegenfietsenwandelpaden_12 = function(feature, resolution){
    var context = {
        feature: feature,
        variables: {}
    };
    
    var labelText = ""; 
    var value = feature.get("fclass");
    var labelFont = "10px, sans-serif";
    var labelFill = "#000000";
    var bufferColor = "";
    var bufferWidth = 0;
    var textAlign = 'left';
    var offsetX = 8;
    var offsetY = 3;
    var overflow = false;
    var repeat = 0;
    var placement = 'line';
    if ("" !== null) {
        labelText = String("");
    }
    
    var style = categories_Wegenfietsenwandelpaden_12(feature, value, size, resolution, labelText,
                          labelFont, labelFill, bufferColor,
                          bufferWidth, placement, textAlign, offsetX, offsetY, overflow, repeat);

    return style;
};

var size = 0;
var placement = 'point';
function categories_Grondgebruik_6(feature, value, size, resolution, labelText,
                       labelFont, labelFill, bufferColor, bufferWidth,
                       placement, textAlign, offsetX, offsetY, overflow, repeat) {
    var valueStr = (value !== null && value !== undefined) ? value.toString() : 'default';
    switch(valueStr) {
        case 'cemetery':
            return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(119,119,119,1.0)', lineDash: null, lineCap: 'butt', lineJoin: 'miter', width: 0.45599999999999996}),fill: new ol.style.Fill({color: 'rgba(147,165,141,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case 'farmyard':
            return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(119,119,119,1.0)', lineDash: null, lineCap: 'butt', lineJoin: 'miter', width: 0.45599999999999996}),fill: new ol.style.Fill({color: 'rgba(225,201,169,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case 'orchard':
            return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(119,119,119,1.0)', lineDash: null, lineCap: 'butt', lineJoin: 'miter', width: 0.45599999999999996}),fill: new ol.style.Fill({color: 'rgba(179,189,124,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case 'forest':
            return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(119,119,119,1.0)', lineDash: null, lineCap: 'butt', lineJoin: 'miter', width: 0.45599999999999996}),fill: new ol.style.Fill({color: 'rgba(106,153,93,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case 'grass':
            return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(119,119,119,1.0)', lineDash: null, lineCap: 'butt', lineJoin: 'miter', width: 0.45599999999999996}),fill: new ol.style.Fill({color: 'rgba(200,220,173,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case 'meadow':
            return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(119,119,119,1.0)', lineDash: null, lineCap: 'butt', lineJoin: 'miter', width: 0.45599999999999996}),fill: new ol.style.Fill({color: 'rgba(178,202,136,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case 'farmland':
            return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(119,119,119,1.0)', lineDash: null, lineCap: 'butt', lineJoin: 'miter', width: 0.45599999999999996}),fill: new ol.style.Fill({color: 'rgba(229,216,171,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case 'military':
            return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(119,119,119,1.0)', lineDash: null, lineCap: 'butt', lineJoin: 'miter', width: 0.45599999999999996}),fill: new ol.style.Fill({color: 'rgba(185,168,157,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case 'park':
            return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(119,119,119,1.0)', lineDash: null, lineCap: 'butt', lineJoin: 'miter', width: 0.45599999999999996}),fill: new ol.style.Fill({color: 'rgba(142,193,123,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case 'scrub':
            return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(119,119,119,1.0)', lineDash: null, lineCap: 'butt', lineJoin: 'miter', width: 0.45599999999999996}),fill: new ol.style.Fill({color: 'rgba(148,171,130,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case 'allotments':
            return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(119,119,119,1.0)', lineDash: null, lineCap: 'butt', lineJoin: 'miter', width: 0.45599999999999996}),fill: new ol.style.Fill({color: 'rgba(163,186,105,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case 'retail':
            return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(119,119,119,1.0)', lineDash: null, lineCap: 'butt', lineJoin: 'miter', width: 0.45599999999999996}),fill: new ol.style.Fill({color: 'rgba(230,191,157,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case 'residential':
            return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(119,119,119,1.0)', lineDash: null, lineCap: 'butt', lineJoin: 'miter', width: 0.45599999999999996}),fill: new ol.style.Fill({color: 'rgba(227,215,201,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;
    }};

var style_Grondgebruik_6 = function(feature, resolution){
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
    var placement = 'point';
    if ("" !== null) {
        labelText = String("");
    }
    
    var style = categories_Grondgebruik_6(feature, value, size, resolution, labelText,
                          labelFont, labelFill, bufferColor,
                          bufferWidth, placement, textAlign, offsetX, offsetY, overflow, repeat);

    return style;
};

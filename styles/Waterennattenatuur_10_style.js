var size = 0;
var placement = 'point';
function categories_Waterennattenatuur_10(feature, value, size, resolution, labelText,
                       labelFont, labelFill, bufferColor, bufferWidth,
                       placement, textAlign, offsetX, offsetY, overflow, repeat) {
    var valueStr = (value !== null && value !== undefined) ? value.toString() : 'default';
    switch(valueStr) {
        case 'wetland_reedbed':
            return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(119,119,119,1.0)', lineDash: null, lineCap: 'butt', lineJoin: 'miter', width: 0.45599999999999996}),fill: new ol.style.Fill({color: 'rgba(145,193,187,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case 'water':
            return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(119,119,119,1.0)', lineDash: null, lineCap: 'butt', lineJoin: 'miter', width: 0.45599999999999996}),fill: new ol.style.Fill({color: 'rgba(74,192,224,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;
    }};

var style_Waterennattenatuur_10 = function(feature, resolution){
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
    
    var style = categories_Waterennattenatuur_10(feature, value, size, resolution, labelText,
                          labelFont, labelFill, bufferColor,
                          bufferWidth, placement, textAlign, offsetX, offsetY, overflow, repeat);

    return style;
};

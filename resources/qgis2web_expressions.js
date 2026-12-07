// Aggregates

// Color

// Conditionals

// Conversions

// Custom

// Date and Time

// Fields and Values

// Fuzzy Matching

// General

// Geometry
function fnc_azimuth(values, context) {
    return false;
};

function fnc_project(values, context) {
    return false;
};

// Math
function fnc_abs(values, context) {
    return Math.abs(values[0]);
};

function fnc_degrees(values, context) {
    return values[0] * (180/Math.PI);
};

function fnc_radians(values, context) {
    return values[0] * (Math.PI/180);
};

function fnc_sqrt(values, context) {
    return Math.sqrt(values[0]);
};

function fnc_cos(values, context) {
    return Math.cos(values[0]);
};

function fnc_sin(values, context) {
    return Math.sin(values[0]);
};

function fnc_tan(values, context) {
    return Math.tan(values[0]);
};

function fnc_asin(values, context) {
    return Math.asin(values[0]);
};

function fnc_acos(values, context) {
    return Math.acos(values[0]);
};

function fnc_atan(values, context) {
    return Math.atan(values[0]);
};

function fnc_atan2(values, context) {
    return Math.atan2(values[0]);
};

function fnc_exp(values, context) {
    return Math.exp(values[0]);
};

function fnc_ln(values, context) {
    return Math.log(values[0]);
};

function fnc_log10(values, context) {
    return Math.LN10(values[0]);
};

function fnc_log(values, context) {
    return Math.log(values[0]) / Math.log(values[1]);
};

function fnc_round(values, context) {
    return Math.round(values[0]);
};

function fnc_rand(values, context) {
    return Math.floor(Math.random()*(values[1]-values[0]+1)+values[0]);
};

function fnc_randf(values, context) {
    return Math.random()*(values[1]-values[0]+1)+values[0];
};

function fnc_max(values, context) {
    return Math.max.apply(this, values);
};

function fnc_min(values, context) {
    return Math.min.apply(this, values);
};

function fnc_clamp(values, context) {
    return Math.min(Math.max(values[0],values[1]),values[2]);
};

// Operators

// Record

// String

// TimeManager

// Variables



function fnc_scale_linear(values, context) {
    return false;
};

function fnc_scale_exp(values, context) {
    return false;
};

function fnc_floor(values, context) {
    return Math.floor(values[0]);
};

function fnc_ceil(values, context) {
    return Math.ceil(values[0]);
};

function fnc_pi(values, context) {
    return Math.PI;
};

function fnc_to_int(values, context) {
    var intVal = parseInt(values[0],10);
    if ( isNaN(intVal) ) { return false };
    return intVal;
};

function fnc_to_real(values, context) {
    var realVal = parseFloat(values[0]);
    if ( isNaN(realVal) ) { return false };
    return realVal;
};

function fnc_to_string(values, context) {
    return String(values[0]);
};

function fnc_to_datetime(values, context) {
    return false;
};

function fnc_to_date(values, context) {
    return false;
};

function fnc_to_time(values, context) {
    return false;
};

function fnc_to_interval(values, context) {
    return false;
};

function fnc_coalesce(values, context) {
    return false;
};

function fnc_if(values, context) {
    return values[0] ? values[1] : values[2];
}

function fnc_aggregate(values, context) {
    return false;
};

function fnc_relation_aggregate(values, context) {
    return false;
};

function fnc_count(values, context) {
    return false;
};

function fnc_count_distinct(values, context) {
    return false;
};

function fnc_count_missing(values, context) {
    return false;
};

function fnc_minimum(values, context) {
    return false;
};

function fnc_maximum(values, context) {
    return false;
};

function fnc_sum(values, context) {
    return false;
};

function fnc_mean(values, context) {
    return false;
};

function fnc_median(values, context) {
    return false;
};

function fnc_stdev(values, context) {
    return false;
};

function fnc_range(values, context) {
    return false;
};

function fnc_minority(values, context) {
    return false;
};

function fnc_majority(values, context) {
    return false;
};

function fnc_q1(values, context) {
    return false;
};

function fnc_q3(values, context) {
    return false;
};

function fnc_iqr(values, context) {
    return false;
};

function fnc_min_length(values, context) {
    return false;
};

function fnc_max_length(values, context) {
    return false;
};

function fnc_concatenate(values, context) {
    return false;
};

function fnc_regexp_match(values, context) {
    return false;
};

function fnc_now(values, context) {
    return new Date().toISOString();
};

function fnc_age(values, context) {
    return false;
};

function fnc_year(values, context) {
    return false;
};

function fnc_month(values, context) {
    return false;
};

function fnc_week(values, context) {
    return false;
};

function fnc_day(values, context) {
    return false;
};

function fnc_hour(values, context) {
    return false;
};

function fnc_minute(values, context) {
    return false;
};

function fnc_second(values, context) {
    return false;
};

function fnc_day_of_week(values, context) {
    return false;
};

function fnc_lower(values, context) {
    if ( typeof values[0] != "string" ) { return false; } 
    return values[0].toLowerCase();
};

function fnc_upper(values, context) {
    if ( typeof values[0] != "string" ) { return false; } 
    return values[0].toUpperCase();
};

function fnc_title(values, context) {
    if ( typeof values[0] != "string" ) { return false; }
    return values[0].toLowerCase().split(' ').map(function(word) {
    return (word.charAt(0).toUpperCase() + word.slice(1));
  }).join(' ');
};

function fnc_trim(values, context) {
    if ( typeof values[0] != "string" ) { return false; } 
    return String(values[0]).trim();
};

function fnc_levenshtein(values, context) {
    return false;
};

function fnc_longest_common_substring(values, context) {
    return false;
};

function fnc_hamming_distance(values, context) {
    return false;
};

function fnc_soundex(values, context) {
    return false;
};

function fnc_char(values, context) {
    if ( isNaN(values[0]) || !values[0]) { return null; } return String.fromCodePoint(values[0]);
};

function fnc_wordwrap(values, context) {
    return false;
};

function fnc_length(values, context) {
    return false;
};

function fnc_replace(values, context) {
    return false;
};

function fnc_regexp_replace(values, context) {
    if ( !values[0] ) { return null; } return String(values[0]).replace(RegExp(values[1]),values[2]);
};

function fnc_regexp_substr(values, context) {
    if ( !values[0] ) { return null; }
    return String(values[0]).match(RegExp(values[1]))[0];
};

function fnc_substr(values, context) {
    var length = values[2]
    if ( !values[0] || isNaN(values[1])) { return false; }
    return String(values[0]).substr(values[1], length);
};

function fnc_concat(values, context) {
    return values.join(''); 
};

function fnc_strpos(values, context) {
   if (!values[0] || !values[1]) {return null}
   return String(values[0]).indexOf(String(values[1]))+1;
};

function fnc_left(values, context) {
    return String(values[0]).substr(0, values[1]);
};

function fnc_right(values, context) {
     return String(values[0]).substr(0, values[1]);
};

function fnc_rpad(values, context) {
    return String(values[0]).padEnd(values[1], values[2]);
};

function fnc_lpad(values, context) {
    return String(values[0]).padStart(values[1], values[2]);
};

function fnc_format(values, context) {
    return false;
};

function fnc_format_number(values, context) {
    return false;
};

function fnc_format_date(values, context) {
    return false;
};

function fnc_color_rgb(values, context) {
    return false;
};

function fnc_color_rgba(values, context) {
    return false;
};

function fnc_ramp_color(values, context) {
    return false;
};

function fnc_color_hsl(values, context) {
    return false;
};

function fnc_color_hsla(values, context) {
    return false;
};

function fnc_color_hsv(values, context) {
    return false;
};

function fnc_color_hsva(values, context) {
    return false;
};

function fnc_color_cmyk(values, context) {
    return false;
};

function fnc_color_cmyka(values, context) {
    return false;
};

function fnc_color_part(values, context) {
    return false;
};

function fnc_darker(values, context) {
    return false;
};

function fnc_lighter(values, context) {
    return false;
};

function fnc_set_color_part(values, context) {
    return false;
};

function fnc_area(values, context) {
    return false;
};

function fnc_perimeter(values, context) {
    return false;
};

function fnc_x(values, context) {
    return false;
};

function fnc_y(values, context) {
    return false;
};

function fnc_z(values, context) {
    return false;
};

function fnc_m(values, context) {
    return false;
};

function fnc_point_n(values, context) {
    return false;
};

function fnc_start_point(values, context) {
    return false;
};

function fnc_end_point(values, context) {
    return false;
};

function fnc_nodes_to_points(values, context) {
    return false;
};

function fnc_segments_to_lines(values, context) {
    return false;
};

function fnc_make_point(values, context) {
    return false;
};

function fnc_make_point_m(values, context) {
    return false;
};

function fnc_make_line(values, context) {
    return false;
};

function fnc_make_polygon(values, context) {
    return false;
};

function fnc_x_min(values, context) {
    return false;
};

function fnc_x_max(values, context) {
    return false;
};

function fnc_y_min(values, context) {
    return false;
};

function fnc_y_max(values, context) {
    return false;
};

function fnc_geom_from_wkt(values, context) {
    return false;
};

function fnc_geom_from_gml(values, context) {
    return false;
};

function fnc_relate(values, context) {
    return false;
};

function fnc_intersects_bbox(values, context) {
    return false;
};

function fnc_disjoint(values, context) {
    return false;
};

function fnc_intersects(values, context) {
    return false;
};

function fnc_touches(values, context) {
    return false;
};

function fnc_crosses(values, context) {
    return false;
};

function fnc_contains(values, context) {
    return false;
};

function fnc_overlaps(values, context) {
    return false;
};

function fnc_within(values, context) {
    return false;
};

function fnc_translate(values, context) {
    return false;
};

function fnc_buffer(values, context) {
    return false;
};

function fnc_centroid(values, context) {
    return false;
};

function fnc_point_on_surface(values, context) {
    return false;
};

function fnc_reverse(values, context) {
    return false;
};

function fnc_exterior_ring(values, context) {
    return false;
};

function fnc_interior_ring_n(values, context) {
    return false;
};

function fnc_geometry_n(values, context) {
    return false;
};

function fnc_boundary(values, context) {
    return false;
};

function fnc_line_merge(values, context) {
    return false;
};

function fnc_bounds(values, context) {
    return false;
};

function fnc_num_points(values, context) {
    return false;
};

function fnc_num_interior_rings(values, context) {
    return false;
};

function fnc_num_rings(values, context) {
    return false;
};

function fnc_num_geometries(values, context) {
    return false;
};

function fnc_bounds_width(values, context) {
    return false;
};

function fnc_bounds_height(values, context) {
    return false;
};

function fnc_is_closed(values, context) {
    return false;
};

function fnc_convex_hull(values, context) {
    return false;
};

function fnc_difference(values, context) {
    return false;
};

function fnc_distance(values, context) {
    return false;
};

function fnc_intersection(values, context) {
    return false;
};

function fnc_sym_difference(values, context) {
    return false;
};

function fnc_combine(values, context) {
    return false;
};

function fnc_union(values, context) {
    return false;
};

function fnc_geom_to_wkt(values, context) {
    return false;
};

function fnc_geometry(values, context) {
    return false;
};

function fnc_transform(values, context) {
    return false;
};

function fnc_extrude(values, context) {
    return false;
};

function fnc_order_parts(values, context) {
    return false;
};

function fnc_closest_point(values, context) {
    return false;
};

function fnc_shortest_line(values, context) {
    return false;
};

function fnc_line_interpolate_point(values, context) {
    return false;
};

function fnc_line_interpolate_angle(values, context) {
    return false;
};

function fnc_line_locate_point(values, context) {
    return false;
};

function fnc_angle_at_vertex(values, context) {
    return false;
};

function fnc_distance_to_vertex(values, context) {
    return false;
};

function fnc_uuid(values, context) {
    return false;
};

function fnc_get_feature(values, context) {
    return false;
};

function fnc_layer_property(values, context) {
    return false;
};

function fnc_var(values, context) {
    return false;
};

function fnc_eval(values, context) {
    return false;
};

function fnc_attribute(values, context) {
    return false;
};

function fnc__specialcol_(values, context) {
    return false;
};

function fnc_project_color(values, context) {
    return false;
};



function exp_Bomenennatuurlijkeobjecten_9rule0_eval_expression(context) {
    // fclass = 'tree'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('fclass')  == 'tree');
    } else {
        return (feature.get('fclass')  == 'tree');
    }
}


function exp_Verkeersvoorzieningenpunten_15rule0_eval_expression(context) {
    // fclass = 'motorway_junction'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('fclass')  == 'motorway_junction');
    } else {
        return (feature.get('fclass')  == 'motorway_junction');
    }
}


function exp_Verkeersvoorzieningenpunten_15rule1_eval_expression(context) {
    // fclass = 'parking_bicycle'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('fclass')  == 'parking_bicycle');
    } else {
        return (feature.get('fclass')  == 'parking_bicycle');
    }
}


function exp_Verkeersvoorzieningenpunten_15rule2_eval_expression(context) {
    // fclass = 'pedestrian_crossing'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('fclass')  == 'pedestrian_crossing');
    } else {
        return (feature.get('fclass')  == 'pedestrian_crossing');
    }
}


function exp_Verkeersvoorzieningenpunten_15rule3_eval_expression(context) {
    // fclass = 'railway_crossing'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('fclass')  == 'railway_crossing');
    } else {
        return (feature.get('fclass')  == 'railway_crossing');
    }
}


function exp_Verkeersvoorzieningenpunten_15rule4_eval_expression(context) {
    // fclass = 'slipway'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('fclass')  == 'slipway');
    } else {
        return (feature.get('fclass')  == 'slipway');
    }
}


function exp_Verkeersvoorzieningenpunten_15rule5_eval_expression(context) {
    // fclass = 'stop'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('fclass')  == 'stop');
    } else {
        return (feature.get('fclass')  == 'stop');
    }
}


function exp_Verkeersvoorzieningenpunten_15rule6_eval_expression(context) {
    // fclass = 'street_lamp'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('fclass')  == 'street_lamp');
    } else {
        return (feature.get('fclass')  == 'street_lamp');
    }
}


function exp_Verkeersvoorzieningenpunten_15rule7_eval_expression(context) {
    // fclass = 'turning_circle'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('fclass')  == 'turning_circle');
    } else {
        return (feature.get('fclass')  == 'turning_circle');
    }
}


function exp_OVhaltesenvervoerpunten_17rule0_eval_expression(context) {
    // fclass = 'bus_stop'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('fclass')  == 'bus_stop');
    } else {
        return (feature.get('fclass')  == 'bus_stop');
    }
}


function exp_OVhaltesenvervoerpunten_17rule1_eval_expression(context) {
    // fclass = 'railway_station'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('fclass')  == 'railway_station');
    } else {
        return (feature.get('fclass')  == 'railway_station');
    }
}


function exp_Plaatsnamen_19rule0_eval_expression(context) {
    // fclass = 'hamlet'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('fclass')  == 'hamlet');
    } else {
        return (feature.get('fclass')  == 'hamlet');
    }
}


function exp_Plaatsnamen_19rule1_eval_expression(context) {
    // fclass = 'town'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('fclass')  == 'town');
    } else {
        return (feature.get('fclass')  == 'town');
    }
}


function exp_Gebedshuizenpunten_21rule0_eval_expression(context) {
    // fclass = 'jewish'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('fclass')  == 'jewish');
    } else {
        return (feature.get('fclass')  == 'jewish');
    }
}


function exp_Voorzieningenpunten_23rule0_eval_expression(context) {
    // fclass = 'artwork'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('fclass')  == 'artwork');
    } else {
        return (feature.get('fclass')  == 'artwork');
    }
}


function exp_Voorzieningenpunten_23rule1_eval_expression(context) {
    // fclass = 'atm'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('fclass')  == 'atm');
    } else {
        return (feature.get('fclass')  == 'atm');
    }
}


function exp_Voorzieningenpunten_23rule2_eval_expression(context) {
    // fclass = 'bakery'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('fclass')  == 'bakery');
    } else {
        return (feature.get('fclass')  == 'bakery');
    }
}


function exp_Voorzieningenpunten_23rule3_eval_expression(context) {
    // fclass = 'bank'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('fclass')  == 'bank');
    } else {
        return (feature.get('fclass')  == 'bank');
    }
}


function exp_Voorzieningenpunten_23rule4_eval_expression(context) {
    // fclass = 'bar'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('fclass')  == 'bar');
    } else {
        return (feature.get('fclass')  == 'bar');
    }
}


function exp_Voorzieningenpunten_23rule5_eval_expression(context) {
    // fclass = 'beauty_shop'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('fclass')  == 'beauty_shop');
    } else {
        return (feature.get('fclass')  == 'beauty_shop');
    }
}


function exp_Voorzieningenpunten_23rule6_eval_expression(context) {
    // fclass = 'bench'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('fclass')  == 'bench');
    } else {
        return (feature.get('fclass')  == 'bench');
    }
}


function exp_Voorzieningenpunten_23rule7_eval_expression(context) {
    // fclass = 'beverages'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('fclass')  == 'beverages');
    } else {
        return (feature.get('fclass')  == 'beverages');
    }
}


function exp_Voorzieningenpunten_23rule8_eval_expression(context) {
    // fclass = 'bicycle_rental'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('fclass')  == 'bicycle_rental');
    } else {
        return (feature.get('fclass')  == 'bicycle_rental');
    }
}


function exp_Voorzieningenpunten_23rule9_eval_expression(context) {
    // fclass = 'bicycle_shop'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('fclass')  == 'bicycle_shop');
    } else {
        return (feature.get('fclass')  == 'bicycle_shop');
    }
}


function exp_Voorzieningenpunten_23rule10_eval_expression(context) {
    // fclass = 'bookshop'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('fclass')  == 'bookshop');
    } else {
        return (feature.get('fclass')  == 'bookshop');
    }
}


function exp_Voorzieningenpunten_23rule11_eval_expression(context) {
    // fclass = 'butcher'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('fclass')  == 'butcher');
    } else {
        return (feature.get('fclass')  == 'butcher');
    }
}


function exp_Voorzieningenpunten_23rule12_eval_expression(context) {
    // fclass = 'cafe'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('fclass')  == 'cafe');
    } else {
        return (feature.get('fclass')  == 'cafe');
    }
}


function exp_Voorzieningenpunten_23rule13_eval_expression(context) {
    // fclass = 'camp_site'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('fclass')  == 'camp_site');
    } else {
        return (feature.get('fclass')  == 'camp_site');
    }
}


function exp_Voorzieningenpunten_23rule14_eval_expression(context) {
    // fclass = 'chemist'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('fclass')  == 'chemist');
    } else {
        return (feature.get('fclass')  == 'chemist');
    }
}


function exp_Voorzieningenpunten_23rule15_eval_expression(context) {
    // fclass = 'clothes'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('fclass')  == 'clothes');
    } else {
        return (feature.get('fclass')  == 'clothes');
    }
}


function exp_Voorzieningenpunten_23rule16_eval_expression(context) {
    // fclass = 'comms_tower'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('fclass')  == 'comms_tower');
    } else {
        return (feature.get('fclass')  == 'comms_tower');
    }
}


function exp_Voorzieningenpunten_23rule17_eval_expression(context) {
    // fclass = 'community_centre'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('fclass')  == 'community_centre');
    } else {
        return (feature.get('fclass')  == 'community_centre');
    }
}


function exp_Voorzieningenpunten_23rule18_eval_expression(context) {
    // fclass = 'dentist'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('fclass')  == 'dentist');
    } else {
        return (feature.get('fclass')  == 'dentist');
    }
}


function exp_Voorzieningenpunten_23rule19_eval_expression(context) {
    // fclass = 'department_store'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('fclass')  == 'department_store');
    } else {
        return (feature.get('fclass')  == 'department_store');
    }
}


function exp_Voorzieningenpunten_23rule20_eval_expression(context) {
    // fclass = 'doityourself'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('fclass')  == 'doityourself');
    } else {
        return (feature.get('fclass')  == 'doityourself');
    }
}


function exp_Voorzieningenpunten_23rule21_eval_expression(context) {
    // fclass = 'fast_food'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('fclass')  == 'fast_food');
    } else {
        return (feature.get('fclass')  == 'fast_food');
    }
}


function exp_Voorzieningenpunten_23rule22_eval_expression(context) {
    // fclass = 'fire_station'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('fclass')  == 'fire_station');
    } else {
        return (feature.get('fclass')  == 'fire_station');
    }
}


function exp_Voorzieningenpunten_23rule23_eval_expression(context) {
    // fclass = 'fitness_centre'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('fclass')  == 'fitness_centre');
    } else {
        return (feature.get('fclass')  == 'fitness_centre');
    }
}


function exp_Voorzieningenpunten_23rule24_eval_expression(context) {
    // fclass = 'florist'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('fclass')  == 'florist');
    } else {
        return (feature.get('fclass')  == 'florist');
    }
}


function exp_Voorzieningenpunten_23rule25_eval_expression(context) {
    // fclass = 'gift_shop'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('fclass')  == 'gift_shop');
    } else {
        return (feature.get('fclass')  == 'gift_shop');
    }
}


function exp_Voorzieningenpunten_23rule26_eval_expression(context) {
    // fclass = 'hairdresser'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('fclass')  == 'hairdresser');
    } else {
        return (feature.get('fclass')  == 'hairdresser');
    }
}


function exp_Voorzieningenpunten_23rule27_eval_expression(context) {
    // fclass = 'hotel'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('fclass')  == 'hotel');
    } else {
        return (feature.get('fclass')  == 'hotel');
    }
}


function exp_Voorzieningenpunten_23rule28_eval_expression(context) {
    // fclass = 'jeweller'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('fclass')  == 'jeweller');
    } else {
        return (feature.get('fclass')  == 'jeweller');
    }
}


function exp_Voorzieningenpunten_23rule29_eval_expression(context) {
    // fclass = 'kindergarten'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('fclass')  == 'kindergarten');
    } else {
        return (feature.get('fclass')  == 'kindergarten');
    }
}


function exp_Voorzieningenpunten_23rule30_eval_expression(context) {
    // fclass = 'library'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('fclass')  == 'library');
    } else {
        return (feature.get('fclass')  == 'library');
    }
}


function exp_Voorzieningenpunten_23rule31_eval_expression(context) {
    // fclass = 'marketplace'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('fclass')  == 'marketplace');
    } else {
        return (feature.get('fclass')  == 'marketplace');
    }
}


function exp_Voorzieningenpunten_23rule32_eval_expression(context) {
    // fclass = 'mobile_phone_shop'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('fclass')  == 'mobile_phone_shop');
    } else {
        return (feature.get('fclass')  == 'mobile_phone_shop');
    }
}


function exp_Voorzieningenpunten_23rule33_eval_expression(context) {
    // fclass = 'museum'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('fclass')  == 'museum');
    } else {
        return (feature.get('fclass')  == 'museum');
    }
}


function exp_Voorzieningenpunten_23rule34_eval_expression(context) {
    // fclass = 'newsagent'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('fclass')  == 'newsagent');
    } else {
        return (feature.get('fclass')  == 'newsagent');
    }
}


function exp_Voorzieningenpunten_23rule35_eval_expression(context) {
    // fclass = 'nursing_home'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('fclass')  == 'nursing_home');
    } else {
        return (feature.get('fclass')  == 'nursing_home');
    }
}


function exp_Voorzieningenpunten_23rule36_eval_expression(context) {
    // fclass = 'optician'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('fclass')  == 'optician');
    } else {
        return (feature.get('fclass')  == 'optician');
    }
}


function exp_Voorzieningenpunten_23rule37_eval_expression(context) {
    // fclass = 'pharmacy'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('fclass')  == 'pharmacy');
    } else {
        return (feature.get('fclass')  == 'pharmacy');
    }
}


function exp_Voorzieningenpunten_23rule38_eval_expression(context) {
    // fclass = 'playground'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('fclass')  == 'playground');
    } else {
        return (feature.get('fclass')  == 'playground');
    }
}


function exp_Voorzieningenpunten_23rule39_eval_expression(context) {
    // fclass = 'police'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('fclass')  == 'police');
    } else {
        return (feature.get('fclass')  == 'police');
    }
}


function exp_Voorzieningenpunten_23rule40_eval_expression(context) {
    // fclass = 'post_box'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('fclass')  == 'post_box');
    } else {
        return (feature.get('fclass')  == 'post_box');
    }
}


function exp_Voorzieningenpunten_23rule41_eval_expression(context) {
    // fclass = 'post_office'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('fclass')  == 'post_office');
    } else {
        return (feature.get('fclass')  == 'post_office');
    }
}


function exp_Voorzieningenpunten_23rule42_eval_expression(context) {
    // fclass = 'pub'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('fclass')  == 'pub');
    } else {
        return (feature.get('fclass')  == 'pub');
    }
}


function exp_Voorzieningenpunten_23rule43_eval_expression(context) {
    // fclass = 'recycling'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('fclass')  == 'recycling');
    } else {
        return (feature.get('fclass')  == 'recycling');
    }
}


function exp_Voorzieningenpunten_23rule44_eval_expression(context) {
    // fclass = 'recycling_glass'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('fclass')  == 'recycling_glass');
    } else {
        return (feature.get('fclass')  == 'recycling_glass');
    }
}


function exp_Voorzieningenpunten_23rule45_eval_expression(context) {
    // fclass = 'restaurant'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('fclass')  == 'restaurant');
    } else {
        return (feature.get('fclass')  == 'restaurant');
    }
}


function exp_Voorzieningenpunten_23rule46_eval_expression(context) {
    // fclass = 'school'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('fclass')  == 'school');
    } else {
        return (feature.get('fclass')  == 'school');
    }
}


function exp_Voorzieningenpunten_23rule47_eval_expression(context) {
    // fclass = 'shelter'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('fclass')  == 'shelter');
    } else {
        return (feature.get('fclass')  == 'shelter');
    }
}


function exp_Voorzieningenpunten_23rule48_eval_expression(context) {
    // fclass = 'shoe_shop'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('fclass')  == 'shoe_shop');
    } else {
        return (feature.get('fclass')  == 'shoe_shop');
    }
}


function exp_Voorzieningenpunten_23rule49_eval_expression(context) {
    // fclass = 'sports_shop'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('fclass')  == 'sports_shop');
    } else {
        return (feature.get('fclass')  == 'sports_shop');
    }
}


function exp_Voorzieningenpunten_23rule50_eval_expression(context) {
    // fclass = 'supermarket'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('fclass')  == 'supermarket');
    } else {
        return (feature.get('fclass')  == 'supermarket');
    }
}


function exp_Voorzieningenpunten_23rule51_eval_expression(context) {
    // fclass = 'toilet'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('fclass')  == 'toilet');
    } else {
        return (feature.get('fclass')  == 'toilet');
    }
}


function exp_Voorzieningenpunten_23rule52_eval_expression(context) {
    // fclass = 'tourist_info'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('fclass')  == 'tourist_info');
    } else {
        return (feature.get('fclass')  == 'tourist_info');
    }
}


function exp_Voorzieningenpunten_23rule53_eval_expression(context) {
    // fclass = 'town_hall'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('fclass')  == 'town_hall');
    } else {
        return (feature.get('fclass')  == 'town_hall');
    }
}


function exp_Voorzieningenpunten_23rule54_eval_expression(context) {
    // fclass = 'toy_shop'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('fclass')  == 'toy_shop');
    } else {
        return (feature.get('fclass')  == 'toy_shop');
    }
}


function exp_Voorzieningenpunten_23rule55_eval_expression(context) {
    // fclass = 'vending_machine'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('fclass')  == 'vending_machine');
    } else {
        return (feature.get('fclass')  == 'vending_machine');
    }
}


function exp_Voorzieningenpunten_23rule56_eval_expression(context) {
    // fclass = 'viewpoint'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('fclass')  == 'viewpoint');
    } else {
        return (feature.get('fclass')  == 'viewpoint');
    }
}


function exp_Voorzieningenpunten_23rule57_eval_expression(context) {
    // fclass = 'waste_basket'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('fclass')  == 'waste_basket');
    } else {
        return (feature.get('fclass')  == 'waste_basket');
    }
}


function exp_Voorzieningenpunten_23rule58_eval_expression(context) {
    // fclass = 'zoo'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('fclass')  == 'zoo');
    } else {
        return (feature.get('fclass')  == 'zoo');
    }
}
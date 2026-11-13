import 'package:flutter/widgets.dart';
import 'package:tamiltaxi_ui/tamiltaxi_ui.dart';

/// Map insets for a screen whose bottom sheet covers the lower [sheet] pixels of the map.
///
/// Google engine: `mapPadding` is the part the sheet covers (the Google logo is hidden under it), and TtMap
/// fits points inside the padded area, so the sheet part of [fit]'s bottom is dropped (keeping a small margin).
/// flutter_map (tests, no key): no padding, [fit] as is.
({EdgeInsets map, EdgeInsets fit}) sheetMapInsets(EdgeInsets fit, double sheet) {
  if (!TtMap.usesGoogle || sheet <= 0) return (map: EdgeInsets.zero, fit: fit);
  return (
    map: EdgeInsets.only(bottom: sheet),
    fit: fit.copyWith(bottom: (fit.bottom - sheet).clamp(24, double.infinity).toDouble()),
  );
}

/// `mapPadding` alone, for maps that set a centre instead of fitting points.
EdgeInsets sheetMapPadding(double sheet) => TtMap.usesGoogle ? EdgeInsets.only(bottom: sheet) : EdgeInsets.zero;

import * as Cesium from "cesium";

// Birçok Graphics türünde tekrar eden enum değerleri. Kontrol panelindeki
// açılır listeler bu tablolardan üretilir.

export const HEIGHT_REFERENCE = {
  NONE: Cesium.HeightReference.NONE,
  CLAMP_TO_GROUND: Cesium.HeightReference.CLAMP_TO_GROUND,
  RELATIVE_TO_GROUND: Cesium.HeightReference.RELATIVE_TO_GROUND,
  CLAMP_TO_TERRAIN: Cesium.HeightReference.CLAMP_TO_TERRAIN,
  RELATIVE_TO_TERRAIN: Cesium.HeightReference.RELATIVE_TO_TERRAIN,
  CLAMP_TO_3D_TILE: Cesium.HeightReference.CLAMP_TO_3D_TILE,
  RELATIVE_TO_3D_TILE: Cesium.HeightReference.RELATIVE_TO_3D_TILE,
};

export const SHADOW_MODE = {
  DISABLED: Cesium.ShadowMode.DISABLED,
  ENABLED: Cesium.ShadowMode.ENABLED,
  CAST_ONLY: Cesium.ShadowMode.CAST_ONLY,
  RECEIVE_ONLY: Cesium.ShadowMode.RECEIVE_ONLY,
};

export const CLASSIFICATION_TYPE = {
  BOTH: Cesium.ClassificationType.BOTH,
  TERRAIN: Cesium.ClassificationType.TERRAIN,
  CESIUM_3D_TILE: Cesium.ClassificationType.CESIUM_3D_TILE,
};

export const CORNER_TYPE = {
  ROUNDED: Cesium.CornerType.ROUNDED,
  MITERED: Cesium.CornerType.MITERED,
  BEVELED: Cesium.CornerType.BEVELED,
};

export const ARC_TYPE = {
  GEODESIC: Cesium.ArcType.GEODESIC,
  RHUMB: Cesium.ArcType.RHUMB,
  NONE: Cesium.ArcType.NONE,
};

export const HORIZONTAL_ORIGIN = {
  CENTER: Cesium.HorizontalOrigin.CENTER,
  LEFT: Cesium.HorizontalOrigin.LEFT,
  RIGHT: Cesium.HorizontalOrigin.RIGHT,
};

export const VERTICAL_ORIGIN = {
  CENTER: Cesium.VerticalOrigin.CENTER,
  BOTTOM: Cesium.VerticalOrigin.BOTTOM,
  BASELINE: Cesium.VerticalOrigin.BASELINE,
  TOP: Cesium.VerticalOrigin.TOP,
};

export const SPLIT_DIRECTION = {
  NONE: Cesium.SplitDirection.NONE,
  LEFT: Cesium.SplitDirection.LEFT,
  RIGHT: Cesium.SplitDirection.RIGHT,
};

/** Görünürlük mesafesi (distanceDisplayCondition) için hazır seçenekler. */
export const DISTANCE_DISPLAY = {
  "Her mesafede (undefined)": undefined,
  "0 - 5 km arası": new Cesium.DistanceDisplayCondition(0, 5000),
  "0 - 2 km arası": new Cesium.DistanceDisplayCondition(0, 2000),
  "5 km'den uzakta": new Cesium.DistanceDisplayCondition(5000, Number.MAX_VALUE),
};

/** scaleByDistance / translucencyByDistance gibi NearFarScalar seçenekleri. */
export const NEAR_FAR = {
  "Kapalı (undefined)": undefined,
  "1 km'de 1.0 → 10 km'de 0.2": new Cesium.NearFarScalar(1000, 1.0, 10000, 0.2),
  "500 m'de 2.0 → 5 km'de 0.5": new Cesium.NearFarScalar(500, 2.0, 5000, 0.5),
  "1 km'de 1.0 → 8 km'de 0.0": new Cesium.NearFarScalar(1000, 1.0, 8000, 0.0),
};

/** disableDepthTestDistance için hazır seçenekler. */
export const DEPTH_TEST_DISTANCE = {
  "Varsayılan (undefined)": undefined,
  "0 (her zaman derinlik testi)": 0,
  "5000 m": 5000,
  "Sonsuz (hiç gizlenmez)": Number.POSITIVE_INFINITY,
};

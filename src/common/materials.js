import * as Cesium from "cesium";

/** Basit bir dama/ok deseni çizen canvas üretir (ImageMaterialProperty için). */
function createPatternCanvas() {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#1e88e5";
  ctx.fillRect(0, 0, 128, 128);
  ctx.fillStyle = "#ffeb3b";
  ctx.fillRect(0, 0, 64, 64);
  ctx.fillRect(64, 64, 64, 64);
  ctx.fillStyle = "#e53935";
  ctx.font = "bold 40px sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("KOU", 64, 64);
  return canvas;
}

let patternCanvas;
function pattern() {
  patternCanvas = patternCanvas ?? createPatternCanvas();
  return patternCanvas;
}

/**
 * Yüzey (polygon, box, ellipse, wall ...) Graphics'lerinde kullanılabilecek
 * MaterialProperty seçenekleri. Her çağrıda yeni nesne üretir.
 */
export function surfaceMaterials(baseColor = Cesium.Color.DODGERBLUE) {
  return {
    "Color (düz renk)": () => baseColor,
    "Color (yarı saydam)": () => baseColor.withAlpha(0.5),
    StripeMaterialProperty: () =>
      new Cesium.StripeMaterialProperty({
        evenColor: Cesium.Color.WHITE,
        oddColor: baseColor,
        repeat: 8,
      }),
    GridMaterialProperty: () =>
      new Cesium.GridMaterialProperty({
        color: Cesium.Color.YELLOW,
        cellAlpha: 0.2,
        lineCount: new Cesium.Cartesian2(8, 8),
        lineThickness: new Cesium.Cartesian2(2, 2),
      }),
    CheckerboardMaterialProperty: () =>
      new Cesium.CheckerboardMaterialProperty({
        evenColor: Cesium.Color.WHITE,
        oddColor: Cesium.Color.BLACK,
        repeat: new Cesium.Cartesian2(6, 6),
      }),
    "ImageMaterialProperty (canvas)": () =>
      new Cesium.ImageMaterialProperty({ image: pattern(), repeat: new Cesium.Cartesian2(2, 2) }),
  };
}

/** Polyline ve path için çizgi materyalleri. */
export function lineMaterials(baseColor = Cesium.Color.ORANGE) {
  return {
    "Color (düz renk)": () => baseColor,
    PolylineGlowMaterialProperty: () =>
      new Cesium.PolylineGlowMaterialProperty({ glowPower: 0.25, color: baseColor }),
    PolylineOutlineMaterialProperty: () =>
      new Cesium.PolylineOutlineMaterialProperty({
        color: baseColor,
        outlineColor: Cesium.Color.BLACK,
        outlineWidth: 3,
      }),
    PolylineDashMaterialProperty: () =>
      new Cesium.PolylineDashMaterialProperty({ color: baseColor, dashLength: 24 }),
    PolylineArrowMaterialProperty: () => new Cesium.PolylineArrowMaterialProperty(baseColor),
    StripeMaterialProperty: () =>
      new Cesium.StripeMaterialProperty({
        evenColor: Cesium.Color.WHITE,
        oddColor: baseColor,
        repeat: 20,
      }),
  };
}

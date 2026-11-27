import * as Cesium from "cesium";
import "cesium/Build/Cesium/Widgets/widgets.css";
import "./style.css";

/**
 * Kocaeli Üniversitesi Umuttepe Yerleşkesi civarı. Örneklerin çoğu bu noktanın
 * etrafında çizilir.
 */
export const HOME = { lon: 29.9406, lat: 40.8222 };

const ionToken = import.meta.env.VITE_CESIUM_ION_TOKEN;

/**
 * Adres çubuğuna `?offline` eklenirse internet gerektirmeyen, Cesium ile
 * birlikte gelen düşük çözünürlüklü Natural Earth II altlığı kullanılır.
 * İnternet yoksa ya da OSM sunucularına erişilemiyorsa işe yarar.
 */
const offline = new URLSearchParams(window.location.search).has("offline");

function createBaseLayer() {
  if (offline) {
    return Cesium.ImageryLayer.fromProviderAsync(
      Cesium.TileMapServiceImageryProvider.fromUrl(
        Cesium.buildModuleUrl("Assets/Textures/NaturalEarthII"),
      ),
    );
  }
  if (ionToken) {
    return Cesium.ImageryLayer.fromWorldImagery();
  }
  return new Cesium.ImageryLayer(
    new Cesium.OpenStreetMapImageryProvider({ url: "https://tile.openstreetmap.org/" }),
  );
}

/**
 * Tüm branch'lerde ortak kullanılan Viewer kurulumu.
 *
 * Varsayılan olarak Cesium ion token'ı GEREKMEZ: altlık olarak OpenStreetMap,
 * arazi olarak düz elipsoit kullanılır. Adrese `?offline` eklenirse internet
 * gerektirmeyen yerleşik Natural Earth II altlığı kullanılır. .env dosyasına VITE_CESIUM_ION_TOKEN
 * yazılırsa Cesium ion görüntüleri ve (istenirse) dünya arazisi açılır.
 *
 * @param {object} [options]
 * @param {boolean} [options.timeline=false] Zaman çizelgesi ve animasyon widget'ı gösterilsin mi?
 * @param {boolean} [options.worldTerrain=false] Token varsa Cesium World Terrain yüklensin mi?
 * @returns {Cesium.Viewer}
 */
export function createViewer(options = {}) {
  const { timeline = false, worldTerrain = false } = options;

  if (ionToken) {
    Cesium.Ion.defaultAccessToken = ionToken;
  }

  const viewer = new Cesium.Viewer("cesiumContainer", {
    baseLayer: createBaseLayer(),
    terrain:
      ionToken && worldTerrain ? Cesium.Terrain.fromWorldTerrain() : undefined,
    baseLayerPicker: false,
    geocoder: Boolean(ionToken),
    timeline,
    animation: timeline,
    navigationHelpButton: false,
    sceneModePicker: true,
    fullscreenButton: false,
  });

  // Zaman çizelgesi açıkken panel sol alttaki animasyon widget'ının üstünde bitsin.
  document.body.classList.toggle("has-timeline", timeline);
  // Ekran görüntüsü alabilmek için çizim tamponunu koru.
  viewer.scene.preserveDrawingBuffer = true;
  // Hata ayıklamayı kolaylaştırmak için konsoldan erişilebilir olsun.
  window.viewer = viewer;
  window.Cesium = Cesium;
  return viewer;
}

/** Derece cinsinden boylam/enlem/yükseklik değerinden Cartesian3 üretir. */
export function deg(lon, lat, height = 0) {
  return Cesium.Cartesian3.fromDegrees(lon, lat, height);
}

/** HOME noktasına göre doğu/kuzey (metre) kaydırılmış bir konum döndürür. */
export function offset(eastMeters, northMeters, height = 0) {
  const metersPerDegLat = 111320;
  const metersPerDegLon = 111320 * Math.cos(Cesium.Math.toRadians(HOME.lat));
  return Cesium.Cartesian3.fromDegrees(
    HOME.lon + eastMeters / metersPerDegLon,
    HOME.lat + northMeters / metersPerDegLat,
    height,
  );
}

/** Kamerayı HOME noktasının üzerine, verilen yükseklikten bakacak şekilde taşır. */
export function flyHome(viewer, { range = 3000, pitch = -45, heading = 0, duration = 0 } = {}) {
  viewer.camera.flyToBoundingSphere(
    new Cesium.BoundingSphere(deg(HOME.lon, HOME.lat), 1),
    {
      offset: new Cesium.HeadingPitchRange(
        Cesium.Math.toRadians(heading),
        Cesium.Math.toRadians(pitch),
        range,
      ),
      duration,
    },
  );
}

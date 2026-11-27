import * as Cesium from "cesium";
import { createViewer, createPanel, offset, HOME } from "./common/index.js";
import { DISTANCE_DISPLAY, HEIGHT_REFERENCE, SHADOW_MODE } from "./common/options.js";

// Entity.model → ModelGraphics
// https://cesium.com/learn/cesiumjs/ref-doc/ModelGraphics.html#.ConstructorOptions

const viewer = createViewer({ timeline: true });
viewer.clock.shouldAnimate = true; // runAnimations'ın görünmesi için saat çalışmalı.

const panel = createPanel({
  title: "Entity.model",
  description:
    "<code>ModelGraphics</code>: entity'nin <code>position</code> (ve varsa <code>orientation</code>) değerinde bir glTF 3B modeli çizer. " +
    "Örnekte CesiumDrone İHA modeli kullanılıyor.",
  docUrl: "https://cesium.com/learn/cesiumjs/ref-doc/ModelGraphics.html#.ConstructorOptions",
});

const MODELS = {
  "İHA (CesiumDrone.glb)": "models/CesiumDrone.glb",
  "Kamyon (CesiumMilkTruck.glb)": "models/CesiumMilkTruck.glb",
};

const position = offset(0, 0, 30);
const drone = viewer.entities.add({
  name: "İHA modeli",
  position,
  orientation: Cesium.Transforms.headingPitchRollQuaternion(position, new Cesium.HeadingPitchRoll(0, 0, 0)),
  model: {
    show: true,
    uri: MODELS["İHA (CesiumDrone.glb)"],
    scale: 1.0,
  },
});
const g = drone.model;

panel
  .section("Temel")
  .checkbox("show", true, panel.setter(g, "show", "model"))
  .select("uri", MODELS, "İHA (CesiumDrone.glb)", panel.setter(g, "uri", "model"), ".glb / .gltf adresi")
  .slider("scale", { min: 0.1, max: 10, step: 0.1, value: 1 }, panel.setter(g, "scale", "model"));

function lookAtModel(range = 12, heading = 45, pitch = -20) {
  viewer.camera.lookAt(
    position,
    new Cesium.HeadingPitchRange(Cesium.Math.toRadians(heading), Cesium.Math.toRadians(pitch), range),
  );
  viewer.camera.lookAtTransform(Cesium.Matrix4.IDENTITY);
}
lookAtModel();

panel
  .section(
    "Ekran boyutu",
    "minimumPixelSize: model uzaktayken en az bu kadar piksel görünür. maximumScale: bu büyütmenin üst sınırı.",
  )
  .slider("minimumPixelSize", { min: 0, max: 256, step: 8, value: 0, hint: "piksel" }, panel.setter(g, "minimumPixelSize", "model"))
  .slider("maximumScale", { min: 0, max: 20000, step: 500, value: 0, hint: "0 = undefined" }, (v) => {
    g.maximumScale = v || undefined;
    panel.log("model.maximumScale =", v || "undefined");
  })
  .button("Uzağa git (3 km)", () => lookAtModel(3000, 45, -30))
  .button("Modele dön", () => lookAtModel());

panel
  .section(
    "Yükseklik",
    "Model 30 m yükseklikte. enableVerticalExaggeration açıkken scene.verticalExaggeration modelin yüksekliğini de çarpar.",
  )
  .select("heightReference", HEIGHT_REFERENCE, "NONE", panel.setter(g, "heightReference", "model"))
  .checkbox("enableVerticalExaggeration", true, panel.setter(g, "enableVerticalExaggeration", "model"))
  .slider("scene.verticalExaggeration", { min: 1, max: 5, step: 0.5, value: 1, hint: "sahne ayarı" }, (v) => {
    viewer.scene.verticalExaggeration = v;
    panel.log("scene.verticalExaggeration =", v);
  });

panel
  .section(
    "Animasyon ve yükleme",
    "runAnimations: modeldeki glTF animasyonlarını (pervaneler) oynatır. clampAnimations: animasyon süresi dışındaki " +
      "zamanlarda son kareyi tutar. incrementallyLoadTextures yalnızca ilk yüklemede etkilidir (dokular model görünür olduktan sonra yüklenir).",
  )
  .checkbox("runAnimations", true, panel.setter(g, "runAnimations", "model"))
  .checkbox("clampAnimations", true, panel.setter(g, "clampAnimations", "model"))
  .checkbox("incrementallyLoadTextures", true, (v) => {
    g.incrementallyLoadTextures = v;
    // Etkisini görmek için model yeniden yüklenir.
    const uri = g.uri.getValue();
    g.uri = `${uri.split("?")[0]}?reload=${Date.now()}`;
    panel.log("model.incrementallyLoadTextures =", v, "(model yeniden yüklendi)");
  })
  .checkbox("viewer.clock.shouldAnimate", true, (v) => {
    viewer.clock.shouldAnimate = v;
    panel.log("viewer.clock.shouldAnimate =", v);
  });

panel
  .section("Renk", "colorBlendMode MIX iken colorBlendAmount 0 → orijinal doku, 1 → tamamen color.")
  .color("color", "#ffffff", panel.setter(g, "color", "model"))
  .slider("color alpha", { min: 0, max: 1, step: 0.05, value: 1 }, (a) => {
    const c = g.color?.getValue() ?? Cesium.Color.WHITE;
    g.color = c.withAlpha(a);
    panel.log("model.color =", g.color.getValue());
  })
  .select(
    "colorBlendMode",
    { HIGHLIGHT: Cesium.ColorBlendMode.HIGHLIGHT, REPLACE: Cesium.ColorBlendMode.REPLACE, MIX: Cesium.ColorBlendMode.MIX },
    "HIGHLIGHT",
    panel.setter(g, "colorBlendMode", "model"),
  )
  .slider("colorBlendAmount", { min: 0, max: 1, step: 0.05, value: 0.5 }, panel.setter(g, "colorBlendAmount", "model"));

panel
  .section("Siluet", "Modelin çevresine piksel kalınlığında bir dış hat çizer (seçim vurgusu için kullanılır).")
  .color("silhouetteColor", "#ff0000", panel.setter(g, "silhouetteColor", "model"))
  .slider("silhouetteSize", { min: 0, max: 10, step: 0.5, value: 0, hint: "piksel" }, panel.setter(g, "silhouetteSize", "model"));

panel
  .section("Gölge ve görünürlük")
  .select("shadows", SHADOW_MODE, "ENABLED", (v, k) => {
    viewer.shadows = v !== Cesium.ShadowMode.DISABLED;
    g.shadows = v;
    panel.log("model.shadows =", k, "| viewer.shadows =", viewer.shadows);
  })
  .select("distanceDisplayCondition", DISTANCE_DISPLAY, "Her mesafede (undefined)", panel.setter(g, "distanceDisplayCondition", "model"));

panel
  .section(
    "Işıklandırma",
    "imageBasedLightingFactor: ortam (IBL) ışığının diffuse ve specular katkısı. lightColor: modeli aydınlatan ışığın rengi (Color). " +
      "environmentMapOptions: dinamik ortam haritası ayarları.",
  )
  .slider("imageBasedLightingFactor (diffuse)", { min: 0, max: 1, step: 0.05, value: 1 }, (v) => {
    const f = g.imageBasedLightingFactor?.getValue() ?? new Cesium.Cartesian2(1, 1);
    g.imageBasedLightingFactor = new Cesium.Cartesian2(v, f.y);
    panel.log("model.imageBasedLightingFactor =", g.imageBasedLightingFactor.getValue());
  })
  .slider("imageBasedLightingFactor (specular)", { min: 0, max: 1, step: 0.05, value: 1 }, (v) => {
    const f = g.imageBasedLightingFactor?.getValue() ?? new Cesium.Cartesian2(1, 1);
    g.imageBasedLightingFactor = new Cesium.Cartesian2(f.x, v);
    panel.log("model.imageBasedLightingFactor =", g.imageBasedLightingFactor.getValue());
  })
  .select(
    "lightColor",
    {
      "undefined (sahne ışığı)": undefined,
      "Turuncu gün batımı": new Cesium.Color(1.0, 0.5, 0.2),
      "Mavi": new Cesium.Color(0.3, 0.5, 1.0),
      "Karanlık": new Cesium.Color(0.05, 0.05, 0.05),
    },
    "undefined (sahne ışığı)",
    panel.setter(g, "lightColor", "model"),
    "Color",
  )
  .select(
    "environmentMapOptions",
    {
      "undefined (varsayılan)": undefined,
      "{ enabled: false }": { enabled: false },
      "{ brightness: 3.0 }": { brightness: 3.0 },
      "{ saturation: 0.0 } (gri ortam)": { saturation: 0.0 },
    },
    "undefined (varsayılan)",
    panel.setter(g, "environmentMapOptions", "model"),
  );

panel
  .section(
    "Düğümler",
    "nodeTransformations: modeldeki adlandırılmış düğümleri (node) taşır, döndürür, ölçekler. " +
      "articulations: AGI_articulations uzantısı olan modellerdeki eklemleri ayarlar; CesiumDrone bu uzantıyı içermez.",
  )
  .select(
    "nodeTransformations",
    {
      "undefined": undefined,
      "Anten 3 kat büyük (Antenna_low)": () => ({
        Antenna_low: new Cesium.NodeTransformationProperty({ scale: new Cesium.Cartesian3(3, 3, 3) }),
      }),
      "Kamera lensi 4 kat büyük (Lens_low)": () => ({
        Lens_low: new Cesium.NodeTransformationProperty({ scale: new Cesium.Cartesian3(4, 4, 4) }),
      }),
      "Gövde 0.3 m yukarı (Body_low)": () => ({
        Body_low: new Cesium.NodeTransformationProperty({ translation: new Cesium.Cartesian3(0, 0, 0.3) }),
      }),
    },
    "undefined",
    panel.setter(g, "nodeTransformations", "model"),
  )
  .select(
    "articulations",
    { "undefined": undefined, '{ "Gimbal Pitch": -30 }': { "Gimbal Pitch": -30 } },
    "undefined",
    (v, k) => {
      g.articulations = v;
      panel.log("model.articulations =", k, "→ CesiumDrone'da articulation olmadığı için görsel değişiklik olmaz");
    },
  )
  .button("Düğüm adlarını yazdır", () => {
    const primitive = viewer.scene.primitives._primitives
      .flatMap((p) => p._primitives ?? [p])
      .find((p) => p instanceof Cesium.Model);
    const names = primitive?.sceneGraph?._runtimeNodes?.map((n) => n._name) ?? [];
    panel.log("Model düğümleri:", names.join(", ") || "(model henüz yüklenmedi)");
  });

panel
  .section(
    "Kesme ve shader",
    "clippingPlanes modelin bir kısmını keser. customShader GLSL ile modelin görünümünü değiştirir.",
  )
  .select(
    "clippingPlanes",
    {
      "undefined": undefined,
      "Üst yarıyı kes (normal 0, 0, -1)": () =>
        new Cesium.ClippingPlaneCollection({
          planes: [new Cesium.ClippingPlane(new Cesium.Cartesian3(0, 0, -1), 0.0)],
          edgeWidth: 2.0,
          edgeColor: Cesium.Color.YELLOW,
        }),
      "Sağ yarıyı kes (normal -1, 0, 0)": () =>
        new Cesium.ClippingPlaneCollection({
          planes: [new Cesium.ClippingPlane(new Cesium.Cartesian3(-1, 0, 0), 0.0)],
          edgeWidth: 2.0,
          edgeColor: Cesium.Color.CYAN,
        }),
    },
    "undefined",
    panel.setter(g, "clippingPlanes", "model"),
  )
  .select(
    "customShader",
    {
      "undefined": undefined,
      "Yüksekliğe göre renk": () =>
        new Cesium.CustomShader({
          fragmentShaderText: `
            void fragmentMain(FragmentInput fsInput, inout czm_modelMaterial material) {
              float h = clamp(fsInput.attributes.positionMC.z * 2.0 + 0.5, 0.0, 1.0);
              material.diffuse = mix(vec3(0.1, 0.3, 1.0), vec3(1.0, 0.2, 0.1), h);
            }`,
        }),
      "Siyah-beyaz": () =>
        new Cesium.CustomShader({
          fragmentShaderText: `
            void fragmentMain(FragmentInput fsInput, inout czm_modelMaterial material) {
              float g = dot(material.diffuse, vec3(0.299, 0.587, 0.114));
              material.diffuse = vec3(g);
            }`,
        }),
    },
    "undefined",
    panel.setter(g, "customShader", "model"),
  );

panel.log("Model eklendi:", g.uri.getValue(), "| konum:", `${HOME.lon}, ${HOME.lat}, 30 m`);

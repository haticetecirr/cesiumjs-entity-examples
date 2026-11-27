import * as Cesium from "cesium";

/**
 * Örneklerde kullanılan küçük kontrol paneli.
 *
 * Sol üstte, bir Graphics/Entity seçeneğinin değerini değiştirmeye yarayan
 * kaydırıcı, onay kutusu, açılır liste gibi kontroller; sağ altta da konsola
 * yazılanları ekranda gösteren bir "Çıktı" kutusu oluşturur.
 *
 * @param {object} options
 * @param {string} options.title Panel başlığı (ör. "Entity.polyline")
 * @param {string} [options.description] Kısa açıklama (HTML olabilir)
 * @param {string} [options.docUrl] İlgili Cesium dokümantasyon sayfası
 */
export function createPanel({ title, description, docUrl }) {
  const panel = document.createElement("div");
  panel.className = "demo-panel";
  panel.innerHTML = `
    <div class="demo-panel__header">
      <h1>${title}</h1>
      <button class="demo-panel__toggle" title="Paneli daralt/genişlet">–</button>
    </div>
    <div class="demo-panel__body">
      ${description ? `<p class="demo-panel__desc">${description}</p>` : ""}
      ${docUrl ? `<p class="demo-panel__doc"><a href="${docUrl}" target="_blank" rel="noreferrer">Cesium dokümantasyonu ↗</a></p>` : ""}
    </div>`;
  document.body.appendChild(panel);

  const body = panel.querySelector(".demo-panel__body");
  const toggle = panel.querySelector(".demo-panel__toggle");
  toggle.addEventListener("click", () => {
    const collapsed = panel.classList.toggle("is-collapsed");
    toggle.textContent = collapsed ? "+" : "–";
  });

  const output = document.createElement("div");
  output.className = "demo-output";
  output.innerHTML = `<div class="demo-output__header"><span>Çıktı (konsol)</span><button title="Temizle">Temizle</button></div><pre></pre>`;
  document.body.appendChild(output);
  const pre = output.querySelector("pre");
  output.querySelector("button").addEventListener("click", () => (pre.textContent = ""));

  let container = body;

  function row(label, hint) {
    const el = document.createElement("label");
    el.className = "demo-row";
    el.innerHTML = `<span class="demo-row__label"><code>${label}</code>${hint ? `<small>${hint}</small>` : ""}</span>`;
    container.appendChild(el);
    return el;
  }

  function format(value) {
    if (value === undefined) return "undefined";
    if (value === null) return "null";
    if (typeof value === "string") return value;
    if (typeof value === "number" || typeof value === "boolean") return String(value);
    if (value instanceof Cesium.JulianDate) return Cesium.JulianDate.toIso8601(value, 0);
    if (value instanceof Cesium.Color) return value.toCssColorString();
    if (value instanceof Cesium.Cartesian3) {
      return `Cartesian3(${value.x.toFixed(1)}, ${value.y.toFixed(1)}, ${value.z.toFixed(1)})`;
    }
    const typeName = value.constructor?.name;
    if (typeName && /Property|Graphics|Entity$/.test(typeName)) return typeName;
    try {
      return JSON.stringify(value);
    } catch {
      return String(value);
    }
  }

  const api = {
    /** Yeni bir başlıklı bölüm açar; sonraki kontroller bu bölüme eklenir. */
    section(name, note) {
      const sec = document.createElement("fieldset");
      sec.className = "demo-section";
      sec.innerHTML = `<legend>${name}</legend>${note ? `<p class="demo-section__note">${note}</p>` : ""}`;
      body.appendChild(sec);
      container = sec;
      return api;
    },

    /** Sayısal değer için kaydırıcı. */
    slider(label, { min, max, step = 1, value, hint }, onChange) {
      const el = row(label, hint);
      el.insertAdjacentHTML(
        "beforeend",
        `<span class="demo-row__control"><input type="range" min="${min}" max="${max}" step="${step}" value="${value}"><output>${value}</output></span>`,
      );
      const input = el.querySelector("input");
      const out = el.querySelector("output");
      input.addEventListener("input", () => {
        const v = Number(input.value);
        out.textContent = v;
        onChange(v);
      });
      return api;
    },

    /** Boolean değer için onay kutusu. */
    checkbox(label, value, onChange, hint) {
      const el = row(label, hint);
      el.insertAdjacentHTML(
        "beforeend",
        `<span class="demo-row__control"><input type="checkbox" ${value ? "checked" : ""}></span>`,
      );
      const input = el.querySelector("input");
      input.addEventListener("change", () => onChange(input.checked));
      return api;
    },

    /**
     * Açılır liste. choices bir nesne ({etiket: değer}) ya da dizi olabilir.
     * Değer bir fonksiyonsa seçildiğinde çağrılıp sonucu kullanılır (ör. her
     * seçimde yeni bir MaterialProperty üretmek için).
     */
    select(label, choices, initialKey, onChange, hint) {
      const entries = Array.isArray(choices)
        ? choices.map((c) => [String(c), c])
        : Object.entries(choices);
      const el = row(label, hint);
      const select = document.createElement("select");
      for (const [key] of entries) {
        const opt = document.createElement("option");
        opt.value = key;
        opt.textContent = key;
        if (key === String(initialKey)) opt.selected = true;
        select.appendChild(opt);
      }
      const wrap = document.createElement("span");
      wrap.className = "demo-row__control";
      wrap.appendChild(select);
      el.appendChild(wrap);
      select.addEventListener("change", () => {
        const entry = entries.find(([key]) => key === select.value);
        const value = typeof entry[1] === "function" ? entry[1]() : entry[1];
        onChange(value, entry[0]);
      });
      return api;
    },

    /** Renk seçici; onChange'e Cesium.Color verir. alpha 0-1 arası. */
    color(label, hex, onChange, { alpha = 1, hint } = {}) {
      const el = row(label, hint);
      el.insertAdjacentHTML(
        "beforeend",
        `<span class="demo-row__control"><input type="color" value="${hex}"></span>`,
      );
      const input = el.querySelector("input");
      input.addEventListener("input", () =>
        onChange(Cesium.Color.fromCssColorString(input.value).withAlpha(alpha)),
      );
      return api;
    },

    /** Serbest metin kutusu. */
    text(label, value, onChange, hint) {
      const el = row(label, hint);
      el.insertAdjacentHTML(
        "beforeend",
        `<span class="demo-row__control"><input type="text" value="${String(value).replace(/"/g, "&quot;")}"></span>`,
      );
      const input = el.querySelector("input");
      input.addEventListener("input", () => onChange(input.value));
      return api;
    },

    /** Düğme. */
    button(label, onClick) {
      const btn = document.createElement("button");
      btn.className = "demo-button";
      btn.textContent = label;
      btn.addEventListener("click", onClick);
      container.appendChild(btn);
      return api;
    },

    /** Bölüme açıklama paragrafı ekler. */
    note(html) {
      const p = document.createElement("p");
      p.className = "demo-section__note";
      p.innerHTML = html;
      container.appendChild(p);
      return api;
    },

    /**
     * target[name] = değer ataması yapan ve bunu Çıktı kutusuna yazan bir
     * fonksiyon döndürür. Kontrollerin onChange parametresi olarak kullanılır.
     * Açılır listelerde değer yerine seçilen etiket yazılır.
     *
     * @example panel.slider("width", {...}, panel.setter(entity.polyline, "width", "polyline"))
     */
    setter(target, name, prefix) {
      return (value, key) => {
        target[name] = value;
        api.log(`${prefix ? `${prefix}.` : ""}${name} =`, key ?? value);
      };
    },

    /** Hem tarayıcı konsoluna hem ekrandaki Çıktı kutusuna yazar. */
    log(...args) {
      console.log(...args);
      const line = args.map(format).join(" ");
      pre.textContent += `${line}\n`;
      pre.scrollTop = pre.scrollHeight;
      return api;
    },

    /** Çıktı kutusunu temizler. */
    clearLog() {
      pre.textContent = "";
      return api;
    },
  };
  return api;
}

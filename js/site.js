/* Christiaan & Leon: versleten of hersteld, wat is er stuk, en een bon */
(function () {
  "use strict";
  var K = window.Kit, $ = K.$, $$ = K.$$;
  document.documentElement.style.setProperty("--nerf", "url(\"data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="220" height="220"><filter id="n" x="0" y="0" width="100%" height="100%"><feTurbulence type="turbulence" baseFrequency=".11" numOctaves="3" seed="4" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 .12  0 0 0 0 .05  0 0 0 0 .02  0 0 0 1.3 -.12"/></filter><rect width="220" height="220" filter="url(#n)"/></svg>') + "\")");

  /* laadscherm: naald en draad gaan van boven naar onder door het leer */
  var st = [], naald;
  Laad({ duur: 1750, weg: 920,
    begin: function (b) { var s = $("[data-naad]", b), W = innerWidth, H = innerHeight, n = Math.ceil(H / 40), u = "", x = W / 2; s.setAttribute("viewBox", "0 0 " + W + " " + H); for (var i = 0; i < n; i++) { var y = i * 40 + 14; u += '<g fill="#2a1206"><ellipse cx="' + (x - 17) + '" cy="' + y + '" rx="3.4" ry="2.4"/><ellipse cx="' + (x + 17) + '" cy="' + (y + 13) + '" rx="3.4" ry="2.4"/></g><path pathLength="1" d="M' + (x - 17) + " " + y + "L" + (x + 17) + " " + (y + 13) + '" stroke="#f0cf96" stroke-width="5" stroke-linecap="round" stroke-dasharray="1 2" stroke-dashoffset="1" style="filter:drop-shadow(0 2px 1px rgba(0,0,0,.5))"/>'; } s.innerHTML = u + '<g data-n><path d="M0 0C30-16 60 14 96-8" stroke="#f0cf96" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M96-8 206-46l-108 46c-6 2-8-6-2-8Z" fill="#dfe3e6" stroke="#8b9298"/></g>'; st = $$("path[pathLength]", s); naald = $("[data-n]", s); },
    teken: function (v, s) { var q = v * st.length, i = Math.min(st.length - 1, Math.floor(q)), d = Math.min(1, q - i); st.forEach(function (p, k) { p.style.strokeDashoffset = k < i ? 0 : k === i ? 1 - d : 1; p.style.opacity = k < i || (k === i && d > .05) ? 1 : 0; }); naald.setAttribute("transform", "translate(" + (innerWidth / 2 - 17 + 34 * d) + " " + (i * 40 + 14 + 13 * d) + ") rotate(" + Math.sin(s * 26) * 13 + ")"); naald.style.opacity = v > .97 ? 0 : 1; } });

  /* schuiven tussen versleten en hersteld */
  var vg = $("[data-vergelijk]"), sch = $("[data-schuif]");
  function zet(w) { vg.style.setProperty("--s", w + "%"); }
  sch.addEventListener("input", function () { zet(+sch.value); });
  if (!K.rust) document.addEventListener("site-open", function () { var t0 = 0, a = 38, stop = false; ["pointerdown", "keydown"].forEach(function (g) { sch.addEventListener(g, function () { stop = true; }, { once: true }); }); requestAnimationFrame(function f(n) { if (!t0) t0 = n; var q = (n - t0 - 500) / 2300; if (q < 0) return requestAnimationFrame(f); if (stop || q >= 1) { if (!stop) { sch.value = 50; zet(50); } return; } var w = q < .45 ? 38 + 44 * (1 - Math.cos(q / .45 * Math.PI)) / 2 : 82 - 32 * (1 - Math.cos((q - .45) / .55 * Math.PI)) / 2; sch.value = w; zet(w); requestAnimationFrame(f); }); });

  /* wat is er stuk */
  var T = { hak: ["hak", "Nieuwe hak eronder"], zool: ["zool", "Zool zit weer vast"], neus: ["kleur en krassen", "Opgekleurd en gepoetst"], stiksel: ["naad stikken", "Naad opnieuw gestikt"], veter: ["veter", "Nieuwe veter erin"], anders: ["iets anders", "Schrijf hieronder wat er scheelt"] }, aan = {}, w = $("[data-werk]"), soort = "", f = $("[data-form]"), fotos = K.fotos($("[data-fotos]"), $("[data-fotorij]"), 4);
  function werk() { return Object.keys(T).filter(function (k) { return aan[k]; }).map(function (k) { return T[k][0]; }); }
  function bon() { var b = function (n, t) { $('[data-b="' + n + '"]').textContent = t || "\u2026"; }; b("naam", f.elements.naam.value.trim()); b("soort", soort); b("werk", werk().join(", ")); }
  $("[data-delen]").addEventListener("click", function (e) { var b = e.target.closest("[data-d]"); if (!b) return; var k = b.dataset.d; aan[k] = !aan[k]; b.setAttribute("aria-pressed", aan[k]); w.classList.toggle(k, aan[k]); $("[data-zeg]").textContent = aan[k] ? T[k][1] : werk().length ? "Te doen: " + werk().join(", ") : "Duid aan wat er scheelt"; bon(); });
  K.keuze($("[data-soort]"), function (v) { soort = v; bon(); }); f.addEventListener("input", bon);
  var nu = K.nu(); $("[data-datum]").textContent = nu.d + " " + K.maanden[nu.m] + " " + nu.j;
  f.addEventListener("submit", function (e) {
    e.preventDefault(); var x = f.elements.extra.value.trim(), n = f.elements.naam.value.trim(), mis = []; if (!werk().length && !x) mis.push("duid aan wat er stuk is"); if (!soort) mis.push("kies welke schoen het is"); if (!n) mis.push("vul je naam in");
    $("[data-fout]").textContent = mis.length ? "Nog even: " + K.lijst(mis) + "." : ""; if (mis.length) return;
    K.bericht({ kop: "Je vraag voor de schoenmaker", naar: "Christiaan & Leon, 0477 50 17 28", via: "sms", fotos: fotos, tekst: "Dag Chris,\n\nLoont het nog om deze te herstellen?\nPaar: " + soort + (werk().length ? "\nTe doen: " + werk().join(", ") : "") + (x ? "\n" + x : "") + (fotos.length ? "\nIk stuur " + (fotos.length === 1 ? "een foto" : fotos.length + " foto's") + " mee." : "") + "\n\nGroeten,\n" + n });
  });
})();

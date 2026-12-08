// product.html#<item>: draws the outfit item with the template's own product page component
// (webshop-product-page-section from renderers/webshop.js), then "Worn with" for the rest of the outfit.
(function () {
  var R = window.WEBAGEN_RENDERERS, I = (window.STRIDE || {}).items || {}, keys = Object.keys(I);
  var slug = decodeURIComponent(location.hash.slice(1)), it = I[slug] || I[keys[0]];
  if (!it) return;
  var draw = function (name, props) { return R[name].render(props).replace(/ is-static/g, ""); };
  document.getElementById("pdp").innerHTML = draw("webshop-product-page-section", it.product);
  document.getElementById("worn").innerHTML = draw("webshop-cross-sell-section", it.worn);
  document.getElementById("page-data").textContent = JSON.stringify({ product: it.bag, athlete: it.athlete });
  document.title = it.product.title + " · " + it.product.eyebrow + " · Stride";
  // the rest of the prototype keeps its own renderers (bag, menu, search); the product page stays available
  if (window.__R0) Object.keys(window.__R0).forEach(function (k) { R[k] = window.__R0[k]; });
  window.addEventListener("hashchange", function () { location.reload(); });
})();

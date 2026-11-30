// Shared by every page of every site and prototype. Include it once per page, before </body>, with a path
// relative to the page, e.g. <script src="../../frame.js"></script>.
// Inside the main page (index.html) it tells the frame which page is open, so the address bar, the page list
// and back/forward follow links inside the site. Opened on its own, it does nothing.
(function () {
  if (window.parent === window) return;
  try {
    // The page's path from the repo root (where frame.js lives), e.g. astrosynapse.ai/website/research/asai.html
    var root = new URL(".", document.currentScript.src).href;
    var here = location.href.split(/[?#]/)[0];
    var page = here.indexOf(root) === 0 ? decodeURIComponent(here.slice(root.length)) : location.pathname.split("/").pop();
    if (!page || page.slice(-1) === "/") page += "index.html";
    window.parent.postMessage({ designFrame: { page: page, title: document.title } }, "*");
  } catch (e) {}
})();

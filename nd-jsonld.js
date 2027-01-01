(function () {
  "use strict";
  // Structured data for the NekoDroid home page: links it to Nishal K and NKcodex.
  var path = location.pathname.replace(/\/+$/, "");
  if (path !== "" && path !== "/index") return;
  if (document.getElementById("nd-jsonld-software")) return;
  var person = { "@id": "https://nishal.dev/#person", name: "Nishal K", url: "https://nishal.dev" };
  var data = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": "https://docs.nekodroid.tech/#software",
    name: "NekoDroid",
    url: "https://docs.nekodroid.tech/",
    description: "Run ARM programs and small Android APKs in your browser. Written in Rust, compiled to WebAssembly.",
    applicationCategory: "DeveloperApplication",
    operatingSystem: "Web browser",
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    license: "https://opensource.org/license/mit",
    codeRepository: "https://github.com/nishal21/NekoDroid",
    author: person,
    creator: person,
    publisher: { "@id": "https://nkcodex.nishal.dev/#org", name: "NKcodex", url: "https://nkcodex.nishal.dev" }
  };
  var s = document.createElement("script");
  s.type = "application/ld+json";
  s.id = "nd-jsonld-software";
  s.textContent = JSON.stringify(data);
  document.head.appendChild(s);
})();

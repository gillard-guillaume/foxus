// background.js — Foxus optimized and stable (Manifest V2)

let allowedSites = new Set();

// Load allowed sites from storage at startup
browser.storage.local.get("allowedSites").then((result) => {
  allowedSites = new Set(result.allowedSites || []);
  console.log("✅ Foxus started with allowed sites:", [...allowedSites]);
});

// Update allowed sites dynamically when storage changes
browser.storage.onChanged.addListener((changes, area) => {
  if (area === "local" && changes.allowedSites) {
    allowedSites = new Set(changes.allowedSites.newValue || []);
    console.log("🔄 Allowed sites updated:", [...allowedSites]);
  }
});

// Function that blocks or redirects disallowed sites
function blockOrRedirect(details) {
  try {
    const url = new URL(details.url);
    const hostname = url.hostname.replace(/^www\./, "");

    // ✅ Allow if hostname or one of its parent domains is allowed
    for (const allowed of allowedSites) {
      if (hostname === allowed || hostname.endsWith("." + allowed)) {
        return; // Allow request
      }
    }

    // 🚫 Otherwise, redirect to local blocked.html
    console.log("🚫 Blocked:", hostname);
    return { redirectUrl: browser.runtime.getURL("blocked.html") };
  } catch (err) {
    console.error("Error processing request:", err);
  }
}

// Intercept requests for full pages and iframes
browser.webRequest.onBeforeRequest.addListener(
  blockOrRedirect,
  { urls: ["<all_urls>"], types: ["main_frame", "sub_frame"] },
  ["blocking"]
);

console.log("🦊 Foxus background script loaded and ready");

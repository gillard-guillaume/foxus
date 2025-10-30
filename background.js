// background.js — redirect blocked sites to a local "blocked.html" page

let allowedSites = [];

// Load allowed sites at startup
browser.storage.local.get("allowedSites").then((result) => {
  allowedSites = result.allowedSites || [];
});

// Update the list when it changes
browser.storage.onChanged.addListener((changes, area) => {
  if (area === "local" && changes.allowedSites) {
    allowedSites = changes.allowedSites.newValue || [];
  }
});

// Block or redirect logic
function blockOrRedirect(details) {
  const url = new URL(details.url);
  const hostname = url.hostname.replace(/^www\./, "");

  if (!allowedSites.includes(hostname)) {
    console.log("🚫 Blocked and redirected:", hostname);

    // Redirect to the local blocked.html page inside the extension
    return {
      redirectUrl: browser.runtime.getURL("blocked.html")
    };
  }
}

// Intercept all outgoing web requests
browser.webRequest.onBeforeRequest.addListener(
  blockOrRedirect,
  { urls: ["<all_urls>"] },
  ["blocking"]
);

console.log("✅ Foxus background script with redirection loaded");

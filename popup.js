// popup.js

const input = document.getElementById("siteInput");
const list = document.getElementById("siteList");
const addBtn = document.getElementById("addBtn");

// Show the actual list
async function refreshList() {
  const { allowedSites = [] } = await browser.storage.local.get("allowedSites");
  list.innerHTML = "";

  allowedSites.forEach((site) => {
    const li = document.createElement("li");
    li.textContent = site;
    li.addEventListener("click", async () => {
      // Deleting site option
      const updated = allowedSites.filter((s) => s !== site);
      await browser.storage.local.set({ allowedSites: updated });
      refreshList();
    });
    list.appendChild(li);
  });
}


addBtn.addEventListener("click", async () => {
  const site = input.value.trim().replace(/^https?:\/\//, "");
  if (!site) return;

  const { allowedSites = [] } = await browser.storage.local.get("allowedSites");
  if (!allowedSites.includes(site)) {
    allowedSites.push(site);
    await browser.storage.local.set({ allowedSites });
  }
  input.value = "";
  refreshList();
});

refreshList();

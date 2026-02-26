function getRootDomain(url) {
  try {
    return new URL(url).hostname;
  } catch {
    return null;
  }
}

document.addEventListener("DOMContentLoaded", async () => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  const domain = getRootDomain(tab.url);
  if (!domain) return;

  document.getElementById("domain").textContent = domain;

  const data = await chrome.storage.local.get(domain);
  if (data[domain]) {
    document.getElementById("code").value = data[domain];
  }

  document.getElementById("save").addEventListener("click", async () => {
    const code = document.getElementById("code").value;
    await chrome.storage.local.set({ [domain]: code });
    document.getElementById("status").textContent = "Saved!";
    setTimeout(() => (document.getElementById("status").textContent = ""), 1500);
  });
});

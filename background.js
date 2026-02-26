chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status !== "complete" || !tab.url) return;

  let domain;
  try {
    domain = new URL(tab.url).hostname;
  } catch {
    return;
  }

  chrome.storage.local.get(domain, (data) => {
    const code = data[domain];
    if (code) {
      chrome.scripting.executeScript({
        target: { tabId },
        world: "MAIN",
        func: (js) => {
          const s = document.createElement("script");
          s.textContent = js;
          document.documentElement.appendChild(s);
          s.remove();
        },
        args: [code],
      });
    }
  });
});

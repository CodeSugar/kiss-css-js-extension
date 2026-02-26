const domain = window.location.hostname;

chrome.storage.local.get(domain, (data) => {
  const code = data[domain];
  if (code) {
    const script = document.createElement("script");
    script.textContent = code;
    document.documentElement.appendChild(script);
  }
});

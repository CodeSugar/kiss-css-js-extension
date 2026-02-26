# KISS JS Injector

A dead-simple browser extension to inject custom JavaScript into any website, matched by domain.

## How it works

1. Click the extension icon on any site
2. A popup shows the current domain and a text box
3. Write your JavaScript, hit **Save**
4. Your code runs automatically on every visit to that domain

No validation — if your code has errors, they show up in the browser console.

## Install

1. Go to `chrome://extensions`
2. Enable **Developer mode**
3. Click **Load unpacked** and select this folder

Or download the latest zip from [Releases](../../releases), unzip it, and load it the same way.

## Files

```
manifest.json  - Extension manifest (V3)
popup.html     - Popup UI
popup.js       - Save/load JS per domain
background.js  - Injects saved JS into pages via service worker
```

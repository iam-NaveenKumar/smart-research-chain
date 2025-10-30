// background.js

// Create a context menu item on installation.
chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "smart-research-chain-analyze",
    title: "Analyze with Smart Research Chain",
    contexts: ["selection"]
  });
});

// Listener for when the context menu item is clicked.
chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === "smart-research-chain-analyze" && info.selectionText) {
    // Store the selected text in local storage for the popup to access.
    chrome.storage.local.set({ selectedText: info.selectionText });
  }
});

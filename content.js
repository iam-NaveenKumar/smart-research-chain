// content.js

let debounceTimer;

// Function to handle and store text selection.
const handleSelection = () => {
  const selectedText = window.getSelection().toString().trim();
  // Only store if there is a selection, to avoid clearing on every click.
  if (selectedText.length > 0) {
    chrome.storage.local.set({ selectedText: selectedText });
  }
};

// Listen for mouse up events to capture the final selection, debounced for performance.
document.addEventListener('mouseup', () => {
  clearTimeout(debounceTimer);
  debounceTimer = setTimeout(handleSelection, 100);
});

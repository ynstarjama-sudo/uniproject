(async () => {
    // Dynamic imports for modern modular extension structure
    const { initExtractor } = await import(chrome.runtime.getURL('extractor/youtube.js'));
    const { syncCaptions } = await import(chrome.runtime.getURL('core/sync.js'));
    const { initClickHandler } = await import(chrome.runtime.getURL('interaction/clickHandler.js'));

    console.log("Caption Translator Initialized");

    // Initialize the extractor with the sync engine
    initExtractor((text) => {
        syncCaptions(text);
    });

    // Initialize interaction (clicks for translation)
    initClickHandler();
})();

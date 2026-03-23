export function createObserver(target, callback, config = { childList: true, subtree: true, characterData: true }) {
    if (!target) return null;
    const observer = new MutationObserver((mutations) => {
        callback(mutations);
    });
    observer.observe(target, config);
    return observer;
}

import { createObserver } from '../utils/observer.js';
import { normalize, mergeSegments } from '../core/normalizer.js';

export function initExtractor(onUpdate) {
    let lastText = "";

    // Strategy 1: DOM Observation (Live segments)
    const observeDOM = () => {
        const container = document.querySelector('.ytp-caption-window-container');
        if (!container) return setTimeout(observeDOM, 1000);

        createObserver(container, () => {
            const segments = document.querySelectorAll('.ytp-caption-segment');
            const text = normalize(mergeSegments(Array.from(segments)));
            
            if (text && text !== lastText) {
                lastText = text;
                onUpdate(text);
            }
        });
    };

    // Strategy 2: Fallback to Track (if available or for background sync)
    // Note: This is more complex on YT as it needs intercepting network or reading hidden tracks.
    // For now, we focus on the highly reliable DOM observation which remains active even if hidden via CSS.

    observeDOM();
}

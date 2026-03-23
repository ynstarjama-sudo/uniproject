import { state } from './state.js';
import { renderOverlay } from '../ui/overlay.js';

export function syncCaptions(newText) {
    // Use the state to check if text has changed (normalization already done in extractor)
    const hasChanged = state.updateCaption(newText);
    
    if (hasChanged) {
        // Debounce / limit rendering frequency if necessary
        // For now, we render only when there's an actual text change
        renderOverlay(newText);
    }
}

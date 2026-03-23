import { createElement } from '../utils/dom.js';

let overlayElement = null;

export function renderOverlay(text) {
    if (!overlayElement) {
        overlayElement = createElement('div', 'caption-translator-overlay');
        document.body.appendChild(overlayElement);
    }
    
    // Clear and create clickable spans for each word
    overlayElement.innerHTML = '';
    
    if (!text) {
        overlayElement.style.display = 'none';
        return;
    }
    
    overlayElement.style.display = 'block';
    
    const words = text.split(' ');
    words.forEach(word => {
        const span = document.createElement('span');
        span.textContent = word;
        overlayElement.appendChild(span);
        overlayElement.appendChild(document.createTextNode(' '));
    });
}

export function hideOverlay() {
    if (overlayElement) overlayElement.style.display = 'none';
}

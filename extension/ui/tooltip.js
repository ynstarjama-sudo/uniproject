import { createElement } from '../utils/dom.js';

let tooltipElement = null;

export function showTooltip(word, translation, x, y) {
    if (!tooltipElement) {
        tooltipElement = createElement('div', 'caption-translator-tooltip');
        document.body.appendChild(tooltipElement);
    }
    
    tooltipElement.textContent = `${word}: ${translation}`;
    tooltipElement.style.left = `${x}px`;
    tooltipElement.style.top = `${y - 40}px`;
    tooltipElement.style.display = 'block';
    
    // Auto-dismiss on next click anywhere
    const dismiss = () => {
        tooltipElement.style.display = 'none';
        document.removeEventListener('mousedown', dismiss);
    };
    setTimeout(() => document.addEventListener('mousedown', dismiss), 10);
}

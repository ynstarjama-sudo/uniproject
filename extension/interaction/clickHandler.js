import { state } from '../core/state.js';
import { showTooltip } from '../ui/tooltip.js';

const TRANSLATION_API_URL = "https://uniproject-k69g.onrender.com/translate";

async function requestTranslation(word) {
    // Check cache first
    const cached = state.getTranslation(word);
    if (cached) return cached;
    
    try {
        const res = await fetch(TRANSLATION_API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ text: word, target: "ar" })
        });
        
        if (!res.ok) throw new Error("API call failed");
        
        const data = await res.json();
        const translation = data.result || "No translation";
        
        // Update cache
        state.setTranslation(word, translation);
        return translation;
    } catch (err) {
        console.error("Translation error:", err);
        return "Error fetching translation";
    }
}

export function initClickHandler() {
    document.addEventListener('click', async (e) => {
        const overlay = document.getElementById('caption-translator-overlay');
        if (!overlay || !overlay.contains(e.target) || e.target.tagName !== 'SPAN') return;
        
        const video = document.querySelector('video.html5-main-video');
        if (!video || !video.paused) {
            console.log("Translation only works when video is paused");
            return;
        }
        
        const word = e.target.textContent.replace(/[.,/#!$%^&*;:{}=\-_`~()]/g,"");
        const translation = await requestTranslation(word);
        
        showTooltip(word, translation, e.clientX, e.clientY);
    });
}

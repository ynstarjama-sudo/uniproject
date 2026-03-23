export function normalize(text) {
    if (!text) return "";
    
    // Trim and remove extra spaces/newlines
    let normalized = text.trim().replace(/\s+/g, ' ');
    
    // Remove duplicates if fragments are repeated (sometimes happens in YouTube DOM)
    // Basic deduplication: if the string consists of two identical halves
    const middle = Math.floor(normalized.length / 2);
    const left = normalized.substring(0, middle).trim();
    const right = normalized.substring(middle).trim();
    if (left === right && left.length > 0) {
        normalized = left;
    }
    
    return normalized;
}

export function mergeSegments(segments) {
    if (!segments || segments.length === 0) return "";
    return segments.map(s => s.innerText || s).join(" ");
}

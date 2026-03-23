export const state = {
    currentCaption: "",
    lastCaption: "",
    isPaused: false,
    translationCache: new Map(),
    
    updateCaption(text) {
        if (this.currentCaption !== text) {
            this.lastCaption = this.currentCaption;
            this.currentCaption = text;
            return true;
        }
        return false;
    },
    
    setPaused(status) {
        this.isPaused = status;
    },
    
    getTranslation(word) {
        return this.translationCache.get(word.toLowerCase());
    },
    
    setTranslation(word, translation) {
        this.translationCache.set(word.toLowerCase(), translation);
    }
};

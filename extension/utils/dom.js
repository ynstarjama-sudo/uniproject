export function createElement(tag, id, styles = {}) {
    const el = document.createElement(tag);
    if (id) el.id = id;
    Object.assign(el.style, styles);
    return el;
}

export function getYTVideoPlayer() {
    return document.querySelector('video.html5-main-video');
}

export function getYTSubtitlesContainer() {
    return document.querySelector('.ytp-caption-window-container');
}

/* =====================================================================
   ambient.js — lightweight static photo mount helper
   Animations, parallax, and heavy DOM layers removed for fast rendering.
   ===================================================================== */
(function () {
    'use strict';

    function onReady(fn) {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', fn, { once: true });
        } else {
            fn();
        }
    }

    function buildPhotoMount() {
        var img = document.querySelector('.profile-card img') ||
                  document.querySelector('.profile img');

        if (!img || !img.parentNode) return;
        if (img.closest && img.closest('.photo-frame')) return;

        var frame = document.createElement('div');
        frame.className = 'photo-frame';

        var inner = document.createElement('div');
        inner.className = 'photo-inner';

        img.parentNode.insertBefore(frame, img);
        frame.appendChild(inner);
        inner.appendChild(img);
    }

    onReady(function () {
        if (!document.querySelector('.bg')) {
            var bg = document.createElement('div');
            bg.className = 'bg';
            document.body.insertBefore(bg, document.body.firstChild);
        }
        buildPhotoMount();
    });
})();

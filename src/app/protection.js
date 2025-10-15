// ===== Advanced Website Protection =====
(function() {
    'use strict';

    // Check if user is on mobile device - disable protection for mobile
    if (/Mobi|Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)) {
        // Enable basic protection for mobile but disable developer tools blocking
        // Allow right-click and F12 on mobile for better UX
        return;
    }

    // Disable right-click
    document.addEventListener('contextmenu', function(e) {
        e.preventDefault();
        showProtectionAlert('⚠️ النقر بالزر الأيمن معطل لحماية المحتوى');
        return false;
    });

    // Disable keyboard shortcuts
    document.addEventListener('keydown', function(e) {
        // F12
        if (e.keyCode === 123) {
            e.preventDefault();
            showProtectionAlert('⚠️ أدوات المطور معطلة لحماية الموقع');
            return false;
        }
        // Ctrl+Shift+I
        if (e.ctrlKey && e.shiftKey && e.keyCode === 73) {
            e.preventDefault();
            showProtectionAlert('⚠️ أدوات المطور معطلة لحماية الموقع');
            return false;
        }
        // Ctrl+Shift+J
        if (e.ctrlKey && e.shiftKey && e.keyCode === 74) {
            e.preventDefault();
            showProtectionAlert('⚠️ أدوات المطور معطلة لحماية الموقع');
            return false;
        }
        // Ctrl+Shift+C
        if (e.ctrlKey && e.shiftKey && e.keyCode === 67) {
            e.preventDefault();
            showProtectionAlert('⚠️ أدوات المطور معطلة لحماية الموقع');
            return false;
        }
        // Ctrl+U (View Source)
        if (e.ctrlKey && e.keyCode === 85) {
            e.preventDefault();
            showProtectionAlert('⚠️ عرض المصدر معطل لحماية الموقع');
            return false;
        }
        // Ctrl+S (Save)
        if (e.ctrlKey && e.keyCode === 83) {
            e.preventDefault();
            showProtectionAlert('⚠️ حفظ الصفحة معطل لحماية المحتوى');
            return false;
        }
        // Ctrl+P (Print)
        if (e.ctrlKey && e.keyCode === 80) {
            e.preventDefault();
            showProtectionAlert('⚠️ الطباعة معطلة لحماية المحتوى');
            return false;
        }
        // Ctrl+A (Select All)
        if (e.ctrlKey && e.keyCode === 65) {
            e.preventDefault();
            showProtectionAlert('⚠️ تحديد الكل معطل لحماية المحتوى');
            return false;
        }
        // Ctrl+C (Copy)
        if (e.ctrlKey && e.keyCode === 67) {
            e.preventDefault();
            showProtectionAlert('⚠️ النسخ معطل لحماية المحتوى');
            return false;
        }
    });

    // Disable text selection on images and logo
    document.addEventListener('selectstart', function(e) {
        if (e.target.tagName === 'IMG' || 
            e.target.classList.contains('logo-img') ||
            e.target.classList.contains('service-icon') ||
            e.target.classList.contains('feature-icon')) {
            e.preventDefault();
            return false;
        }
    });

    // Disable drag and drop for images
    document.addEventListener('dragstart', function(e) {
        if (e.target.tagName === 'IMG') {
            e.preventDefault();
            showProtectionAlert('⚠️ سحب الصور معطل لحماية المحتوى');
            return false;
        }
    });

    // Disable copy
    document.addEventListener('copy', function(e) {
        const selection = window.getSelection().toString();
        if (selection.length > 50) {
            e.preventDefault();
            showProtectionAlert('⚠️ نسخ المحتوى معطل لحماية الموقع');
            return false;
        }
    });



    // Protection Alert Function
    function showProtectionAlert(message) {
        let alert = document.getElementById('protection-alert');
        if (!alert) {
            alert = document.createElement('div');
            alert.id = 'protection-alert';
            alert.style.cssText = `
                position: fixed;
                top: 100px;
                right: 20px;
                background: linear-gradient(135deg, #ff4444, #cc0000);
                color: white;
                padding: 16px 24px;
                border-radius: 12px;
                box-shadow: 0 8px 32px rgba(255, 0, 0, 0.4);
                z-index: 10000;
                font-family: 'Cairo', sans-serif;
                font-weight: 700;
                font-size: 14px;
                display: none;
                align-items: center;
                gap: 12px;
                border: 2px solid #ff0000;
            `;
            document.body.appendChild(alert);
        }

        alert.innerHTML = `<i class="fas fa-shield-alt"></i> ${message}`;
        alert.style.display = 'flex';

        setTimeout(() => {
            alert.style.opacity = '0';
            setTimeout(() => {
                alert.style.display = 'none';
                alert.style.opacity = '1';
            }, 300);
        }, 3000);
    }

    // Clear console periodically
    setInterval(function() {
        console.clear();
        console.log('%c⚠️ تحذير أمني', 'font-size: 28px; font-weight: bold; color: #ff0000; text-shadow: 2px 2px 4px rgba(0,0,0,0.3);');
        console.log('%c🛡️ هذا الموقع محمي ضد السرقة', 'font-size: 18px; font-weight: bold; color: #ff820a;');
        console.log('%c⛔ أي محاولة لنسخ أو سرقة المحتوى سيتم رصدها وتسجيلها', 'font-size: 14px; color: #ff4444; font-weight: bold;');
        console.log('%c📧 للإبلاغ عن محاولات السرقة: discord.gg/nexa', 'font-size: 12px; color: #666;');
        console.log('%c© 2024 Nexa Studio - All Rights Reserved', 'font-size: 12px; color: #999; font-weight: bold;');
    }, 2000);

    // Invisible watermark
    const watermark = document.createElement('div');
    watermark.style.cssText = `
        position: fixed;
        bottom: 10px;
        left: 10px;
        font-size: 10px;
        color: rgba(255, 130, 10, 0.2);
        pointer-events: none;
        z-index: 9999;
        font-family: 'Cairo', sans-serif;
        user-select: none;
        font-weight: 600;
    `;
    watermark.textContent = '© Nexa Studio - Protected Content';
    document.body.appendChild(watermark);

    // Prevent iframe embedding
    if (window.top !== window.self) {
        window.top.location = window.self.location;
    }

    // Add copyright notice to copied text
    document.addEventListener('copy', function(e) {
        const selection = window.getSelection();
        const pagelink = '\n\n© Nexa Studio - المصدر: ' + document.location.href;
        const copytext = selection + pagelink;
        
        if (e.clipboardData) {
            e.clipboardData.setData('text/plain', copytext);
            e.preventDefault();
        }
    });

})();

// Protect images
document.addEventListener('DOMContentLoaded', function() {
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.setAttribute('oncontextmenu', 'return false;');
        img.setAttribute('ondragstart', 'return false;');
        img.style.userSelect = 'none';
        img.style.pointerEvents = 'auto';
    });
});
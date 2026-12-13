(function () {
    var widgetScript = document.currentScript;
    var iconUrl = widgetScript
        ? new URL('../imgs/whatsapp-icon.png', widgetScript.src).href
        : new URL('assets_frontend/imgs/whatsapp-icon.png', document.baseURI).href;

    function addWhatsAppWidget() {
        if (!document.getElementById('lvc-whatsapp-widget-styles')) {
            var style = document.createElement('style');
            style.id = 'lvc-whatsapp-widget-styles';
            style.textContent = [
                '#myWhatsApp{display:block!important;position:fixed!important;left:15px!important;right:auto!important;bottom:15px!important;z-index:2147483647!important}',
                'body .contact-page ~ #myWhatsApp{display:block!important}',
                '#myWhatsApp .floating-wpp-button{width:64px!important;height:64px!important;border-radius:14px!important}',
                '#myWhatsApp .floating-wpp-button svg{visibility:hidden!important}',
                '#myWhatsApp .floating-wpp-button:after{content:"";position:absolute;inset:0;display:block;background-image:url("' + iconUrl + '");background-position:center;background-size:cover;background-repeat:no-repeat;border-radius:inherit;pointer-events:none;z-index:2}',
                '.lvc-whatsapp-float{position:fixed!important;left:15px!important;right:auto!important;bottom:15px!important;z-index:2147483647!important;display:flex;width:64px;height:64px;align-items:center;justify-content:center;border-radius:14px;overflow:hidden;background:transparent;box-shadow:0 3px 12px rgba(0,0,0,.28);transition:transform .2s,box-shadow .2s}',
                '.lvc-whatsapp-float:hover,.lvc-whatsapp-float:focus-visible{transform:translateY(-3px);box-shadow:0 6px 18px rgba(0,0,0,.32)}',
                '.lvc-whatsapp-float img{display:block;width:100%;height:100%;object-fit:contain}',
                '@media(max-width:767px){#myWhatsApp{bottom:calc(76px + env(safe-area-inset-bottom))!important}.lvc-whatsapp-float{bottom:calc(76px + env(safe-area-inset-bottom))!important;width:60px;height:60px}}',
                '@media(prefers-reduced-motion:reduce){.lvc-whatsapp-float{transition:none}}'
            ].join('');
            document.head.appendChild(style);
        }

        if (document.getElementById('myWhatsApp') || document.querySelector('.lvc-whatsapp-float')) {
            return;
        }

        var link = document.createElement('a');
        link.className = 'lvc-whatsapp-float';
        link.href = 'https://wa.me/212663788547';
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.title = 'Contacter LVC Distribution sur WhatsApp';
        link.setAttribute('aria-label', 'Contacter LVC Distribution sur WhatsApp');

        var icon = document.createElement('img');
        icon.src = iconUrl;
        icon.alt = '';
        icon.setAttribute('aria-hidden', 'true');
        link.appendChild(icon);
        document.body.appendChild(link);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', addWhatsAppWidget, false);
    } else {
        addWhatsAppWidget();
    }
})();

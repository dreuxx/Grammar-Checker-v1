(() => {
    const EXTENSION_NAME = 'Grammar Checker';

    // Función para registrar mensajes en la consola
    const log = (message) => {
        console.log(`[${EXTENSION_NAME}]: ${message}`);
    };

    // Función para inicializar el script de contenido
    const initialize = () => {
        log('Content script loaded and initialized.');

        // Aquí puedes añadir la lógica principal de tu script de contenido
        // Por ejemplo, podrías agregar un listener para mensajes del script de fondo:
        chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
            if (request.action === 'checkGrammar') {
                const selectedText = window.getSelection().toString();
                if (selectedText) {
                    log('Text selected for grammar check: ' + selectedText);
                    // Aquí podrías enviar el texto seleccionado de vuelta al script de fondo
                    // para procesarlo con la API de OpenAI
                    sendResponse({text: selectedText});
                } else {
                    log('No text selected for grammar check');
                    sendResponse({error: 'No text selected'});
                }
            }
            return true; // Keeps the message channel open for asynchronous responses
        });
    };

    // Grammar Checker Content Script for Google Docs
    // Intercept copy events, send text to backend, replace clipboard with corrected text

    const BACKEND_URL = 'https://grammar-checker-backend-66o65tvjvq-uc.a.run.app/checkGrammar';

    // Detect language automatically (simple heuristic, can be improved)
    function detectLanguage(text) {
        // Example: use browser language or simple regex
        // For production, use a proper language detection library/API
        const lang = navigator.language || navigator.userLanguage;
        if (lang.startsWith('es')) return 'es';
        if (lang.startsWith('en')) return 'en';
        if (lang.startsWith('fr')) return 'fr';
        if (lang.startsWith('de')) return 'de';
        if (lang.startsWith('it')) return 'it';
        return 'en'; // Default
    }

    // Listen for copy events in Google Docs
    window.addEventListener('copy', async (event) => {
        const selection = window.getSelection();
        const text = selection ? selection.toString() : '';
        if (!text) return;

        // Enviar solo el texto, sin idioma
        chrome.runtime.sendMessage({
            action: 'checkGrammar',
            text
        }, async (response) => {
            if (response && response.correctedText) {
                // Replace clipboard with corrected text
                event.preventDefault();
                try {
                    await navigator.clipboard.writeText(response.correctedText);
                    // Optional: show notification
                    showCorrectionNotification('Texto corregido en el portapapeles');
                } catch (err) {
                    console.error('Error al escribir en el portapapeles:', err);
                }
            }
        });
    });

    function showCorrectionNotification(message) {
        // Simple notification (can be improved)
        const notif = document.createElement('div');
        notif.textContent = message;
        notif.style.position = 'fixed';
        notif.style.bottom = '24px';
        notif.style.right = '24px';
        notif.style.background = '#4CAF50';
        notif.style.color = '#fff';
        notif.style.padding = '10px 18px';
        notif.style.borderRadius = '8px';
        notif.style.zIndex = '9999';
        notif.style.boxShadow = '0 2px 8px rgba(0,0,0,0.12)';
        document.body.appendChild(notif);
        setTimeout(() => notif.remove(), 2500);
    }

    // Manejo de errores
    const handleError = (error) => {
        console.error(`[${EXTENSION_NAME} Error]:`, error);
    };

    // Inicializar el script de contenido
    try {
        initialize();
    } catch (error) {
        handleError(error);
    }
})();
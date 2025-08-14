// === GRAMMAR CHECKER POPUP SCRIPT ===
document.addEventListener('DOMContentLoaded', function() {
    // === ELEMENTOS DEL DOM ===
    const elements = {
        loginButton: document.getElementById('loginButton'),
        loginSection: document.getElementById('loginSection'),
        userInfo: document.getElementById('userInfo'),
        userEmail: document.getElementById('userEmail'),
        logoutButton: document.getElementById('logoutButton'),
        inputText: document.getElementById('inputText'),
        checkButton: document.getElementById('checkButton'),
        clearButton: document.getElementById('clearButton'),
        copyButton: document.getElementById('copyButton'),
        resultsContainer: document.getElementById('resultsContainer'),
        resultsStats: document.getElementById('resultsStats')
    };

    // === CONFIGURACIÓN ===
    const CONFIG = {
        BACKEND_URL: 'https://grammar-checker-backend-66o65tvjvq-uc.a.run.app/checkGrammar',
        MAX_WORDS: 1000,
        TIMEOUT: 30000,
        STORAGE_KEYS: {
            TOKEN: 'userToken',
            EMAIL: 'userEmail'
        }
    };

    // === VARIABLES DE ESTADO ===
    let userToken = null;
    let userEmail = null;
    let lastResults = null;
    let isProcessing = false;

    // === INICIALIZACIÓN ===
    init();

    function init() {
        setupEventListeners();
        restoreUserSession();
        setupWordCounter();
    }

    // === EVENT LISTENERS ===
    function setupEventListeners() {
    elements.loginButton.addEventListener('click', handleLogin);
    elements.logoutButton.addEventListener('click', handleLogout);
    elements.checkButton.addEventListener('click', debounce(handleCheck, 1000));
    elements.clearButton.addEventListener('click', handleClear);
    elements.copyButton.addEventListener('click', handleCopy);
    }

    function setupWordCounter() {
        elements.inputText.addEventListener('input', function() {
            const text = this.value.trim();
            const wordCount = text ? text.split(/\s+/).filter(w => w.length > 0).length : 0;
            const remaining = CONFIG.MAX_WORDS - wordCount;
            updateWordCounter(wordCount, remaining);
            // Validar límite
            if (remaining < 0) {
                elements.checkButton.disabled = true;
                elements.resultsStats.style.color = 'var(--accent-red)';
            } else {
                elements.checkButton.disabled = isProcessing;
                elements.resultsStats.style.color = 'var(--text-secondary)';
            }
        });
    }
    // ...existing code...

    function updateWordCounter(wordCount, remaining) {
        if (remaining < 0) {
            elements.resultsStats.textContent = `⚠️ Excede límite por ${Math.abs(remaining)} palabras`;
        } else if (wordCount > 0) {
            elements.resultsStats.textContent = `${wordCount}/${CONFIG.MAX_WORDS} palabras`;
        } else {
            elements.resultsStats.textContent = '';
        }
    }

    // === GESTIÓN DE SESIÓN ===
    function restoreUserSession() {
        chrome.storage.local.get([CONFIG.STORAGE_KEYS.TOKEN, CONFIG.STORAGE_KEYS.EMAIL], (result) => {
            if (result[CONFIG.STORAGE_KEYS.TOKEN]) {
                userToken = result[CONFIG.STORAGE_KEYS.TOKEN];
                userEmail = result[CONFIG.STORAGE_KEYS.EMAIL] || 'Usuario Google';
                showUserInfo();
            }
        });
    }

    function saveUserSession() {
        chrome.storage.local.set({
            [CONFIG.STORAGE_KEYS.TOKEN]: userToken,
            [CONFIG.STORAGE_KEYS.EMAIL]: userEmail
        });
    }

    function clearUserSession() {
        chrome.storage.local.remove([CONFIG.STORAGE_KEYS.TOKEN, CONFIG.STORAGE_KEYS.EMAIL]);
    }

    // === HANDLERS DE AUTENTICACIÓN ===
    function handleLogin() {
        elements.loginButton.disabled = true;
        elements.loginButton.textContent = 'Conectando...';

        chrome.identity.getAuthToken({ interactive: true }, function(token) {
            if (chrome.runtime.lastError) {
                console.error('Auth error:', chrome.runtime.lastError);
                showAuthError('Error de autenticación. Intente nuevamente.');
                resetLoginButton();
                return;
            }

            if (token) {
                userToken = token;
                fetchUserInfo(token);
            } else {
                showAuthError('No se pudo obtener el token de acceso.');
                resetLoginButton();
            }
        });
    }

    function fetchUserInfo(token) {
        fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
            headers: { 'Authorization': 'Bearer ' + token },
            timeout: 5000
        })
        .then(response => {
            if (!response.ok) {
                throw new Error('Error obteniendo información del usuario');
            }
            return response.json();
        })
        .then(data => {
            userEmail = data.email || 'Usuario Google';
            saveUserSession();
            showUserInfo();
            showSuccess('Conectado exitosamente');
        })
        .catch(error => {
            console.error('User info error:', error);
            userEmail = 'Usuario Google';
            saveUserSession();
            showUserInfo();
        })
        .finally(() => {
            resetLoginButton();
        });
    }

    function resetLoginButton() {
        elements.loginButton.disabled = false;
        elements.loginButton.innerHTML = '<span>🔐</span> Conectar con Google';
    }

    function handleLogout() {
        userToken = null;
        userEmail = null;
        clearUserSession();
        showLoginForm();
        handleClear();
        showSuccess('Sesión cerrada correctamente');
    }

    // === HANDLERS PRINCIPALES ===
    async function handleCheck() {
        if (isProcessing) return;

        const text = elements.inputText.value.trim();
        
        // Validaciones
        if (!text) {
            showError('Por favor, ingrese texto para revisar.');
            return;
        }

        if (!userToken) {
            showError('Por favor, inicie sesión primero.');
            return;
        }

        const wordCount = text.split(/\s+/).filter(w => w.length > 0).length;
        if (wordCount > CONFIG.MAX_WORDS) {
            showError(`El texto excede el límite de ${CONFIG.MAX_WORDS} palabras.`);
            return;
        }

        if (wordCount === 0) {
            showError('El texto no contiene palabras válidas.');
            return;
        }

        // Procesar
        await processGrammarCheck(text);
    }

    async function processGrammarCheck(text) {
        isProcessing = true;
        showLoading();
        
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), CONFIG.TIMEOUT);

        try {
            const response = await fetch(CONFIG.BACKEND_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': 'Bearer ' + userToken
                },
                body: JSON.stringify({ 
                    text: text,
                    language: detectLanguage(text),
                    languageInfo: {
                        confidence: 'high',
                        method: 'browser'
                    }
                }),
                signal: controller.signal
            });

            clearTimeout(timeoutId);

            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                throw new Error(errorData.error?.message || `Error ${response.status}: ${response.statusText}`);
            }

            const data = await response.json();

            // Adaptar para aceptar el formato del backend actual
            let results = null;
            if (data.success && data.data) {
                results = data.data;
            } else if (data.correctedText || data.text) {
                results = {
                    correctedText: data.correctedText || data.text || '',
                    originalText: data.text || text,
                    errors: data.errors || [],
                    summary: data.summary || {}
                };
            }
            if (results) {
                lastResults = results;
                showResults(results);
                elements.copyButton.classList.remove('hidden');
                showSuccess('Texto procesado correctamente');
            } else {
                throw new Error(data.error?.message || 'Respuesta inválida del servidor');
            }

        } catch (error) {
            clearTimeout(timeoutId);
            console.error('Grammar check error:', error);
            
            let errorMessage = 'Error de conexión. Verifique su internet.';
            
            if (error.name === 'AbortError') {
                errorMessage = 'Tiempo de espera agotado. El servidor tardó demasiado en responder.';
            } else if (error.message.includes('401')) {
                errorMessage = 'Sesión expirada. Por favor, inicie sesión nuevamente.';
                handleLogout();
            } else if (error.message.includes('429')) {
                errorMessage = 'Demasiadas solicitudes. Espere un momento antes de intentar nuevamente.';
            } else if (error.message) {
                errorMessage = error.message;
            }
            
            showError(errorMessage);
            elements.copyButton.classList.add('hidden');
        } finally {
            isProcessing = false;
        }
    }

    function handleClear() {
        elements.inputText.value = '';
        elements.resultsStats.textContent = '';
        showEmptyState();
        elements.copyButton.classList.add('hidden');
        lastResults = null;
        
        // Reset word counter
        updateWordCounter(0, CONFIG.MAX_WORDS);
    }

    function handleCopy() {
        if (!lastResults || !lastResults.correctedText) {
            showError('No hay texto para copiar');
            return;
        }

        navigator.clipboard.writeText(lastResults.correctedText).then(() => {
            showSuccess('Texto copiado al portapapeles');
            setTimeout(() => {
                if (lastResults) showResults(lastResults);
            }, 2000);
        }).catch(error => {
            console.error('Copy error:', error);
            showError('Error al copiar texto');
        });
    }

    // === FUNCIONES DE UTILIDAD ===
    function detectLanguage(text) {
    // El backend detecta automáticamente el idioma
    return 'auto';
    }

    function debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    // === FUNCIONES DE INTERFAZ ===
    function showUserInfo() {
        elements.loginSection.classList.add('hidden');
        elements.userInfo.classList.remove('hidden');
        elements.userEmail.textContent = userEmail;
    }

    function showLoginForm() {
        elements.loginSection.classList.remove('hidden');
        elements.userInfo.classList.add('hidden');
    }

    function showLoading() {
        elements.checkButton.disabled = true;
        elements.clearButton.disabled = true;
        elements.resultsContainer.innerHTML = `
            <div class="state-loading">
                <div class="spinner"></div>
                <div>Analizando texto...</div>
                <div style="font-size: 12px; color: var(--text-secondary);">Esto puede tomar unos segundos</div>
            </div>
        `;
    }

    function showResults(results) {
        elements.checkButton.disabled = false;
        elements.clearButton.disabled = false;
        
        let correctedText = results.correctedText || results.originalText || '';
        
        // Aplicar resaltado de errores si existen
        if (results.errors && results.errors.length > 0) {
            correctedText = highlightCorrections(correctedText, results.errors);
        }

        elements.resultsContainer.innerHTML = `
            <div class="results-text">${correctedText}</div>
        `;

        // Actualizar estadísticas
        updateResultsStats(results);
    }

    function updateResultsStats(results) {
        let errorCount = 0;
        if (results.errors && results.errors.length > 0) {
            // Sumar palabras cambiadas en cada error
            results.errors.forEach(err => {
                if (err.original && err.suggestion) {
                    const origWords = String(err.original).split(/\s+/);
                    const suggWords = String(err.suggestion).split(/\s+/);
                    // Contar palabras diferentes
                    let diff = 0;
                    for (let i = 0; i < Math.max(origWords.length, suggWords.length); i++) {
                        if ((origWords[i] || '').trim() !== (suggWords[i] || '').trim()) diff++;
                    }
                    errorCount += diff > 0 ? diff : 1;
                }
            });
        } else if (results.originalText && results.correctedText && results.originalText.trim() !== results.correctedText.trim()) {
            // Si no hay errores pero el texto fue corregido, contar palabras diferentes
            const origWords = results.originalText.split(/\s+/);
            const corrWords = results.correctedText.split(/\s+/);
            for (let i = 0; i < Math.max(origWords.length, corrWords.length); i++) {
                if ((origWords[i] || '').trim() !== (corrWords[i] || '').trim()) errorCount++;
            }
            if (errorCount === 0) errorCount = 1;
        }
        const quality = results.summary?.overallQuality || 'good';
        // Mejorar obtención del idioma detectado
        let language = 'detectado';
        if (results.language) {
            if (typeof results.language === 'string') {
                language = results.language;
            } else if (results.language.name) {
                language = results.language.name;
            } else if (results.language.code) {
                language = results.language.code;
            }
        } else if (results.summary?.language) {
            language = results.summary.language;
        }

        let qualityText = '';
        switch(quality) {
            case 'excellent': qualityText = 'Excelente'; break;
            case 'good': qualityText = 'Buena'; break;
            case 'fair': qualityText = 'Regular'; break;
            case 'poor': qualityText = 'Necesita mejoras'; break;
            default: qualityText = 'Buena';
        }

        let statsText = '';
        if (errorCount === 0) {
            statsText = `No se encontraron errores • Calidad: ${qualityText} • ${language}`;
        } else {
            statsText = `${errorCount} correcciones • Calidad: ${qualityText} • ${language}`;
        }
        elements.resultsStats.textContent = statsText;
        elements.resultsStats.style.color = 'var(--text-secondary)';
    }

    function showEmptyState() {
        elements.checkButton.disabled = false;
        elements.clearButton.disabled = false;
        elements.resultsContainer.innerHTML = `
            <div class="state-empty">
                <div class="empty-icon">📝</div>
                <div>Ingrese texto para comenzar la revisión</div>
            </div>
        `;
    }

    function showError(message) {
        elements.checkButton.disabled = false;
        elements.clearButton.disabled = false;
        elements.resultsContainer.innerHTML = `
            <div class="state-error">
                <strong>❌ Error:</strong> ${message}
            </div>
            <div class="state-empty">
                <div class="empty-icon">📝</div>
                <div>Corrija el error e intente nuevamente</div>
            </div>
        `;
    }

    function showSuccess(message) {
        const existingSuccess = elements.resultsContainer.querySelector('.state-success');
        if (existingSuccess) {
            existingSuccess.remove();
        }
        
        const successDiv = document.createElement('div');
        successDiv.className = 'state-success';
        successDiv.innerHTML = `<strong>✅ Éxito:</strong> ${message}`;
        
        elements.resultsContainer.insertBefore(successDiv, elements.resultsContainer.firstChild);
        
        // Auto-remover después de 3 segundos
        setTimeout(() => {
            if (successDiv.parentNode) {
                successDiv.remove();
            }
        }, 3000);
    }

    function showAuthError(message) {
        showError(message);
    }

    function highlightCorrections(text, errors) {
        if (!errors || errors.length === 0) return escapeHtml(text);

        let highlightedText = escapeHtml(text);

        // Ordenar errores por posición (del final al inicio para mantener índices)
        const sortedErrors = errors
            .filter(error => error.original && error.suggestion)
            .sort((a, b) => (b.startIndex || 0) - (a.startIndex || 0));

        sortedErrors.forEach(error => {
            const original = escapeHtml(error.original);
            const suggestion = escapeHtml(error.suggestion);
            const type = error.type || 'grammar';
            const explanation = escapeHtml(error.explanation || 'Corrección sugerida');

            if (original && suggestion && original !== suggestion) {
                // Si la corrección es de una frase completa (más de 3 palabras)
                const origWords = error.original.split(/\s+/);
                const suggWords = error.suggestion.split(/\s+/);
                if (origWords.length > 3 || suggWords.length > 3) {
                    // Reemplazar la frase completa
                    const phraseRegex = new RegExp(escapeRegExp(error.original), 'g');
                    highlightedText = highlightedText.replace(phraseRegex,
                        `<span class="correction-highlight ${type}" title="${explanation}"><del>${original}</del> <span class="correction-suggestion">${suggestion}</span></span>`
                    );
                } else {
                    // Reemplazar palabra por palabra
                    for (let i = 0; i < Math.max(origWords.length, suggWords.length); i++) {
                        if ((origWords[i] || '') !== (suggWords[i] || '')) {
                            const wordRegex = new RegExp(escapeRegExp(origWords[i]), 'g');
                            highlightedText = highlightedText.replace(wordRegex,
                                `<span class="correction-highlight ${type}" title="${explanation}"><del>${escapeHtml(origWords[i])}</del> <span class="correction-suggestion">${escapeHtml(suggWords[i] || '')}</span></span>`
                            );
                        }
                    }
                }
            }
        });

        return highlightedText;
    }

    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    function escapeRegExp(string) {
        return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    }

    // === MANEJO DE ERRORES GLOBALES ===
    window.addEventListener('error', function(event) {
        console.error('Global error:', event.error);
        if (isProcessing) {
            showError('Error inesperado. Por favor, intente nuevamente.');
            isProcessing = false;
        }
    });

    window.addEventListener('unhandledrejection', function(event) {
        console.error('Unhandled promise rejection:', event.reason);
        if (isProcessing) {
            showError('Error de procesamiento. Por favor, intente nuevamente.');
            isProcessing = false;
        }
    });

    // === SHORTCUTS DE TECLADO ===
    document.addEventListener('keydown', function(event) {
        // Ctrl+Enter para revisar
        if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
            event.preventDefault();
            if (!isProcessing && elements.inputText.value.trim()) {
                handleCheck();
            }
        }
        
        // Escape para limpiar
        if (event.key === 'Escape') {
            event.preventDefault();
            handleClear();
        }
        
        // Ctrl+C para copiar (si hay resultados)
        if ((event.ctrlKey || event.metaKey) && event.key === 'c' && lastResults) {
            if (!elements.copyButton.classList.contains('hidden')) {
                event.preventDefault();
                handleCopy();
            }
        }
    });

    // === FUNCIONES DE DESARROLLO (solo en modo debug) ===
    if (chrome.runtime.getManifest().version.includes('dev')) {
        window.grammarCheckerDebug = {
            getState: () => ({
                userToken: !!userToken,
                userEmail,
                lastResults,
                isProcessing
            }),
            clearStorage: () => {
                chrome.storage.local.clear();
                console.log('Storage cleared');
            },
            testConnection: () => {
                fetch(CONFIG.BACKEND_URL.replace('/checkGrammar', '/health'))
                    .then(r => r.json())
                    .then(d => console.log('Backend health:', d))
                    .catch(e => console.error('Backend error:', e));
            }
        };
    }
});
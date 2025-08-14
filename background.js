// Grammar Checker Background Script MV3
// Recibe mensajes del content script, obtiene el token y llama al backend

const BACKEND_URL = 'https://grammar-checker-backend-66o65tvjvq-uc.a.run.app/checkGrammar';

chrome.runtime.onInstalled.addListener(() => {
  console.log('Grammar Checker extension installed or updated.');
});

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'checkGrammar' && request.text) {
    chrome.identity.getAuthToken({ interactive: true }, async (token) => {
      if (!token) {
        sendResponse({ error: 'No se pudo obtener el token de autenticación.' });
        return;
      }
      try {
        const res = await fetch(BACKEND_URL, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + token
          },
          body: JSON.stringify({ text: request.text, language: request.language })
        });
        const data = await res.json();
        sendResponse({ correctedText: data.correctedText || data.text || '' });
      } catch (err) {
        sendResponse({ error: 'Error al conectar con el backend.' });
      }
    });
    // Mantener el canal abierto para respuesta asíncrona
    return true;
  }
});
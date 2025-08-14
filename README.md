
# Polished: Grammar Checker & AI Writing Tool

Polished is a Chrome extension that uses Google Sign-In and a secure backend (Gemini Generative Language API) to review and correct grammar, spelling, and style in real time. It supports Google Docs and general text input, with multi-language support and error highlighting.

## What's new
- Google OAuth via chrome.identity
- Secure backend with Gemini API
- Multi-language support and automatic detection
- Error highlighting: original words/phrases are struck through, suggestions are shown in color
- Modern, user-friendly interface
- Support for Google Docs copy events

## Features

- **Grammar, Spelling & Style Correction**: Reviews text in multiple languages and provides correction suggestions.
- **Multi-Language Support**: The extension supports the following languages:
    - English
    - Spanish
    - French
    - German
    - Italian
    - Portuguese
    - Russian
    - Chinese
    - Japanese
    - Arabic
    - Hindi
    - Korean
    - Turkish
    - Vietnamese
    - Indonesian
- **Error Highlighting**: Errors are underlined and the original text is struck through, with suggestions shown in color.
- **Automatic Language Detection**: Detects the language of the text automatically.
- **User-Friendly Interface**: Input text, see highlighted errors, and copy the result easily.
- **Support for Long Texts**: Review texts up to 1000 words (configurable).
- **Privacy**: No text is stored; all processing is done securely via the backend.

## Requirements

- **Google Cloud**: 
    - Create a project and enable “Generative Language API”.
    - Create an API key. Keep it in backend `.env` as `GEMINI_API_KEY`.
    - Create OAuth client ID of type “Chrome Extension” and add your extension ID. Put the ID in `manifest.json > oauth2.client_id`.
- **Backend (Node/Express)**: 
    - In `server/`, create `.env` from `.env.example` and set at least:
    ```
    PORT=8080
    GEMINI_API_KEY=your_gemini_key
    GOOGLE_CLIENT_ID=your_oauth_client_id_optional
    CORS_ORIGIN=*
    ```
    - Install and run:
    ```
    cd server
    npm install
    npm run dev
    ```
    - Deploy this server and set its public URL. Replace the backend URL in `manifest.json`, `popup.js`, and `background.js` with your URL.
- **Chrome Browser**: Developed and tested in Google Chrome.

## Installation

1. Clone or download this repository.
2. Open Chrome and go to `chrome://extensions/`.
3. Enable Developer Mode in the top right corner.
4. Click on "Load unpacked extension" and select the folder where you downloaded this repository.

## Usage

1. Open the extension by clicking on the Polished icon.
2. Click “Connect with Google” in the popup to authenticate.
3. Paste or type text and hit “Check Grammar”.
4. In Google Docs, select text and copy. The extension will send it to the backend and replace the clipboard with a corrected version.

## Main Files

- `background.js`: Manages installation events, configuration, and extension permissions.
- `manifest.json`: Defines the extension's configuration, permissions, and localization.
- `popup.html`: User interface for inputting and reviewing text.
- `popup.js`: Grammar correction logic, language detection, error highlighting, and backend communication.
- `styles.css`: Design and style of the interface, including error highlighting.
- `content.js`: Handles text selection and communication with the webpage.

## Important Notes

- **Word Limit**: The extension allows you to review texts up to 1000 words (configurable).
- **Privacy**: All text is processed securely via the backend. Avoid including sensitive information in the submitted text.
- **Error Highlighting**: Grammatical and spelling errors are highlighted, with the original text struck through and suggestions shown in color.

## Contribution

If you would like to contribute to the project, please:

1. Fork the repository
2. Create a new branch for your changes
3. Submit a pull request

## License

This project is licensed under the MIT License. See the LICENSE file for more details.

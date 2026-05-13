document.addEventListener('DOMContentLoaded', () => {
    const inputText = document.getElementById('inputText');
    const outputText = document.getElementById('outputText');
    const encodeBtn = document.getElementById('encodeBtn');
    const decodeBtn = document.getElementById('decodeBtn');
    const clearBtn = document.getElementById('clearBtn');
    const copyBtn = document.getElementById('copyBtn');

    // Encode text to Base64 (supports UTF-8)
    const encodeBase64 = (str) => {
        try {
            return btoa(unescape(encodeURIComponent(str)));
        } catch (e) {
            return "Error: Unable to encode input.";
        }
    };

    // Decode Base64 to text (supports UTF-8)
    const decodeBase64 = (str) => {
        try {
            return decodeURIComponent(escape(atob(str)));
        } catch (e) {
            return "Error: Invalid Base64 input.";
        }
    };

    encodeBtn.addEventListener('click', () => {
        const text = inputText.value;
        if (!text) {
            outputText.value = "";
            return;
        }
        outputText.value = encodeBase64(text);
    });

    decodeBtn.addEventListener('click', () => {
        const text = inputText.value.trim();
        if (!text) {
            outputText.value = "";
            return;
        }
        outputText.value = decodeBase64(text);
    });

    clearBtn.addEventListener('click', () => {
        inputText.value = "";
        outputText.value = "";
        inputText.focus();
    });

    copyBtn.addEventListener('click', async () => {
        const textToCopy = outputText.value;
        if (!textToCopy) return;
        
        try {
            await navigator.clipboard.writeText(textToCopy);
            const originalText = copyBtn.textContent;
            copyBtn.textContent = "Copied!";
            
            setTimeout(() => {
                copyBtn.textContent = originalText;
            }, 2000);
        } catch (err) {
            console.error('Failed to copy text: ', err);
            copyBtn.textContent = "Failed to copy";
            setTimeout(() => {
                copyBtn.textContent = "Copy to clipboard";
            }, 2000);
        }
    });
});

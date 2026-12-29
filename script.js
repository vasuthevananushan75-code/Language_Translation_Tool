async function translateText() {

    const inputText = document.getElementById("inputText").value.trim();
    const sourceLanguage = document.getElementById("sourceLanguage").value;
    const targetLanguage = document.getElementById("targetLanguage").value;
    const outputText = document.getElementById("outputText");
    const message = document.getElementById("message");
    const button = document.getElementById("translateBtn");

    if (inputText === "") {
        message.textContent = "Please enter some text!";
        return;
    }

    if (sourceLanguage === targetLanguage) {
        message.textContent = "Please select two different languages.";
        return;
    }

    button.disabled = true;
    button.textContent = "Translating...";
    message.textContent = "Please wait...";
    outputText.value = "";

    try {
        const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(inputText)}&langpair=${sourceLanguage}|${targetLanguage}`;

        const response = await fetch(url);
        const data = await response.json();

        if (data.responseStatus !== 200) {
            throw new Error(data.responseDetails || "Translation failed");
        }

        outputText.value = data.responseData.translatedText;
        message.textContent = "Translation completed successfully!";

    } catch (error) {
        message.textContent = "Error: " + error.message;
    } finally {
        button.disabled = false;
        button.textContent = "Translate";
    }
}

function copyText() {

    const outputText = document.getElementById("outputText");
    const message = document.getElementById("message");

    if (outputText.value === "") {
        message.textContent = "Nothing to copy!";
        return;
    }

    navigator.clipboard.writeText(outputText.value)
        .then(() => {
            message.textContent = "Translation copied successfully!";
        })
        .catch(() => {
            message.textContent = "Unable to copy text.";
        });
}

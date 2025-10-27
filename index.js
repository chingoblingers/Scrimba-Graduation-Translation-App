
const MY_API_KEY = d; // <--- CRITICAL: Replace this placeholder
const ai = new GoogleGenAI({ apiKey: MY_API_KEY });
const submitBtn = document.getElementById("submit-btn");
const inputText = document.getElementById("input-text");
const radiosection = document.getElementById("radio-territory");


submitBtn.addEventListener("click", handleTranslation);

async function handleTranslation(){
    const userInput = inputText.value;
    const selectedLanguage = document.querySelector(`input[name="lang"]:checked`);
    
    // Check if input or a radio button is selected
    if(!userInput || !selectedLanguage){
        alert("Please enter text and select a language."); // Optional: provide user feedback
        return; 
    }
    
    // Get the value only after confirming it exists
    const language = selectedLanguage.value; 

    // --- CRITICAL FIX: Include the selectedLanguage in the prompt ---
    const prompt = `you are a professional translator. translate the following text into ${language} and provide a funny example sentence it can be used in. 
    Text to Translate:
    ---
    ${userInput}
    ---
    `;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt
        });
        
        // --- IMPROVEMENT: Clear the radio buttons' div before displaying the result ---
        // This ensures the result replaces the radio buttons.
        radiosection.innerHTML = `<div> <p> ${response.text} </p> </div>`;

    } catch (error) {
        // Log the error to the console for debugging
        console.error("Gemini API Error:", error);
        // Display an error message to the user
        radiosection.innerHTML = `<div> <p style="color: red;">Error: Failed to get translation. Check your API key and network connection.</p> </div>`;
    }
}
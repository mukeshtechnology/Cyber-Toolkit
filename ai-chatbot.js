
// ==========================================
// CYBERSECURITY TOOLKIT - SMART FAQ CHATBOT
// ==========================================

// FAQ Questions and Answers

const faqData = [

    {
        keywords: ["hello", "hi", "hey", "good morning"],
        answer: "Hello! Welcome to Cybersecurity Toolkit. I am your Cyber AI Assistant. How can I help you?"
    },

    {
        keywords: ["project", "introduction", "about", "what is Cybersecurity Toolkit"],
        answer: "Cybersecurity Toolkit is a web-based project that provides useful cybersecurity tools. It includes Port Scanner, Steganography, Caesar Cipher, AES, DES and Phishing Link Checker."
    },

    {
        keywords: ["objective", "aim", "purpose", "goal"],
        answer: "The main objectives of this project are:\n1. To provide basic cybersecurity tools.\n2. To understand encryption and decryption.\n3. To identify suspicious URLs.\n4. To understand port scanning.\n5. To demonstrate data hiding using steganography."
    },

    {
        keywords: ["working", "process", "workflow", "how it works"],
        answer: "The user selects a cybersecurity tool, enters the required input and clicks the action button. The JavaScript processes the input and displays the result on the website."
    },

    {
        keywords: ["caesar", "caesar cipher"],
        answer: "Caesar Cipher is a substitution encryption technique. It shifts each alphabet by a fixed number of positions. For example, with a shift of 3, A becomes D and B becomes E."
    },

    {
        keywords: ["aes", "advanced encryption"],
        answer: "AES stands for Advanced Encryption Standard. It is a symmetric encryption algorithm that uses the same secret key for encryption and decryption. It supports 128-bit, 192-bit and 256-bit key sizes."
    },

    {
        keywords: ["des", "data encryption standard"],
        answer: "DES stands for Data Encryption Standard. It is a symmetric-key encryption algorithm that uses a 56-bit effective key. It is included in this project for educational purposes, but it is considered insecure for modern protection."
    },

    {
        keywords: ["steganography", "hide message", "hidden text", "image"],
        answer: "Steganography is a technique used to hide secret information inside another file, such as an image. This project uses the Least Significant Bit (LSB) technique to hide text inside image pixels."
    },

    {
        keywords: ["port scanner", "port scanning", "ports"],
        answer: "A Port Scanner checks network ports to identify which services may be accessible. Our project demonstrates port scanning concepts using JavaScript. Browser-based scanning has technical limitations and is not a full network scanner."
    },

    {
        keywords: ["phishing", "phishing checker", "suspicious url", "malicious link", "url checker"],
        answer: "A Phishing Link Checker examines a URL for suspicious patterns. It helps users understand possible phishing risks. It is a basic educational checker, not a guaranteed malware or phishing detector."
    },

    {
        keywords: ["cryptojs", "library"],
        answer: "CryptoJS is a JavaScript cryptographic library. This project uses CryptoJS to perform AES and DES encryption and decryption."
    },

    {
        keywords: ["technology", "technologies", "language", "programming"],
        answer: "The main technologies used in this project are HTML for structure, CSS for design and JavaScript for functionality. CryptoJS is used for AES and DES cryptographic operations."
    },

    {
         keywords: ["all tools", "tools", "features", "modules"],
         answer: "Our Cybersecurity Toolkit includes six tools:\n\n1. Port Scanner\n\n2. Steganography\n\n3. Caesar Cipher\n\n4. AES Encryption\n\n5. DES Encryption\n\n6. Phishing Link Checker."
    },


    {
        keywords: ["advantage", "advantages", "benefits"],
        answer: "Advantages:\n1. Easy-to-use interface.\n2. Multiple cybersecurity tools in one website.\n3. Helps students understand cybersecurity concepts.\n4. Demonstrates encryption and data hiding.\n5. Provides basic URL checking."
    },

    {
        keywords: ["limitation", "limitations", "disadvantage"],
        answer: "Limitations:\n1. Port scanning is limited by browser security restrictions.\n2. The phishing checker cannot guarantee detection of every malicious URL.\n3. Caesar Cipher and DES are not suitable for modern secure communication.\n4. This project is mainly designed for learning and demonstration."
    },

    {
        keywords: ["algorithm", "algorithms"],
        answer: "The project demonstrates different techniques: Caesar Cipher uses substitution, AES and DES use symmetric encryption, and Steganography uses the LSB technique to hide information in image pixels."
    },

    {
        keywords: ["developer", "created", "who made", "who developed"],
        answer: "This Cybersecurity Toolkit is a student project developed for learning and demonstrating basic cybersecurity concepts."
    },

    {
        keywords: ["thank", "thanks"],
        answer: "You're welcome! Feel free to ask me anything about the Cybersecurity Toolkit."
    },

    {
        keywords: ["bye", "goodbye"],
        answer: "Goodbye! Thank you for using Cybersecurity Toolkit. Stay safe online!"
    }

];


// Get HTML Elements

const chatMessages = document.getElementById("chatMessages");
const chatForm = document.getElementById("chatForm");
const userInput = document.getElementById("userInput");



// Display Message

function addMessage(message, sender) {

    const messageDiv = document.createElement("div");

    messageDiv.classList.add(sender + "-message");

    // Display text with line breaks
    messageDiv.textContent = message;

    // Preserve new lines
    messageDiv.style.whiteSpace = "pre-line";

    chatMessages.appendChild(messageDiv);

    // Scroll to latest message
    chatMessages.scrollTop = chatMessages.scrollHeight;

}



// Find Answer

function getBotAnswer(question) {

    const userQuestion = question.toLowerCase();

    for (const faq of faqData) {

        const matched = faq.keywords.some(keyword =>
            userQuestion.includes(keyword)
        );

        if (matched) {
            return faq.answer;
        }

    }

    return "Sorry, I could not understand your question. Please ask about our project, AES, DES, Caesar Cipher, Steganography, Port Scanner or Phishing Link Checker.";

}


// Send User Question

function sendMessage(question) {

    const cleanQuestion = question.trim();

    if (cleanQuestion === "") {
        return;
    }

    // Display user message
    addMessage(cleanQuestion, "user");

    // Get chatbot response
    const answer = getBotAnswer(cleanQuestion);

    // Display bot response
    addMessage(answer, "bot");

}


// Form Submit Event

chatForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const question = userInput.value;

    sendMessage(question);

    userInput.value = "";

    userInput.focus();

});


// Quick Question Buttons

function askQuestion(question) {

    sendMessage(question);

}

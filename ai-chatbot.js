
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




// -----------------------------------------what is caesar cipher--------------------------------------------------


    {
    keywords: [
        "caesar",
        "what is caesar cipher",
        "define caesar cipher",
        "caesar cipher introduction"
    ],
    answer: "Caesar Cipher is one of the oldest and simplest encryption techniques used in cryptography. It is a type of substitution cipher in which each letter of the original message is replaced by another letter by shifting a fixed number of positions in the alphabet.\n\nIt was named after Julius Caesar, who used this technique to protect secret military messages.\n\nCaesar Cipher is used to understand the basic concept of encryption and decryption in cybersecurity."
    },

    {
    keywords: [
        "how does caesar cipher work",
        "how to work caesar cipher",
        "how caesar cipher works",
        "working of caesar cipher",
        "working process of caesar cipher"
    ],
    answer: "Caesar Cipher works by shifting each letter of the plaintext (original message) by a fixed number of positions.\n\nFor example, if the shift key is 3:\n\nA becomes D.\nB becomes E.\nC becomes F.\nD becomes G.\n\nSimilarly, every letter is shifted three positions forward."
    },


   {
    keywords: [
        "example of caesar cipher",
        "caesar cipher example",
        "give example of caesar cipher",
        "caesar cipher working example"
    ],

    answer: "Example of Caesar Cipher:\n\nOriginal Message (Plaintext): HELLO\nShift Key: 3\nEncrypted Message (Ciphertext): KHOOR\n\nHere, every letter is shifted three positions forward."
    },

   {
    keywords: [
        "features of caesar cipher",
        "caesar cipher features",
        "what are the features of caesar cipher"
    ],

    answer: "Features of Caesar Cipher:\n\n1. It is a simple encryption technique.\n2. It uses a fixed number as a secret key.\n3. It is easy to understand and implement.\n4. It supports encryption and decryption.\n5. It is a substitution-based encryption method.\n6. It can be implemented using programming languages like JavaScript, Python, C and Java."
   },


    {
    keywords: [
        "advantages of caesar cipher",
        "caesar cipher advantages",
        "benefits of caesar cipher"
    ],

    answer: "Advantages of Caesar Cipher:\n\n- Easy to implement and use.\n- Requires less computational power.\n- Helps beginners understand cryptography.\n- Useful for learning encryption and decryption.\n- Does not require complex algorithms."
    },



    {
    keywords: [
        "disadvantages of caesar cipher",
        "caesar cipher disadvantages",
        "limitations of caesar cipher"
    ],

    answer: "Disadvantages of Caesar Cipher:\n\n- It provides very weak security.\n- There are only 25 possible non-zero shift keys.\n- Hackers can easily guess the secret key.\n- It is vulnerable to brute-force attacks.\n- It does not provide modern data security."
    },



    {
    keywords: [
        "applications of caesar cipher",
        "caesar cipher applications",
        "uses of caesar cipher",
        "where is caesar cipher used"
    ],

    answer: "Applications of Caesar Cipher:\n\n- Educational purposes.\n- Learning basic cryptography.\n- Understanding encryption and decryption.\n- Simple secret message communication.\n- Demonstrating substitution cipher techniques."
    },



    // -----------------------------------------end of  caesar cipher--------------------------------------------------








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


// ============================================
// CYBERSECURITY SMART FAQ CHATBOT
// ============================================


// Get HTML Elements

const chatMessages = document.getElementById("chatMessages");
const chatForm = document.getElementById("chatForm");
const userInput = document.getElementById("userInput");


// ============================================
// DISPLAY MESSAGE
// ============================================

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


// ============================================
// FIND BEST MATCHING ANSWER
// ============================================

function getBotAnswer(question) {

    const userQuestion = question
        .toLowerCase()
        .replace(/[^\w\s]/g, "")
        .replace(/\s+/g, " ")
        .trim();

    let bestAnswer = null;
    let highestScore = 0;

    for (const faq of faqData) {

        for (const keyword of faq.keywords) {

            const cleanKeyword = keyword
                .toLowerCase()
                .replace(/[^\w\s]/g, "")
                .replace(/\s+/g, " ")
                .trim();

            if (
                userQuestion === cleanKeyword ||
                userQuestion.includes(cleanKeyword)
            ) {

                const score = cleanKeyword.length;

                if (score > highestScore) {

                    highestScore = score;
                    bestAnswer = faq.answer;

                }

            }

        }

    }

    if (bestAnswer !== null) {
        return bestAnswer;
    }

    return "Sorry, I could not understand your question. Please ask about our project, AES, DES, Caesar Cipher, Steganography, Port Scanner or Phishing Link Checker.";

}


// ============================================
// SEND USER QUESTION
// ============================================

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


// ============================================
// FORM SUBMIT EVENT
// ============================================

chatForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const question = userInput.value;

    sendMessage(question);

    userInput.value = "";

    userInput.focus();

});


// ============================================
// QUICK QUESTION BUTTONS
// ============================================

function askQuestion(question) {

    sendMessage(question);

}


// ============================================
// CHATBOT COLOR THEME SELECTOR
// ============================================

// Get Theme Elements

const themeBtn = document.getElementById("themeBtn");
const themeOptions = document.getElementById("themeOptions");

const chatbot = document.querySelector(".chatbot-container");

const colorButtons = document.querySelectorAll(".color-option");


// Available Themes

const availableThemes = [
    "blue",
    "green",
    "purple",
    "red",
    "orange"
];


// Apply Selected Theme

function applyTheme(color) {

    // Check valid theme
    if (!availableThemes.includes(color)) {
        color = "blue";
    }

    // Change chatbot theme
    chatbot.setAttribute("data-theme", color);

    // Save selected theme
    localStorage.setItem("chatbotTheme", color);

    // Update selected color indicator
    colorButtons.forEach(button => {

        button.classList.remove("active");

        if (button.dataset.color === color) {
            button.classList.add("active");
        }

    });

}


// Open / Close Color Options

themeBtn.addEventListener("click", function(event) {

    event.stopPropagation();

    themeOptions.classList.toggle("show");

});


// Select Color

colorButtons.forEach(button => {

    button.addEventListener("click", function(event) {

        event.stopPropagation();

        const selectedColor = this.dataset.color;

        applyTheme(selectedColor);

        // Close color options
        themeOptions.classList.remove("show");

    });

});


// Close Palette When Clicking Outside

document.addEventListener("click", function(event) {

    if (
        !event.target.closest(".theme-selector")
    ) {

        themeOptions.classList.remove("show");

    }

});


// Load Previously Saved Theme

const savedTheme = localStorage.getItem("chatbotTheme");

applyTheme(savedTheme || "blue");


// ============================================
// END OF CHATBOT JAVASCRIPT
// ============================================

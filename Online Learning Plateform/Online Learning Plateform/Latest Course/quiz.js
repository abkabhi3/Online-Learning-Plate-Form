const quizContainer = document.getElementById('quiz');
const resultsContainer = document.getElementById('results');
const submitButton = document.getElementById('submit');

const quizQuestions = [
    {
        question: "1. बल की एसआई इकाई क्या है?",
        answers: {
            a: "न्यूटन",
            b: "पास्कल",
            c: "जूल",
            d: "वाट"
        },
        correctAnswer: "a"
    },
    {
        question: "2. सौरमंडल का सबसे बड़ा ग्रह कौन सा है?",
        answers: {
            a: "पृथ्वी",
            b: "बृहस्पति",
            c: "शनि",
            d: "मंगल"
        },
        correctAnswer: "b"
    },
    {
        question: "3. गुरुत्वाकर्षण की खोज किसने की थी?",
        answers: {
            a: "आइंस्टीन",
            b: "गैलीलियो",
            c: "न्यूटन",
            d: "केपलर"
        },
        correctAnswer: "c"
    },
    {
        question: "4. पानी का रासायनिक सूत्र क्या है?",
        answers: {
            a: "H₂O",
            b: "CO₂",
            c: "O₂",
            d: "NaCl"
        },
        correctAnswer: "a"
    },
    {
        question: "5. पौधे प्रकाश संश्लेषण के लिए किस गैस का उपयोग करते हैं?",
        answers: {
            a: "ऑक्सीजन",
            b: "कार्बन डाइऑक्साइड",
            c: "नाइट्रोजन",
            d: "हाइड्रोजन"
        },
        correctAnswer: "b"
    },
    {
        question: "6. भारत की राजधानी क्या है?",
        answers: {
            a: "मुंबई",
            b: "कोलकाता",
            c: "दिल्ली",
            d: "चेन्नई"
        },
        correctAnswer: "c"
    },
    {
        question: "7. 2 + 2 × 2 = ?",
        answers: {
            a: "6",
            b: "8",
            c: "4",
            d: "10"
        },
        correctAnswer: "a"
    },
    {
        question: "8. जन गण मन गीत किसने लिखा?",
        answers: {
            a: "बंकिम चंद्र चट्टोपाध्याय",
            b: "रवींद्रनाथ टैगोर",
            c: "महात्मा गांधी",
            d: "सरोजिनी नायडू"
        },
        correctAnswer: "b"
    },
    {
        question: "9. पानी का क्वथनांक कितना होता है?",
        answers: {
            a: "90°C",
            b: "100°C",
            c: "80°C",
            d: "110°C"
        },
        correctAnswer: "b"
    },
    {
        question: "10. कोणार्क का सूर्य मंदिर किस राज्य में है?",
        answers: {
            a: "ओडिशा",
            b: "राजस्थान",
            c: "बिहार",
            d: "पश्चिम बंगाल"
        },
        correctAnswer: "a"
    },
    {
        question: "11. कौन-सा रक्त समूह 'सार्वत्रिक दाता' (Universal Donor) कहलाता है?",
        answers: {
            a: "AB+",
            b: "O-",
            c: "O+",
            d: "B-"
        },
        correctAnswer: "b"
    },
    {
        question: "12. भारत में कुल कितने राज्य हैं? (2025 तक)",
        answers: {
            a: "28",
            b: "29",
            c: "27",
            d: "30"
        },
        correctAnswer: "a"
    },
    {
        question: "13. HCl क्या है?",
        answers: {
            a: "हाइड्रोजन कार्बोनेट",
            b: "हाइड्रोक्लोरिक एसिड",
            c: "हीलियम क्लोराइड",
            d: "हाइड्रो सायनाइड"
        },
        correctAnswer: "b"
    },
    {
        question: "14. सबसे कठोर प्राकृतिक पदार्थ कौन सा है?",
        answers: {
            a: "सोना",
            b: "लोहा",
            c: "हीरा",
            d: "प्लैटिनम"
        },
        correctAnswer: "c"
    },
    {
        question: "15. मानव शरीर में रक्त को शुद्ध करने वाला अंग कौन-सा है?",
        answers: {
            a: "हृदय",
            b: "यकृत (लीवर)",
            c: "गुर्दा (किडनी)",
            d: "फेफड़े"
        },
        correctAnswer: "c"
    }
];

function buildQuiz() {
    const output = [];

    quizQuestions.forEach((currentQuestion, questionNumber) => {
        const answers = [];

        for (letter in currentQuestion.answers) {
            answers.push(
                `<label>
                    <input type="radio" name="question${questionNumber}" value="${letter}">
                    ${letter}) ${currentQuestion.answers[letter]}
                </label>`
            );
        }

        output.push(
            `<div class="question">${currentQuestion.question}</div>
             <div class="answers">${answers.join('')}</div>`
        );
    });

    quizContainer.innerHTML = output.join('');
}

function showResults() {
    const answerContainers = quizContainer.querySelectorAll('.answers');
    let numCorrect = 0;

    quizQuestions.forEach((currentQuestion, questionNumber) => {
        const answerContainer = answerContainers[questionNumber];
        const selector = `input[name=question${questionNumber}]:checked`;
        const userAnswer = (answerContainer.querySelector(selector) || {}).value;

        if (userAnswer === currentQuestion.correctAnswer) {
            numCorrect++;
            answerContainer.style.color = 'green';
        } else {
            answerContainer.style.color = 'red';
        }
    });

    resultsContainer.innerHTML = `आपने कुल ${quizQuestions.length} में से ${numCorrect} उत्तर सही दिए।`;
}

buildQuiz();
submitButton.addEventListener('click', showResults);

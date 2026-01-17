// Quiz Data
const quizzes = {
    Science: [
        {
            question: "What is the chemical symbol for Gold?",
            options: ["Gd", "Go", "Au", "Ag"],
            correct: 2
        },
        {
            question: "What is the smallest unit of life?",
            options: ["Atom", "Molecule", "Cell", "Organ"],
            correct: 2
        },
        {
            question: "What is the speed of light?",
            options: ["3 × 10^8 m/s", "3 × 10^6 m/s", "3 × 10^10 m/s", "3 × 10^5 m/s"],
            correct: 0
        },
        {
            question: "What gas do plants absorb from the atmosphere?",
            options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Helium"],
            correct: 2
        },
        {
            question: "What is the most abundant element in the universe?",
            options: ["Oxygen", "Carbon", "Hydrogen", "Iron"],
            correct: 2
        },
        {
            question: "What is the SI unit of force?",
            options: ["Joule", "Newton", "Watt", "Pascal"],
            correct: 1
        },
        {
            question: "Which planet is known as the Red Planet?",
            options: ["Venus", "Mars", "Jupiter", "Saturn"],
            correct: 1
        },
        {
            question: "What is the process by which water changes from liquid to gas?",
            options: ["Condensation", "Evaporation", "Sublimation", "Freezing"],
            correct: 1
        },
        {
            question: "What is the pH of pure water at 25°C?",
            options: ["5", "7", "9", "10"],
            correct: 1
        },
        {
            question: "What is the powerhouse of the cell?",
            options: ["Nucleus", "Ribosome", "Mitochondria", "Golgi apparatus"],
            correct: 2
        }
    ],
    History: [
        {
            question: "In which year did World War II end?",
            options: ["1943", "1944", "1945", "1946"],
            correct: 2
        },
        {
            question: "Who was the first President of the United States?",
            options: ["Thomas Jefferson", "George Washington", "John Adams", "James Madison"],
            correct: 1
        },
        {
            question: "In which year did the French Revolution begin?",
            options: ["1789", "1799", "1776", "1805"],
            correct: 0
        },
        {
            question: "Which empire built the Great Wall of China?",
            options: ["Tang Dynasty", "Ming Dynasty", "Song Dynasty", "Han Dynasty"],
            correct: 1
        },
        {
            question: "Who invented the printing press?",
            options: ["Leonardo da Vinci", "Johannes Gutenberg", "Galileo Galilei", "Isaac Newton"],
            correct: 1
        },
        {
            question: "In which year did Columbus reach the Americas?",
            options: ["1490", "1491", "1492", "1493"],
            correct: 2
        },
        {
            question: "Who was the first Roman Emperor?",
            options: ["Julius Caesar", "Augustus", "Nero", "Tiberius"],
            correct: 1
        },
        {
            question: "Which document declared American independence?",
            options: ["Constitution", "Magna Carta", "Declaration of Independence", "Bill of Rights"],
            correct: 2
        },
        {
            question: "In which city did the Renaissance begin?",
            options: ["Rome", "Venice", "Florence", "Milan"],
            correct: 2
        },
        {
            question: "Who was known as the Iron Lady?",
            options: ["Angela Merkel", "Margaret Thatcher", "Golda Meir", "Indira Gandhi"],
            correct: 1
        }
    ],
    Technology: [
        {
            question: "Who is known as the father of computers?",
            options: ["Alan Turing", "Charles Babbage", "Steve Jobs", "Bill Gates"],
            correct: 1
        },
        {
            question: "What does HTML stand for?",
            options: ["Hyper Text Markup Language", "High Tech Modern Language", "Home Tool Markup Language", "Hyperlinks and Text Markup Language"],
            correct: 0
        },
        {
            question: "In which year was the internet invented?",
            options: ["1969", "1975", "1983", "1991"],
            correct: 0
        },
        {
            question: "What does CPU stand for?",
            options: ["Central Process Unit", "Central Processing Unit", "Computer Personal Unit", "Central Processor Utility"],
            correct: 1
        },
        {
            question: "Which programming language is known for web development?",
            options: ["Python", "Java", "JavaScript", "C++"],
            correct: 2
        },
        {
            question: "What does API stand for?",
            options: ["Application Programming Interface", "Advanced Programming Instruction", "Application Process Integration", "Automated Programming Interface"],
            correct: 0
        },
        {
            question: "Who founded Microsoft?",
            options: ["Steve Jobs", "Bill Gates", "Mark Zuckerberg", "Jack Dorsey"],
            correct: 1
        },
        {
            question: "What is the full form of URL?",
            options: ["Universal Resource Locator", "Uniform Resource Locator", "Unified Resource Locator", "Universal Retrieval Locator"],
            correct: 1
        },
        {
            question: "Which company created the Android operating system?",
            options: ["Apple", "Microsoft", "Google", "Samsung"],
            correct: 2
        },
        {
            question: "What does AI stand for?",
            options: ["Automated Intelligence", "Artificial Intelligence", "Advanced Integration", "Automation Interface"],
            correct: 1
        }
    ],
    Geography: [
        {
            question: "What is the capital of France?",
            options: ["Lyon", "Paris", "Marseille", "Nice"],
            correct: 1
        },
        {
            question: "Which is the longest river in the world?",
            options: ["Amazon", "Yangtze", "Nile", "Mississippi"],
            correct: 2
        },
        {
            question: "What is the highest mountain in the world?",
            options: ["K2", "Mount Everest", "Kangchenjunga", "Makalu"],
            correct: 1
        },
        {
            question: "Which continent is the largest by area?",
            options: ["Africa", "Asia", "Europe", "North America"],
            correct: 1
        },
        {
            question: "What is the capital of Japan?",
            options: ["Osaka", "Kyoto", "Tokyo", "Yokohama"],
            correct: 2
        },
        {
            question: "Which ocean is the largest?",
            options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
            correct: 3
        },
        {
            question: "What is the capital of Australia?",
            options: ["Sydney", "Melbourne", "Canberra", "Brisbane"],
            correct: 2
        },
        {
            question: "Which country has the most islands?",
            options: ["Indonesia", "Philippines", "Sweden", "Norway"],
            correct: 0
        },
        {
            question: "What is the Equator?",
            options: ["A mountain range", "A line of latitude at 0 degrees", "An ocean current", "A climate zone"],
            correct: 1
        },
        {
            question: "Which desert is the largest in the world?",
            options: ["Sahara", "Gobi", "Antarctic Desert", "Arabian Desert"],
            correct: 2
        }
    ],
    "Arts & Culture": [
        {
            question: "Who painted the Mona Lisa?",
            options: ["Michelangelo", "Leonardo da Vinci", "Raphael", "Donatello"],
            correct: 1
        },
        {
            question: "In which year was the Mona Lisa painted?",
            options: ["1503", "1519", "1523", "1540"],
            correct: 0
        },
        {
            question: "Who composed the Symphony No. 9?",
            options: ["Mozart", "Beethoven", "Brahms", "Tchaikovsky"],
            correct: 1
        },
        {
            question: "Which art movement was led by Pablo Picasso?",
            options: ["Impressionism", "Cubism", "Surrealism", "Expressionism"],
            correct: 1
        },
        {
            question: "Who is the author of 'Pride and Prejudice'?",
            options: ["Charlotte Bronte", "Jane Austen", "Emily Bronte", "George Eliot"],
            correct: 1
        },
        {
            question: "How many strings does a violin have?",
            options: ["4", "5", "6", "8"],
            correct: 0
        },
        {
            question: "Who sculpted the statue of David?",
            options: ["Leonardo da Vinci", "Donatello", "Michelangelo", "Bernini"],
            correct: 2
        },
        {
            question: "What is the oldest known form of theater?",
            options: ["Greek Theater", "Japanese Noh", "Chinese Opera", "Indian Theater"],
            correct: 0
        },
        {
            question: "Who wrote 'Romeo and Juliet'?",
            options: ["Christopher Marlowe", "William Shakespeare", "Ben Jonson", "Thomas Kyd"],
            correct: 1
        },
        {
            question: "Which art style is known for its use of bold, flat colors?",
            options: ["Realism", "Impressionism", "Fauvism", "Romanticism"],
            correct: 2
        }
    ],
    Sports: [
        {
            question: "How many players are in a basketball team on court?",
            options: ["4", "5", "6", "7"],
            correct: 1
        },
        {
            question: "In which year did the first World Cup take place?",
            options: ["1928", "1930", "1932", "1934"],
            correct: 1
        },
        {
            question: "What is the maximum number of sets in a tennis match?",
            options: ["2", "3", "4", "5"],
            correct: 1
        },
        {
            question: "Which country won the most Olympic medals?",
            options: ["China", "Russia", "United States", "Germany"],
            correct: 2
        },
        {
            question: "In American football, how many points is a touchdown?",
            options: ["3", "6", "7", "10"],
            correct: 1
        },
        {
            question: "Who is the greatest tennis player of all time (Most Grand Slams)?",
            options: ["Roger Federer", "Rafael Nadal", "Novak Djokovic", "Pete Sampras"],
            correct: 2
        },
        {
            question: "What is the length of a cricket pitch?",
            options: ["20 yards", "22 yards", "25 yards", "30 yards"],
            correct: 1
        },
        {
            question: "In golf, what is a score of one under par called?",
            options: ["Eagle", "Birdie", "Bogie", "Albatross"],
            correct: 1
        },
        {
            question: "How many players are on a soccer team on field?",
            options: ["9", "10", "11", "12"],
            correct: 2
        },
        {
            question: "Which sport uses a puck?",
            options: ["Basketball", "Baseball", "Ice Hockey", "Tennis"],
            correct: 2
        }
    ]
};

// Global Variables
let currentUser = null;
let currentQuiz = null;
let currentQuestionIndex = 0;
let userAnswers = [];
let userScore = 0;
let timerInterval = null;
let timeRemaining = 60;
const QUESTION_TIME_LIMIT = 60;

// Modal Functions
function openLoginModal() {
    document.getElementById('loginModal').style.display = 'block';
}

function closeLoginModal() {
    document.getElementById('loginModal').style.display = 'none';
}

function openSignupModal() {
    document.getElementById('signupModal').style.display = 'block';
}

function closeSignupModal() {
    document.getElementById('signupModal').style.display = 'none';
}

// Close modal when clicking outside
window.onclick = function(event) {
    const loginModal = document.getElementById('loginModal');
    const signupModal = document.getElementById('signupModal');
    
    if (event.target === loginModal) {
        loginModal.style.display = 'none';
    }
    if (event.target === signupModal) {
        signupModal.style.display = 'none';
    }
}

// Form Handlers
function handleLogin(event) {
    event.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    currentUser = { email, name: email.split('@')[0] };
    closeLoginModal();
    showDashboard();
}

function handleSignup(event) {
    event.preventDefault();
    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    
    currentUser = { name, email };
    closeSignupModal();
    showDashboard();
    
    document.getElementById('signupName').value = '';
    document.getElementById('signupEmail').value = '';
    document.getElementById('signupPassword').value = '';
    document.getElementById('signupCategory').value = '';
}

// Show Dashboard
function showDashboard() {
    document.getElementById('loginModal').style.display = 'none';
    document.getElementById('signupModal').style.display = 'none';
    document.querySelector('nav:not(.quiz-dashboard nav)').style.display = 'none';
    
    const mainContent = document.querySelector('body > :not(.modal):not(.quiz-dashboard)');
    if (mainContent) {
        const parent = mainContent.parentElement;
        if (parent) {
            Array.from(parent.children).forEach(child => {
                if (!child.classList.contains('quiz-dashboard') && child.tagName !== 'SCRIPT') {
                    child.style.display = 'none';
                }
            });
        }
    }
    
    document.getElementById('quizDashboard').style.display = 'block';
    document.getElementById('userName').textContent = `Welcome, ${currentUser.name}!`;
    document.getElementById('dashboardView').style.display = 'block';
    document.getElementById('quizContainer').style.display = 'none';
    document.getElementById('resultsContainer').style.display = 'none';
}

// Start Quiz
function startQuiz(category) {
    currentQuiz = category;
    currentQuestionIndex = 0;
    userAnswers = [];
    userScore = 0;
    
    document.getElementById('dashboardView').style.display = 'none';
    document.getElementById('quizContainer').style.display = 'block';
    document.getElementById('resultsContainer').style.display = 'none';
    
    document.getElementById('quizTitle').textContent = category + ' Quiz';
    document.getElementById('totalQuestions').textContent = quizzes[category].length;
    
    displayQuestion();
}

// Display Question
function displayQuestion() {
    const questions = quizzes[currentQuiz];
    const currentQuestion = questions[currentQuestionIndex];
    
    document.getElementById('questionNumber').textContent = currentQuestionIndex + 1;
    document.getElementById('questionText').textContent = currentQuestion.question;
    
    const optionsContainer = document.getElementById('optionsContainer');
    optionsContainer.innerHTML = '';
    
    currentQuestion.options.forEach((option, index) => {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'option';
        optionDiv.innerHTML = `<span class="option-text">${option}</span>`;
        optionDiv.onclick = () => selectOption(index);
        optionsContainer.appendChild(optionDiv);
    });
    
    // Start timer for this question
    startTimer();
}

// Select Option
function selectOption(index) {
    const options = document.querySelectorAll('.option');
    options.forEach(opt => opt.classList.remove('selected'));
    options[index].classList.add('selected');
    userAnswers[currentQuestionIndex] = index;
}

// Next Question
function nextQuestion() {
    clearTimer();
    
    if (userAnswers[currentQuestionIndex] === undefined) {
        alert('Please select an answer!');
        startTimer();
        return;
    }
    
    if (currentQuestionIndex < quizzes[currentQuiz].length - 1) {
        currentQuestionIndex++;
        displayQuestion();
    } else {
        showResults();
    }
}

// Timer Functions
function startTimer() {
    timeRemaining = QUESTION_TIME_LIMIT;
    updateTimerDisplay();
    
    if (timerInterval) clearInterval(timerInterval);
    
    timerInterval = setInterval(() => {
        timeRemaining--;
        updateTimerDisplay();
        
        if (timeRemaining <= 0) {
            clearTimer();
            autoAdvanceQuestion();
        }
    }, 1000);
}

function clearTimer() {
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
}

function updateTimerDisplay() {
    const timerValue = document.getElementById('timerValue');
    const timerCircle = document.querySelector('.timer-progress');
    
    if (timerValue) {
        timerValue.textContent = timeRemaining;
        
        // Update SVG circle progress
        const circumference = 2 * Math.PI * 45;
        const offset = circumference - (timeRemaining / QUESTION_TIME_LIMIT) * circumference;
        if (timerCircle) {
            timerCircle.style.strokeDashoffset = offset;
        }
        
        // Change color based on time remaining
        if (timeRemaining <= 10) {
            timerValue.parentElement.classList.add('warning');
        } else {
            timerValue.parentElement.classList.remove('warning');
        }
    }
}

function autoAdvanceQuestion() {
    // If no answer selected, don't count it as correct
    if (userAnswers[currentQuestionIndex] === undefined) {
        userAnswers[currentQuestionIndex] = null;
    }
    
    if (currentQuestionIndex < quizzes[currentQuiz].length - 1) {
        currentQuestionIndex++;
        displayQuestion();
    } else {
        showResults();
    }
}

// Show Results
function showResults() {
    clearTimer();
    document.getElementById('quizContainer').style.display = 'none';
    document.getElementById('resultsContainer').style.display = 'block';
    
    const questions = quizzes[currentQuiz];
    let score = 0;
    
    for (let i = 0; i < questions.length; i++) {
        if (userAnswers[i] === questions[i].correct) {
            score++;
        }
    }
    
    userScore = score;
    const percentage = (score / questions.length) * 100;
    
    document.getElementById('scorePercentage').textContent = percentage.toFixed(0) + '%';
    document.getElementById('correctAnswers').textContent = score + ' / ' + questions.length;
    
    let message = '';
    if (percentage === 100) {
        message = "Perfect! You are a true master! 🏆";
    } else if (percentage >= 80) {
        message = "Excellent! Great job! 🌟";
    } else if (percentage >= 60) {
        message = "Good! Keep practicing! 📚";
    } else if (percentage >= 40) {
        message = "Not bad! Review and try again! 💪";
    } else {
        message = "Keep learning! You'll do better next time! 🚀";
    }
    
    document.getElementById('performanceMessage').textContent = message;
}

// Go Back to Dashboard
function goBackToDashboard() {
    document.getElementById('dashboardView').style.display = 'block';
    document.getElementById('quizContainer').style.display = 'none';
    document.getElementById('resultsContainer').style.display = 'none';
}

// Logout
function logout() {
    currentUser = null;
    document.getElementById('quizDashboard').style.display = 'none';
    document.querySelector('nav:not(.quiz-dashboard nav)').style.display = 'block';
    
    Array.from(document.body.children).forEach(child => {
        if (!child.classList.contains('quiz-dashboard') && !child.classList.contains('modal') && child.tagName !== 'SCRIPT') {
            child.style.display = 'block';
        }
    });
    
    location.reload();
}

// Scroll to Section
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
}

// Category Selection (for homepage)
function selectCategory(categoryName) {
    if (currentUser) {
        startQuiz(categoryName);
    } else {
        alert('Please login to start the quiz!');
        openSignupModal();
    }
}

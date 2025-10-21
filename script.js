// Quiz App JavaScript
class QuizApp {
    constructor() {
        this.currentQuestion = 0;
        this.score = 0;
        this.timeLeft = 30;
        this.timer = null;
        this.selectedCategory = null;
        this.questions = [];
        this.userAnswers = [];
        
        this.initializeElements();
        this.attachEventListeners();
        this.loadQuestions();
    }

    initializeElements() {
        // Screen elements
        this.quizSelectionScreen = document.getElementById('quiz-selection');
        this.quizScreen = document.getElementById('quiz-screen');
        this.resultsScreen = document.getElementById('results-screen');
        this.loadingScreen = document.getElementById('loading-screen');

        // Quiz elements
        this.questionElement = document.getElementById('question');
        this.optionsContainer = document.getElementById('options');
        this.progressFill = document.getElementById('progress-fill');
        this.progressText = document.getElementById('progress-text');
        this.timerElement = document.getElementById('timer');
        this.nextBtn = document.getElementById('next-btn');
        this.quitBtn = document.getElementById('quit-btn');

        // Results elements
        this.finalScore = document.getElementById('final-score');
        this.correctAnswers = document.getElementById('correct-answers');
        this.incorrectAnswers = document.getElementById('incorrect-answers');
        this.accuracy = document.getElementById('accuracy');
        this.restartBtn = document.getElementById('restart-btn');
        this.newCategoryBtn = document.getElementById('new-category-btn');
    }

    attachEventListeners() {
        // Category selection
        document.querySelectorAll('.category-card').forEach(card => {
            card.addEventListener('click', () => {
                this.selectedCategory = card.dataset.category;
                this.startQuiz();
            });
        });

        // Quiz controls
        this.nextBtn.addEventListener('click', () => this.nextQuestion());
        this.quitBtn.addEventListener('click', () => this.quitQuiz());
        this.restartBtn.addEventListener('click', () => this.restartQuiz());
        this.newCategoryBtn.addEventListener('click', () => this.showCategorySelection());
    }

    loadQuestions() {
        // Sample questions for different categories
        this.questionBank = {
            general: [
                {
                    question: "What is the capital of France?",
                    options: ["Paris", "London", "Berlin", "Madrid"],
                    correct: 0
                },
                {
                    question: "Which planet is known as the Red Planet?",
                    options: ["Venus", "Mars", "Jupiter", "Saturn"],
                    correct: 1
                },
                {
                    question: "What is the largest ocean on Earth?",
                    options: ["Atlantic", "Indian", "Arctic", "Pacific"],
                    correct: 3
                },
                {
                    question: "Who painted the Mona Lisa?",
                    options: ["Vincent van Gogh", "Pablo Picasso", "Leonardo da Vinci", "Michelangelo"],
                    correct: 2
                },
                {
                    question: "What is the smallest country in the world?",
                    options: ["Monaco", "Vatican City", "Liechtenstein", "San Marino"],
                    correct: 1
                },
                {
                    question: "Which element has the chemical symbol 'O'?",
                    options: ["Gold", "Oxygen", "Silver", "Iron"],
                    correct: 1
                },
                {
                    question: "What is the currency of Japan?",
                    options: ["Won", "Yuan", "Yen", "Dong"],
                    correct: 2
                },
                {
                    question: "Which country is known as the Land of the Rising Sun?",
                    options: ["China", "Japan", "South Korea", "Thailand"],
                    correct: 1
                },
                {
                    question: "What is the hardest natural substance on Earth?",
                    options: ["Gold", "Iron", "Diamond", "Platinum"],
                    correct: 2
                },
                {
                    question: "Which river is the longest in the world?",
                    options: ["Amazon", "Nile", "Mississippi", "Yangtze"],
                    correct: 1
                }
            ],
            science: [
                {
                    question: "What is the chemical symbol for water?",
                    options: ["H2O", "CO2", "NaCl", "O2"],
                    correct: 0
                },
                {
                    question: "What is the speed of light?",
                    options: ["300,000 km/s", "150,000 km/s", "450,000 km/s", "600,000 km/s"],
                    correct: 0
                },
                {
                    question: "Which gas makes up most of Earth's atmosphere?",
                    options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Argon"],
                    correct: 2
                },
                {
                    question: "What is the powerhouse of the cell?",
                    options: ["Nucleus", "Mitochondria", "Ribosome", "Chloroplast"],
                    correct: 1
                },
                {
                    question: "What is the pH of pure water?",
                    options: ["5", "6", "7", "8"],
                    correct: 2
                },
                {
                    question: "Which force keeps planets in orbit around the sun?",
                    options: ["Magnetic force", "Gravitational force", "Electric force", "Nuclear force"],
                    correct: 1
                },
                {
                    question: "What is the process by which plants make their food?",
                    options: ["Respiration", "Photosynthesis", "Digestion", "Fermentation"],
                    correct: 1
                },
                {
                    question: "Which subatomic particle has a positive charge?",
                    options: ["Electron", "Neutron", "Proton", "Photon"],
                    correct: 2
                },
                {
                    question: "What is the unit of electrical resistance?",
                    options: ["Volt", "Ampere", "Ohm", "Watt"],
                    correct: 2
                },
                {
                    question: "Which blood type is known as the universal donor?",
                    options: ["A", "B", "AB", "O"],
                    correct: 3
                }
            ],
            history: [
                {
                    question: "In which year did World War II end?",
                    options: ["1944", "1945", "1946", "1947"],
                    correct: 1
                },
                {
                    question: "Who was the first President of the United States?",
                    options: ["Thomas Jefferson", "John Adams", "George Washington", "Benjamin Franklin"],
                    correct: 2
                },
                {
                    question: "Which ancient wonder was located in Alexandria?",
                    options: ["Hanging Gardens", "Lighthouse", "Colossus", "Mausoleum"],
                    correct: 1
                },
                {
                    question: "In which year did the Berlin Wall fall?",
                    options: ["1987", "1988", "1989", "1990"],
                    correct: 2
                },
                {
                    question: "Who wrote 'The Communist Manifesto'?",
                    options: ["Vladimir Lenin", "Karl Marx", "Friedrich Engels", "Joseph Stalin"],
                    correct: 1
                },
                {
                    question: "Which empire was ruled by Julius Caesar?",
                    options: ["Greek Empire", "Roman Empire", "Byzantine Empire", "Ottoman Empire"],
                    correct: 1
                },
                {
                    question: "In which year did the Titanic sink?",
                    options: ["1910", "1911", "1912", "1913"],
                    correct: 2
                },
                {
                    question: "Who was known as the 'Iron Lady'?",
                    options: ["Indira Gandhi", "Margaret Thatcher", "Golda Meir", "Angela Merkel"],
                    correct: 1
                },
                {
                    question: "Which war was fought between 1950-1953?",
                    options: ["Vietnam War", "Korean War", "Cold War", "Gulf War"],
                    correct: 1
                },
                {
                    question: "Who was the last Tsar of Russia?",
                    options: ["Alexander II", "Nicholas II", "Peter the Great", "Catherine the Great"],
                    correct: 1
                }
            ],
            sports: [
                {
                    question: "How many players are on a basketball team?",
                    options: ["4", "5", "6", "7"],
                    correct: 1
                },
                {
                    question: "Which country won the FIFA World Cup in 2018?",
                    options: ["Germany", "Brazil", "France", "Argentina"],
                    correct: 2
                },
                {
                    question: "In which sport would you perform a slam dunk?",
                    options: ["Tennis", "Basketball", "Volleyball", "Badminton"],
                    correct: 1
                },
                {
                    question: "How many holes are there in a standard golf course?",
                    options: ["16", "17", "18", "19"],
                    correct: 2
                },
                {
                    question: "Which sport is played at Wimbledon?",
                    options: ["Golf", "Tennis", "Cricket", "Rugby"],
                    correct: 1
                },
                {
                    question: "In which year were the first modern Olympics held?",
                    options: ["1894", "1896", "1900", "1904"],
                    correct: 1
                },
                {
                    question: "Which country is famous for sumo wrestling?",
                    options: ["China", "Japan", "Korea", "Thailand"],
                    correct: 1
                },
                {
                    question: "How many players are on a soccer team?",
                    options: ["10", "11", "12", "13"],
                    correct: 1
                },
                {
                    question: "Which sport uses a shuttlecock?",
                    options: ["Tennis", "Badminton", "Squash", "Racquetball"],
                    correct: 1
                },
                {
                    question: "In which sport would you find a 'home run'?",
                    options: ["Cricket", "Baseball", "Softball", "Rounders"],
                    correct: 1
                }
            ]
        };
    }

    startQuiz() {
        this.showLoadingScreen();
        
        setTimeout(() => {
            this.questions = [...this.questionBank[this.selectedCategory]];
            this.shuffleQuestions();
            this.currentQuestion = 0;
            this.score = 0;
            this.userAnswers = [];
            this.showQuizScreen();
            this.displayQuestion();
            this.startTimer();
        }, 1500);
    }

    shuffleQuestions() {
        for (let i = this.questions.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [this.questions[i], this.questions[j]] = [this.questions[j], this.questions[i]];
        }
    }

    showLoadingScreen() {
        this.hideAllScreens();
        this.loadingScreen.classList.add('active');
    }

    showQuizScreen() {
        this.hideAllScreens();
        this.quizScreen.classList.add('active');
    }

    showResultsScreen() {
        this.hideAllScreens();
        this.resultsScreen.classList.add('active');
        this.displayResults();
    }

    showCategorySelection() {
        this.hideAllScreens();
        this.quizSelectionScreen.classList.add('active');
    }

    hideAllScreens() {
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
    }

    displayQuestion() {
        const question = this.questions[this.currentQuestion];
        this.questionElement.textContent = question.question;
        
        this.optionsContainer.innerHTML = '';
        question.options.forEach((option, index) => {
            const button = document.createElement('button');
            button.className = 'option';
            button.textContent = option;
            button.dataset.option = index;
            button.addEventListener('click', () => this.selectOption(index));
            this.optionsContainer.appendChild(button);
        });

        this.updateProgress();
        this.nextBtn.disabled = true;
    }

    selectOption(selectedIndex) {
        const options = document.querySelectorAll('.option');
        options.forEach(option => option.classList.remove('selected'));
        options[selectedIndex].classList.add('selected');
        
        this.userAnswers[this.currentQuestion] = selectedIndex;
        this.nextBtn.disabled = false;
    }

    nextQuestion() {
        const selectedOption = document.querySelector('.option.selected');
        if (!selectedOption) return;

        const question = this.questions[this.currentQuestion];
        const selectedIndex = parseInt(selectedOption.dataset.option);
        
        // Show correct/incorrect feedback
        this.showAnswerFeedback(question, selectedIndex);
        
        setTimeout(() => {
            this.currentQuestion++;
            if (this.currentQuestion < this.questions.length) {
                this.displayQuestion();
                this.resetTimer();
            } else {
                this.endQuiz();
            }
        }, 2000);
    }

    showAnswerFeedback(question, selectedIndex) {
        const options = document.querySelectorAll('.option');
        options.forEach((option, index) => {
            option.disabled = true;
            if (index === question.correct) {
                option.classList.add('correct');
            } else if (index === selectedIndex && selectedIndex !== question.correct) {
                option.classList.add('incorrect');
            }
        });

        if (selectedIndex === question.correct) {
            this.score++;
        }
    }

    startTimer() {
        this.timeLeft = 30;
        this.updateTimerDisplay();
        this.timer = setInterval(() => {
            this.timeLeft--;
            this.updateTimerDisplay();
            
            if (this.timeLeft <= 10) {
                this.timerElement.parentElement.classList.add('warning');
            }
            
            if (this.timeLeft <= 0) {
                this.timeUp();
            }
        }, 1000);
    }

    resetTimer() {
        clearInterval(this.timer);
        this.timerElement.parentElement.classList.remove('warning');
        this.startTimer();
    }

    updateTimerDisplay() {
        this.timerElement.textContent = this.timeLeft;
    }

    timeUp() {
        clearInterval(this.timer);
        this.nextQuestion();
    }

    updateProgress() {
        const progress = ((this.currentQuestion + 1) / this.questions.length) * 100;
        this.progressFill.style.width = `${progress}%`;
        this.progressText.textContent = `${this.currentQuestion + 1} of ${this.questions.length}`;
    }

    endQuiz() {
        clearInterval(this.timer);
        this.showResultsScreen();
    }

    displayResults() {
        const totalQuestions = this.questions.length;
        const correctAnswers = this.score;
        const incorrectAnswers = totalQuestions - correctAnswers;
        const accuracy = Math.round((correctAnswers / totalQuestions) * 100);

        this.finalScore.textContent = correctAnswers;
        this.correctAnswers.textContent = correctAnswers;
        this.incorrectAnswers.textContent = incorrectAnswers;
        this.accuracy.textContent = `${accuracy}%`;
    }

    quitQuiz() {
        if (confirm('Are you sure you want to quit the quiz? Your progress will be lost.')) {
            clearInterval(this.timer);
            this.showCategorySelection();
        }
    }

    restartQuiz() {
        this.startQuiz();
    }
}

// Initialize the quiz app when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new QuizApp();
});

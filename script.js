// Quiz App JavaScript - Elementary Edition
class QuizApp {
    constructor() {
        this.currentSubject = null;
        this.currentQuestionIndex = 0;
        this.userAnswers = [];
        this.score = 0;
        this.questions = [];
        this.isAnswered = false;
        
        this.initializeApp();
    }
    
    initializeApp() {
        this.bindEvents();
        this.showScreen('welcome-screen');
    }
    
    bindEvents() {
        // Subject selection
        document.querySelectorAll('.subject-card').forEach(card => {
            card.addEventListener('click', (e) => {
                const subject = e.currentTarget.dataset.subject;
                this.startQuiz(subject);
            });
        });
        
        // Navigation buttons
        document.getElementById('back-to-subjects').addEventListener('click', () => {
            this.showScreen('welcome-screen');
            this.resetQuiz();
        });
        
        document.getElementById('next-question').addEventListener('click', () => {
            this.nextQuestion();
        });
        
        // Results screen buttons
        document.getElementById('review-answers').addEventListener('click', () => {
            this.showReview();
        });
        
        document.getElementById('try-again').addEventListener('click', () => {
            this.restartQuiz();
        });
        
        document.getElementById('new-subject').addEventListener('click', () => {
            this.showScreen('welcome-screen');
            this.resetQuiz();
        });
        
        // Review screen button
        document.getElementById('back-to-results').addEventListener('click', () => {
            this.showScreen('results-screen');
        });
    }
    
    startQuiz(subject) {
        this.currentSubject = subject;
        this.questions = [...quizQuestions[subject]]; // Copy questions array
        this.currentQuestionIndex = 0;
        this.userAnswers = [];
        this.score = 0;
        this.isAnswered = false;
        
        // Update subject title
        document.getElementById('subject-title').textContent = subjectInfo[subject].title;
        
        // Show loading animation
        this.showLoading();
        
        // Simulate loading time for better UX
        setTimeout(() => {
            this.hideLoading();
            this.showScreen('quiz-screen');
            this.displayQuestion();
        }, 1500);
    }
    
    displayQuestion() {
        const question = this.questions[this.currentQuestionIndex];
        const questionContainer = document.getElementById('question-text');
        const optionsContainer = document.getElementById('answer-options');
        const nextButton = document.getElementById('next-question');
        
        // Update question counter
        document.getElementById('current-question').textContent = this.currentQuestionIndex + 1;
        document.getElementById('total-questions').textContent = this.questions.length;
        
        // Update progress bar
        this.updateProgressBar();
        
        // Display question with animation
        questionContainer.style.opacity = '0';
        questionContainer.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            questionContainer.textContent = question.question;
            questionContainer.style.opacity = '1';
            questionContainer.style.transform = 'translateY(0)';
            questionContainer.style.transition = 'all 0.5s ease';
        }, 100);
        
        // Clear previous options
        optionsContainer.innerHTML = '';
        
        // Create answer options
        question.options.forEach((option, index) => {
            const optionElement = document.createElement('div');
            optionElement.className = 'answer-option';
            optionElement.textContent = option;
            optionElement.dataset.index = index;
            
            // Add click event
            optionElement.addEventListener('click', () => {
                if (!this.isAnswered) {
                    this.selectAnswer(index, optionElement);
                }
            });
            
            // Add animation delay
            optionElement.style.opacity = '0';
            optionElement.style.transform = 'translateX(-20px)';
            
            setTimeout(() => {
                optionElement.style.opacity = '1';
                optionElement.style.transform = 'translateX(0)';
                optionElement.style.transition = 'all 0.3s ease';
            }, 200 + (index * 100));
            
            optionsContainer.appendChild(optionElement);
        });
        
        // Hide next button
        nextButton.style.display = 'none';
        this.isAnswered = false;
    }
    
    selectAnswer(selectedIndex, selectedElement) {
        const question = this.questions[this.currentQuestionIndex];
        const allOptions = document.querySelectorAll('.answer-option');
        const nextButton = document.getElementById('next-question');
        
        this.isAnswered = true;
        
        // Store user answer
        this.userAnswers[this.currentQuestionIndex] = selectedIndex;
        
        // Check if answer is correct
        const isCorrect = selectedIndex === question.correct;
        if (isCorrect) {
            this.score++;
        }
        
        // Show correct/incorrect styling
        allOptions.forEach((option, index) => {
            option.style.pointerEvents = 'none'; // Disable further clicks
            
            if (index === question.correct) {
                option.classList.add('correct');
            } else if (index === selectedIndex && !isCorrect) {
                option.classList.add('incorrect');
            }
        });
        
        // Play sound effect (if available)
        this.playFeedbackSound(isCorrect);
        
        // Show next button after a delay
        setTimeout(() => {
            nextButton.style.display = 'flex';
            nextButton.style.opacity = '0';
            nextButton.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                nextButton.style.opacity = '1';
                nextButton.style.transform = 'translateY(0)';
                nextButton.style.transition = 'all 0.3s ease';
            }, 100);
        }, 1000);
    }
    
    nextQuestion() {
        if (this.currentQuestionIndex < this.questions.length - 1) {
            this.currentQuestionIndex++;
            this.displayQuestion();
        } else {
            this.showResults();
        }
    }
    
    updateProgressBar() {
        const progress = ((this.currentQuestionIndex + 1) / this.questions.length) * 100;
        const progressFill = document.getElementById('progress-fill');
        const progressText = document.getElementById('progress-percentage');
        
        progressFill.style.width = progress + '%';
        progressText.textContent = Math.round(progress) + '%';
    }
    
    showResults() {
        const finalScore = document.getElementById('final-score');
        const scoreMessage = document.getElementById('score-message');
        
        // Calculate percentage
        const percentage = Math.round((this.score / this.questions.length) * 100);
        
        // Animate score reveal
        let currentScore = 0;
        const scoreInterval = setInterval(() => {
            if (currentScore <= this.score) {
                finalScore.textContent = currentScore;
                currentScore++;
            } else {
                clearInterval(scoreInterval);
            }
        }, 100);
        
        // Set encouraging message based on score
        let message = '';
        if (percentage >= 90) {
            message = '🌟 Excellent! You\'re a superstar! 🌟';
        } else if (percentage >= 80) {
            message = '🎉 Great job! You did amazing! 🎉';
        } else if (percentage >= 70) {
            message = '👍 Good work! Keep it up! 👍';
        } else if (percentage >= 60) {
            message = '💪 Nice try! You can do better! 💪';
        } else {
            message = '🌈 Don\'t give up! Practice makes perfect! 🌈';
        }
        
        scoreMessage.textContent = message;
        
        // Show results screen
        this.showScreen('results-screen');
        
        // Add celebration animation for high scores
        if (percentage >= 80) {
            this.showCelebration();
        }
    }
    
    showReview() {
        const reviewContent = document.getElementById('review-content');
        reviewContent.innerHTML = '';
        
        this.questions.forEach((question, index) => {
            const reviewItem = document.createElement('div');
            reviewItem.className = 'review-item';
            
            const userAnswer = this.userAnswers[index];
            const isCorrect = userAnswer === question.correct;
            
            if (isCorrect) {
                reviewItem.classList.add('correct');
            } else {
                reviewItem.classList.add('incorrect');
            }
            
            reviewItem.innerHTML = `
                <div class="review-question">
                    ${index + 1}. ${question.question}
                </div>
                <div class="answer-label">Your Answer:</div>
                <div class="review-answer user-answer ${!isCorrect ? 'wrong' : ''}">
                    ${question.options[userAnswer]}
                </div>
                ${!isCorrect ? `
                    <div class="answer-label">Correct Answer:</div>
                    <div class="review-answer correct-answer">
                        ${question.options[question.correct]}
                    </div>
                ` : ''}
                <div class="answer-label">Explanation:</div>
                <div style="margin-top: 10px; padding: 10px; background: #f0f8ff; border-radius: 8px; font-style: italic; color: #2d3748;">
                    ${question.explanation}
                </div>
            `;
            
            reviewContent.appendChild(reviewItem);
        });
        
        this.showScreen('review-screen');
    }
    
    restartQuiz() {
        this.currentQuestionIndex = 0;
        this.userAnswers = [];
        this.score = 0;
        this.isAnswered = false;
        
        this.showScreen('quiz-screen');
        this.displayQuestion();
    }
    
    resetQuiz() {
        this.currentSubject = null;
        this.currentQuestionIndex = 0;
        this.userAnswers = [];
        this.score = 0;
        this.questions = [];
        this.isAnswered = false;
    }
    
    showScreen(screenId) {
        // Hide all screens
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        
        // Show target screen
        document.getElementById(screenId).classList.add('active');
    }
    
    showLoading() {
        document.getElementById('loading').classList.add('active');
    }
    
    hideLoading() {
        document.getElementById('loading').classList.remove('active');
    }
    
    playFeedbackSound(isCorrect) {
        // Create audio context for sound effects (optional)
        try {
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            if (isCorrect) {
                // Happy sound for correct answer
                oscillator.frequency.setValueAtTime(523.25, audioContext.currentTime); // C5
                oscillator.frequency.setValueAtTime(659.25, audioContext.currentTime + 0.1); // E5
                oscillator.frequency.setValueAtTime(783.99, audioContext.currentTime + 0.2); // G5
            } else {
                // Gentle sound for incorrect answer
                oscillator.frequency.setValueAtTime(220, audioContext.currentTime); // A3
                oscillator.frequency.setValueAtTime(196, audioContext.currentTime + 0.1); // G3
            }
            
            gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
            
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.3);
        } catch (error) {
            // Sound not supported, continue silently
            console.log('Audio not supported');
        }
    }
    
    showCelebration() {
        // Create celebration particles
        const celebrationContainer = document.createElement('div');
        celebrationContainer.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: 1000;
        `;
        
        document.body.appendChild(celebrationContainer);
        
        // Create multiple celebration particles
        for (let i = 0; i < 50; i++) {
            const particle = document.createElement('div');
            particle.textContent = ['🎉', '⭐', '🌟', '🎊', '✨'][Math.floor(Math.random() * 5)];
            particle.style.cssText = `
                position: absolute;
                font-size: 20px;
                left: ${Math.random() * 100}%;
                top: -20px;
                animation: fall ${2 + Math.random() * 3}s linear forwards;
                animation-delay: ${Math.random() * 2}s;
            `;
            
            celebrationContainer.appendChild(particle);
        }
        
        // Add fall animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes fall {
                to {
                    transform: translateY(100vh) rotate(360deg);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
        
        // Remove celebration after animation
        setTimeout(() => {
            document.body.removeChild(celebrationContainer);
            document.head.removeChild(style);
        }, 5000);
    }
}

// Initialize the quiz app when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new QuizApp();
});

// Add some fun interactions
document.addEventListener('DOMContentLoaded', () => {
    // Add hover sound effects to buttons (optional)
    document.querySelectorAll('button, .subject-card, .answer-option').forEach(element => {
        element.addEventListener('mouseenter', () => {
            element.style.transform = element.style.transform || 'scale(1.02)';
        });
        
        element.addEventListener('mouseleave', () => {
            if (!element.classList.contains('selected')) {
                element.style.transform = 'scale(1)';
            }
        });
    });
    
    // Add keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            const nextBtn = document.getElementById('next-question');
            if (nextBtn.style.display !== 'none' && nextBtn.offsetParent !== null) {
                nextBtn.click();
            }
        }
        
        // Number keys for answer selection
        if (e.key >= '1' && e.key <= '4') {
            const answerOptions = document.querySelectorAll('.answer-option');
            const index = parseInt(e.key) - 1;
            if (answerOptions[index] && !document.querySelector('.answer-option.selected')) {
                answerOptions[index].click();
            }
        }
    });
    
    // Add motivational messages
    const motivationalMessages = [
        "You're doing great! Keep going! 🌟",
        "Every question makes you smarter! 🧠",
        "Learning is fun! You've got this! 💪",
        "Great job thinking it through! 🤔",
        "You're becoming a quiz champion! 🏆"
    ];
    
    // Show random motivational message occasionally
    setInterval(() => {
        if (document.getElementById('quiz-screen').classList.contains('active')) {
            const message = motivationalMessages[Math.floor(Math.random() * motivationalMessages.length)];
            
            // Create temporary message element
            const messageEl = document.createElement('div');
            messageEl.textContent = message;
            messageEl.style.cssText = `
                position: fixed;
                top: 20px;
                right: 20px;
                background: linear-gradient(145deg, #48bb78, #38a169);
                color: white;
                padding: 15px 20px;
                border-radius: 25px;
                font-weight: 600;
                z-index: 1000;
                animation: slideInRight 0.5s ease, slideOutRight 0.5s ease 2.5s forwards;
                box-shadow: 0 5px 15px rgba(72, 187, 120, 0.3);
            `;
            
            document.body.appendChild(messageEl);
            
            // Remove message after animation
            setTimeout(() => {
                if (document.body.contains(messageEl)) {
                    document.body.removeChild(messageEl);
                }
            }, 3000);
        }
    }, 15000); // Show every 15 seconds
});

// Add slide animations for motivational messages
const slideAnimations = document.createElement('style');
slideAnimations.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(slideAnimations);

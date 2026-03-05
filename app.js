import { questions } from './questions.js';

class QuizApp {
    constructor() {
        this.currentQuestionIndex = 0;
        this.totalScore = 0;
        
        this.startScreen = document.getElementById('start-screen');
        this.quizScreen = document.getElementById('quiz-screen');
        this.resultScreen = document.getElementById('result-screen');
        
        this.questionText = document.getElementById('question-text');
        this.optionsContainer = document.getElementById('options-container');
        this.progressText = document.getElementById('question-progress');
        this.progressBar = document.getElementById('progress-bar');
        
        this.resultTitle = document.getElementById('result-title');
        this.resultDesc = document.getElementById('result-desc');
        this.resultIcon = document.getElementById('result-icon');
        
        this.init();
    }
    
    init() {
        document.getElementById('start-btn').addEventListener('click', () => this.startQuiz());
        document.getElementById('restart-btn').addEventListener('click', () => this.resetQuiz());
        lucide.createIcons();
    }
    
    switchScreen(hideElement, showElement) {
        hideElement.classList.remove('active');
        setTimeout(() => {
            showElement.classList.add('active');
        }, 400);
    }
    
    startQuiz() {
        this.currentQuestionIndex = 0;
        this.totalScore = 0;
        this.switchScreen(this.startScreen, this.quizScreen);
        this.loadQuestion();
    }
    
    loadQuestion() {
        const questionContainer = document.getElementById('question-container');
        questionContainer.classList.remove('fade-in');
        void questionContainer.offsetWidth; 
        questionContainer.classList.add('fade-in');

        const q = questions[this.currentQuestionIndex];
        this.questionText.textContent = q.text;
        
        this.progressText.textContent = `${this.currentQuestionIndex + 1} / ${questions.length}`;
        const progressPercentage = ((this.currentQuestionIndex) / questions.length) * 100;
        this.progressBar.style.width = `${progressPercentage}%`;
        
        this.optionsContainer.innerHTML = '';
        
        q.options.forEach((opt, index) => {
            const btn = document.createElement('button');
            btn.className = 'option-btn slide-up';
            btn.style.animationDelay = `${index * 0.1}s`;
            btn.textContent = opt.text;
            btn.addEventListener('click', () => this.handleAnswer(opt.score));
            this.optionsContainer.appendChild(btn);
        });
    }
    
    handleAnswer(score) {
        this.totalScore += score;
        this.currentQuestionIndex++;
        
        if (this.currentQuestionIndex < questions.length) {
            this.loadQuestion();
        } else {
            this.showResult();
        }
    }
    
    showResult() {
        this.progressBar.style.width = '100%';
        setTimeout(() => {
            this.switchScreen(this.quizScreen, this.resultScreen);
            this.calculateResult();
        }, 400);
    }
    
    calculateResult() {
        const maxScore = questions.length * 2;
        const percentage = this.totalScore / maxScore;
        
        let title, desc, iconName, iconColor;
        
        if (percentage >= 0.7) {
            title = "掌控者 (强势方)";
            desc = "在感情中，你习惯掌握主动权。你具有较强的规划能力和决断力，通常是关系的引导者。这种特质能让伴侣感到安心和被照顾，但也需要注意适时倾听对方的想法，给予对方足够的空间。";
            iconName = "crown";
            iconColor = "text-amber-500";
        } else if (percentage >= 0.4) {
            title = "均衡者 (平等方)";
            desc = "你在感情中追求平衡与民主。既不强势压迫，也不盲目顺从。你懂得在坚持自我和妥协之间找到完美的平衡点，这是非常健康且可持续的关系模式。";
            iconName = "scale";
            iconColor = "text-blue-500";
        } else {
            title = "包容者 (弱势/顺从方)";
            desc = "你性格温和，在关系中展现出极大的包容力。你更愿意配合对方的节奏，注重和谐与避免冲突。你的温柔是感情的润滑剂，但记得也要勇敢表达自己的真实需求，爱护自己的边界。";
            iconName = "feather";
            iconColor = "text-emerald-500";
        }
        
        this.resultTitle.textContent = title;
        this.resultDesc.textContent = desc;
        this.resultIcon.innerHTML = `<i data-lucide="${iconName}" class="w-10 h-10 ${iconColor}"></i>`;
        lucide.createIcons();
    }
    
    resetQuiz() {
        this.switchScreen(this.resultScreen, this.startScreen);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new QuizApp();
});

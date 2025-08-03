// FaceTell - AI Face Reading Application
class FaceTellApp {
    constructor() {
        this.currentScreen = 'welcome';
        this.uploadedImage = null;
        this.faceResults = null;
        this.personalityData = null;
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.setupDragAndDrop();
        this.showScreen('welcome');
    }

    setupEventListeners() {
        const fileInput = document.getElementById('file-input');
        fileInput.addEventListener('change', (e) => this.handleFileSelect(e));
    }

    setupDragAndDrop() {
        const uploadArea = document.getElementById('upload-area');
        
        uploadArea.addEventListener('dragover', (e) => {
            e.preventDefault();
            uploadArea.classList.add('dragover');
        });

        uploadArea.addEventListener('dragleave', () => {
            uploadArea.classList.remove('dragover');
        });

        uploadArea.addEventListener('drop', (e) => {
            e.preventDefault();
            uploadArea.classList.remove('dragover');
            const files = e.dataTransfer.files;
            if (files.length > 0 && files[0].type.startsWith('image/')) {
                this.processImage(files[0]);
            }
        });
    }

    handleFileSelect(event) {
        const file = event.target.files[0];
        if (file && file.type.startsWith('image/')) {
            this.processImage(file);
        }
    }

    processImage(file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            this.uploadedImage = e.target.result;
            this.showImagePreview();
        };
        reader.readAsDataURL(file);
    }

    showImagePreview() {
        const uploadArea = document.getElementById('upload-area');
        const previewContainer = document.getElementById('preview-container');
        const previewImage = document.getElementById('preview-image');

        previewImage.src = this.uploadedImage;
        uploadArea.style.display = 'none';
        previewContainer.style.display = 'block';
        previewContainer.classList.add('fade-in');
    }

    async analyzePhoto() {
        this.showLoadingScreen();
        
        try {
            // Simulate AI processing with realistic delay
            await this.simulateAIProcessing();
            
            // Analyze facial features
            const faceData = await this.detectFaceFeatures();
            
            // Generate personality analysis
            this.personalityData = this.generatePersonalityAnalysis(faceData);
            
            // Show results
            this.showResults();
            
        } catch (error) {
            console.error('Analysis failed:', error);
            this.showError('Analysis failed. Please try again with a different photo.');
        }
    }

    showLoadingScreen() {
        const loadingScreen = document.getElementById('loading-screen');
        loadingScreen.classList.add('active');
        
        // Animate loading text
        const loadingTexts = [
            'Scanning facial geometry...',
            'Mapping neural pathways...',
            'Analyzing personality markers...',
            'Calculating trait scores...',
            'Generating insights...'
        ];
        
        let textIndex = 0;
        const loadingTextElement = document.querySelector('.loading-text');
        
        const textInterval = setInterval(() => {
            loadingTextElement.textContent = loadingTexts[textIndex];
            textIndex = (textIndex + 1) % loadingTexts.length;
        }, 800);
        
        // Stop text animation after processing
        setTimeout(() => {
            clearInterval(textInterval);
        }, 4000);
    }

    async simulateAIProcessing() {
        // Simulate realistic AI processing time
        return new Promise(resolve => {
            setTimeout(resolve, 4500);
        });
    }

    async detectFaceFeatures() {
        return new Promise((resolve) => {
            const img = new Image();
            img.onload = () => {
                // Simulate face detection results
                const mockFeatures = this.generateMockFaceFeatures(img);
                resolve(mockFeatures);
            };
            img.src = this.uploadedImage;
        });
    }

    generateMockFaceFeatures(img) {
        // Generate realistic mock face feature data
        const width = img.naturalWidth;
        const height = img.naturalHeight;
        
        return {
            faceDetected: true,
            confidence: 0.92 + Math.random() * 0.07,
            landmarks: {
                eyes: {
                    left: { x: width * 0.35, y: height * 0.4 },
                    right: { x: width * 0.65, y: height * 0.4 },
                    distance: width * 0.3
                },
                nose: {
                    tip: { x: width * 0.5, y: height * 0.55 },
                    width: width * 0.08
                },
                mouth: {
                    left: { x: width * 0.4, y: height * 0.7 },
                    right: { x: width * 0.6, y: height * 0.7 },
                    width: width * 0.2
                },
                jawline: {
                    width: width * 0.7,
                    angle: 85 + Math.random() * 20
                },
                forehead: {
                    height: height * 0.25,
                    width: width * 0.6
                },
                cheeks: {
                    prominence: 0.4 + Math.random() * 0.4
                }
            },
            measurements: {
                faceWidth: width * 0.75,
                faceHeight: height * 0.85,
                eyeDistance: width * 0.3,
                noseLength: height * 0.15,
                mouthWidth: width * 0.2,
                jawWidth: width * 0.7,
                faceRatio: height / width
            }
        };
    }

    generatePersonalityAnalysis(faceData) {
        const traits = this.calculatePersonalityTraits(faceData);
        const insights = this.generatePersonalityInsights(traits);
        
        return {
            traits,
            insights,
            compatibility: this.generateCompatibility(),
            fortune: this.generateFortune(),
            recommendations: this.generateRecommendations(traits)
        };
    }

    calculatePersonalityTraits(faceData) {
        const { measurements, landmarks } = faceData;
        
        // Fun algorithmic personality calculations based on facial features
        const faceRatio = measurements.faceHeight / measurements.faceWidth;
        const eyeDistance = landmarks.eyes.distance / measurements.faceWidth;
        const noseRatio = landmarks.nose.width / measurements.faceWidth;
        const mouthRatio = landmarks.mouth.width / measurements.faceWidth;
        const jawAngle = landmarks.jawline.angle;
        
        return {
            confidence: {
                score: Math.min(95, Math.max(15, 50 + (jawAngle - 90) * 2 + Math.random() * 20)),
                icon: '💪',
                color: '#ff6b6b'
            },
            creativity: {
                score: Math.min(95, Math.max(15, 40 + (eyeDistance - 0.25) * 200 + Math.random() * 25)),
                icon: '🎨',
                color: '#4ecdc4'
            },
            intelligence: {
                score: Math.min(95, Math.max(15, 45 + (measurements.faceRatio - 1.2) * 50 + Math.random() * 20)),
                icon: '🧠',
                color: '#45b7d1'
            },
            charisma: {
                score: Math.min(95, Math.max(15, 35 + mouthRatio * 150 + Math.random() * 30)),
                icon: '✨',
                color: '#f39c12'
            },
            empathy: {
                score: Math.min(95, Math.max(15, 55 + landmarks.cheeks.prominence * 40 + Math.random() * 15)),
                icon: '❤️',
                color: '#e74c3c'
            },
            adventure: {
                score: Math.min(95, Math.max(15, 40 + (noseRatio - 0.08) * 300 + Math.random() * 25)),
                icon: '🗺️',
                color: '#9b59b6'
            }
        };
    }

    generatePersonalityInsights(traits) {
        const insights = [];
        
        // Generate dynamic insights based on trait scores
        Object.entries(traits).forEach(([traitName, data]) => {
            const score = data.score;
            let description = '';
            
            switch(traitName) {
                case 'confidence':
                    if (score > 75) description = "You radiate natural confidence and leadership qualities. People are drawn to your self-assured presence.";
                    else if (score > 50) description = "You have a balanced confidence that serves you well in most situations.";
                    else description = "You're thoughtful and humble, often putting others before yourself.";
                    break;
                    
                case 'creativity':
                    if (score > 75) description = "Your mind buzzes with innovative ideas and artistic vision. You see possibilities where others see obstacles.";
                    else if (score > 50) description = "You have a good balance of creativity and practicality in your approach to life.";
                    else description = "You prefer proven methods and structured approaches to problem-solving.";
                    break;
                    
                case 'intelligence':
                    if (score > 75) description = "You have a sharp analytical mind and excel at processing complex information quickly.";
                    else if (score > 50) description = "You combine good judgment with practical wisdom in your decision-making.";
                    else description = "You value experience and intuition over pure analytical thinking.";
                    break;
                    
                case 'charisma':
                    if (score > 75) description = "You're a natural people person with an infectious energy that lights up any room.";
                    else if (score > 50) description = "You connect well with others and have a warm, approachable personality.";
                    else description = "You're more comfortable in intimate settings and value deep, meaningful connections.";
                    break;
                    
                case 'empathy':
                    if (score > 75) description = "You're highly attuned to others' emotions and are often the person friends turn to for support.";
                    else if (score > 50) description = "You care deeply about others while maintaining healthy emotional boundaries.";
                    else description = "You're practical in your approach to relationships and value honesty over sentiment.";
                    break;
                    
                case 'adventure':
                    if (score > 75) description = "You're always ready for the next adventure and thrive on new experiences and challenges.";
                    else if (score > 50) description = "You enjoy occasional adventures while appreciating the comfort of routine.";
                    else description = "You find joy in stability and prefer familiar environments and trusted friends.";
                    break;
            }
            
            insights.push({ trait: traitName, description });
        });
        
        return insights;
    }

    generateCompatibility() {
        const signs = ['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'];
        const compatible = [];
        const challenging = [];
        
        // Randomly select 2-3 compatible and 1-2 challenging signs
        const shuffled = [...signs].sort(() => 0.5 - Math.random());
        compatible.push(...shuffled.slice(0, 3));
        challenging.push(...shuffled.slice(3, 5));
        
        return { compatible, challenging };
    }

    generateFortune() {
        const fortunes = [
            "The stars suggest a period of creative breakthroughs ahead. Trust your artistic instincts.",
            "Your natural leadership qualities will be recognized soon. A new opportunity awaits.",
            "Focus on building meaningful connections this month. Your empathy is your superpower.",
            "Adventure calls to you from an unexpected direction. Say yes to new experiences.",
            "Your analytical mind will solve a puzzle that has been troubling you. The answer is closer than you think.",
            "A confident decision you make this week will open doors you didn't know existed.",
            "Your charismatic energy will attract positive people into your orbit. Network with intention.",
            "Trust your intuition in matters of the heart. Your emotional intelligence guides you well.",
            "A creative project you've been considering is favored by the cosmic energies.",
            "Your adventurous spirit will lead you to discover something valuable about yourself."
        ];
        
        return fortunes[Math.floor(Math.random() * fortunes.length)];
    }

    generateRecommendations(traits) {
        const recommendations = [];
        
        // Generate personalized recommendations based on traits
        const topTrait = Object.entries(traits).reduce((a, b) => a[1].score > b[1].score ? a : b);
        const bottomTrait = Object.entries(traits).reduce((a, b) => a[1].score < b[1].score ? a : b);
        
        recommendations.push(`Leverage your strong ${topTrait[0]} by taking on leadership roles or creative projects.`);
        recommendations.push(`Work on developing your ${bottomTrait[0]} through mindful practice and new experiences.`);
        
        // Add some fun, general recommendations
        const generalRecs = [
            "Try meditation to enhance your natural intuitive abilities.",
            "Consider joining a creative workshop to expand your artistic expression.",
            "Plan a solo adventure to connect with your inner self.",
            "Practice active listening to strengthen your relationships.",
            "Challenge yourself with a new learning opportunity this month."
        ];
        
        recommendations.push(generalRecs[Math.floor(Math.random() * generalRecs.length)]);
        
        return recommendations;
    }

    showResults() {
        const loadingScreen = document.getElementById('loading-screen');
        loadingScreen.classList.remove('active');
        
        this.populateResults();
        this.showScreen('results');
        this.addFacePoints();
    }

    populateResults() {
        // Set analyzed photo
        const analyzedPhoto = document.getElementById('analyzed-photo');
        analyzedPhoto.src = this.uploadedImage;
        
        // Populate personality cards
        this.createPersonalityCards();
        
        // Populate detailed analysis
        this.createDetailedAnalysis();
    }

    createPersonalityCards() {
        const container = document.getElementById('personality-cards');
        container.innerHTML = '';
        
        Object.entries(this.personalityData.traits).forEach(([traitName, data]) => {
            const card = document.createElement('div');
            card.className = 'personality-card slide-in-up';
            
            card.innerHTML = `
                <div class="card-header">
                    <div class="trait-icon" style="background: ${data.color}">
                        ${data.icon}
                    </div>
                    <div class="trait-title">${this.capitalizeFirst(traitName)}</div>
                </div>
                <div class="trait-score">
                    <span class="score-text">${data.score}%</span>
                    <div class="score-bar">
                        <div class="score-fill" style="background: ${data.color}; width: ${data.score}%"></div>
                    </div>
                </div>
                <div class="trait-description">
                    ${this.personalityData.insights.find(insight => insight.trait === traitName)?.description}
                </div>
            `;
            
            container.appendChild(card);
        });
    }

    createDetailedAnalysis() {
        const container = document.getElementById('detailed-analysis');
        
        container.innerHTML = `
            <h3>Detailed Personality Analysis</h3>
            
            <div class="analysis-section">
                <h4>🔮 Your Fortune</h4>
                <p>${this.personalityData.fortune}</p>
            </div>
            
            <div class="analysis-section">
                <h4>💫 Compatibility</h4>
                <p><strong>Most Compatible:</strong> ${this.personalityData.compatibility.compatible.join(', ')}</p>
                <p><strong>Growth Areas:</strong> ${this.personalityData.compatibility.challenging.join(', ')}</p>
            </div>
            
            <div class="analysis-section">
                <h4>🎯 Personal Recommendations</h4>
                ${this.personalityData.recommendations.map(rec => `<p>• ${rec}</p>`).join('')}
            </div>
            
            <div class="analysis-section">
                <h4>⚠️ Disclaimer</h4>
                <p>This analysis is for entertainment purposes only and should not be used for making important life decisions. FaceTell combines traditional face reading concepts with AI technology for a fun, engaging experience.</p>
            </div>
        `;
    }

    addFacePoints() {
        const facePointsContainer = document.getElementById('face-points');
        facePointsContainer.innerHTML = '';
        
        if (this.faceResults && this.faceResults.landmarks) {
            const { landmarks } = this.faceResults;
            const photo = document.getElementById('analyzed-photo');
            
            // Add some key facial points for visual effect
            const points = [
                { x: landmarks.eyes.left.x / photo.naturalWidth * 100, y: landmarks.eyes.left.y / photo.naturalHeight * 100 },
                { x: landmarks.eyes.right.x / photo.naturalWidth * 100, y: landmarks.eyes.right.y / photo.naturalHeight * 100 },
                { x: landmarks.nose.tip.x / photo.naturalWidth * 100, y: landmarks.nose.tip.y / photo.naturalHeight * 100 },
                { x: landmarks.mouth.left.x / photo.naturalWidth * 100, y: landmarks.mouth.left.y / photo.naturalHeight * 100 },
                { x: landmarks.mouth.right.x / photo.naturalWidth * 100, y: landmarks.mouth.right.y / photo.naturalHeight * 100 }
            ];
            
            points.forEach((point, index) => {
                const pointEl = document.createElement('div');
                pointEl.className = 'face-point';
                pointEl.style.left = `${point.x}%`;
                pointEl.style.top = `${point.y}%`;
                pointEl.style.animationDelay = `${index * 0.2}s`;
                facePointsContainer.appendChild(pointEl);
            });
        }
    }

    showScreen(screenName) {
        // Hide all screens
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        
        // Show target screen
        const targetScreen = document.getElementById(`${screenName}-screen`);
        if (targetScreen) {
            targetScreen.classList.add('active');
            this.currentScreen = screenName;
        }
    }

    showError(message) {
        const loadingScreen = document.getElementById('loading-screen');
        loadingScreen.classList.remove('active');
        alert(message); // In a real app, you'd want a prettier error display
    }

    capitalizeFirst(str) {
        return str.charAt(0).toUpperCase() + str.slice(1);
    }
}

// Global functions for HTML onclick handlers
function analyzePhoto() {
    app.analyzePhoto();
}

function goBack() {
    // Reset the upload area
    const uploadArea = document.getElementById('upload-area');
    const previewContainer = document.getElementById('preview-container');
    const fileInput = document.getElementById('file-input');
    
    uploadArea.style.display = 'block';
    previewContainer.style.display = 'none';
    fileInput.value = '';
    
    app.showScreen('welcome');
}

function shareResults() {
    if (navigator.share) {
        navigator.share({
            title: 'My FaceTell Personality Analysis',
            text: 'I just discovered my personality through AI face reading! Check out FaceTell.',
            url: window.location.href
        });
    } else {
        // Fallback: copy to clipboard
        const url = window.location.href;
        navigator.clipboard.writeText(`I just discovered my personality through AI face reading! Check out FaceTell: ${url}`);
        alert('Results link copied to clipboard!');
    }
}

// Initialize the app when the page loads
let app;
document.addEventListener('DOMContentLoaded', () => {
    app = new FaceTellApp();
});

// Add some fun easter eggs and interactive elements
document.addEventListener('keydown', (e) => {
    // Secret developer mode with 'dev' key sequence
    if (e.key === 'd' && e.ctrlKey && e.shiftKey) {
        console.log('🎭 FaceTell Developer Mode Activated');
        console.log('Current app state:', app);
    }
});

// Add particles effect for extra visual flair
function createParticleEffect() {
    const particles = document.createElement('div');
    particles.style.position = 'fixed';
    particles.style.top = '0';
    particles.style.left = '0';
    particles.style.width = '100%';
    particles.style.height = '100%';
    particles.style.pointerEvents = 'none';
    particles.style.zIndex = '-1';
    
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'absolute';
        particle.style.width = '2px';
        particle.style.height = '2px';
        particle.style.background = 'rgba(255, 255, 255, 0.3)';
        particle.style.borderRadius = '50%';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animation = `float ${3 + Math.random() * 4}s infinite ease-in-out`;
        particle.style.animationDelay = Math.random() * 2 + 's';
        particles.appendChild(particle);
    }
    
    document.body.appendChild(particles);
}

// Add floating animation for particles
const style = document.createElement('style');
style.textContent = `
    @keyframes float {
        0%, 100% { transform: translateY(0px) rotate(0deg); opacity: 0.3; }
        50% { transform: translateY(-20px) rotate(180deg); opacity: 1; }
    }
`;
document.head.appendChild(style);

// Initialize particle effect
setTimeout(createParticleEffect, 1000);
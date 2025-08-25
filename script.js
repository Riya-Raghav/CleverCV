/**
 * CleverCV Resume Analyzer - Frontend JavaScript
 * Pure frontend implementation with drag-and-drop and interactive UI
 */

class CleverCV {
    constructor() {
        this.currentFile = null;
        this.analysisData = null;
        this.initializeEventListeners();
        this.initializeTabs();
        this.initializeScrollControls();
    }

    /**
     * Initialize all event listeners
     */
    initializeEventListeners() {
        // Form submission
        const form = document.getElementById('analyzeForm');
        form.addEventListener('submit', this.handleAnalyze.bind(this));

        // File input
        const fileInput = document.getElementById('fileInput');
        fileInput.addEventListener('change', this.handleFileSelect.bind(this));

        // Drag and drop
        const uploadZone = document.getElementById('uploadZone');
        uploadZone.addEventListener('click', () => fileInput.click());
        uploadZone.addEventListener('dragover', this.handleDragOver.bind(this));
        uploadZone.addEventListener('dragleave', this.handleDragLeave.bind(this));
        uploadZone.addEventListener('drop', this.handleDrop.bind(this));

        // Sample resume button
        const sampleBtn = document.getElementById('sampleBtn');
        sampleBtn.addEventListener('click', this.loadSampleResume.bind(this));

        // Export button
        const exportBtn = document.getElementById('exportBtn');
        exportBtn.addEventListener('click', this.exportResults.bind(this));

        // Keyboard navigation
        document.addEventListener('keydown', this.handleKeyboard.bind(this));
    }

    /**
     * Initialize tab functionality
     */
    initializeTabs() {
        const tabButtons = document.querySelectorAll('.tab-button');
        tabButtons.forEach(button => {
            button.addEventListener('click', this.switchTab.bind(this));
        });
    }

    /**
     * Initialize scroll controls for recent analyses
     */
    initializeScrollControls() {
        const scrollLeft = document.getElementById('scrollLeft');
        const scrollRight = document.getElementById('scrollRight');
        const cardRail = document.getElementById('cardRail');

        scrollLeft.addEventListener('click', () => {
            cardRail.scrollBy({ left: -300, behavior: 'smooth' });
        });

        scrollRight.addEventListener('click', () => {
            cardRail.scrollBy({ left: 300, behavior: 'smooth' });
        });

        // Update scroll button states
        cardRail.addEventListener('scroll', () => {
            const { scrollLeft: left, scrollWidth, clientWidth } = cardRail;
            scrollLeft.disabled = left <= 0;
            scrollRight.disabled = left >= scrollWidth - clientWidth - 1;
        });

        // Initial state
        cardRail.dispatchEvent(new Event('scroll'));
    }

    /**
     * Handle drag over event
     */
    handleDragOver(e) {
        e.preventDefault();
        const uploadZone = document.getElementById('uploadZone');
        uploadZone.classList.add('drag-over');
    }

    /**
     * Handle drag leave event
     */
    handleDragLeave(e) {
        e.preventDefault();
        const uploadZone = document.getElementById('uploadZone');
        uploadZone.classList.remove('drag-over');
    }

    /**
     * Handle file drop
     */
    handleDrop(e) {
        e.preventDefault();
        const uploadZone = document.getElementById('uploadZone');
        uploadZone.classList.remove('drag-over');

        const files = e.dataTransfer.files;
        if (files.length > 0) {
            this.processFile(files[0]);
        }
    }

    /**
     * Handle file selection
     */
    handleFileSelect(e) {
        const file = e.target.files[0];
        if (file) {
            this.processFile(file);
        }
    }

    /**
     * Process uploaded file
     */
    processFile(file) {
        // Validate file type
        const validTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
        if (!validTypes.includes(file.type)) {
            this.showNotification('Please upload a PDF or DOCX file.', 'error');
            return;
        }

        // Validate file size (10MB limit)
        if (file.size > 10 * 1024 * 1024) {
            this.showNotification('File size must be less than 10MB.', 'error');
            return;
        }

        this.currentFile = file;
        this.updateUploadZone(file.name);
        this.showNotification('File uploaded successfully!');
    }

    /**
     * Update upload zone with file name
     */
    updateUploadZone(fileName) {
        const uploadZone = document.getElementById('uploadZone');
        uploadZone.innerHTML = `
            <div class="upload-icon">✓</div>
            <div class="upload-text">${fileName}</div>
            <div class="upload-hint">Click to change file</div>
        `;
    }

    /**
     * Load sample resume for demo
     */
    loadSampleResume() {
        // Simulate loading sample resume
        this.currentFile = { name: 'sample-resume.pdf', type: 'application/pdf' };
        this.updateUploadZone('sample-resume.pdf');
        
        // Fill in sample data
        document.getElementById('role').value = 'Senior Frontend Developer';
        document.getElementById('jd').value = 'We are looking for a Senior Frontend Developer with expertise in React, TypeScript, and modern web technologies. Experience with Node.js, AWS, and agile methodologies preferred.';

        // Show notification
        this.showNotification('Sample resume loaded! Click "Analyze Resume" to see results.');
    }

    /**
     * Handle form submission and analysis
     */
    async handleAnalyze(e) {
        e.preventDefault();

        const role = document.getElementById('role').value.trim();
        if (!role) {
            this.showNotification('Please enter a target role.', 'error');
            return;
        }

        if (!this.currentFile) {
            this.showNotification('Please upload a resume file.', 'error');
            return;
        }

        const analyzeBtn = document.getElementById('analyzeBtn');
        const originalText = analyzeBtn.innerHTML;
        
        // Show loading state
        analyzeBtn.innerHTML = '<span class="spinner"></span> Analyzing...';
        analyzeBtn.disabled = true;

        try {
            // Frontend-only analysis (no backend)
            this.showNotification('Analysis started! This is a frontend demo.', 'warning');
            
            // Show mock results after delay
            setTimeout(() => {
                this.displayMockResults(role);
                analyzeBtn.innerHTML = originalText;
                analyzeBtn.disabled = false;
                this.showNotification('Analysis complete! This is demo data.');
            }, 2000);

        } catch (error) {
            console.error('Analysis failed:', error);
            this.showNotification('Analysis failed. Please try again.', 'error');
            analyzeBtn.innerHTML = originalText;
            analyzeBtn.disabled = false;
        }
    }

    /**
     * Display mock analysis results for frontend demo
     */
    displayMockResults(role) {
        const mockData = {
            score: Math.floor(Math.random() * 20) + 75, // 75-95%
            summary: `Your resume shows strong alignment with ${role} positions. The formatting is professional and ATS-friendly with clear section headers and consistent styling.`,
            strengths: [
                'Professional formatting',
                'Clear section headers',
                'Relevant experience',
                'Strong action verbs',
                'Quantified achievements'
            ],
            gaps: [
                'Missing key technical skills',
                'Could use more metrics',
                'Some formatting inconsistencies'
            ],
            matchedKeywords: [
                'JavaScript', 'React', 'HTML/CSS', 'Git', 'Agile',
                'Frontend', 'Web Development', 'UI/UX'
            ],
            missingKeywords: [
                'TypeScript', 'Next.js', 'GraphQL', 'Testing',
                'CI/CD', 'Docker', 'AWS'
            ],
            biasFlags: [
                { type: 'warning', text: 'Age indicators detected' },
                { type: 'positive', text: 'Gender-neutral language' },
                { type: 'positive', text: 'Inclusive terminology' }
            ],
            suggestions: [
                {
                    title: 'Add Missing Technical Keywords',
                    description: 'Include "TypeScript", "Next.js", and "GraphQL" to better match job requirements'
                },
                {
                    title: 'Quantify More Achievements',
                    description: 'Add specific numbers, percentages, and metrics to demonstrate impact'
                },
                {
                    title: 'Optimize Section Headers',
                    description: 'Use standard ATS-friendly headers like "Professional Experience" and "Technical Skills"'
                },
                {
                    title: 'Remove Date References',
                    description: 'Consider removing graduation dates that might indicate age'
                }
            ]
        };

        this.displayResults(mockData);
        this.analysisData = mockData;
    }

    /**
     * Display analysis results in the UI
     */
    displayResults(data) {
        // Update score ring
        this.updateScoreRing(data.score);

        // Update overview tab
        document.getElementById('summary').textContent = data.summary;
        
        const strengthsContainer = document.getElementById('strengths');
        strengthsContainer.innerHTML = data.strengths
            .map(strength => `<div class="pill positive">${strength}</div>`)
            .join('');

        const gapsContainer = document.getElementById('gaps');
        gapsContainer.innerHTML = data.gaps
            .map(gap => `<div class="pill negative">${gap}</div>`)
            .join('');

        // Update keywords tab
        const matchedContainer = document.getElementById('matched');
        matchedContainer.innerHTML = data.matchedKeywords
            .map(keyword => `<div class="pill positive">${keyword}</div>`)
            .join('');

        const missingContainer = document.getElementById('missing');
        missingContainer.innerHTML = data.missingKeywords
            .map(keyword => `<div class="pill negative">${keyword}</div>`)
            .join('');

        // Update bias tab
        const biasContainer = document.getElementById('biasFlags');
        biasContainer.innerHTML = data.biasFlags
            .map(flag => `<div class="pill ${flag.type}">${flag.text}</div>`)
            .join('');

        // Update suggestions tab
        const suggestionsContainer = document.getElementById('suggestions');
        suggestionsContainer.innerHTML = data.suggestions
            .map((suggestion, index) => `
                <div class="list-item">
                    <div class="list-item-icon">${index + 1}</div>
                    <div class="list-item-content">
                        <div class="list-item-title">${suggestion.title}</div>
                        <div class="list-item-text">${suggestion.description}</div>
                    </div>
                </div>
            `)
            .join('');

        // Update results header
        const resultsTitle = document.querySelector('.results-title');
        const resultsSubtitle = document.querySelector('.results-subtitle');
        resultsTitle.textContent = 'Analysis Complete';
        resultsSubtitle.textContent = `Score: ${data.score}% ATS Compatible`;
    }

    /**
     * Update the score ring animation
     */
    updateScoreRing(score) {
        const ring = document.getElementById('ring');
        const scoreValue = document.getElementById('scoreValue');
        
        // Calculate rotation for conic gradient (360deg = 100%)
        const rotation = (score / 100) * 360;
        
        // Animate the ring
        ring.style.background = `conic-gradient(var(--accent-green) 0deg, var(--accent-green) ${rotation}deg, var(--neutral-200) ${rotation}deg)`;
        
        // Animate the score value
        let currentScore = 0;
        const increment = score / 50; // 50 steps
        const timer = setInterval(() => {
            currentScore += increment;
            if (currentScore >= score) {
                currentScore = score;
                clearInterval(timer);
            }
            scoreValue.textContent = Math.round(currentScore) + '%';
        }, 20);
    }

    /**
     * Switch between tabs
     */
    switchTab(e) {
        const targetTab = e.target.dataset.tab;
        
        // Update tab buttons
        document.querySelectorAll('.tab-button').forEach(btn => {
            btn.classList.remove('active');
            btn.setAttribute('aria-selected', 'false');
        });
        e.target.classList.add('active');
        e.target.setAttribute('aria-selected', 'true');
        
        // Update tab content
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.remove('active');
        });
        document.getElementById(`${targetTab}-panel`).classList.add('active');
    }

    /**
     * Export analysis results as JSON
     */
    exportResults() {
        if (!this.analysisData) {
            this.showNotification('No analysis data to export. Please analyze a resume first.', 'error');
            return;
        }

        const exportData = {
            timestamp: new Date().toISOString(),
            file: this.currentFile?.name || 'unknown',
            role: document.getElementById('role').value,
            jobDescription: document.getElementById('jd').value,
            ...this.analysisData
        };

        // Create and download JSON file
        const blob = new Blob([JSON.stringify(exportData, null, 2)], 
            { type: 'application/json' });
        
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `clevercv-analysis-${Date.now()}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);

        this.showNotification('Analysis results exported successfully!');
    }

    /**
     * Handle keyboard navigation
     */
    handleKeyboard(e) {
        // ESC key to close any open modals/dropdowns
        if (e.key === 'Escape') {
            document.getElementById('uploadZone').classList.remove('drag-over');
        }
        
        // Arrow keys for tab navigation
        if (e.target.classList.contains('tab-button')) {
            const tabs = Array.from(document.querySelectorAll('.tab-button'));
            const currentIndex = tabs.indexOf(e.target);
            let nextIndex;
            
            if (e.key === 'ArrowLeft' && currentIndex > 0) {
                nextIndex = currentIndex - 1;
                e.preventDefault();
            } else if (e.key === 'ArrowRight' && currentIndex < tabs.length - 1) {
                nextIndex = currentIndex + 1;
                e.preventDefault();
            }
            
            if (nextIndex !== undefined) {
                tabs[nextIndex].click();
                tabs[nextIndex].focus();
            }
        }

        // Enter key for buttons
        if (e.key === 'Enter' && e.target.classList.contains('upload-zone')) {
            e.preventDefault();
            document.getElementById('fileInput').click();
        }
    }

    /**
     * Show notification message
     */
    showNotification(message, type = 'success') {
        // Remove existing notifications
        const existing = document.querySelector('.notification');
        if (existing) {
            existing.remove();
        }

        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        
        document.body.appendChild(notification);

        // Animate in
        setTimeout(() => {
            notification.classList.add('show');
        }, 100);

        // Remove after 5 seconds
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 300);
        }, 5000);
    }

    /**
     * Add recent analysis to the list
     */
    addToRecentAnalyses(role, score) {
        const cardRail = document.getElementById('cardRail');
        const newCard = document.createElement('div');
        newCard.className = 'analysis-card';
        newCard.innerHTML = `
            <div class="card-header">
                <div class="card-role">${role}</div>
                <div class="card-score">${score}%</div>
            </div>
            <div class="card-date">Analyzed just now</div>
            <div class="card-tags">
                <div class="pill">Resume Analysis</div>
                <div class="pill">ATS Optimized</div>
            </div>
        `;

        // Add to beginning of rail
        cardRail.insertBefore(newCard, cardRail.firstChild);

        // Scroll to show new card
        cardRail.scrollTo({ left: 0, behavior: 'smooth' });
    }

    /**
     * Initialize theme handling (if needed)
     */
    initializeTheme() {
        // Check for saved theme preference or default to light
        const savedTheme = localStorage.getItem('clevercv-theme') || 'light';
        document.body.setAttribute('data-theme', savedTheme);
    }

    /**
     * Update form validation states
     */
    updateFormValidation() {
        const form = document.getElementById('analyzeForm');
        const inputs = form.querySelectorAll('input[required], textarea[required]');
        
        inputs.forEach(input => {
            input.addEventListener('blur', () => {
                if (input.value.trim() === '') {
                    input.classList.add('error');
                } else {
                    input.classList.remove('error');
                }
            });

            input.addEventListener('input', () => {
                input.classList.remove('error');
            });
        });
    }

    /**
     * Handle smooth scrolling for navigation links
     */
    initializeSmoothScrolling() {
        const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
        
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const app = new CleverCV();
    
    // Add focus-visible polyfill for better keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') {
            document.body.classList.add('keyboard-navigation');
        }
    });

    document.addEventListener('mousedown', () => {
        document.body.classList.remove('keyboard-navigation');
    });

    // Add smooth scrolling for anchor links
    app.initializeSmoothScrolling();
    
    // Initialize form validation
    app.updateFormValidation();
});

// Export for potential module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CleverCV;
}
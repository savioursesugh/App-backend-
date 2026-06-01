// Dedicated Return Button for Stats Dashboard
class ReturnButtonManager {
    constructor() {
        this.returnBtn = null;
        this.initReturnButton();
        this.bindReturnAction();
    }
    
    initReturnButton() {
        // Create unique return button positioned top-left of dashboard header
        this.returnBtn = document.createElement('button');
        this.returnBtn.className = 'dashboard-return';
        this.returnBtn.innerHTML = `
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M15 18L9 12L15 6" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="return-path"/>
            </svg>
        `;
        this.returnBtn.style.cssText = `
            background: rgba(16,185,129,0.3); border: none; border-radius: 50%; width: 36px; height: 36px;
            display: flex; align-items: center; justify-content: center; cursor: pointer; backdrop-filter: blur(15px);
            position: absolute; top: 12px; left: 15px; transition: all 0.4s cubic-bezier(0.23, 1, 0.32, 1);
            box-shadow: 0 4px 16px rgba(16,185,129,0.3); opacity: 0; transform: scale(0.8) rotate(-90deg);
        `;
        
        const dashboardHeader = document.querySelector('.dashboard-header');
        dashboardHeader.appendChild(this.returnBtn);
        
        // Show button only when dashboard is visible
        if (dashboardControls && dashboardControls.isVisible) {
            this.showReturnButton();
        }
        
        // Sync with dashboard visibility changes
        const observer = new MutationObserver(() => {
            if (dashboardControls && dashboardControls.isVisible) {
                this.showReturnButton();
            } else {
                this.hideReturnButton();
            }
        });
        observer.observe(document.querySelector('#analyticsDashboard'), { attributes: true, attributeFilter: ['style', 'display'] });
    }
    
    bindReturnAction() {
        this.returnBtn.addEventListener('click', () => {
            this.refreshStats();
            audioManager.play('post', { volume: 0.6 });
            particles.explode(this.returnBtn, 'love');
            
            // Mini-celebration for return action
            const sparkle = document.createElement('div');
            sparkle.innerHTML = '<i class="fas fa-sparkles" style="font-size: 20px; color: var(--vibrant-emerald);"></i>';
            sparkle.style.cssText = 'position: absolute; top: -10px; left: 50%; transform: translateX(-50%); animation: sparkleUp 0.6s ease-out forwards;';
            this.returnBtn.appendChild(sparkle);
            setTimeout(() => sparkle.remove(), 600);
        });
    }
    
    showReturnButton() {
        this.returnBtn.style.opacity = '1';
        this.returnBtn.style.transform = 'scale(1) rotate(0deg)';
    }
    
    hideReturnButton() {
        this.returnBtn.style.opacity = '0';
        this.returnBtn.style.transform = 'scale(0.8) rotate(-90deg)';
    }
    
    refreshStats() {
        // Trigger stats re-animation + increment random values
        const dashboard = document.getElementById('analyticsDashboard');
        const statsInstance = window.analyticsInstance || {}; // Reference to dashboard
        
        // Unique refresh effect: Numbers flicker then re-animate
        const numbers = dashboard.querySelectorAll('.stat-number');
        numbers.forEach(num => {
            num.style.color = 'var(--vibrant-emerald)';
            setTimeout(() => {
                num.style.color = '';
            }, 200);
        });
        
        // Call original animate with +random growth
        if (statsInstance.animateStats) {
            statsInstance.stats.followers += Math.floor(Math.random() * 10) + 1;
            statsInstance.stats.likes += Math.floor(Math.random() * 50) + 5;
            statsInstance.animateStats();
        }
        
        app.showToast('📈 Stats refreshed! New insights loaded.', 1800, 'success');
    }
}

// Store reference globally and initialize
window.returnBtnManager = new ReturnButtonManager();

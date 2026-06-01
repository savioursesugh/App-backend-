// Connect return button to dashboard lifecycle
document.addEventListener('DOMContentLoaded', () => {
    // Override analytics init to store instance reference
    const originalAnalyticsInit = AnalyticsDashboard.prototype.createDashboard;
    AnalyticsDashboard.prototype.createDashboard = function() {
        originalAnalyticsInit.call(this);
        window.analyticsInstance = this; // Global reference for refresh
    };
    
    // Auto-position return button sync
    const resizeObserver = new ResizeObserver(() => {
        const dashboard = document.getElementById('analyticsDashboard');
        if (dashboard && dashboardControls.isVisible) {
            window.returnBtnManager.showReturnButton();
        }
    });
    resizeObserver.observe(document.body);
    
    // Theme-aware return button color sync
    const themeObserver = new MutationObserver(() => {
        const returnBtn = document.querySelector('.dashboard-return');
        if (returnBtn) {
            returnBtn.style.background = `rgba(${Math.floor(Math.random()*100+100)},${Math.floor(Math.random()*100+150)},${Math.floor(Math.random()*100+180)},0.3)`;
        }
    });
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['style'] });
});

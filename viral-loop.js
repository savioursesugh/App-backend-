// One-Tap Invite System
class ViralLoop {
    constructor() {
        this.addShareButtons();
    }
    
    addShareButtons() {
        // Add to every post
        document.addEventListener('click', (e) => {
            if (e.target.closest('[data-action="share"]')) {
                navigator.share({
                    title: 'Join me on ConnectSphere PRO!',
                    text: 'Check out this awesome gamified social app!',
                    url: window.location.href
                }).catch(() => {
                    // Fallback copy
                    navigator.clipboard.writeText(window.location.href);
                    app.showToast('Link copied! Share the PRO vibes 🌟', 2000);
                });
            }
        });
        
        // Invite friends button in profile
        document.getElementById('profileDropdown').insertAdjacentHTML('beforeend', `
            <a href="#" class="dropdown-item invite-friends">
                <i class="fas fa-user-plus"></i> Invite Friends (Earn 100 XP each!)
            </a>
        `);
    }
}

new ViralLoop();

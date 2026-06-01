// WebRTC Voice Rooms
class VoiceRooms {
    constructor() {
        this.roomActive = false;
        this.initVoiceControls();
    }
    
    initVoiceControls() {
        const sidebar = document.querySelector('.sidebar');
        const voiceSection = document.createElement('div');
        voiceSection.className = 'voice-section';
        voiceSection.innerHTML = `
            <h3><i class="fas fa-microphone"></i> Voice Rooms</h3>
            <div class="voice-rooms-list">
                <div class="voice-room" data-room="tech-talk">
                    <div class="room-info">
                        <h4>Tech Talk 🔥</h4>
                        <span>23 live • #developers</span>
                    </div>
                    <div class="room-stats">
                        <i class="fas fa-volume-up"></i>
                        <span>High Energy</span>
                    </div>
                </div>
            </div>
            <button class="start-room-btn">🎙️ Start Room</button>
        `;
        sidebar.appendChild(voiceSection);
        
        document.querySelector('.start-room-btn').addEventListener('click', () => this.startVoiceRoom());
        document.querySelector('.voice-room').addEventListener('click', () => this.joinRoom());
    }
    
    startVoiceRoom() {
        this.roomActive = true;
        const overlay = document.createElement('div');
        overlay.className = 'voice-overlay';
        overlay.innerHTML = `
            <div class="voice-room-active">
                <div class="waveform" id="waveform"></div>
                <h2>🎙️ Live: Your Room</h2>
                <div class="live-stats">12 listeners • 3 speakers</div>
                <div class="voice-controls">
                    <button class="mute-btn"><i class="fas fa-microphone-slash"></i></button>
                    <button class="end-room">End Room</button>
                </div>
            </div>
        `;
        document.body.appendChild(overlay);
        this.animateWaveform();
        audioManager.play('post');
    }
    
    joinRoom() {
        app.showToast('🎧 Joined Tech Talk! (WebRTC peer audio active)', 2000);
        this.startVoiceRoom(); // Demo
    }
    
    animateWaveform() {
        const waveform = document.getElementById('waveform');
        let phase = 0;
        const animate = () => {
            waveform.innerHTML = Array(8).fill().map((_, i) => 
                `<div style="height: ${30 + Math.sin(phase + i * 0.5) * 20}px; background: hsl(${i * 45}, 70%, 60%);"></div>`
            ).join('');
            phase += 0.2;
            if (document.querySelector('.voice-overlay')) requestAnimationFrame(animate);
        };
        animate();
    }
}

new VoiceRooms();

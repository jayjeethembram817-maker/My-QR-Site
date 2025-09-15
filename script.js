document.addEventListener('DOMContentLoaded', function() {
    const video = document.getElementById('vintage-video');
    const playPauseBtn = document.getElementById('playPauseBtn');
    const progressBar = document.getElementById('progressBar');
    const timeDisplay = document.getElementById('timeDisplay');
    const volumeBar = document.getElementById('volumeBar');
    const btnIcon = playPauseBtn.querySelector('.btn-icon');

    // Video controls functionality
    playPauseBtn.addEventListener('click', function() {
        if (video.paused) {
            video.play();
            btnIcon.textContent = '⏸';
        } else {
            video.pause();
            btnIcon.textContent = '▶';
        }
    });

    // Update progress bar
    video.addEventListener('timeupdate', function() {
        const progress = (video.currentTime / video.duration) * 100;
        progressBar.value = progress;
        updateTimeDisplay();
    });

    // Seek functionality
    progressBar.addEventListener('input', function() {
        const seekTime = (progressBar.value / 100) * video.duration;
        video.currentTime = seekTime;
    });

    // Volume control
    volumeBar.addEventListener('input', function() {
        video.volume = volumeBar.value / 100;
    });

    // Set initial volume
    video.volume = 0.7;

    // Add vintage effects on video play
    video.addEventListener('play', function() {
        video.style.filter = 'sepia(0.15) contrast(1.1) brightness(0.95) saturate(1.2) hue-rotate(-10deg)';
    });

    // Time display function
    function updateTimeDisplay() {
        const currentTime = formatTime(video.currentTime);
        const duration = formatTime(video.duration);
        timeDisplay.textContent = `${currentTime} / ${duration}`;
    }

    // Format time helper
    function formatTime(time) {
        if (isNaN(time)) return '00:00';
        const minutes = Math.floor(time / 60);
        const seconds = Math.floor(time % 60);
        return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }

    // Video loaded handler
    video.addEventListener('loadedmetadata', function() {
        updateTimeDisplay();
    });

    // Reset video button state when video ends
    video.addEventListener('ended', function() {
        btnIcon.textContent = '▶';
    });

    // Keyboard controls
    document.addEventListener('keydown', function(e) {
        switch(e.code) {
            case 'Space':
                e.preventDefault();
                if (video.paused) {
                    video.play();
                } else {
                    video.pause();
                }
                break;
            case 'ArrowLeft':
                video.currentTime -= 10;
                break;
            case 'ArrowRight':
                video.currentTime += 10;
                break;
            case 'ArrowUp':
                e.preventDefault();
                video.volume = Math.min(1, video.volume + 0.1);
                break;
            case 'ArrowDown':
                e.preventDefault();
                video.volume = Math.max(0, video.volume - 0.1);
                break;
        }
    });

    // Add subtle random aging effects
    function addAgingEffect() {
        const aging = Math.random() * 0.1;
        const brightness = 0.9 + aging;
        const sepia = 0.1 + aging;
        video.style.filter = `sepia(${sepia}) contrast(1.1) brightness(${brightness}) saturate(1.2) hue-rotate(-10deg)`;
    }

    // Apply aging effect occasionally
    setInterval(addAgingEffect, 30000); // Every 30 seconds

    // Interactive knobs functionality
    const knobs = document.querySelectorAll('.knob');
    knobs.forEach((knob, index) => {
        knob.addEventListener('click', function() {
            const rotation = Math.random() * 360;
            knob.style.transform = `rotate(${rotation}deg)`;
            
            // Add some visual feedback based on knob type
            if (knob.classList.contains('volume-knob')) {
                // Volume knob effect
                const newVolume = Math.random();
                video.volume = newVolume;
                volumeBar.value = newVolume * 100;
            } else if (knob.classList.contains('brightness-knob')) {
                // Brightness effect
                const brightness = 0.7 + Math.random() * 0.6;
                video.style.filter = `sepia(0.1) contrast(1.05) brightness(${brightness}) saturate(1.1)`;
            } else if (knob.classList.contains('contrast-knob')) {
                // Contrast effect
                const contrast = 0.8 + Math.random() * 0.4;
                video.style.filter = `sepia(0.1) contrast(${contrast}) brightness(0.98) saturate(1.1)`;
            }
        });
    });
});
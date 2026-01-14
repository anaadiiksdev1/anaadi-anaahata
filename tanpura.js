/* ================================================
   TANPURA - Web Audio API Synthesizer
   Anaadi Anaahata - Built-in Practice Tool
   Pure synthesized tanpura drone
   ================================================ */

const Tanpura = (function () {
    'use strict';

    let audioContext = null;
    let isPlaying = false;
    let oscillators = [];
    let gainNodes = [];
    let masterGain = null;
    let currentShruti = 'C';

    // Base frequencies for each shruti (octave 3)
    const SHRUTI_FREQUENCIES = {
        'C': 130.81,
        'C#': 138.59,
        'D': 146.83,
        'D#': 155.56,
        'E': 164.81,
        'F': 174.61,
        'F#': 185.00,
        'G': 196.00,
        'G#': 207.65,
        'A': 220.00,
        'A#': 233.08,
        'B': 246.94
    };

    // Indian note names
    const SHRUTI_NAMES = {
        'C': 'Sa',
        'C#': 'Re♭',
        'D': 'Re',
        'D#': 'Ga♭',
        'E': 'Ga',
        'F': 'Ma',
        'F#': 'Ma♯',
        'G': 'Pa',
        'G#': 'Dha♭',
        'A': 'Dha',
        'A#': 'Ni♭',
        'B': 'Ni'
    };

    // Initialize Audio Context
    function initAudio() {
        const isNew = !audioContext;
        if (isNew) {
            audioContext = new (window.AudioContext || window.webkitAudioContext)();
            masterGain = audioContext.createGain();
            masterGain.gain.value = 0.5;
            masterGain.connect(audioContext.destination);
        }

        // Critical for iOS/Safari: AudioContext often starts in 'suspended' state
        // and must be resumed within a user interaction handler.
        if (audioContext.state === 'suspended') {
            audioContext.resume();
        }

        // Special "Unlock" for iOS: Play a tiny bit of silence to enable audio
        if (isNew || audioContext.state === 'suspended') {
            const buffer = audioContext.createBuffer(1, 1, 22050);
            const source = audioContext.createBufferSource();
            source.buffer = buffer;
            source.connect(audioContext.destination);
            source.start(0);
        }

        return audioContext;
    }



    // Create tanpura drone oscillators
    function createDrone(baseFreq) {
        const ctx = initAudio();

        // Stop any existing oscillators
        stopDrone();

        oscillators = [];
        gainNodes = [];

        // Sa (fundamental) - lower octave
        const saLow = ctx.createOscillator();
        saLow.type = 'sine';
        saLow.frequency.value = baseFreq;
        const saLowGain = ctx.createGain();
        saLowGain.gain.value = 0.3;
        saLow.connect(saLowGain);
        saLowGain.connect(masterGain);
        oscillators.push(saLow);
        gainNodes.push(saLowGain);

        // Sa with slight detune for shimmer
        const saDetune1 = ctx.createOscillator();
        saDetune1.type = 'sine';
        saDetune1.frequency.value = baseFreq * 1.002;
        const saDetune1Gain = ctx.createGain();
        saDetune1Gain.gain.value = 0.15;
        saDetune1.connect(saDetune1Gain);
        saDetune1Gain.connect(masterGain);
        oscillators.push(saDetune1);
        gainNodes.push(saDetune1Gain);

        // Pa (perfect fifth)
        const pa = ctx.createOscillator();
        pa.type = 'sine';
        pa.frequency.value = baseFreq * 1.5;
        const paGain = ctx.createGain();
        paGain.gain.value = 0.2;
        pa.connect(paGain);
        paGain.connect(masterGain);
        oscillators.push(pa);
        gainNodes.push(paGain);

        // Upper Sa (octave)
        const saHigh = ctx.createOscillator();
        saHigh.type = 'sine';
        saHigh.frequency.value = baseFreq * 2;
        const saHighGain = ctx.createGain();
        saHighGain.gain.value = 0.25;
        saHigh.connect(saHighGain);
        saHighGain.connect(masterGain);
        oscillators.push(saHigh);
        gainNodes.push(saHighGain);

        // Upper Sa with detune
        const saHighDetune = ctx.createOscillator();
        saHighDetune.type = 'sine';
        saHighDetune.frequency.value = baseFreq * 2 * 0.998;
        const saHighDetuneGain = ctx.createGain();
        saHighDetuneGain.gain.value = 0.1;
        saHighDetune.connect(saHighDetuneGain);
        saHighDetuneGain.connect(masterGain);
        oscillators.push(saHighDetune);
        gainNodes.push(saHighDetuneGain);

        // Add subtle harmonics
        const harmonic3 = ctx.createOscillator();
        harmonic3.type = 'sine';
        harmonic3.frequency.value = baseFreq * 3;
        const harmonic3Gain = ctx.createGain();
        harmonic3Gain.gain.value = 0.05;
        harmonic3.connect(harmonic3Gain);
        harmonic3Gain.connect(masterGain);
        oscillators.push(harmonic3);
        gainNodes.push(harmonic3Gain);

        // Start all oscillators
        const now = ctx.currentTime;
        oscillators.forEach(osc => osc.start(now));

        isPlaying = true;
        updateUI();
    }

    // Stop all oscillators
    function stopDrone() {
        oscillators.forEach(osc => {
            try {
                osc.stop();
                osc.disconnect();
            } catch (e) {
                // Already stopped
            }
        });
        gainNodes.forEach(gain => gain.disconnect());
        oscillators = [];
        gainNodes = [];
        isPlaying = false;
        updateUI();
    }

    // Toggle play/stop
    function toggle() {
        if (isPlaying) {
            stopDrone();
        } else {
            const freq = SHRUTI_FREQUENCIES[currentShruti];
            createDrone(freq);
        }
    }

    // Change shruti
    function setShruti(shruti) {
        if (SHRUTI_FREQUENCIES[shruti]) {
            currentShruti = shruti;
            if (isPlaying) {
                const freq = SHRUTI_FREQUENCIES[shruti];
                createDrone(freq);
            }
            updateUI();
        }
    }

    // Set volume
    function setVolume(value) {
        if (masterGain) {
            masterGain.gain.value = value;
        }
    }

    // Update UI
    function updateUI() {
        const playBtn = document.getElementById('tanpuraPlayBtn');
        const shrutiDisplay = document.getElementById('tanpuraShrutiDisplay');

        if (playBtn) {
            if (isPlaying) {
                playBtn.classList.add('playing');
            } else {
                playBtn.classList.remove('playing');
            }
        }

        if (shrutiDisplay) {
            shrutiDisplay.textContent = `${SHRUTI_NAMES[currentShruti]} (${currentShruti})`;
        }
    }

    // Initialize widget
    function initWidget() {
        const widget = document.getElementById('tanpuraWidget');
        if (!widget) return;

        // Play button
        const playBtn = document.getElementById('tanpuraPlayBtn');
        if (playBtn) {
            playBtn.addEventListener('click', toggle);
        }

        // Shruti selector
        const shrutiSelect = document.getElementById('tanpuraShrutiSelect');
        if (shrutiSelect) {
            shrutiSelect.addEventListener('change', (e) => {
                setShruti(e.target.value);
            });
        }

        // Volume slider
        const volumeSlider = document.getElementById('tanpuraVolume');
        if (volumeSlider) {
            volumeSlider.addEventListener('input', (e) => {
                setVolume(parseFloat(e.target.value));
            });
        }

        // Toggle widget visibility
        const toggleBtn = document.getElementById('tanpuraToggle');
        if (toggleBtn) {
            toggleBtn.addEventListener('click', () => {
                widget.classList.toggle('collapsed');
            });
        }

        updateUI();
    }

    // Public API
    return {
        init: initWidget,
        play: () => { if (!isPlaying) toggle(); },
        stop: stopDrone,
        toggle: toggle,
        setShruti: setShruti,
        setVolume: setVolume,
        isPlaying: () => isPlaying,
        getCurrentShruti: () => currentShruti
    };
})();

// Initialize when DOM ready
document.addEventListener('DOMContentLoaded', () => {
    Tanpura.init();
    console.log('🎵 Tanpura initialized');
});

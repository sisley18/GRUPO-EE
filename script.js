import data from './data.js';

document.addEventListener('DOMContentLoaded', () => {
    const btnGenerate = document.getElementById('btnGenerate');
    const outputArea = document.getElementById('outputArea');
    const btnPlay = document.getElementById('btnPlay');
    const btnWhatsApp = document.getElementById('btnWhatsApp');
    const btnZoom = document.getElementById('btnZoom');
    const btnCopy = document.getElementById('btnCopy');
    const toast = document.getElementById('toast');

    let currentMessage = null;

    // --- Message Generation ---
    function getRandom(arr) {
        return arr[Math.floor(Math.random() * arr.length)];
    }

    function generateDailyMessage() {
        const now = new Date();
        const hour = now.getHours();
        
        let greetingType = 'morning';
        if (hour >= 13 && hour < 19) greetingType = 'afternoon';
        else if (hour >= 19 || hour < 5) greetingType = 'evening';

        const greeting = getRandom(data.greetings[greetingType]);
        
        // Pick one from any category
        const categories = ['trecc', 'aa_promises', 'casa_interior', 'ecolinguistica'];
        const cat = getRandom(categories);
        const mainContent = getRandom(data[cat]);
        
        const bible = getRandom(data.bible);
        const specificThought = getRandom(data.specific_thoughts);

        currentMessage = {
            greeting,
            phrase: mainContent.phrase,
            question: mainContent.question,
            thought: specificThought, // Using specific thoughts as requested
            bibleText: bible.text,
            bibleRef: bible.ref
        };

        renderMessage(currentMessage);
        outputArea.style.display = 'block';
        window.scrollTo({ top: outputArea.offsetTop - 20, behavior: 'smooth' });
    }

    function renderMessage(msg) {
        document.getElementById('greeting').textContent = msg.greeting;
        document.getElementById('phrase').textContent = msg.phrase;
        document.getElementById('question').textContent = msg.question;
        document.getElementById('thought').textContent = msg.thought;
        document.getElementById('bibleText').textContent = msg.bibleText;
        document.getElementById('bibleRef').textContent = msg.bibleRef;
    }

    // --- Audio (TTS) ---
    function speak(text) {
        if (!window.speechSynthesis) return;

        // Stop any current speaking
        window.speechSynthesis.cancel();

        const utterance = new SpeechSynthesisUtterance(text);
        
        // Find an American English voice
        const voices = window.speechSynthesis.getVoices();
        const usVoice = voices.find(v => v.lang === 'en-US' || v.lang === 'en_US') || voices.find(v => v.lang.startsWith('en'));
        
        if (usVoice) utterance.voice = usVoice;
        utterance.rate = 1.0;
        utterance.pitch = 1.0;

        window.speechSynthesis.speak(utterance);
    }

    function playContent() {
        if (!currentMessage) return;
        // The user specifically asked for American pronunciation. 
        // We'll read the core message. Note: The content is in Spanish, 
        // so reading it with an English voice might sound like a person with an accent.
        // However, if the user has English content, it will be perfect.
        const textToRead = `${currentMessage.phrase}. ${currentMessage.question}. ${currentMessage.thought}`;
        speak(textToRead);
    }

    // --- Exporting ---
    function formatForWhatsApp() {
        if (!currentMessage) return "";
        return `*${currentMessage.greeting}* 🌿\n\n` +
               `*REFLEXIÓN:* \n"${currentMessage.phrase}"\n\n` +
               `*PREGUNTA:* \n_${currentMessage.question}_\n\n` +
               `*ACCIÓN:* \n${currentMessage.thought}\n\n` +
               `*BÍBLIA:* \n"${currentMessage.bibleText}" (${currentMessage.bibleRef})\n\n` +
               `_Instructora Cecilia_ ✋🏽🩵`;
    }

    function formatForZoom() {
        if (!currentMessage) return "";
        return `--- MENSAJE DEL DÍA --- \n\n` +
               `${currentMessage.greeting} \n\n` +
               `FRASE: ${currentMessage.phrase} \n` +
               `PREGUNTA: ${currentMessage.question} \n` +
               `PENSAMIENTO: ${currentMessage.thought} \n\n` +
               `REFERENCIA BÍBLICA: ${currentMessage.bibleText} (${currentMessage.bibleRef})`;
    }

    function copyToClipboard(text) {
        navigator.clipboard.writeText(text).then(() => {
            showToast();
        });
    }

    function showToast() {
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 3000);
    }

    // --- Event Listeners ---
    btnGenerate.addEventListener('click', generateDailyMessage);
    btnPlay.addEventListener('click', playContent);
    
    btnWhatsApp.addEventListener('click', () => {
        const text = formatForWhatsApp();
        window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
    });

    btnZoom.addEventListener('click', () => {
        const text = formatForZoom();
        copyToClipboard(text);
        // Alert specifically for zoom
        toast.textContent = "¡Copiado para Zoom!";
        showToast();
    });

    btnCopy.addEventListener('click', () => {
        const text = formatForWhatsApp(); // WhatsApp format is good for general copy
        copyToClipboard(text);
        toast.textContent = "¡Copiado al portapapeles!";
        showToast();
    });

    // Load voices early
    window.speechSynthesis.getVoices();

    // --- Dynamic Particles ---
    function createParticles() {
        const container = document.getElementById('particles');
        const count = 15;
        for (let i = 0; i < count; i++) {
            const p = document.createElement('div');
            p.className = 'particle';
            const size = Math.random() * 100 + 50;
            p.style.width = `${size}px`;
            p.style.height = `${size}px`;
            p.style.background = i % 2 === 0 ? 'var(--primary)' : 'var(--secondary)';
            p.style.opacity = '0.05';
            p.style.borderRadius = '50%';
            p.style.position = 'absolute';
            p.style.top = `${Math.random() * 100}%`;
            p.style.left = `${Math.random() * 100}%`;
            p.style.filter = 'blur(40px)';
            p.style.animation = `floating ${Math.random() * 5 + 5}s ease-in-out infinite`;
            container.appendChild(p);
        }
    }
    createParticles();
});

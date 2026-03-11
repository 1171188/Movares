function showNext(currentId, nextId) {
    const nextStep = document.getElementById(nextId);
    
    if (nextStep) {
        // 1. Maak de volgende sectie zichtbaar in de HTML
        nextStep.classList.remove('hidden');
        
        // 2. Wacht heel even zodat de browser de sectie "ziet", en start dan de animatie
        setTimeout(() => {
            nextStep.classList.add('active');
            
            // 3. Scroll soepel naar de nieuwe sectie
            nextStep.scrollIntoView({ 
                behavior: 'smooth', 
                block: 'start' 
            });
        }, 50);
    }
}

function resetTree() {
    // Scroll terug naar boven en herlaad de pagina voor een schone lei
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => {
        location.reload();
    }, 600);
}

function handleFlow(clickedButton, nextStepId) {
    // 1. Zoek de huidige stap
    const currentStep = clickedButton.closest('.step');
    
    // 2. Markeer de gekozen knop
    const btns = currentStep.querySelectorAll('button');
    btns.forEach(b => b.classList.remove('selected'));
    clickedButton.classList.add('selected');

    // 3. Maak de huidige stap "licht" (het verleden)
    currentStep.classList.add('past');

    // 4. Toon de volgende stap
    const nextStep = document.getElementById(nextStepId);
    if (nextStep) {
        nextStep.classList.remove('hidden');
        
        // Scroll soepel naar beneden
        setTimeout(() => {
            nextStep.scrollIntoView({ 
                behavior: 'smooth', 
                block: 'center' 
            });
        }, 100);
    }
}

function resetTree() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => { location.reload(); }, 500);
}
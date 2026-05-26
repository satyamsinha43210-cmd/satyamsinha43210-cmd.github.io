function startAssessment() {
    const btn = document.querySelector('button');
    btn.innerText = "Analyzing Skills... ⏳";
    btn.disabled = true;

    setTimeout(() => {
        const roadmapCard = document.getElementById('roadmap');
        if (roadmapCard) {
            roadmapCard.style.display = 'block';
            alert("Congratulations Satyam! Roadmap Ready.");
            roadmapCard.scrollIntoView({ behavior: 'smooth' });
        }
        btn.innerText = "Assessment Completed ✓";
        btn.style.background = "#059669";
        btn.disabled = false;
    }, 1500); 
}


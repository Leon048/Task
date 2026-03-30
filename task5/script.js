// Filter Logic
function filterSelection(category) {
    const cards = document.getElementsByClassName("filter-item");
    const btns = document.getElementsByClassName("filter-btn");

    // Update active button state
    for (let btn of btns) {
        btn.classList.remove("active");
    }

    // Find the button that was clicked and add 'active'
    // We use event.currentTarget if calling from HTML,
    // or simply match the category to the button's onclick argument
    const clickedBtn = Array.from(btns).find(b =>
        b.getAttribute('onclick').includes(`'${category}'`)
    );
    if (clickedBtn) clickedBtn.classList.add("active");

    // Show/Hide cards
    for (let card of cards) {
        if (category === 'all') {
            card.style.display = "block";
        } else {
            // This checks if the card has the class (e.g., 'cpp', 'java', 'python')
            card.classList.contains(category) ? card.style.display = "block" : card.style.display = "none";
        }
    }
}

// Navigation Logic
function startExam(name) {
    document.getElementById('landing-view').classList.add('hidden');
    document.getElementById('exam-view').classList.remove('hidden');
    document.getElementById('header-title').innerText = name + " Exam";
}

function showResults() {
    document.getElementById('exam-view').classList.add('hidden');
    document.getElementById('result-view').classList.remove('hidden');
}
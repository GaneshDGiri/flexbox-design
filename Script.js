

// card item
const projectCards = document.querySelectorAll('.project-card');


projectCards.forEach(card => {
    card.addEventListener('mouseover', () => {
        const projectName = card.querySelector('p').textContent;
        alert(`You are viewing the: ${projectName}`);
    });
});
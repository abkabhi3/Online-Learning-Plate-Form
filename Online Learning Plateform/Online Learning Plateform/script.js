document.getElementById("searchBtn").addEventListener("click",()=>{
    const searchValue =
    document.querySelector("input").value;
    if (searchValue.trim() === "") {
        alert("Please enter a courses name!");
    }
    else {
        alert("You searched for: " + searchValue);
    }
});

// Add interactivity for course cards
const courseCards = document.querySelectorAll('.card');
courseCards.forEach(card => {
    card.addEventListener('click', () => {
        alert('You clicked on: ' + card.querySelector('p, P').innerText);
    });
});

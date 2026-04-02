const handouts = [
    {
        title: "10th Maths Handout",
        link: "https://www.learncbse.in/wp-content/uploads/2022/02/CBSE-Class-10-Maths-Handout.pdf"
    },
    {
        title: "10th Science Handout",
        link: "https://www.learncbse.in/wp-content/uploads/2022/02/CBSE-Class-10-Science-Handout.pdf"
    },
    {
        title: "10th English Handout",
        link: "https://www.learncbse.in/wp-content/uploads/2022/02/CBSE-Class-10-English-Handout.pdf"
    },
    {
        title: "10th Social Science Handout",
        link: "https://www.learncbse.in/wp-content/uploads/2022/02/CBSE-Class-10-Social-Science-Handout.pdf"
    },
    {
        title: "12th Maths Handout",
        link: "https://www.learncbse.in/wp-content/uploads/2022/02/CBSE-Class-12-Maths-Handout.pdf"
    },
    {
        title: "12th Physics Handout",
        link: "https://www.learncbse.in/wp-content/uploads/2022/02/CBSE-Class-12-Physics-Handout.pdf"
    },
    {
        title: "12th Chemistry Handout",
        link: "https://www.learncbse.in/wp-content/uploads/2022/02/CBSE-Class-12-Chemistry-Handout.pdf"
    },
    {
        title: "12th Biology Handout",
        link: "https://www.learncbse.in/wp-content/uploads/2022/02/CBSE-Class-12-Biology-Handout.pdf"
    },
    {
        title: "12th English Handout",
        link: "https://www.learncbse.in/wp-content/uploads/2022/02/CBSE-Class-12-English-Handout.pdf"
    }
];

const container = document.getElementById('handoutsContainer');

handouts.forEach(handout => {
    const card = document.createElement('div');
    card.classList.add('card');
    card.innerHTML = `
        <i class="fas fa-file-alt fa-3x"></i>
        <p><a href="${handout.link}" target="_blank">${handout.title}</a></p>
    `;
    container.appendChild(card);
});

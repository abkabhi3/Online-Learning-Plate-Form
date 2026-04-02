const notes = [
    {
        title: "10th Maths Notes",
        link: "https://hindi.aglasem.com/class-10-maths-notes/"
    },
    {
        title: "10th Science Notes",
        link: "https://hindi.aglasem.com/class-10-science-notes/"
    },
    {
        title: "10th English Notes",
        link: "https://schools.aglasem.com/class-10-english-notes/"
    },
    {
        title: "10th Social Science Notes",
        link: "https://hindi.aglasem.com/class-10-social-science-notes/"
    },
    {
        title: "12th Maths Notes",
        link: "https://www.selfstudys.com/books/ncert-notes/hindi/Class-12th/mathematics/16223"
    },
    {
        title: "12th Physics Notes",
        link: "https://www.selfstudys.com/books/ncert-notes/hindi/Class-12th/physics/16221"
    },
    {
        title: "12th Chemistry Notes",
        link: "https://www.selfstudys.com/books/ncert-notes/hindi/Class-12th/chemistry/16222"
    },
    {
        title: "12th Biology Notes",
        link: "https://www.selfstudys.com/books/ncert-notes/hindi/Class-12th/%E0%A4%9C%E0%A5%80%E0%A4%B5-%E0%A4%B5%E0%A4%BF%E0%A4%9C%E0%A5%8D%E0%A4%9E%E0%A4%BE%E0%A4%A8/9867"
    },
    {
        title: "12th English Notes",
        link: "https://www.selfstudys.com/books/ncert-notes/english/Class-12th/English-Core/1677"
    }
];

const container = document.getElementById('notesContainer');

notes.forEach(note => {
    const card = document.createElement('div');
    card.classList.add('card');
    card.innerHTML = `
        <i class="fas fa-book-open fa-3x"></i>
        <p><a href="${note.link}" target="_blank">${note.title}</a></p>
    `;
    container.appendChild(card);
});

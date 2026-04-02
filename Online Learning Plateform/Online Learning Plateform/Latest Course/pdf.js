const pdfNotes = [
    {
        title: "10th Maths PDF",
        link: "https://www.ncertpdf.com/class-10/math"
    },
    {
        title: "10th Science PDF",
        link: "https://www.ncertpdf.com/class-10/science#google_vignette"
    },
    {
        title: "10th English PDF",
        link: "https://ncert.nic.in/textbook.php?jefp1=0-10"
    },
    {
        title: "10th Social Science PDF",
        link: "https://hindi.aglasem.com/ncert-book-class-10-social-science/"
    },
    {
        title: "12th Maths PDF",
        link: "https://www.ncertbooks.guru/ncert-books-class-12-maths/"
    },
    {
        title: "12th Physics PDF",
        link: "https://www.esaral.com/ncert-physics-class-12-book-pdf-in-hindi/"
    },
    {
        title: "12th Chemistry PDF",
        link: "https://www.esaral.com/class-12-chemistry-ncert-book-pdf-download-in-hindi/"
    },
    {
        title: "12th Biology PDF",
        link: "https://hindi.aglasem.com/ncert-book-class-12-biology/"
    },
    {
        title: "12th English PDF",
        link: "https://ncertbooks.solutions/ncert-books-class-12/english/"
    }
];

const container = document.getElementById('pdfContainer');

pdfNotes.forEach(pdf => {
    const card = document.createElement('div');
    card.classList.add('card');
    card.innerHTML = `
        <i class="fas fa-file-pdf fa-3x"></i>
        <p><a href="${pdf.link}" target="_blank">${pdf.title}</a></p>
    `;
    container.appendChild(card);
});

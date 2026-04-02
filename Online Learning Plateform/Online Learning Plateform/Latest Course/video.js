const videoLectures = [
    {
        title: "Class 10 Maths – Complete Basics in One Shot",
        youtubeId: "zNMIK2vLHGM"
    },
    {
        title: "Class 10 Maths All Lectures (Playlist)",
        youtubeId: "PLg2LVpcRrOF52rTPTHLG48OZur7WckyCL" // playlist
    },
    {
        title: "Class 10 Real Numbers One Shot",
        youtubeId: "-UdHmSTmQtw"
    },
    {
        title: "Complete Class 12th Physics in One Video",
        youtubeId: "gO6lUMiC0AI"
    },
    {
        title: "Class 12 Physics Lectures Playlist",
        youtubeId: "PLFfDy6WJ1W9sVALZFDeJs1bPZimQDr7mq" // playlist
    },
    {
        title: "Electric Charges & Fields – Class 12 Physics Chapter 1",
        youtubeId: "JjUsCYMOdPU"
    }
];

const container = document.getElementById('videoContainer');

videoLectures.forEach(video => {
    const card = document.createElement('div');
    card.classList.add('card');

    // Check if it's a playlist (starts with "PL") or single video
    const embedLink = video.youtubeId.startsWith("PL") 
        ? `https://www.youtube.com/embed/videoseries?list=${video.youtubeId}` 
        : `https://www.youtube.com/embed/${video.youtubeId}`;

    card.innerHTML = `
        <iframe src="${embedLink}" frameborder="0" allowfullscreen></iframe>
        <p>${video.title}</p>
    `;
    container.appendChild(card);
});

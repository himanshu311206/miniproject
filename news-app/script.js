const news = [
  {
    title: "India Wins Match",
    description: "India defeated Australia in final match.",
    image: "https://picsum.photos/300/200?1"
  },

  {
    title: "New Technology Launch",
    description: "New AI technology launched today.",
    image: "https://picsum.photos/300/200?2"
  },

  {
    title: "Stock Market Update",
    description: "Sensex increased by 500 points.",
    image: "https://picsum.photos/300/200?3"
  }
];

const newsContainer = document.getElementById("newsContainer");

news.forEach((item) => {

  newsContainer.innerHTML += `
  
    <div class="card">
       <img src="${item.image}">
       <h3>${item.title}</h3>
       <p>${item.description}</p>
    </div>
  
  `;
});
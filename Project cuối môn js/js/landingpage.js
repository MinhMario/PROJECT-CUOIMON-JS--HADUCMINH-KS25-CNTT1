// const movies = [
//   {
//     "id": 1,
//     "title": "Dune: Part Two",
//     "titleVi": "Dune: Hành Tinh Cát - Phần 2",
//     "genres": "Hành động, Viễn tưởng",
//     "duration": 166,
//     "releaseDate": "01/03/2024",
//     "status": 1,
//     "posterUrl": "../pic/Dune Poster.png",        
//     "description": "...",
//     "ticketPrice": 95000
//   },
//   {
//     "id": 2,
//     "title": "Kung Fu Panda 4",
//     "titleVi": "Kung Fu Panda 4",
//     "genres": "Hoạt hình, Hài",
//     "duration": 94,
//     "releaseDate": "08/03/2024",
//     "status": 1,
//     "posterUrl": "../pic/Kung Fu Panda Poster.png",
//     "description": "...",
//     "ticketPrice": 80000
//   },
//   {
//     "id": 3,
//     "title": "Godzilla x Kong: The New Empire",
//     "titleVi": "Godzilla x Kong: Đế Chế Mới",
//     "genres": "Hành động, Viễn tưởng",
//     "duration": 115,
//     "releaseDate": "29/03/2024",
//     "status": 2,
//     "posterUrl": "../pic/Godzilla Poster.png",
//     "description": "...",
//     "ticketPrice": 80000
//   },
//   {
//     "id": 4,
//     "title": "Mai",
//     "titleVi": "Mai",
//     "genres": "Tâm lý, Tình cảm",
//     "duration": 113,
//     "releaseDate": "10/02/2024",
//     "status": 0,
//     "posterUrl": "../pic/Mai Poster.png",
//     "description": "...",
//     "ticketPrice": 80000
//   },
//   {
//     "id": 5,
//     "title": "Exhuma",
//     "titleVi": "Exhuma: Quật Mộ Trùng Ma",
//     "genres": "Kinh dị, Bí ẩn",
//     "duration": 134,
//     "releaseDate": "15/03/2024",
//     "status": 1,
//     "posterUrl": "../pic/Exhuma Poster.png",
//     "description": "...",
//     "ticketPrice": 80000
//   }
// ];
// localStorage.setItem("movies",JSON.stringify(movies));
let movies=JSON.parse(localStorage.getItem("movies"))||[];
function renderMovies() {
    const moviesGrid = document.getElementById("moviesGrid");
    const filteredMovies = movies.slice(1);   

    moviesGrid.innerHTML = filteredMovies.map(movie => `
        <div class="movie-card">
            <img src="${movie.posterUrl}" alt="${movie.title}" class="movie-image" />
            <div class="movie-info">
                <h3 class="movie-title">${movie.titleVi || movie.title}</h3>
                <p class="movie-meta">
                    <i class="fa-regular fa-clock"></i> ${movie.duration} phút • ${movie.genres}
                </p>
                <button class="btn-book" onclick="bookMovie(${movie.id})">
                    Mua Vé
                </button>
            </div>
        </div>
    `).join("");
}
renderMovies();
function openTrailer() {
  window.open("https://www.youtube.com/watch?v=3_9vCamtuPY");
}
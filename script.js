
const movies = [
    {
        title: "The Adventure",
        year: 2024,
        genre: "Adventure",
        image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=400",
        description: "An exciting journey full of discoveries."
    },
    {
        title: "Space Journey",
        year: 2023,
        genre: "Sci-Fi",
        image: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=400",
        description: "Explore the mysteries of outer space."
    },
    {
        title: "The Mystery",
        year: 2022,
        genre: "Mystery",
        image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=400",
        description: "A mysterious story waiting to be uncovered."
    },
    {
        title: "The Journey",
        year: 2024,
        genre: "Drama",
        image: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400",
        description: "An unforgettable story of friendship."
    },
    {
        title: "Dark Night",
        year: 2023,
        genre: "Action",
        image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=400",
        description: "An action-packed adventure."
    },
    {
        title: "Ocean World",
        year: 2021,
        genre: "Adventure",
        image: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=400",
        description: "Discover the beauty of the ocean."
    }
];

const movieContainer = document.getElementById("movieContainer");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");

// Display movies
function displayMovies(movieList) {
    movieContainer.innerHTML = "";

    if (movieList.length === 0) {
        movieContainer.innerHTML = "<p>No movies found!</p>";
        return;
    }

    movieList.forEach(movie => {
        const movieCard = document.createElement("div");

        movieCard.classList.add("movie-card");

        movieCard.innerHTML = `
            <img src="${movie.image}" alt="${movie.title}">
            <h3>${movie.title}</h3>
            <p>${movie.year} | ${movie.genre}</p>
            <p>${movie.description}</p>
            <button onclick="showDetails('${movie.title}', '${movie.description}')">
                View Details
            </button>
        `;

        movieContainer.appendChild(movieCard);
    });
}

// Search movies
function searchMovies() {
    const searchText = searchInput.value.toLowerCase();

    const filteredMovies = movies.filter(movie =>
        movie.title.toLowerCase().includes(searchText) ||
        movie.genre.toLowerCase().includes(searchText)
    );

    displayMovies(filteredMovies);
}

// Show movie details
function showDetails(title, description) {
    alert(title + "\n\n" + description);
}

// Search button
searchBtn.addEventListener("click", searchMovies);

// Search while typing
searchInput.addEventListener("input", searchMovies);

// Display all movies when page loads
displayMovies(movies);

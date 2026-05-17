
const params = new URLSearchParams(window.location.search);
const id = params.get("id");


if (!id) {
    alert("No movie selected.");
}


fetch(`https://api.tvmaze.com/shows/${id}`)
    .then(res => res.json())
    .then(data => {

        document.getElementById("movieImage").src =
            data.image?.original || data.image?.medium || "https://placehold.co/400x600";

        document.getElementById("movieName").textContent = data.name;

        document.getElementById("movieGenres").textContent =
            "Genres: " + data.genres.join(", ");

        document.getElementById("movieLanguage").textContent =
            "Language: " + data.language;

        document.getElementById("movieRating").textContent =
            "⭐ Rating: " + (data.rating.average || "N/A");

        document.getElementById("movieSummary").innerHTML = data.summary;

        document.getElementById("movieUrl").href =
            data.officialSite || data.url;
    })
    .catch(err => console.log(err));

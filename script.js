let movies = [];
const movieInput = document.getElementById('movieInput');
const addMovieBtn = document.getElementById('addMovieBtn');
const clearListBtn = document.getElementById('clearListBtn');
const movieList = document.getElementById('movieList');
const movieCount = document.getElementById('movieCount');

function updateList(){
    movieList.innerHTML="";
    movies.forEach((movie,index)=>{
        const li = document.createElement('li');
        li.textContent = movie;
        li.addEventListener('click',()=>{
            movies.slice(index,1);
            updateList();
        });
        movieList.appendChild(li);
    });
    movieCount.textContent = `Total movies :  ${movies.length}`;
}
addMovieBtn.addEventListener('click',()=>{
    const movieName = movieInput.value.trim();
    if (movieName === "") {
        alert("Please enter a movie name!");
        return;
    }
    movies.push(movieName);
    movieInput.value = "";
    updateList();
});

// Clear entire list
clearListBtn.addEventListener('click', () => {
    movies = [];
    updateList();
});


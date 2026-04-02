function scrollLeft() {
  const movies = document.getElementById('movies');
  movies.scrollBy({ left: -300, behavior: 'smooth' });
}

function scrollRight() {
  const movies = document.getElementById('movies');
  movies.scrollBy({ left: 300, behavior: 'smooth' });
}

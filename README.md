
# Title
 Interactive Movies Application

## Objective
 Build a responsive Movies Application that allows users to browse movies, search for movies, and view detailed movie information. The application includes authentication, protected routes, trending movies, original movies, movie details, and similar movie recommendations.

## Tech Stack

### Frontend
- React.js
- React Router DOM
- HTML5
- CSS3
- JavaScript (ES6) Git, and GitHub for hosting the repository.

## Completion Instructions

### Functionality

## Routes

|     Page     |     Route    |    Path    |
|:------------:|:------------:|:----------:|
|     Login    |     Login    |   /login   |
|     Home     |     Home     |      /     |
|    Popular   |    Popular   | /popular   |
|    Search    |     Search   |  /search   |
MovieitemDetails|MovieitemDetails|/movies/:id |
|   Account    |   Account    | /account   |
|  NotFound    |  NotFound    | /notfound  |


### Routes & Components	          
                                                             
## Login Route
 -components:
 -useState:username,password,showError,errorMsg
 -Api:POST https://apis.ccbp.in/login

## Home Route
 -components:Header,Footer,ReactSlick,MovieItem
 -useState:trendingMovies,originalMovies,apiStatus
 -Api:'https://api.themoviedb.org/3/trending/all/week' ,'https://api.themoviedb.org/3/discover/movie'

## Popuar Route
 -components:Header,Footer,MovieItem
 -useState:moviesList,apiStatus
 -Api:https://api.themoviedb.org/3/movie/popular

## Search Route
 -components:Header,Footer,MovieItem
 -useState:searchInput,moviesList,apiStatus
 -Api:https://api.themoviedb.org/3/search/movie

## MovieItemDetails Route
 -components:Header,Footer,MovieItemDetails,SimilarMovieDetails,SimilarMovies
 -useState:movieDetails,apiStatus
 -Api:https://api.themoviedb.org/3/movie/{movie_id}

## Account Route
 -components:Header,Footer
 -useState:No local state required
 -Api:No external API

### Additional Features
- Loading spinner
- Failure handling
- Retry functionality
- Responsive design
- Not Found route


#### Must Have
  * Build a ReactJS application with multiple pages/components, including Home, MovieItem, MovieitemDetails, MoviesSearch, and Checkout pages.
  * Implement features such as Search movies using movie title, Random Featured Movie Banner,Similar Movies,Trending Movies Section,Originals Movies Section


#### Nice to Have
 Bonus tasks include implementing user authentication, unit tests,Logout Functionality and deploying the application on a hosting platform.

### Guidelines to develop a project

#### Must Have
 * Utilize GitHub
  1.Commit code regularly and commit messages should be clear
  2.Include a README file explaining the project setup, usage instructions, and any additional information
  3.The repo should be well organized and easy to understand.
  4.The code should be clean, modular, and well-structured
* The application should be visually appealing.
* The application should handle all the errors.
#### Nice to Have
  Implement unit tests

### Submission Instructions

#### Must Have
 Github Repository

#### Nice to Have
  Deploy the Application in github

## Resources

### Design files
 Home, Popular, MovieDetails, MovieitemDetails, Search,Account
### Design Reference
Figma Link:
https://www.figma.com/

Reference Website:
https://www.netflix.com/

### APIs
  loginApi: 'https://apis.ccbp.in/login',
  trendingMoviesApi: 'https://apis.ccbp.in/movies-app/trending-movies',
  originalsApi: 'https://apis.ccbp.in/movies-app/originals',
  popularMoviesApi: 'https://apis.ccbp.in/movies-app/popular-movies',
  searchMoviesApi: 'https://apis.ccbp.in/movies-app/movies-search',
  getMovieItemDetailsApi: 'https://apis.ccbp.in/movies-app/movies',


 ### Third Party Packages
- react-router-dom
- react-icons
- react-spinners
- react-slick
- slick-carousel
- js-cookie
- date-fns
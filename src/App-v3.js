import {Fragment, useEffect, useState} from "react";
import StarRating from "./StarRating";
// import ReactDOM from "react-dom/client"

const tempMovieData = [
    {
        imdbID: "tt1375666",
        Title: "Inception",
        Year: "2010",
        Poster: "/image/inception.png",
    },
    {
        imdbID: "tt0133093",
        Title: "The Matrix",
        Year: "1999",
        Poster: "/image/matrix.png",
    },
    {
        imdbID: "tt6751668",
        Title: "Parasite",
        Year: "2019",
        Poster: "/image/parasite.png",
    },
];

const tempWatchedData = [
    {
        imdbID: "tt1375666",
        Title: "Inception",
        Year: "2010",
        Poster: "/image/inception.png",

        runtime: 148,
        imdbRating: 8.8,
        userRating: 10,
    },
    {
        imdbID: "tt0088763",
        Title: "Back to the Future",
        Year: "1985",
        Poster: "/image/backtothefuture.png",
        runtime: 116,
        imdbRating: 8.5,
        userRating: 9,
    },
];

// "https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_SX300.jpg",


// "https://m.media-amazon.com/images/M/MV5BNzQzOTk3OTAtNDQ0Zi00ZTVkLWI0MTEtMDllZjNkYzNjNTc4L2ltYWdlXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_SX300.jpg",

// "https://m.media-amazon.com/images/M/MV5BYWZjMjk3ZTItODQ2ZC00NTY5LWE0ZDYtZTI3MjcwN2Q5NTVkXkEyXkFqcGdeQXVyODk4OTc3MTY@._V1_SX300.jpg",

// "https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_SX300.jpg",

// "https://m.media-amazon.com/images/M/MV5BZmU0M2Y1OGUtZjIxNi00ZjBkLTg1MjgtOWIyNThiZWIwYjRiXkEyXkFqcGdeQXVyMTQxNzMzNDI@._V1_SX300.jpg",

const average = (arr) =>
    arr.reduce((acc, cur, i, arr) => acc + cur / arr.length, 0);

// structural
const KEY = '123';

export default function App() {
    const [query, setQuery] = useState("");
    const [movies, setMovies] = useState([]);
    const [watched, setWatched] = useState([]);
    const [isLoading,setIsLoading] = useState(false);
    const [error,setError] = useState("")
    // const tempQuery = "interstellar"
    const [selectedId,setSelectedId] = useState(null)


    function handleCloseMovie(){
        setSelectedId(null)
    }

    function handleAddWatched(movie){
        setWatched(watched=>[...watched, movie])
    }

    function handleSelectMovie(id){
        setSelectedId(selectedId => (id === selectedId ? null : id))
    }


    // useEffect(function (){
    //         async function fetchMovies(){
    //
    //             try {
    //                 setIsLoading(true)
    //                 const res = await fetch(`http://localhost:3150/?apikey=${KEY}&s=${query}`)
    //
    //                 if(!res.ok) throw new Error("Something went wrong with fetching movies.")
    //
    //                 const data = res.json()
    //
    //                 setMovies(data.Search)
    //
    //                 setIsLoading(false)
    //             }catch (err){
    //                 console.error(error.message)
    //                 setError(error.message)
    //             }finally{
    //                 setIsLoading(false)
    //             }
    //         }
    //
    //     fetchMovies()
    //
    //     },[])
    // setWatched([])



    // useEffect(
    //
    //
    //     function(){
    //         const controller = new AbortController()
    //
    //
    //         async function fetchMovies() {
    //             try{
    //                 setIsLoading(true)
    //                 setError("")
    //                 const res = await fetch(`
    //                 http://localhost:3150/?apikey=${KEY}&s=${query}` , {signal:controller.signal})
    //                 if(!res.ok) throw new Error("Something went wrong with fetching movies.")
    //                 const data = await res.json()
    //                 if(data.Response === 'False') throw new Error("Movie not found");
    //
    //                 setMovies(data.Search)
    //                 setError("")
    //                 // console.log(data.Search)
    //             }catch(err){
    //
    //                 if(err.name !== "AbortError"){
    //                     console.log(err.message)
    //                     setError(err.message)
    //                 }
    //             }finally{
    //                 setIsLoading(false)
    //             }
    //
    //             if(!query.length){
    //                 setMovies([])
    //                 setError('')
    //                 return;
    //             }
    //
    //
    //             //
    //             // if(query.length <3){
    //             //     setMovies([])
    //             //     setError('')
    //             //     return;
    //             // }
    //
    //         }
    //
    //
    //         handleCloseMovie();
    //         fetchMovies();
    //
    //         return function(){
    //             controller.abort();
    //         }
    //
    //         setWatched([]);
    //     }, [query])

    useEffect(
        function(){
            const controller = new AbortController()
            async function fetchMovies() {
                try{
                    setIsLoading(true)
                    setError("")
                    const res = await fetch(`
                    http://localhost:3150/?apikey=${KEY}&s=${query}` , {signal:controller.signal})
                    if(!res.ok) throw new Error("Something went wrong with fetching movies.")
                    const data = await res.json()
                    if(data.Response === 'False') throw new Error("Movie not found");

                    setMovies(data.Search)
                    setError("")
                    // console.log(data.Search)
                }catch(err){
                    if(err.name !== "AbortError"){
                        console.log(err.message)
                        setError(err.message)
                    }
                }finally{
                    setIsLoading(false)
                }

                if(!query.length){
                    setMovies([])
                    setError('')
                    return;
                }


                //
                // if(query.length <3){
                //     setMovies([])
                //     setError('')
                //     return;
                // }

            }


            handleCloseMovie();
            fetchMovies();

            return function(){
                controller.abort();
            }
            setWatched([]);
        }, [query])


    return (
        <>
            <Navbar movies={movies}>
                <Search query={query} setQuery={setQuery}/>
                <NumResults movies={movies}/>
            </Navbar>
            <Main>

                {/*<Box element={<MovieList movies={movies}/>}/>*/}

                {/*<Box element={*/}
                {/*    <>*/}
                {/*        <WatchedSummary watched={watched}/>*/}
                {/*        <WatchedMovieList watched={watched}/>*/}
                {/*    </>*/}
                {/*}>*/}
                {/*</Box>*/}

                <Box>
                    {/*{isLoading ? <Loader/> : <MovieList movies={movies}/>}*/}

                    {/*while loading*/}
                    {isLoading && <Loader/>}
                    {/* Successfuly loaded and now it is shown.*/}
                    {!isLoading && !error && <MovieList movies={movies} onSelectMovie={handleSelectMovie}/>}
                    {/*failure*/}
                    {error && <ErrorMessage message={error}/>}
                </Box>

                <Box>
                    {
                        selectedId ? <MovieDetails
                                selectedId={selectedId}
                                onCloseMovie={handleCloseMovie}
                                onAddWatched={handleAddWatched}
                                watched={watched}
                            /> :
                        <Fragment>
                            <WatchedSummary watched={watched}/>
                            <WatchedMovieList watched={watched}/>
                        </Fragment>
                    }
                </Box>


            </Main>

        </>
    );
}

function Loader(){
    return <p className="loader">Loading ...</p>
}

function ErrorMessage({message}){
    return <p className="error">
        <span>⛔</span>{message}
    </p>
}

// structural
function Navbar({children}) {

    return (
        <nav className="nav-bar">
            <Logo/>
            {children}
        </nav>
    )
}

// presentational-stateless
function Logo() {
    return (
        <div className="logo">
            <span role="img">🍿</span>
            <h1>usePopcorn</h1>
        </div>
    )
}

// stateful
function Search({query,setQuery}) {

    return (
        <input
            className="search"
            type="text"
            placeholder="Search movies..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
        />
    )
}

// presentational
function NumResults({movies}) {
    return (
        <p className="num-results">
            Found <strong>{movies.length}</strong> results
        </p>
    )
}

//structural
function Main({children}) {

    return (
        <main className="main">
            {children}
        </main>
    )
}

// // stateful
// function Box({children}) {
//
//     const [isOpen, setIsOpen] = useState(true);
//     return (
//         <div className="box">
//
//             <button
//                 className="btn-toggle"
//                 onClick={() => setIsOpen((open) => !open)}
//             >
//                 {isOpen ? "–" : "+"}
//             </button>
//
//             {isOpen && (children)}
//         </div>
//     )
// }


function Box({children}) {

    const [isOpen, setIsOpen] = useState(true);
    return (
        <div className="box">

            <button
                className="btn-toggle"
                onClick={() => setIsOpen((open) => !open)}
            >
                {isOpen ? "–" : "+"}
            </button>

            {isOpen && (children)}
        </div>
    )
}


// stateful
/*
function WatchedBox() {
    const [watched, setWatched] = useState(tempWatchedData);
    const [isOpen2, setIsOpen2] = useState(true);

    return (
        <div className="box">
            <button
                className="btn-toggle"
                onClick={() => setIsOpen2((open) => !open)}
            >
                {isOpen2 ? "–" : "+"}
            </button>

            {isOpen2 && (
                <>

                    <WatchedSummary watched={watched}/>
                    <WatchedMovieList watched={watched}/>

                </>
            )}
        </div>
    )

}
*/

// stateful
function MovieList({movies,onSelectMovie}) {

    return (
        <ul className="list list-movies">
            {movies?.map((movie) => (
                <Movie movie={movie} key={movie.imdbID} onSelectMovie={onSelectMovie}/>
            ))}
        </ul>
    )
}

// presentational-stateless
function Movie({movie,onSelectMovie}) {
    return (
        <li onClick={()=>onSelectMovie(movie.imdbID)}>
            <img src={movie.Poster} alt={`${movie.Title} poster`}/>
            <h3>{movie.Title}</h3>
            <div>
                <p>
                    <span>🗓</span>
                    <span>{movie.Year}</span>
                </p>
            </div>
        </li>
    )
}

function MovieDetails({selectedId,onCloseMovie,onAddWatched,watched}){
    const [movie,setMovie] = useState({})
    const [isLoading,setIsLoading] = useState(false)
    const [userRating,setUserRating] = useState(' ')
    const isWatched = watched.map((movie)=> movie.imdbID).includes(selectedId)

    // console.log(isWatched)


    const {Title:title,
        Year:year,
        Poster:poster,
        Runtime:runtime,
        imdbRating,
        Plot:plot,
        Released:released,
        Actors:actors,
        Director:director,
        Genre:genre
    }=movie

    function handleAdd(){
        const newWatchedMovie={
            imdbID:selectedId,
            title,
            year,
            poster,
            imdbRating: Number(imdbRating),
            runtime: Number(runtime.split(" ").at(0)),
            userRating,
        }
        onAddWatched(newWatchedMovie)
        onCloseMovie()
    }
    useEffect(
        function(){

            function callback(e){
                if(e.code === 'Escape'){
                    onCloseMovie();
                    // console.log("closing...")
                }
            }




        document.addEventListener('keydown',callback)

        return function(){
            document.removeEventListener('keydown',callback)
        }
    },[onCloseMovie])

    useEffect(
        function (){

        async function getMovieDetails(){
            setIsLoading(true)
            const res = await fetch(`http://localhost:3150/?apikey=${KEY}&i=${selectedId}`)
            const data = await res.json()
            // console.log(data)

            setMovie(data)
            setIsLoading(false)
        }
            getMovieDetails()
    },[selectedId])

    useEffect(


        function (){
            if(!title) return;
            document.title = `Movie | ${title}`;

            return function (){
                document.title = "usePopcorn"
                // console.log(`here is the previous movie names: ${title}`)
            }

        },[title])








    return (<div className="details">
        {isLoading ? <Loader/> :
            <Fragment>
                <header>
                    <button className={"btn-back"} onClick={onCloseMovie}>
                        &larr;
                    </button>
                    <img src={poster} alt={`Poster of the ${movie} movie`}/>
                    <div className="details-overview">
                        <h2>{title}</h2>
                        <p>{released} &bull; {runtime}</p>
                        <p>{genre}</p>
                        <p><span>⭐</span>{imdbRating} IMDB rating</p>
                    </div>
                </header>
                <section>

                    <div className={"rating"}>

                        <StarRating maxRating={10} size={24}
                                    onSetRating={setUserRating}
                        />

                        {userRating > 0 && (<button className="btn-add" onClick={handleAdd}>
                            Add to watched list
                        </button>)}

                    </div>

                    <p><em>{plot}</em></p>
                    <p>Starring {actors}</p>
                    <p>Directed by {director}</p>
                </section>

            </Fragment>

}
    </div>)
}



// presentational
function WatchedSummary({watched}) {

    const avgImdbRating = average(watched.map((movie) => movie.imdbRating));
    const avgUserRating = average(watched.map((movie) => movie.userRating));
    const avgRuntime = average(watched.map((movie) => movie.runtime));

    return (
        <div className="summary">
            <h2>Movies you watched</h2>
            <div>
                <p>
                    <span>#️⃣</span>
                    <span>{watched.length} movies</span>
                </p>
                <p>
                    <span>⭐️</span>
                    <span>{avgImdbRating}</span>
                </p>
                <p>
                    <span>🌟</span>
                    <span>{avgUserRating}</span>
                </p>
                <p>
                    <span>⏳</span>
                    <span>{avgRuntime} min</span>
                </p>
            </div>
        </div>
    )
}

// stateless-presentational
function WatchedMovieList({watched}) {

    return (
        <ul className="list ">
            {watched.map((movie) => (
                <WatchedMovie movie={movie} key={movie.imdbID}/>
            ))}
        </ul>
    )
}

// stateless-presentational
function WatchedMovie({movie}) {
    return (
        <li>
            <img src={movie.poster} alt={`${movie.title} poster`}/>
            <h3>{movie.title}</h3>
            <div>
                <p>
                    <span>⭐️</span>
                    <span>{movie.imdbRating}</span>
                </p>
                <p>
                    <span>🌟</span>
                    <span>{movie.userRating}</span>
                </p>
                <p>
                    <span>⏳</span>
                    <span>{movie.runtime} min</span>
                </p>
            </div>
        </li>
    )
}




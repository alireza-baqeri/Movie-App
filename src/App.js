import {Fragment, useEffect, useState, useRef} from "react";
import StarRating from "./StarRating";
import {useMovies} from "./useMovies";
import { useLocalStorageState } from "./useLocalStorageState";
import { useKey } from "./usekey";
// import ReactDOM from "react-dom/client"

const average = (arr) =>
    arr.reduce((acc, cur, i, arr) => acc + cur / arr.length, 0);

// structural
const KEY = '123';

export default function App() {
    const [query, setQuery] = useState("");
    const [selectedId,setSelectedId] = useState(null)
    const {movies,isLoading,error} = useMovies(query)
    const [watched, setWatched] = useLocalStorageState([],"watched")

    function handleCloseMovie(){
        setSelectedId(null)
    }

    function handleAddWatched(movie){
        setWatched(watched=>[...watched, movie]);
        // localStorage.setItem('watched',JSON.stringify([...watched,movie]))
    }

    function handleSelectMovie(id){
        setSelectedId(selectedId => (id === selectedId ? null : id))
    }

    function handleDeleteWtached(id){
        setWatched(watched => watched.filter(movie => movie.imdbID !== id))
    }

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
                            <WatchedMovieList watched={watched} onDeleteWtached={handleDeleteWtached}/>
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
    // 1-ref
    const inputEl = useRef(null);

    // 3-ref
    useKey("Escape", function () {
    
      if (document.activeElement === inputEl.current) return;
      inputEl.current.focus();
      setQuery("");
    
} );

   
    return (
        <input
            className="search"
            type="text"
            placeholder="Search movies..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            ref={inputEl}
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
    const [userRating,setUserRating] = useState(false)

    const countRef = useRef(0)

    useEffect(function (){
        if(userRating)countRef.current = countRef.current++;
    },[userRating])

    const isWatched = watched.map((movie) => movie.imdbID).includes(selectedId)
    const watchedUserRating = watched.find(
        (movie) => movie.imdbID === selectedId)?.userRating;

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

    // if(imdbRating > 8) [isTop,setIsTop] = useState(true);

    // const [isTop,setIsTop] = useState(imdbRating > 8)

    // useEffect(
    //     function (){
    //         setIsTop(imdbRating > 8);
    //     },
    //     [imdbRating]
    // )

    const isTop = imdbRating > 8;
    console.log(isTop)


    const [avgRating,setAvgRating] = useState(0)

    function handleAdd(){
        const newWatchedMovie={
            imdbID:selectedId,
            title,
            year,
            poster,
            imdbRating: Number(imdbRating),
            runtime: Number(runtime.split(" ").at(0)),
            userRating,
            countRatingDecisions: countRef.current,
        }


        onAddWatched(newWatchedMovie)
        onCloseMovie()
        setAvgRating(Number(imdbRating))
        // alert(avgRating)
        setAvgRating(x => (x + userRating) / 2)
    }
    
    

    useKey('Escape',onCloseMovie)
    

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
                {/*<p>{avgRating}</p>*/}
                <section>

                    <div className={"rating"}>

                        {!isWatched ? <>
                            <StarRating maxRating={10} size={24}
                                        onSetRating={setUserRating}
                            />

                            {userRating > 0 && (<button className="btn-add" onClick={handleAdd}>
                                    Add to watched list
                                </button>
                            )}
                        </> : <p>You rated this movie {watchedUserRating}
                            <span>
                                ⭐
                            </span>
                        </p>
                             }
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
                    <span>{avgImdbRating.toFixed(2)}</span>
                </p>
                <p>
                    <span>🌟</span>
                    <span>{avgUserRating.toFixed(2)}</span>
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
function WatchedMovieList({watched,onDeleteWtached}) {

    return (
        <ul className="list ">
            {watched.map((movie) => (
                <WatchedMovie movie={movie} key={movie.imdbID}
                              onDeleteWtached={onDeleteWtached}/>
            ))}
        </ul>
    )
}

// stateless-presentational
function WatchedMovie({movie,onDeleteWtached}) {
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

                <button className={"btn-delete"} onClick={()=>onDeleteWtached(movie.imdbID)}>

                </button>

            </div>
        </li>
    )
}




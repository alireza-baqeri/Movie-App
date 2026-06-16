import {useEffect, useState} from "react";

const KEY = '123';

export function useMovies(query){
    const [movies, setMovies] = useState([]);
    const [isLoading,setIsLoading] = useState(false);
    const [error,setError] = useState("")

    useEffect(
        function () {
            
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
            }


            // handleCloseMovie();
            fetchMovies();

            return function(){
                controller.abort();
            }
            // setWatched([]);
        }, [query])

    return {movies,isLoading,error}
}
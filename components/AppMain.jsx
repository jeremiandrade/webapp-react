import { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
export default function AppMain() {
    const api_url = ('http://localhost:3000/movies')
    const [movies, setMovies] = useState([])

    useEffect(() => {
        fetch(api_url)
            .then(res => res.json())
            .then(data => {
                console.log(data)
                setMovies(data)
            })
    }, [])
    return (
        <>
            <main>
                <div className="container my-3">
                    {movies.map(item => (

                        <div className="card" style={{ width: '18rem' }} key={item.id}>
                            <div className="card-body">
                                <h5 className="card-title">{item.title}</h5>
                                <p className='card-text'>{item.director}</p>
                                <p className="card-text">{item.genre}</p>
                                <p className='card-text'>{item.release_year}</p>
                                <NavLink to={`/moviesid/${item.id}`} className="btn btn-primary">More</NavLink>
                            </div>
                        </div>
                    ))}
                </div>
                <hr />
            </main>

        </>
    )
}
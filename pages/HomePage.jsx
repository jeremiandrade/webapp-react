import { useState, useEffect } from 'react';
import AppHeader from '../components/AppHeader';
import { data } from 'react-router-dom';

export default function HomePage() {

    const [movies, setMovies] = useState([])

    useEffect(() => {
        fetch('http://localhost:3000/movies')
            .then(res => res.json())
            .then(data => {
                setMovies(data)
                console.log(data);
            })
    }, [])

    return (
        <>
            <AppHeader />

            {/* main */}
            <main>
                <div className="container my-3">
                    {movies.map(item => {

                        <div className="card" style={{ width: '18rem' }}>
                            <img className="card-img-top" src={null} alt="Immagine non disponibile" />
                            <div className="card-body">
                                <h5 className="card-title">{item.title}</h5>
                                <p className='card-text'>{item.director}</p>
                                <p className="card-text">{item.genre}</p>
                                <p className='card-text'>{item.release_year}</p>
                                <a href="/about" className="btn btn-primary">Go somewhere</a>
                            </div>
                        </div>
                    })
                    }
                </div>
                <hr />
            </main>







            {/* footer */}
            <footer>
                <ul>
                    <li>homepage</li>
                    <li>about</li>
                    <li>more</li>
                </ul>
                <ul>
                    <li>homepage</li>
                    <li>about</li>
                    <li>more</li>
                </ul>
                <ul>
                    <li>homepage</li>
                    <li>about</li>
                    <li>more</li>
                </ul>
            </footer>
        </>
    )
}
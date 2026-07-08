import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';


export default function PageId() {
    const { id } = useParams()
    const url_id = `http://localhost:3000/movies/${id}`

    const [moviesId, setMoviesId] = useState({})

    useEffect(() => {
        fetch(url_id)
            .then(res => res.json())
            .then(data => setMoviesId(data))
            .catch(err => {
                console.log(err);
            })
    }, [])



    return (
        <>
            <main>
                <div className="container my-3">
                    <div className="card" style={{ width: '18rem' }}>
                        <div className="card-body">
                            <h5 className="card-title">{moviesId?.title}</h5>
                            <p className='card-text'>{moviesId?.director}</p>
                            <p className="card-text">{moviesId?.genre}</p>
                            <p className='card-text'>{moviesId?.release_year}</p>
                        </div>
                    </div>
                </div>
                <hr />
            </main>

        </>
    )
}
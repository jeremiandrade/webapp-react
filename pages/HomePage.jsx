import AppHeader from '../components/AppHeader';
export default function HomePage() {
    return (
        <>
            <AppHeader />

            {/* main */}
            <main>
                <div className="container my-3">
                    <div className="card" style={{ width: '18rem' }}>
                        <img className="card-img-top" src={null} alt="Immagine non disponibile" />
                        <div className="card-body">
                            <h5 className="card-title">Card title</h5>
                            <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
                            <a href="/about" className="btn btn-primary">Go somewhere</a>
                        </div>
                    </div>
                </div>
            </main>

            <main>
                <div className="container my-3">
                    <div className="card" style={{ width: '18rem' }}>
                        <img className="card-img-top" src={null} alt="Immagine non disponibile" />
                        <div className="card-body">
                            <h5 className="card-title">Card title</h5>
                            <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
                            <a href="/about" className="btn btn-primary">Go somewhere</a>
                        </div>
                    </div>
                </div>
            </main>

            <hr />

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
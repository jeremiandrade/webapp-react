import { NavLink } from "react-router-dom"
export default function AppHeader() {
    return (
        <>
            <header>
                <div className="collapse" id="navbarToggleExternalContent" data-bs-theme="dark">
                    <div className="bg-dark p-4">
                        <ul>

                            <li className="text-body-emphasis h4"> <NavLink to="/">Homepage</NavLink> </li>
                            <li className="text-body-secondary"> <NavLink to="/About">About</NavLink>  </li>
                        </ul>
                    </div>
                </div>
                <nav className="navbar navbar-dark bg-dark">
                    <div className="container-fluid">
                        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarToggleExternalContent" aria-controls="navbarToggleExternalContent" aria-expanded="false" aria-label="Toggle navigation">
                            <span className="navbar-toggler-icon"></span>
                        </button>
                    </div>
                </nav>
            </header>

        </>
    )
}
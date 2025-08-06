import { Link } from 'react-router-dom';
const Navbar = () => {
    return (
        <nav className="navbar">
            <h1>Brian Chau</h1>
            <div className="links">
                <Link to="/">Home</Link>
                {/* <Link to="/projects">Project</Link> */}
            </div>
        </nav>
    );
}

export default Navbar;
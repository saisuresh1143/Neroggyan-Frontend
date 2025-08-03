import {Link} from "react-router-dom";

import "./index.css"

const Navbar = () => <nav className="navbar">
    <Link to="/">
        <img className="navbar-logo" src="https://res.cloudinary.com/dxvadraky/image/upload/v1754211396/niroggyan-logo_bzpnvt.jpg" alt = "logo"/>
    </Link>
</nav>

export default Navbar;
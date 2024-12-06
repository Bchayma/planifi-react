
import "./styles/AppBar.css";
import logo from "../assets/Icon.png";

const AppBar = () => {
    return (
        <div className="app-bar-container">
            {/* Left: Full Logo */}
            <div className="app-bar-left">
                <img src={logo} alt="Planifi Logo" className="app-full-logo" />
            </div>

            {/* Right: User Profile */}
            <div className="app-bar-right">
                <div className="user-profile">
                    <p className="user-name">Anima Agrawal</p>
                    <p className="user-location">U.P, India</p>
                </div>
            </div>
        </div>
    );
};

export default AppBar;
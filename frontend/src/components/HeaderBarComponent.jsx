import { Link } from 'react-router-dom';
import PlantPal_Logo from "../assets/PlantPal_Logo.png"
import "../css/Master-Style.css";

/**
 * Header/Nav Bar component with links to the Landing, Plants, and Profile pages
 * 
 * - allows users to navigate from any given page
 */
function HeaderBar() {
    return (
        <div className="header_bar">
            <img src={PlantPal_Logo} id="logo" alt="Plant Pal Logo" />
            <h1>
                <Link to="/landing">Home</Link> {/* link to Landing Page */}

                <span className="header_spacing">|</span>
                
                <Link to="/plants">Plants</Link> {/* Link to Plants Page */}

                <span className="header_spacing">|</span>
                
                <Link to="/account">Profile</Link> {/* Link to Account Page */}
            </h1>
        </div>
    );
}

export default HeaderBar;
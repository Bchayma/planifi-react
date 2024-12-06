
import { MdDashboard, MdSettings } from 'react-icons/md';
import { FaTasks, FaUsers, FaSignOutAlt } from 'react-icons/fa';
import './styles/SideBar.css'; // Incluez l'extension


const Sidebar = () => {
    return (
        <div className="sidebar-container">
            {/* Sidebar Navigation Links */}
            <nav className="sidebar-links">
                <ul>
                    <li className="active">
                        <MdDashboard className="icon" />
                        Dashboard
                    </li>
                    <li>
                        <FaTasks className="icon" />
                        Tasks
                    </li>
                    <li>
                        <FaUsers className="icon" />
                        
                        Employees
                    </li>
                    <li>
                        <MdSettings className="icon" />
                        Settings
                    </li>
                    <li>
                        <FaSignOutAlt className="icon" />
                        Sign out
                    </li>
                </ul>
            </nav>
        </div>
    );
};

export default Sidebar;
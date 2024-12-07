
import { MdDashboard, MdSettings } from 'react-icons/md';
import { FaTasks, FaUsers, FaSignOutAlt } from 'react-icons/fa';
import './Sidebar.css'; // Ensure your CSS path is correct
import { NavLink } from 'react-router-dom';

const Sidebar = () => {
    return (
        <div className="sidebar-container">
            {/* Sidebar Navigation Links */}
            <nav className="sidebar-links">
                <ul>
                    <li >
                    <NavLink to="/dashboard" className={({ isActive }) => (isActive ? 'active' : '')}>
                        <MdDashboard className="icon" />
                        Projects
                    </NavLink>
                    </li>
                    <li>
                    <NavLink to="/project-statistics" className={({ isActive }) => (isActive ? 'active' : '')}>
                        <MdDashboard className="icon" />
                        Projects statistics
                    </NavLink>
                       
                    </li>
                    <li >
                    <NavLink to="/tasks" className={({ isActive }) => (isActive ? 'active' : '')}>
                        <FaTasks className="icon" />
                        Tasks
                    </NavLink>
                    </li>
                    <li>
                    <NavLink to="/settings" className={({ isActive }) => (isActive ? 'active' : '')}>
                        <MdSettings className="icon" />
                        Settings
                    </NavLink>
                    </li>
                    <li>
                    <NavLink to="/logout" className={({ isActive }) => (isActive ? 'active' : '')}>
                        <FaSignOutAlt className="icon" />
                        Sign out
                        </NavLink>
                    </li>
                </ul>
            </nav>
        </div>
    );
};

export default Sidebar;
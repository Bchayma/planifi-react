import { useState } from "react";
import { ProSidebar, Menu, MenuItem } from "react-pro-sidebar";
import { Box, IconButton, Typography, useTheme } from "@mui/material";
import { Link } from "react-router-dom";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import PeopleOutlinedIcon from "@mui/icons-material/PeopleOutlined";
import ContactsOutlinedIcon from "@mui/icons-material/ContactsOutlined";
import ReceiptOutlinedIcon from "@mui/icons-material/ReceiptOutlined";
import PersonOutlinedIcon from "@mui/icons-material/PersonOutlined";
import CalendarTodayOutlinedIcon from "@mui/icons-material/CalendarTodayOutlined";
import HelpOutlineOutlinedIcon from "@mui/icons-material/HelpOutlineOutlined";
import BarChartOutlinedIcon from "@mui/icons-material/BarChartOutlined";
import PieChartOutlineOutlinedIcon from "@mui/icons-material/PieChartOutlineOutlined";
import TimelineOutlinedIcon from "@mui/icons-material/TimelineOutlined";
import MenuOutlinedIcon from "@mui/icons-material/MenuOutlined";
import MapOutlinedIcon from "@mui/icons-material/MapOutlined";



  

const Sidebar = () => {
    const [isCollapsed, setIsCollapsed] = useState(false);
    const [selected, setSelected] = useState("Dashboard");
    return (
        <div style={{
          position: 'relative', // Garder le Sidebar fixe à gauche
          top: '80px', // Laisser un espace pour le Topbar
          left: '-6px', // S'assurer qu'il reste à gauche de la page
          width: '200px', // Largeur du Sidebar
          paddingLeft:'10px',
          backgroundColor: 'white',
          paddingTop: '20px', // Ajuster le padding pour ne pas coller au bord
          height: '100vh', // S'assurer qu'il prend toute la hauteur de la fenêtre
          border:'1px solid black',
          perspective: '1000px', 
        }}>
          <ul style={{ listStyleType: 'none', padding: 0 }}>
            <li><Link to="/" style={{ color: 'green', textDecoration: 'none' }}>Dashboard</Link></li>
            <li><Link to="/tasks" style={{ color: 'green', textDecoration: 'none' }}>Tasks</Link></li>
            <li><Link to="/employees" style={{ color: 'green', textDecoration: 'none' }}>Employees</Link></li>
            <li><Link to="/settings" style={{ color: 'green', textDecoration: 'none' }}>Settings</Link></li>
          </ul>
        </div>
      );
    
}


export default Sidebar;
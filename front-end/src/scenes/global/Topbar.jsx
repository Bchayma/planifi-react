import { Box, IconButton, useTheme } from "@mui/material";
import { useContext } from "react";
import PersonOutlinedIcon from "@mui/icons-material/PersonOutlined";
import logo from "../../assets/Icon.png";


const Topbar = () => {


    return (
        <Box
          display="flex"
          justifyContent="space-between"
          backgroundColor="rgb(173, 136, 198)"
          fontSize="21px"
          fontWeight="bold"
          width="100%" // Prendre toute la largeur
          position="fixed" // Fixer la Topbar en haut
          top="0" // Coller la Topbar en haut
          left="0"
          zIndex="1000" // Placer la Topbar au-dessus des autres éléments
          padding="10px 20px" // Ajouter du padding pour l'espace interne
          boxSizing="border-box" // Inclure le padding dans la taille totale
        >
          <Box display="flex" alignItems="center">
            <img src={logo} alt="Logo" style={{ height: '40px' }} />
          </Box>
    
          <Box display="flex" alignItems="center">
            <IconButton>
              <PersonOutlinedIcon />
            </IconButton>
          </Box>
        </Box>
      );
};


export default Topbar;
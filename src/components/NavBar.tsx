import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Container from '@mui/material/Container';
import { Button } from '@mui/material';
import { logout } from '../features/auth/authSlice';
import {  useDispatch } from 'react-redux';


function NavBar() {
    const dispatch = useDispatch();

  return (
    <AppBar position="fixed" sx={{ backgroundColor: '#ffffff' }} >
      <Container maxWidth="xl">
        <Toolbar >
    
           <img src='https://technologyrivers.com/wp-content/uploads/2019/04/technology-rivers.png' alt='logo' style={{width:'100px',height:'50px'}}/>


          
          
          <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' } }}>
           
          </Box>
          <Box sx={{ flexGrow: 0 }}>
          <Button variant='outlined' sx={{color:'#87be56',borderColor:'#87be56'}} onClick={()=>{      dispatch(logout());}}>Logout</Button>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
}
export default NavBar;

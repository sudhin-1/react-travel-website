import React from 'react'
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Menu from '@mui/material/Menu';
import MenuIcon from '@mui/icons-material/Menu';
import Container from '@mui/material/Container';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';
import MenuItem from '@mui/material/MenuItem';
import AdbIcon from '@mui/icons-material/Adb';
import './Landing.css'
import { motion } from "motion/react"
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import CardActionArea from '@mui/material/CardActionArea';
import CardActions from '@mui/material/CardActions';
import Stack from '@mui/material/Stack';
import { Link } from 'react-router-dom';


const pages = ['Products', 'Pricing', 'Blog'];
const settings = ['Profile', 'Account', 'Dashboard', 'Logout'];

function Landing() {

    const [anchorElNav, setAnchorElNav] = React.useState(null);
    const [anchorElUser, setAnchorElUser] = React.useState(null);

    const handleOpenNavMenu = (event) => {
        setAnchorElNav(event.currentTarget);
    };
    const handleOpenUserMenu = (event) => {
        setAnchorElUser(event.currentTarget);
    };

    const handleCloseNavMenu = () => {
        setAnchorElNav(null);
    };

    const handleCloseUserMenu = () => {
        setAnchorElUser(null);
    };
    return (
        <div >

            {/* landing image */}
            <div id='bg1' className=''>
                <AppBar position="static" sx={{ background: 'transparent', boxShadow: 'none' }}>
                    <Container maxWidth="xl" >
                        <Toolbar disableGutters sx={{ minHeight: 64 }} >
                            <img src="./travel-logo.png" alt="" style={{ height: '100px', marginRight: '10px' }} />
                            <Typography
                                variant="h6"
                                noWrap
                                component="a"
                                href="#app-bar-with-responsive-menu"
                                sx={{
                                    mr: 2,
                                    display: { xs: 'none', md: 'flex' },
                                    fontFamily: 'monospace',
                                    fontWeight: 700,
                                    letterSpacing: '.3rem',
                                    color: 'inherit',
                                    textDecoration: 'none',
                                }}
                            >

                            </Typography>

                            <Box sx={{ flexGrow: 1, display: { xs: 'flex', md: 'none' } }}>
                                <IconButton
                                    size="large"
                                    aria-label="account of current user"
                                    aria-controls="menu-appbar"
                                    aria-haspopup="true"
                                    onClick={handleOpenNavMenu}
                                    color="inherit"
                                >
                                    <MenuIcon />
                                </IconButton>
                                <Menu
                                    id="menu-appbar"
                                    anchorEl={anchorElNav}
                                    anchorOrigin={{
                                        vertical: 'bottom',
                                        horizontal: 'left',
                                    }}
                                    keepMounted
                                    transformOrigin={{
                                        vertical: 'top',
                                        horizontal: 'left',
                                    }}
                                    open={Boolean(anchorElNav)}
                                    onClose={handleCloseNavMenu}
                                    sx={{ display: { xs: 'block', md: 'none' } }}
                                >
                                    {pages.map((page) => (
                                        <MenuItem key={page} onClick={handleCloseNavMenu}>
                                            <Typography sx={{ textAlign: 'center' }}>{page}</Typography>
                                        </MenuItem>
                                    ))}
                                </Menu>
                            </Box>
                            <AdbIcon sx={{ display: { xs: 'flex', md: 'none' }, mr: 1 }} />
                            <Typography
                                variant="h5"
                                noWrap
                                component="a"
                                href="#app-bar-with-responsive-menu"
                                sx={{
                                    mr: 2,
                                    display: { xs: 'flex', md: 'none' },
                                    flexGrow: 1,
                                    fontFamily: 'monospace',
                                    fontWeight: 700,
                                    letterSpacing: '.3rem',
                                    color: 'inherit',
                                    textDecoration: 'none',
                                }}
                            >
                                LOGO
                            </Typography>
                            <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' } }}>
                                {pages.map((page) => (
                                    <Button
                                        key={page}
                                        onClick={handleCloseNavMenu}
                                        sx={{ my: 2, color: 'white', display: 'block' }}
                                    >
                                        {page}
                                    </Button>
                                ))}
                            </Box>
                            <Box sx={{ flexGrow: 0 }}>
                                <Tooltip title="Open settings">
                                    <IconButton onClick={handleOpenUserMenu} sx={{ p: 0 }}>
                                        <Avatar alt="Remy Sharp" src="/static/images/avatar/2.jpg" />
                                    </IconButton>
                                </Tooltip>
                                <Menu
                                    sx={{ mt: '45px' }}
                                    id="menu-appbar"
                                    anchorEl={anchorElUser}
                                    anchorOrigin={{
                                        vertical: 'top',
                                        horizontal: 'right',
                                    }}
                                    keepMounted
                                    transformOrigin={{
                                        vertical: 'top',
                                        horizontal: 'right',
                                    }}
                                    open={Boolean(anchorElUser)}
                                    onClose={handleCloseUserMenu}
                                >
                                    {settings.map((setting) => (
                                        <MenuItem key={setting} onClick={handleCloseUserMenu}>
                                            <Typography sx={{ textAlign: 'center' }}>{setting}</Typography>
                                        </MenuItem>
                                    ))}
                                </Menu>
                            </Box>
                        </Toolbar>
                    </Container>
                </AppBar>
                <motion.h4
                    initial={{ opacity: 0, fontSize: "20px" }}
                    animate={{ opacity: 1, fontSize: "50px" }}
                    transition={{ delay: 0.1, duration: 0.5 }}
                    className=' ms-5  text-center ' id='text'>Every journey begins <br /> with a single step…<br /> and the best stories start here.</motion.h4>
                <div className='text-center mt-3'>
                    <Link to={'/second'}><Button variant="contained" id='explore' >Lets Explore</Button></Link>
                </div>
            </div>

            {/* section2 */}
            <div className='d-flex justify-content-around'>
                <Stack direction="row" spacing={8}>
                    <div className='mt-5 mb-5'>
                        <Card sx={{ maxWidth: 260 }}>
                            <CardActionArea>
                                <CardMedia
                                    component="div"
                                    sx={{
                                        textAlign: "center",
                                        height: 250,
                                        width: 200, // smaller than card for padding space
                                        backgroundColor: "#748484",
                                        borderRadius: 5,
                                        margin: "8px auto" // top margin + horizontal center
                                    }}
                                />
                                <CardContent>
                                    <Typography gutterBottom variant="h5" component="div">
                                        Location-1
                                    </Typography>
                                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                                        A historic city known for its ancient temples, traditional tea houses, and cherry blossom gardens.
                                    </Typography>
                                </CardContent>
                            </CardActionArea>
                            <CardActions>
                                <Button size="small" color="primary">
                                    View
                                </Button>
                            </CardActions>
                        </Card>
                    </div>
    
                    <div className='mt-5'>
                        <Card sx={{ maxWidth: 260 }}>
                            <CardActionArea>
                                <CardMedia
                                    component="div"
                                    sx={{
                                        textAlign: "center",
                                        height: 250,
                                        width: 200, // smaller than card for padding space
                                        backgroundColor: "#748484",
                                        borderRadius: 5,
                                        margin: "8px auto" // top margin + horizontal center
                                    }}
                                />
                                <CardContent>
                                    <Typography gutterBottom variant="h5" component="div">
                                        Location-2
                                    </Typography>
                                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                                        A historic city known for its ancient temples, traditional tea houses, and cherry blossom gardens.
                                    </Typography>
                                </CardContent>
                            </CardActionArea>
                            <CardActions>
                                <Button size="small" color="primary">
                                    View
                                </Button>
                            </CardActions>
                        </Card>
                    </div>
    
                    <div className=' mt-5'>
                        <Card sx={{ maxWidth: 260 }}>
                            <CardActionArea>
                                <CardMedia
                                    component="div"
                                    sx={{
                                        textAlign: "center",
                                        height: 250,
                                        width: 200, // smaller than card for padding space
                                        backgroundColor: "#748484",
                                        borderRadius: 5,
                                        margin: "8px auto" // top margin + horizontal center
                                    }}
                                />
                                <CardContent>
                                    <Typography gutterBottom variant="h5" component="div">
                                        Location-3
                                    </Typography>
                                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                                        A historic city known for its ancient temples, traditional tea houses, and cherry blossom gardens.
                                    </Typography>
                                </CardContent>
                            </CardActionArea>
                            <CardActions>
                                <Button size="small" color="primary">
                                    View
                                </Button>
                            </CardActions>
                        </Card>
                    </div>
    
                    <div className='mt-5'>
                        <Card sx={{ maxWidth: 260 }}>
                            <CardActionArea>
                                <CardMedia
                                    component="div"
                                    sx={{
                                        textAlign: "center",
                                        height: 250,
                                        width: 200, // smaller than card for padding space
                                        backgroundColor: "#748484",
                                        borderRadius: 5,
                                        margin: "8px auto" // top margin + horizontal center
                                    }}
                                />
                                <CardContent>
                                    <Typography gutterBottom variant="h5" component="div">
                                        Location-4
                                    </Typography>
                                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                                        A historic city known for its ancient temples, traditional tea houses, and cherry blossom gardens.
                                    </Typography>
                                </CardContent>
                            </CardActionArea>
                            <CardActions>
                                <Button size="small" color="primary">
                                    View
                                </Button>
                            </CardActions>
                        </Card>
                    </div>
    
                    <div className=' mt-5'>
                        <Card sx={{ maxWidth: 260 }}>
                            <CardActionArea>
                                <CardMedia
                                    component="div"
                                    sx={{
                                        textAlign: "center",
                                        height: 250,
                                        width: 200, // smaller than card for padding space
                                        backgroundColor: "#748484",
                                        borderRadius: 5,
                                        margin: "8px auto" // top margin + horizontal center
                                    }}
                                />
                                <CardContent>
                                    <Typography gutterBottom variant="h5" component="div">
                                        Location-5
                                    </Typography>
                                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                                        A historic city known for its ancient temples, traditional tea houses, and cherry blossom gardens.
                                    </Typography>
                                </CardContent>
                            </CardActionArea>
                            <CardActions>
                                <Button size="small" color="primary">
                                    View
                                </Button>
                            </CardActions>
                        </Card>
                    </div>
                </Stack>
            </div>

        </div>
    )
}


export default Landing

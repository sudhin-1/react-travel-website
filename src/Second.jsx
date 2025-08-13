import React from 'react'
import { Link } from 'react-router-dom';
import './Second.css'
import { motion } from "motion/react"
import { duration } from '@mui/material/styles';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import { styled } from '@mui/material/styles';
import { IoLeafOutline } from "react-icons/io5";
import Box from '@mui/material/Box';
import { TbBuildingBank } from "react-icons/tb";
import { FaRedhat } from "react-icons/fa";



const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: '#fff',
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: 'center',
  color: (theme.vars ?? theme).palette.text.secondary,
  ...theme.applyStyles('dark', {
    backgroundColor: '#1A2027',
  }),
}));
function Second() {
  return (
    <div>
      <div className='row'>
        <div className="col-6 ">
          <motion.h2 className='' id='p-1' initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2, duration: 1 }}>Sleep Under Stars, Wake with Adventure.</motion.h2>
          <motion.h5 initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2, duration: 1 }} id='p-2'>Experience the thrill of outdoor camping with <br /> all the comforts you need. From guided trails <br /> and campfire setups to cozy tents and nature <br /> activities, we make every night under the stars <br /> unforgettable.</motion.h5>
        </div>

        <div className="col-6">
          <div className='d-flex justify-content-center m-3 mt-5'>
            <img className='rounded-pill' src="https://i.pinimg.com/736x/21/d9/a0/21d9a0c31d8a09cdf3843dcdef1f4136.jpg" alt="" height={"500px"} />
          </div>
        </div>
      </div>
      {/* sec-2 */}
      <div className=" mt-5 " style={{ backgroundColor: "#2c3d2c", height: "600px" }}>
        <h3 className='title text-white text-center'>Discover the magic of our resorts</h3>
        <div className='d-flex justify-content-evenly '>
          <div className='res' id='class1'></div>
          <div className='res' id='class2'></div>
          <div className='res' id='class3'></div>
        </div>
      </div>

      <div className='row mb-5 container-fluid'>
        <div className="col-6 g-4 mt-5" >
          <h4 id='para'>Our platform offers professionally guided outdoor experiences <br /> designed to ensure safety and enjoyment. We provide fully equipped camping <br /> setups ,including tents and campfire arrangements.Every element of our service is designed to deliver a memorable and immersive experience under the stars.</h4>
        </div>
        <div className="col-6 mt-5 ">
          <h6>Our accommodations include cozy singles, elegant doubles, and spacious suites with modern amenities. Guests can enjoy heated, infinity, and family-friendly pools, all designed for comfort and a memorable stay.
          </h6>
          <Link
            component="button"
            variant="body2"
            onClick={() => {
              console.info("I'm a button.");
            }}
          >
            View more
          </Link>
        </div>


      </div>
      <hr style={{ marginTop: "50px", width: "100%" }} />
      {/* stack-icons */}
      <div className='d-flex justify-content-evenly mt-5 m-5'>
        <Stack direction="row" spacing={20}>
          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center'}}><IoLeafOutline style={{ fontSize: 40 }}/><h6 style={{ paddingTop: 20}}>Provides all essential tools and setups for a seamless outdoor experience.</h6></Box>
          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center'}}><TbBuildingBank style={{ fontSize: 40 }}/><h6 style={{ paddingTop: 20}}>Built on a scalable and robust architecture for efficiency.</h6>
          </Box>
          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center'}}><FaRedhat style={{ fontSize: 40}}/><h6 style={{ paddingTop: 20}}>Reliable services ensuring safety and comfort.</h6></Box>
        </Stack>
      </div>
    </div>
  )
}

export default Second

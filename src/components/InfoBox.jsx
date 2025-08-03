import React from 'react'
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import SunnyIcon from '@mui/icons-material/Sunny';

const InfoBox = (props) => {
 
     const RAIN_URL = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXz0anPets6-5UwKC3fVUE2DtITy4T_0YGdlSWBakKzfqbRHJuKlTnbY8&s";
     const SUNNY_URL = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRVeUu18rwgeUWW2gMgqe4n9c4RppdlF7QEOI7-E7J0jXE0AhnN_8z77rQ&s"
     const WINTER_URL = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1al5aV3hVAfh964C759TRpuqaQ1a0LcBtw4ZWJJPpeVHek_fsZVN77Fs&s";


    const info  = props.info;
  return (
    <div className="InfoBox">
      <div className='cardContainer'>
          <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        sx={{ height: 140 }}
        image={
           info.humidity > 80 ? RAIN_URL : info.temp > 15 ? SUNNY_URL : WINTER_URL 
          }
         title="Weather image"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {info.city} {info.humidity > 80 ? <ThunderstormIcon/> : info.temp > 15 ? <SunnyIcon/> : <AcUnitIcon/> }
        </Typography>
        <Typography variant="body2" color = "text.secondary" component={"span"}>
          <p>Temprature = {info.temp}&deg;C</p>
          <p>Humidity = {info.humidity}</p>
          <p>Min Temp = {info.temp}&deg;C</p>
          <p>Max Temp = {info.temp}&deg;C</p>
         <p>The weather can be described as {info.weather} and feels like {info.temp}°C</p>
        </Typography>
      </CardContent>
    </Card>
      </div>
    
    </div>
  )
}

export default InfoBox

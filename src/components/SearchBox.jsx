import React, { useState } from 'react'
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import './SearchBox.css';

const SearchBox = ({updateInfo}) => {

  const [city,setCity] = useState("") ;
  const [error , setError] = useState(false) ;

  const API_URL = "http://api.openweathermap.org/data/2.5/weather";
  const API_KEY = "f710a5c541bfbe51458e673eadd0afae"

  const getWeatherInfo = async () => {

 try{
   const response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
  const jsonResponse = await response.json() ;
  
  const result = {
   city : city ,
   temp : jsonResponse.main.temp ,
   tempMin : jsonResponse.main.temp_min ,
   tempMax : jsonResponse.main.temp_max ,
   humidity : jsonResponse.main.humidity ,
   feelsLike : jsonResponse.main.feels_like ,
   weather : jsonResponse.weather[0].description,
     }
     console.log(result) ;
     return result ; 
  } catch(err){
    throw err ; 
  }
   
 }
  

  const handleChange = (evt) => {
    setCity(evt.target.value) ;
  }

  const handleSubmit = async (evt) => {
    try{
      evt.preventDefault() ;
    console.log(city) ;
    setCity("") ;
    const newInfo = await getWeatherInfo() ;
    updateInfo(newInfo) ;
    } catch (err) {
       setError(true)
    }
  }

  return (
    <div>
      <h3>Search for the weather</h3>
      <form onSubmit={handleSubmit}>
         <TextField id="city" label="City name" variant="outlined" required value={city} onChange={handleChange}/>
           <br />
           <br />
         <Button variant="contained" type='submit' style={{marginBottom : 5}}>Search</Button>
         {error && <p style={{color : "red"}}>No such place Exist</p>}
         <br />
         <br />
      </form>
    </div>
  )
}

export default SearchBox

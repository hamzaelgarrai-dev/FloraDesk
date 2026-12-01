import {WEATHER_API_KEY} from "../../config.js"

export const getWeatherData = async (city = "safi") =>{

    const params = new URLSearchParams({
        place_id : city ,
        sections : "current,hourly,alerts",
        language : "en",
        units : "metric",
        key : WEATHER_API_KEY
    });

    const response = await fetch(`https://www.meteosource.com/api/v1/free/point?${params}`);

    if(!response.ok){
         throw new Error("Error while Fetching Weather");
        }
        
        return await response.json();

}


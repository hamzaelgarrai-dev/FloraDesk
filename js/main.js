import { getPlantsData , createPlant} from "./api/plantsApi.js";
import {  showPlants, showPlantsError, showStats, showStockAlert, showWeather, showWeatherError } from "./ui/ui.js";
import { state } from "./state.js";
import { getWeatherData } from "./api/weatherApi.js";



const refrech = ()=>{
    showStats(state.plants);
    showStockAlert(state.plants);
    showPlants(state.plants);

}

const main = async()=>{
    
    try {
        
        state.plants = await getPlantsData();
        refrech()
    } catch (error) {
        console.error(error)
        showPlantsError(error.message);
    }

    try {

        state.weather = await getWeatherData();
        showWeather(state.weather)
        
    } catch (error) {
        console.log(error)
        showWeatherError(error.message)
    }

}
main();
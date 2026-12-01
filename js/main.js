import { getPlantsData } from "./api/plantsApi.js";
import {  showPlants, showPlantsError, showStats, showStockAlert, showWeather, showWeatherError } from "./ui/ui.js";
import { state } from "./state.js";
import { getWeatherData } from "./api/weatherApi.js";

const main = async()=>{
    
    try {
        
        state.plants = await getPlantsData();
        showStats(state.plants)
        showStockAlert(state.plants)
        showPlants(state.plants)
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
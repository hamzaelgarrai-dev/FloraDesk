import { getPlantsData , createPlant} from "./api/plantsApi.js";
import {  showPlants, showPlantsError, showStats, showStockAlert, showWeather, showWeatherError, showFormError, hideFormError } from "./ui/ui.js";
import { state } from "./state.js";
import { getWeatherData } from "./api/weatherApi.js";
import { validatePlant , plantNameExists } from "./utils/validation.js";

const dialog = document.querySelector("#plant-dialog");
const form = document.querySelector("#plant-form");


// opening dialog event
document.querySelectorAll("[data-open-form]").forEach((button) => {
  button.addEventListener("click", () => {
    dialog.showModal();
  });
});

// closing dialog event
document.querySelector("#plant-cancel").addEventListener("click", () => dialog.close());


//creation form event
form.addEventListener("submit" , async (e)=>{
    e.preventDefault();



    
})


// refresh function helper
const refresh = ()=>{
    showStats(state.plants);
    showStockAlert(state.plants);
    showPlants(state.plants);

}

const main = async()=>{
    
    try {
        
        state.plants = await getPlantsData();
        refresh()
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
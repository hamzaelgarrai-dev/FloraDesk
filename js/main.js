import { getPlantsData , createPlant, deletePlant, updatePlant, filterPlants} from "./api/plantsApi.js";
import {  showPlants, showPlantsError, showStats, showStockAlert, showWeather, showWeatherError, showFormError, hideFormError , showFieldErrors , clearFieldErrors, clearFieldError, fillPlantForm, setFormMode, hideWeatherError, hidePlantsError, fillCategoryOptions, showCity} from "./ui/ui.js";
import { state } from "./state.js";
import { findPlace, getWeatherData } from "./api/weatherApi.js";
import { validatePlant , plantNameExists  } from "./utils/validation.js";
import { saveCity , getSavedCity} from "./utils/storage.js";


saveCity

const cityForm = document.querySelector("#city-form");
const cityInput = document.querySelector("#city-input");
const citySubmit = document.querySelector("#city-submit");


const loadWeather = async (placeId , name)=>{
  try {

    const weather = await getWeatherData(placeId);

    state.weather = weather;
    state.city = placeId;
    state.cityName = name;
    hideWeatherError();
    showCity(name);
    showWeather(weather);
    saveCity(placeId , name);
    
  } catch (error) {
    console.error(error);
    showWeatherError(error.message);
  }
}



cityForm.addEventListener("submit" , async (e)=>{
  e.preventDefault();
  const text = cityInput.value.trim();
  if(!text){
    return
  }

  citySubmit.disabled = true;
  citySubmit.textContent = "searching ...";
  try {


    const place = await findPlace(text);
    await loadWeather(place.place_id ,`${place.name}, ${place.country}` )
    cityInput.value = "";
    
  } catch (error) {
    console.error(error);
    showWeatherError(error.message);
  }finally {
    citySubmit.disabled = false;
    citySubmit.textContent = "Search";
  }
})


const dialog = document.querySelector("#plant-dialog");
const form = document.querySelector("#plant-form");
const plantsContainer = document.querySelector("#plants")



// opening dialog event
document.querySelectorAll("[data-open-form]").forEach((button) => {
  button.addEventListener("click", () => {
    hideFormError();
    clearFieldErrors();
    dialog.showModal();
  });
});

// closing dialog event
document.querySelector("#plant-cancel").addEventListener("click", () => dialog.close());

dialog.addEventListener("close", () => {
  form.reset();
  clearFieldErrors();
  hideFormError();
  state.editingId = null;
  setFormMode("add");
});

// clear a field's error as soon as the user edits that field
form.addEventListener("input", (e) => clearFieldError(e.target.name));




//creating and editing form event
form.addEventListener("submit" , async (e)=>{
    e.preventDefault();

  const data = Object.fromEntries(
    [...new FormData(form)].map(([key, value]) => [key, value.trim()])
  ); 

  clearFieldErrors()
  hideFormError();

  const errors = validatePlant(data);

  if (!errors.name && plantNameExists(data.name, state.plants, state.editingId)) {
    errors.name = `"${data.name}" already exists.`;
  }

  if (Object.keys(errors).length > 0) {
    showFieldErrors(errors); 
    return;
  }

  data.quantity = Number(data.quantity);
  data.price = Number(data.price);

  try {
    if (state.editingId) {

      const updated = await updatePlant(state.editingId, data);
      state.plants = state.plants.map((p) => (p.id === updated.id ? updated : p));
    } else {

      const created = await createPlant(data);
      state.plants.push(created);
    }

    refresh();
    form.reset();
    dialog.close();
  } catch (error) {
    console.error(error);
    showFormError(error.message);
  }


})

// edit and delete handling

plantsContainer.addEventListener("click", async (e) => {
  const button = e.target.closest("button[data-action]");
  if (!button) return;

  const id = button.dataset.id;
  const plant = state.plants.find((p) => p.id === id);

  if (button.dataset.action === "edit") {
    console.log("Edit plant", id);    
    
    hideFormError();
    clearFieldErrors();
    state.editingId = id;
    fillPlantForm(plant);
    setFormMode("edit");
    dialog.showModal();
  }

  if (button.dataset.action === "delete") {
    console.log("Delete plant", id);   

    if(!confirm(`Delete ${plant.name} ?`)){
        return;
    }

    try {
        await deletePlant(id);
        state.plants = state.plants.filter((plant)=>plant.id !== id);
        refresh();
    } catch (error) {
        console.error(error)
        show
    }
  }
});

// handling search and filtring 
const searchInput = document.querySelector("#searchInput");
const categorySelect = document.querySelector("#categorySelect");
const sortSelect = document.querySelector("#sortSelect");

// charge the plants that match the filter
const applyFilters = async () => {
  try {
    const [sortBy, order] = state.sortBy.split("-"); 
    const plants = await filterPlants(state.search, state.category, sortBy, order);
    showPlants(plants);   
  } catch (error) {
    console.error(error);
    showPlantsError(error.message);
  }
};

let timer;
searchInput.addEventListener("input", () => {
  clearTimeout(timer);
  timer = setTimeout(() => {
    state.search = searchInput.value.trim();
    applyFilters();
  }, 300);
});

categorySelect.addEventListener("change", () => {
  state.category = categorySelect.value;
  applyFilters();
});

sortSelect.addEventListener("change", () => {
  state.sortBy = sortSelect.value;
  applyFilters();
});


// refresh function helper
const refresh = ()=>{
    if (state.category !== "All" && !state.plants.some((p) => p.category === state.category)) {
    state.category = "All";
  }

    fillCategoryOptions(state.plants, state.category);
    hidePlantsError();
    showStats(state.plants);
    showStockAlert(state.plants);
    applyFilters()
}



// const onlyCPlants = ()=>{

//   const plantC = state.plants.filter((p)=>p.name.startsWith("C")).map((p)=>p.name);

//   return plantC

// }

// const fn1 = ()=>{

//   const plants = state.plants.filter((p)=> p.price > 20 && p.quantity > 0 )

//   return plants
// }


// const fn2 = () =>{

//   let result = {}

//   for(let p of state.plants ){

//     if(p.category in result){
//       result[p.category]++;
//     }else{
//       result[p.category] = 1
//     }

    
//   }

//   return result

// }
// const fn3 = () =>{

//   let result = {}

//   for(let p of state.plants ){

//     if(result[p.category])
//       result[p.category].push(p);
//     else
//       result[p.category] = [p]
    

    
//   }

//   return result

// }

// const compteByCat = () =>{



// }




const main = async()=>{
    
    try {
        
        state.plants = await getPlantsData();
        console.log(state.plants);

      //  console.log(onlyCPlants());
      // console.table(fn1());
      // console.log(fn2())
      // console.log(fn3())
        
        refresh()
    } catch (error) {
        console.error(error)
        showPlantsError(error.message);
    }

    const saved = getSavedCity();
    if (saved) {
      state.city = saved.placeId;
      state.cityName = saved.name;
    }
    await loadWeather(state.city, state.cityName);

}
main();
import { getPlantsData , createPlant, deletePlant, updatePlant} from "./api/plantsApi.js";
import {  showPlants, showPlantsError, showStats, showStockAlert, showWeather, showWeatherError, showFormError, hideFormError , showFieldErrors , clearFieldErrors, clearFieldError, fillPlantForm, setFormMode, hideWeatherError, hidePlantsError} from "./ui/ui.js";
import { state } from "./state.js";
import { getWeatherData } from "./api/weatherApi.js";
import { validatePlant , plantNameExists } from "./utils/validation.js";


const dialog = document.querySelector("#plant-dialog");
const form = document.querySelector("#plant-form");
const plantsContainer = document.querySelector("#plants")

// refresh function helper
const refresh = ()=>{
    hidePlantsError();
    showStats(state.plants);
    showStockAlert(state.plants);
    showPlants(state.plants);

}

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
        hideWeatherError();
        showWeather(state.weather)
        
    } catch (error) {
        console.log(error)
        showWeatherError(error.message)
    }

}
main();
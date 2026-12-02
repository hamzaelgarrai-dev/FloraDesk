const LOW_STOCK = 5;

//STATS

export const showStats =(plants)=>{

    const totalRefrence = new Set(plants.map(plant =>plant.category)).size

    const totalUnits = plants.reduce((sum , plant)=> sum + plant.quantity, 0)
    const incomeValue = plants.reduce((sum , plant) => sum + plant.quantity * plant.price , 0)


    document.querySelector("#plantReference").textContent = totalRefrence;
    document.querySelector("#totalUnits").textContent = totalUnits.toLocaleString();
    document.querySelector("#incomeValue").textContent = `${incomeValue.toLocaleString()} DH`;

}



//RENDRING PLANTS
export const showPlants =(plants)=>{
    
    const plantsContainer = document.querySelector("#plants");

    if(plants.length == 0){
        plantsContainer.innerHTML = "<p>No Plants Data</p>"
        return;
    }

    // plants.forEach(plant => {
        
    // });
    plantsContainer.innerHTML = plants.map((plant) =>{
        const low = plant.quantity <= LOW_STOCK;

        return `<article
              class="grid gap-3 rounded-2xl border border-line bg-bg p-2"
            >
              <img
                src="${plant.image}"
                alt="${plant.name}"
                class="block aspect-[2.1] w-full rounded-lg object-cover"
              />
              <div class="grid gap-1 px-2">
                <div
                  class="flex items-center justify-between text-[15px] font-medium"
                >
                  ${plant.name}<svg class="i text-tx3">
                    <use href="#heart" />
                  </svg>
                </div>
                <div class="text-[13px] text-tx3">Indoor plant</div>
                <div
                  class="mt-2 flex items-center justify-between font-medium text-bad"
                >
                <span class="flex items-center gap-2 text-sm ${low ? "font-medium text-[#e0805e]" : "text-[#aaa398]"}">
                    <span class="size-2 rounded-full ${low ? "bg-[#e0805e]" : "bg-[#8a847a]"}"></span>
                    ${plant.quantity} units${low ? ", critical" : ""}
                    </span><b
                    class="bg-tag py-0.5 pl-4 pr-2 font-medium text-tx [clip-path:polygon(8px_0,100%_0,100%_100%,8px_100%,0_50%)]"
                    >${plant.price}DH</b
                  >
                </div>
              </div>
              <div class="grid grid-rows-2 gap-2">
                <button type="button" data-action="edit" data-id="${plant.id}" class="ghost">
                    Edit
                </button>
                <button type="button" data-action="delete" data-id="${plant.id}" class="ghost">
                    Delete
                </button>
            </div>
            </article>`;
    }).join("")


    
}

// showing stock alert panel

export const showStockAlert =(plants)=>{

    const lowPlants = plants.filter(plant=>plant.quantity <= LOW_STOCK).sort((a,b)=> a.quantity - b.quantity);

    const text = document.querySelector("#alert-text");
    const list = document.querySelector("#alert-list");

    if(lowPlants.length === 0){
        text.textContent = "All plants are well stocked"
        list.innerHTML = ""
        return;
    }

    text.textContent = `${lowPlants.length} plant${lowPlants.length > 1 ? "s are" : " is"} running low`;


     list.innerHTML = lowPlants
    .map((plant) => `
      <div class="grid grid-cols-[48px_1fr] items-center gap-3">
        <img src="${plant.image}" alt="${plant.name}" class="size-12 rounded-lg object-cover" />
        <div>
          <b class="block font-medium">${plant.name}</b>
          <small class="text-[13px] text-tx2">
            ${plant.quantity === 0 ? "Out of stock" : `${plant.quantity} units remaining`}
          </small>
        </div>
      </div>`
    )
    .join("");
}


// showing weather stats 

export const showWeather =(data)=>{

    const current = data.current;

    document.querySelector("#weather-temp").textContent = `${Math.round(current.temperature)}°C`;
    document.querySelector("#weather-summary").textContent = current.summary;
    document.querySelector("#weather-wind").textContent = `${current.wind.speed} km/h wind`;
    document.querySelector("#weather-rain").textContent = `${current.precipitation.total} mm rain`;

    document.querySelector("#weather-note").textContent =
    current.precipitation.total === 0
      ? "Good conditions for watering"
      : "Rain now, you can skip watering";

}


// showing plants error

export const showPlantsError =(message)=>{

    const plantErrorMessage = document.querySelector("#plant-error-message");
    plantErrorMessage.textContent = message;
    plantErrorMessage.classList.remove("hidden")

}

// showing weather error

export const showWeatherError = (message)=>{
    const weatherErrorMessage = document.querySelector("#weather-error-message")
    weatherErrorMessage.textContent = message;
    weatherErrorMessage.classList.remove("hidden");

}

// showing form error

export const showFormError = (message) => {
  const box = document.querySelector("#form-error");
  box.textContent = message;
  box.classList.remove("hidden");
};

export const hideFormError = () => {
  document.querySelector("#form-error").classList.add("hidden");
};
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
                    >${plant.price}</b
                  >
                </div>
              </div>
              <button class="ghost">
                View details <svg class="i"><use href="#arr" /></svg>
              </button>
            </article>`;
    }).join("")


    



}

// showing error

export const showError =(message)=>{

    const messageSlot = document.querySelector("#error-message");
    messageSlot.textContent = message;
    messageSlot.classList.remove("hidden")

}
import { getPlantsData } from "./api/plantsApi.js";
import { showError, showPlants, showStats, showStockAlert } from "./ui/ui.js";
import { state } from "./state.js";

const main = async()=>{
    
    try {
        
        state.palnts = await getPlantsData();
        showStats(state.palnts)
        showStockAlert(state.palnts)
        showPlants(state.palnts)
    } catch (error) {
        console.error(error)
        showError(error.message);
    }

}
main();
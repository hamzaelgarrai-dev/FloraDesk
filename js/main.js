import { getPlantsData } from "./api/plantsApi.js";
import { showPlants } from "./ui/ui.js";

const tempData = await getPlantsData()
console.log(tempData);

const main = async()=>{

    showPlants(tempData)

}
main();
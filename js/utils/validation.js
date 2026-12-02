// ---------- Regex rules ----------

const RULES = {

  name: /^\p{L}[\p{L}\s'’-]{1,49}$/u,              
  scientificName: /^[A-Z][a-z]+( [a-z-]+){1,3}$/,  
  label: /^\p{L}[\p{L}\s'’-]{1,29}$/u,             
  quantity: /^\d{1,5}$/,                           
  price: /^\d{1,6}(\.\d{1,2})?$/,                 
  image: /^https?:\/\/\S+\.\S+$/i,  

};

export const validatePlant = (data) => {
  const errors = {};

  
  const check = (field, isValid, message) => {
    if (errors[field]) return;
    if (!data[field]) errors[field] = "This field is required";
    else if (!isValid) errors[field] = message;
  };

  check("name", RULES.name.test(data.name), "Use letters only (2 to 50 characters)");
  check("scientificName", RULES.scientificName.test(data.scientificName), 'Like "Mentha spicata": capital first letter, then lowercase');
  check("category", RULES.label.test(data.category), "Use letters only (2 to 30 characters)");
  check("exposition", RULES.label.test(data.exposition), "Use letters only (2 to 30 characters)");
  check("watering", RULES.label.test(data.watering), "Use letters only (2 to 30 characters)");
  check("quantity", RULES.quantity.test(data.quantity), "Use a whole number, 0 or more");
  check("price", RULES.price.test(data.price) && Number(data.price) > 0, "Use a number above 0, like 15 or 15.5");
  check("image", RULES.image.test(data.image), "Use a link starting with http:// or https://");

  return errors;
};

export const normalize = (text) =>text.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "") .replace(/\s+/g, " ");

export const plantNameExists = (name, plants, ignoreId = null) => plants.some((p) => p.id !== ignoreId && normalize(p.name) === normalize(name));
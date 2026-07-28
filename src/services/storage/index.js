import { STORAGE_PROVIDER }
    from "../../config/storage.js";

import localStorage
    from "./localStorage.service.js";

import supabaseStorage
    from "./supabaseStorage.service.js";



let storage;

switch (STORAGE_PROVIDER) {

    case "supabase":

        storage =
            supabaseStorage;

        break;

    case "local":

    default:

        storage =
            localStorage;

}


export default storage;
import axios from 'axios'
import { catchError, url } from './url';

export const testApi = async ()=>{
    console.log("here?");
   return await axios
    .get(`${url}/`)
    .then((res) => res)
    .catch((err) => catchError(err));
}
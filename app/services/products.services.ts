import { axiosClient } from "./axiosClient";
 
const getAllProducts = ()=> axiosClient.get('products')
 
export default{
    getAllProducts
}
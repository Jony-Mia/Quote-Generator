import axios from "axios";

let API=axios.create({
    baseURL: "https://dummyjson.com"
});

export const getQuote = () => API.get(`/quotes`);
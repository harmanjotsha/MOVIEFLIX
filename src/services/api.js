import axios from "axios";

const API = axios.create({
  baseURL: "https://backendapi-cwp7.onrender.com/api",
});

export default API;

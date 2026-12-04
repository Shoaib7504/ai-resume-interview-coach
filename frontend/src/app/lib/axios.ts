import axios from "axios"
 const api=axios.create({
    baseURL:process.env.SERVER_URL || "http://localhost:5000",
    withCredentials:true // axios version of fetch's credentials: "include" — sends the jwt cookie


 })
export default api;
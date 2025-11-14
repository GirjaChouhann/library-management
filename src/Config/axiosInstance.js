import axios from "axios"
const baseUrl="http://localhost:7000"

export const api = axios.create({
    baseURL:baseUrl
})
  
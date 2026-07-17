import axios from "axios";


const BASE_BACKEND_URL =import.meta.env.VITE_API_BASE_URL || "http://localhost:8080";
 
export const API = axios.create({
  baseURL: {BASE_BACKEND_URL}/users
});
{BASE_BACKEND_URL}
 export const TODO_API = axios.create({
  baseURL: {BASE_BACKEND_URL}/todos
});

export const AUTH_API = axios.create({
  baseURL: {BASE_BACKEND_URL}/auth
});

export const createTodo = (userId, todo) => {
  console.log("POST URL:", `/user/${userId}`);
  return TODO_API.post(`/user/${userId}`, todo);
};
 
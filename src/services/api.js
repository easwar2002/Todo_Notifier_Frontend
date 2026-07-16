import axios from "axios";

 export const API = axios.create({
  baseURL: "http://localhost:8080/users"
});

 export const TODO_API = axios.create({
  baseURL: "http://localhost:8080/todos"
});

export const AUTH_API = axios.create({
  baseURL: "http://localhost:8080/auth"
});

export const createTodo = (userId, todo) => {
  console.log("POST URL:", `/user/${userId}`);
  return TODO_API.post(`/user/${userId}`, todo);
};
 
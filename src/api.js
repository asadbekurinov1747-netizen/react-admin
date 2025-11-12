import axios from "axios";

const client = axios.create({
  baseURL: "https://688b48e92a52cabb9f51071f.mockapi.io/3eok2pok3r",
  headers: { "Content-Type": "application/json" },
});

export const getLightCars = () => client.get("/mashinalar");
export const getLightCar = (id) => client.get(`/mashinalar/${id}`);
export const addLightCar = (data) => client.post("/mashinalar", data);
export const updateLightCar = (id, data) => client.put(`/mashinalar/${id}`, data);
export const deleteLightCar = (id) => client.delete(`/mashinalar/${id}`);


export const getTrucks = () => client.get("/title");
export const getTruck = (id) => client.get(`/title/${id}`);
export const addTruck = (data) => client.post("/title", data);
export const updateTruck = (id, data) => client.put(`/title/${id}`, data);
export const deleteTruck = (id) => client.delete(`/title/${id}`);

export default client;

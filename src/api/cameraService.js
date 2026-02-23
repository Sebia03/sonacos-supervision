import axios from "axios";

// Instance axios propre
const API = axios.create({
  baseURL: "http://127.0.0.1:5000",
  timeout: 10000, // évite les requêtes bloquées
});

// 👉 récupérer toutes les caméras
export const getDevices = async () => {
  try {
    const response = await API.get("/devices");
    return response.data;
  } catch (error) {
    console.error("Erreur récupération caméras :", error);
    throw error;
  }
};
export const getKitToken = async (deviceId) => {
  const res = await API.post("/kit-token", {
    deviceId
  });

  return res.data;
};


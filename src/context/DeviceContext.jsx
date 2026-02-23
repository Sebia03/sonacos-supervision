import { createContext, useContext, useEffect, useState } from "react";
import { getDevices } from "../api/cameraService";

const DeviceContext = createContext();

export const useDevices = () => useContext(DeviceContext);

export const DeviceProvider = ({ children }) => {

  const [devices, setDevices] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchDevices = async () => {
    try {
      const data = await getDevices();
      setDevices(data);
    } catch (err) {
      console.error("Erreur devices:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {

    fetchDevices();

    // 🔥 AUTO REFRESH toutes les 15 sec
    const interval = setInterval(fetchDevices, 15000);

    return () => clearInterval(interval);

  }, []);

  return (
    <DeviceContext.Provider
      value={{
        devices,
        loading,
        refreshDevices: fetchDevices
      }}
    >
      {children}
    </DeviceContext.Provider>
  );
};

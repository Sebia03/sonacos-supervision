import { useDevices } from "../context/DeviceContext";
import { useState } from "react";
import CameraFeedCard from "../components/cameras/CameraFeedCard";
import StatCard from "../components/ui/StatCard";

function Dashboard() {

  const { devices, loading } = useDevices();
  const [filter, setFilter] = useState("all");

  const filteredDevices = devices.filter(device => {
  if (filter === "all") return true;
  return device.status === filter;
  });



  //  Calcul des stats
  const total = devices.length;
  const online = devices.filter(d => d.status === "online").length;
  const offline = devices.filter(d => d.status === "offline").length;
  const sleep = devices.filter(d => d.status === "sleep").length;

  // Loading state PRO
  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className="text-slate-400 text-lg animate-pulse">
          Chargement du centre de supervision...
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-10">

      {/* HEADER */}
      <div>
        <h1 className="text-3xl font-bold mb-2">
          Centre de Supervision
        </h1>

        <p className="text-slate-400">
          Surveillance intelligente des sites SONACOS
        </p>
      </div>


      {/* STAT CARDS */}
      <div className="
        grid
        grid-cols-1
        sm:grid-cols-2
        xl:grid-cols-4
        gap-6
      ">
        <StatCard
          title="Total caméras"
          value={total}
          color="text-white"
        />

        <StatCard
          title="En ligne"
          value={online}
          color="text-green-400"
        />

        <StatCard
          title="Hors ligne"
          value={offline}
          color="text-red-400"
        />

        <StatCard
          title="En veille"
          value={sleep}
          color="text-orange-400"
        />
      </div>
{/* FILTER BAR */}
<div className="flex gap-3 flex-wrap">

  {["all", "online", "offline", "sleep"].map(status => (

    <button
      key={status}
      onClick={() => setFilter(status)}
      className={`
        px-4 py-2
        rounded-lg
        text-sm
        transition
        capitalize
        ${
          filter === status
            ? "bg-indigo-600 text-white"
            : "bg-slate-800 hover:bg-slate-700"
        }
      `}
    >
      {status}
    </button>

  ))}

</div>


      {/* CAMERA GRID */}
      <div className="
        grid
        grid-cols-1
        sm:grid-cols-2
        gap-6
      ">
        {filteredDevices.map(device => (
          <CameraFeedCard
            key={device.deviceId}
            device={device}
          />
        ))}
      </div>

    </div>
  );
}

export default Dashboard;

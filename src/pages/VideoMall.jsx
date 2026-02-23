import { useDevices } from "../context/DeviceContext";
import CameraFeedCard from "../components/cameras/CameraFeedCard";
import { useRef } from "react";

function VideoWall() {

  const { devices, loading } = useDevices();
  const wallRef = useRef(null);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      wallRef.current.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className="text-slate-400 text-xl animate-pulse">
          Initialisation du mur vidéo...
        </p>
      </div>
    );
  }

  return (
    <div
      ref={wallRef}
      className="
        h-full
        flex
        flex-col
        gap-6
        bg-slate-950
      "
    >

      {/* HEADER */}
      <div className="
        flex
        justify-between
        items-center
        px-2
      ">
        <h1 className="text-2xl font-bold">
          Mur Vidéo
        </h1>

        <div className="flex items-center gap-4">

          <p className="text-slate-400">
            {devices.length} caméras
          </p>

          <button
            onClick={toggleFullscreen}
            className="
              bg-slate-800
              hover:bg-slate-700
              px-4
              py-2
              rounded-lg
              text-sm
              transition
            "
          >
            ⛶ Plein écran
          </button>

        </div>
      </div>

      {/* GRID */}
      <div className="
        grid
        grid-cols-1
        lg:grid-cols-2
        gap-8
      ">

        {devices.map(device => (
          <CameraFeedCard
            key={device.deviceId}
            device={device}
            compact
          />
        ))}
      </div>

    </div>
  );
}

export default VideoWall;

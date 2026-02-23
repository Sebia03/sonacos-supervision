import { useRef, useState } from "react";

function CameraFeedCard({ device }) {

  const isOnline = device.status === "online";
  const iframeRef = useRef(null);
  const [muted, setMuted] = useState(false);

  const toggleSound = (e) => {
    e.stopPropagation();

    if (!iframeRef.current) return;

    iframeRef.current.contentWindow.postMessage(
      muted ? "UNMUTE" : "MUTE",
      "*"
    );

    setMuted(!muted);
  };

  return (
    <div className="
      bg-slate-900
      rounded-2xl
      overflow-hidden
      border border-slate-800
      hover:border-indigo-500
      transition
    ">

      <div className="relative w-full aspect-video bg-black">

        {isOnline ? (
          <iframe
            ref={iframeRef}
            src={`/imou-player.html?deviceId=${device.deviceId}`}
            className="absolute inset-0 w-full h-full border-none"
            allowFullScreen
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-slate-500">
            Caméra hors ligne
          </div>
        )}

        {/* 🔊 SOUND BUTTON */}
        {isOnline && (
          <button
            onClick={toggleSound}
            className="
              absolute top-3 right-3
              bg-black/70
              hover:bg-black
              px-3 py-1
              rounded
              text-xs
              transition
            "
          >
            {muted ? "🔇" : "🔊"}
          </button>
        )}

        {/* LIVE badge */}
        {isOnline && (
          <div className="absolute top-3 left-3 bg-red-600 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-2">
            <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
            LIVE
          </div>
        )}
      </div>

      <div className="p-4 bg-slate-950">
        <h3 className="font-semibold truncate">
          {device.deviceName}
        </h3>

        <p className="text-sm mt-1">
          Statut :
          <span className={`ml-2 font-semibold ${isOnline ? "text-green-400" : "text-red-400"}`}>
            {device.status.toUpperCase()}
          </span>
        </p>
      </div>

    </div>
  );
}

export default CameraFeedCard;
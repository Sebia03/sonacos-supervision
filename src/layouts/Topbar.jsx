import { useEffect, useState } from "react";

function Topbar({ devices }) {

  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const onlineCount =
    devices?.filter(d => d.status === "online").length || 0;

  return (
    <header className="
      sticky top-0 z-50
      bg-slate-900/70
      backdrop-blur-lg
      border-b border-slate-800
      px-8 py-4
      flex items-center justify-between
    ">

      {/* LEFT */}
      <div>
        <h2 className="font-semibold text-lg">
          Centre de supervision
        </h2>

        <p className="text-slate-400 text-sm">
          {time.toLocaleDateString()} — {time.toLocaleTimeString()}
        </p>
      </div>

      {/* RIGHT */}
      <div className="flex items-center gap-6">

        {/* SYSTEM STATUS */}
        <div className="flex items-center gap-2">
          <span className="
            w-3 h-3
            bg-green-500
            rounded-full
            animate-pulse
          "/>

          <p className="text-sm text-slate-300">
            Système opérationnel
          </p>
        </div>

        {/* LIVE CAM COUNT */}
        <div className="
          bg-slate-800
          px-4 py-2
          rounded-lg
        ">
          <span className="text-green-400 font-bold">
            {onlineCount}
          </span>
          <span className="text-slate-400 ml-1 text-sm">
            caméras live
          </span>
        </div>

        {/* USER */}
        <div className="
          w-10 h-10
          rounded-full
          bg-indigo-600
          flex items-center justify-center
          font-bold
        ">
          A
        </div>

      </div>

    </header>
  );
}

export default Topbar;

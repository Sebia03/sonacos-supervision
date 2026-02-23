import { Outlet, Link, useLocation } from "react-router-dom";
import { useState } from "react";
import Topbar from "./Topbar";

function MainLayout() {

  const location = useLocation();

  // 👉 Auto collapse si on est sur le mur vidéo
  const isVideoWall = location.pathname === "/video-wall";

  const [collapsed, setCollapsed] = useState(isVideoWall);

  return (
    <div className="flex h-screen bg-slate-950 text-white overflow-hidden">

      {/* SIDEBAR */}
      <aside
        className={`
          bg-slate-900
          border-r border-slate-800
          transition-all duration-300
          ${collapsed ? "w-20" : "w-64"}
        `}
      >

        {/* HEADER */}
        <div className="flex items-center justify-between p-4 border-b border-slate-800">

          {!collapsed && (
            <h1 className="text-xl font-bold tracking-wide">
              SONACOS
            </h1>
          )}

          {/* Toggle button */}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="
              text-slate-400
              hover:text-white
              transition
              text-lg
            "
          >
            ☰
          </button>

        </div>


        {/* NAV */}
        <nav className="flex flex-col gap-2 p-3">

          <Link
            to="/video-wall"
            className="
              flex items-center gap-3
              px-3 py-2
              rounded-lg
              hover:bg-slate-800
              transition
            "
          >
          
            {!collapsed && "Mur Vidéo"}
          </Link>

          <Link
            to="/"
            className="
              flex items-center gap-3
              px-3 py-2
              rounded-lg
              hover:bg-slate-800
              transition
            "
          >
            
            {!collapsed && "Dashboard"}
          </Link>

        </nav>

      </aside>


      {/* MAIN AREA */}
      <div className="flex-1 flex flex-col">

        <Topbar />

        <main className="
          flex-1
          overflow-auto
          p-6
        ">
          <Outlet />
        </main>

      </div>

    </div>
  );
}

export default MainLayout;

import { BrowserRouter, Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Cameras from "./pages/Cameras";
import Sites from "./pages/Sites";
import CameraDetail from "./pages/CameraDetail";
import MainLayout from "./layouts/MainLayout";
import VideoWall from "./pages/VideoMall";


function App() {
  return (
    <BrowserRouter>

      <Routes>

        {/* 🔥 Layout wrapper */}
        <Route element={<MainLayout />}>

          <Route path="/" element={<Dashboard />} />
          <Route path="/cameras" element={<Cameras />} />
          <Route path="/sites" element={<Sites />} />
          <Route path="/cameras/:deviceId" element={<CameraDetail />} />
          <Route path="/video-wall" element={<VideoWall />} />

        </Route>

      </Routes>

    </BrowserRouter>
  );
}

export default App;

import { useParams, useNavigate } from "react-router-dom";

function CameraDetail() {

  const { deviceId } = useParams();
  const navigate = useNavigate();

  return (

    <div className="w-screen h-screen bg-black relative">

      {/* BACK BUTTON */}
      <button
        onClick={() => navigate(-1)}
        className="
          absolute
          top-6
          left-6
          z-50
          bg-black/70
          hover:bg-black
          text-white
          px-4
          py-2
          rounded-lg
          transition
        "
      >
        ← Retour
      </button>


      {/* FULL HD PLAYER */}
      <iframe
        src={`/imou-player.html?deviceId=${deviceId}&streamId=0`}
        className="w-full h-full border-0"
        allow="fullscreen"
      />

    </div>
  );
}

export default CameraDetail;

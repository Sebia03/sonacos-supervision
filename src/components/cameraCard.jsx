import Card from "./ui/Card";
import { useNavigate } from "react-router-dom";

function CameraCard({ device }) {

  const navigate = useNavigate();

  const statusColor = {
    online: "text-green-400",
    offline: "text-red-400",
    sleep: "text-orange-400"
  };

  return (
    <div onClick={() => navigate(`/cameras/${device.deviceId}`)}
         className="cursor-pointer hover:scale-105 transition">

      <Card>

        <h3 className="text-lg font-semibold mb-2">
          {device.deviceName}
        </h3>

        <p className={statusColor[device.status]}>
          {device.status.toUpperCase()}
        </p>

      </Card>

    </div>
  );
}

export default CameraCard;

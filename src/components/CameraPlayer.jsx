function CameraPlayer({ deviceId }) {

  return (
    <div style={{
      width: "1200px",
      height: "700px",
      background: "black"
    }}>
      <iframe
        src={`/imou-player.html?deviceId=${deviceId}`}
        width="1200"
        height="700"
        style={{
          border: "none"
        }}
        allow="fullscreen"
      />
    </div>
  );
}

export default CameraPlayer;

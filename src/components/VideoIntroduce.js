function VideoDrive() {
  return (
    <div style={{ display: "flex", justifyContent: "center", marginTop: "20px" }}>
      <iframe
        src="https://drive.google.com/file/d/1IcG4E2IPLAWOuxcG3d7dHB6X_OKnK_JM/preview"
        width="800"
        height="450"
        allow="autoplay"
        allowFullScreen
        style={{ border: "none", borderRadius: "12px" }}
        title="Google Drive Video"
      ></iframe>
    </div>
  );
}

export default VideoDrive;
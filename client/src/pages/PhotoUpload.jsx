import { useContext, useEffect, useState } from "react";
import Cropper from "react-easy-crop";
import axios from "../utils/axios";
import SocialContext from "../context/SocialContext";
import { uploadClass } from "../components/classes";

export default function PhotoUpload({ isProfile = false }) {
  const { auth, user } = useContext(SocialContext);
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [area, setArea] = useState(null); // crop rectangle in source image pixels
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");

  const endpoint = isProfile ? "/images/profile" : "/images";

  // free the object URL when the preview is replaced or the page unmounts
  useEffect(() => {
    if (!preview) return;
    return () => URL.revokeObjectURL(preview);
  }, [preview]);

  function selectFile(selected) {
    setFile(selected);
    setPreview(selected ? URL.createObjectURL(selected) : "");
    setCrop({ x: 0, y: 0 });
    setZoom(1);
    setArea(null);
  }

  function handleChange(e) {
    const selected = e.target.files[0];
    e.target.value = ""; // lets the same file be picked again
    if (!selected) return;
    if (!selected.type.startsWith("image/")) {
      setMessage("Please choose an image file");
      return;
    }
    setMessage("");
    selectFile(selected);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!file || !area) return;

    const data = new FormData();
    data.append("x", area.x);
    data.append("y", area.y);
    data.append("width", area.width);
    data.append("height", area.height);
    data.append("user", JSON.stringify({ _id: user._id, email: user.email }));
    data.append("image", file);

    setUploading(true);
    setMessage("");
    try {
      await axios.post(endpoint, data, {
        headers: { Authorization: `Bearer ${auth}` },
      });
      selectFile(null);
      setMessage(isProfile ? "Profile photo updated" : "Photo uploaded");
    } catch (err) {
      setMessage(err.response?.data?.message || "Problem uploading image");
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className={uploadClass.page}>
      <form onSubmit={handleSubmit} className={uploadClass.card}>
        <h1 className={uploadClass.title}>
          {isProfile ? "Profile Photo" : "Upload Photo"}
        </h1>

        <label className={uploadClass.picker}>
          {file ? "Choose a different photo" : "Choose a photo"}
          <input type="file" accept="image/*" onChange={handleChange} className="sr-only" />
        </label>

        {preview && (
          <>
            <div className={uploadClass.cropArea}>
              <Cropper
                image={preview}
                crop={crop}
                zoom={zoom}
                aspect={isProfile ? 1 : 4 / 3}
                cropShape={isProfile ? "round" : "rect"}
                showGrid={!isProfile}
                onCropChange={setCrop}
                onZoomChange={setZoom}
                onCropComplete={(_, areaPixels) => setArea(areaPixels)}
              />
            </div>

            <label className={uploadClass.zoom}>
              Zoom
              <input
                type="range"
                min={1}
                max={3}
                step={0.05}
                value={zoom}
                onChange={(e) => setZoom(Number(e.target.value))}
                className="flex-1 accent-lime-500"
              />
            </label>

            <div className={uploadClass.btnCont}>
              <button type="button" onClick={() => selectFile(null)} disabled={uploading} className={uploadClass.cancel}>
                Cancel
              </button>
              <button type="submit" disabled={!area || uploading} className={uploadClass.submit}>
                {uploading ? "Uploading..." : "Upload"}
              </button>
            </div>
          </>
        )}

        {message && (
          <p role="status" className={uploadClass.message}>
            {message}
          </p>
        )}
      </form>
    </div>
  );
}

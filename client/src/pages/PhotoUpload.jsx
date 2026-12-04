import { useContext, useEffect, useState } from "react";
import Cropper from "react-easy-crop";
import axios, { authorized } from "../utils/axios";
import SocialContext from "../context/SocialContext";
import { uploadClass } from "../components/classes";

const maxImageBytes = 10 * 1024 * 1024;

export default function PhotoUpload({ isProfile = false }) {
  const { auth } = useContext(SocialContext);
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [cropAreaPixels, setCropAreaPixels] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");

  const endpoint = isProfile ? "/images/profile" : "/images";

  useEffect(
    function () {
      if (!preview) return;
      return function () {
        URL.revokeObjectURL(preview);
      };
    },
    [preview],
  );

  function selectFile(selected) {
    setFile(selected);
    setPreview(selected ? URL.createObjectURL(selected) : "");
    setCrop({ x: 0, y: 0 });
    setZoom(1);
    setCropAreaPixels(null);
  }

  function handleCropComplete(_, areaPixels) {
    setCropAreaPixels(areaPixels);
  }

  function handleZoom(e) {
    setZoom(Number(e.target.value));
  }

  function cancel() {
    selectFile(null);
  }

  function handleChange(e) {
    const selected = e.target.files[0];
    e.target.value = "";
    if (!selected) return;
    if (!selected.type.startsWith("image/")) {
      setMessage("Please choose an image file");
      return;
    }
    if (selected.size > maxImageBytes) {
      setMessage("Image must be 10 MB or smaller");
      return;
    }
    setMessage("");
    selectFile(selected);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!file || !cropAreaPixels) return;

    const data = new FormData();
    data.append("x", cropAreaPixels.x);
    data.append("y", cropAreaPixels.y);
    data.append("width", cropAreaPixels.width);
    data.append("height", cropAreaPixels.height);
    data.append("image", file);

    setUploading(true);
    setMessage("");
    try {
      await axios.post(endpoint, data, authorized(auth));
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
        <h1 className={uploadClass.title}>{isProfile ? "Profile Photo" : "Upload Photo"}</h1>

        <label className={uploadClass.picker}>
          {file ? "Choose a different photo" : "Choose a photo"}
          <input
            type="file"
            accept="image/*"
            onChange={handleChange}
            disabled={uploading}
            className="sr-only"
          />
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
                onCropComplete={handleCropComplete}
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
                onChange={handleZoom}
                className={uploadClass.zoomInput}
              />
            </label>

            <div className={uploadClass.btnCont}>
              <button
                type="button"
                onClick={cancel}
                disabled={uploading}
                className={uploadClass.cancel}
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={!cropAreaPixels || uploading}
                className={uploadClass.submit}
              >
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

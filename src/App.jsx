import React, { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const CLOUD_NAME = "db2yievod";
const FOLDER_NAME = "curtains samples";

const CurtainVisualizerCloudinary = () => {
  const [samples, setSamples] = useState([]);
  const [selected, setSelected] = useState(null);
  const [userImage, setUserImage] = useState(null);

  useEffect(() => {
    const fetchSamples = async () => {
      try {
        const url = `https://res.cloudinary.com/${CLOUD_NAME}/image/list/${FOLDER_NAME.replaceAll(" ", "_")}.json`;
        const res = await axios.get(url);
        setSamples(res.data.resources || []);
      } catch (error) {
        console.error("Error fetching curtain samples:", error);
      }
    };

    fetchSamples();
  }, []);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => setUserImage(reader.result);
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="container">
      <h1 className="title">Curtain Visualizer</h1>

      <div style={{ marginBottom: "1rem" }}>
        <label className="upload-label">
          Upload Your Window Photo:
          <input type="file" accept="image/*" onChange={handleImageUpload} />
        </label>
      </div>

      <div className="visualizer">
        <img
          src={userImage || "/window-placeholder.jpg"}
          alt="Room Window"
          className="window-image"
        />
        {selected && (
          <img
            src={`https://res.cloudinary.com/${CLOUD_NAME}/image/upload/${selected.public_id}.jpg`}
            alt="Curtain Sample"
            className="curtain-overlay"
          />
        )}
      </div>

      <div className="samples">
        {samples.map((sample, index) => (
          <img
            key={index}
            src={`https://res.cloudinary.com/${CLOUD_NAME}/image/upload/w_100/${sample.public_id}.jpg`}
            alt={`Sample ${index + 1}`}
            className="sample-thumb"
            onClick={() => setSelected(sample)}
          />
        ))}
      </div>
    </div>
  );
};

export default CurtainVisualizerCloudinary;

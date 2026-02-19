import { api } from "../api";

export default function Upload({ setImage, setDetections }) {
  const upload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // show image in UI
    setImage(URL.createObjectURL(file));

    // send image to backend
    const form = new FormData();
    form.append("file", file);

    const res = await api.post("/predict", form);
    setDetections(res.data.detections);
  };

  return <input type="file" onChange={upload} />;
}

import axios from "axios";

export const api = axios.create({
  baseURL: "http://127.0.0.1:9000",
});

/* ================= IMAGE DETECTION ================= */
export async function detectImage(imageFile) {
  const formData = new FormData();
  formData.append("file", imageFile);

  const response = await api.post("/detect", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data;
}

import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

export const generateRoadmap = async (goal, skillLevel) => {
  const response = await API.post("/roadmap/generate", {
    goal,
    skillLevel,
  });

  return response.data;
};

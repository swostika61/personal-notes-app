// This file talks to the backend with Axios.
// Components call these small functions. They do not call Axios directly.
import axios from "axios";

const notesApi = axios.create({
  baseURL: "/api/notes",
});

const getErrorMessage = (error) =>
  error.response?.data?.error || "Something went wrong.";

export const fetchNotes = async () => {
  try {
    const response = await notesApi.get("/");
    return response.data.data;
  } catch (error) {
    throw new Error(getErrorMessage(error));
  }
};

export const createNote = async (note) => {
  try {
    const response = await notesApi.post("/", note);
    return response.data.data;
  } catch (error) {
    throw new Error(getErrorMessage(error));
  }
};

export const updateNote = async (id, note) => {
  try {
    const response = await notesApi.put(`/${id}`, note);
    return response.data.data;
  } catch (error) {
    throw new Error(getErrorMessage(error));
  }
};

export const deleteNote = async (id) => {
  try {
    await notesApi.delete(`/${id}`);
  } catch (error) {
    throw new Error(getErrorMessage(error));
  }
};

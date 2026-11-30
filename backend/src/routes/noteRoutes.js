// This file only lists the URLs.
// Each URL points to one controller function.
import { Router } from "express";
import {
  listNotes,
  showNote,
  addNote,
  editNote,
  removeNote,
} from "../controllers/noteController.js";

const router = Router();

router.get("/", listNotes);
router.get("/:id", showNote);
router.post("/", addNote);
router.put("/:id", editNote);
router.delete("/:id", removeNote);

export default router;

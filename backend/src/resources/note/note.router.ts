import { Router } from "express";
import noteController from "./note.controller";

const router = Router();

router.get("/", noteController.index);
router.post("/", noteController.create);
router.delete("/:id", noteController.remove);

export default router;

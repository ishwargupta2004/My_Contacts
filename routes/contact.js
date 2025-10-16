import express from "express";
import {
  home,
  addContact,
  newContact,
  showContact,
  updateContact,
  updateNewContact,
  deleteContact,
} from "../controllers/contact.js";

const router = express.Router();

router.get("/", home);

router.get("/addContact", addContact);

router.post("/addContact", newContact);

router.get("/showContact/:id", showContact);

router.get("/updateContact/:id", updateContact);

router.post("/updateContact/:id", updateNewContact);

router.get("/delete/:id", deleteContact);

export default router;
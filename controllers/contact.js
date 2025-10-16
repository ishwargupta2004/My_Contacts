import { Contact } from "../models/contact.js";

export const home = async (req, res) => {
    const contacts = await Contact.find();
    res.render("home", { contacts });
};

export const addContact = (req, res) => {
  res.render("addContact");
};

export const newContact = async (req, res) => {
  await Contact.create(req.body);
  res.redirect("/");
};

export const showContact = async (req, res) => {
    const contacts = await Contact.findById(req.params.id);
    res.render("showContact", { contacts });
};

export const updateContact = async (req, res) => {
  const update = await Contact.findById(req.params.id);
  res.render("updateContact", { update });
};

export const updateNewContact = async (req, res) => {
  await Contact.findByIdAndUpdate(req.params.id, req.body);
  res.redirect("/");
};

export const deleteContact = async (req, res) => {
  await Contact.findByIdAndDelete(req.params.id);
  res.redirect("/");
};
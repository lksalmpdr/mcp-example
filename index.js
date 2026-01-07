import dotenv from "dotenv";
import express from "express";
import { createUser, deleteUser, getUsers, updateUser } from "./service/service.js";

dotenv.config();

const app = express();

app.use(express.json());

app.listen(process.env.PORT || 3001, () => {
    console.log(`Server running on port ${process.env.PORT || 3001}`);
});

app.get("/users", (req, res) => {
    getUsers().then(users => res.json(users));
});

app.post("/users", (req, res) => {
    const user = req.body;
    createUser(user).then(user => res.json(user));
});

app.put("/users/:id", (req, res) => {
    const id = req.params.id;
    const user = req.body;
    updateUser(id, user).then(user => res.json(user));
});

app.delete("/users/:id", (req, res) => {
    const id = req.params.id;
    deleteUser(id).then(() => res.json({}));
});
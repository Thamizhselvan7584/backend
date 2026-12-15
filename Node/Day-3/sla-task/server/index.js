import express from "express";
import { fileDetails, pathDetails, osDetails } from "./details.js";

const app = express();
const port = 3000;

app.get("/", (req, res) => {
    res.send("Welcome to Express Server");
});

app.get("/fs", (req, res) => {
    res.send(fileDetails());
});

app.get("/path", (req, res) => {
    res.json(pathDetails());
});

app.get("/os", (req, res) => {
    res.json(osDetails());
});

app.listen(port, () => {
    console.log(`Server running http://localhost:${port}`);
});
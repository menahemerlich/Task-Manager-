import express from "express";
import cors from "cors";
import { readFile, writeFile } from "./file.js";
import { fileCheck } from "./middleware.js";

const app = express();

app.use(fileCheck)
app.use(cors());
app.use(express.urlencoded({ extended: true }));


app.post("/add-task", async (req, res) => {
    console.log(req.body);
    const data = await readFile("task.json")
    data.task.push(req.body.task)
    writeFile("task.json", data)
});

app.get("/get-task", async(req, res) => {
    const data = await readFile("task.json")
    res.status(200).json(data)
})

app.listen(3000, () =>
  console.log(`server is running on http://localhost:3000/add-task`),
);
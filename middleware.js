import { createFile } from "./file.js" 


export async function fileCheck(req, res, next) {
    await createFile("task.json")
    next()
}
import path from 'path'
import fs from 'fs'
import process from 'process'

import dotenv from 'dotenv'

// const filePath = path.resolve("demo.txt")
const filePath = path.join("node","notes")
// console.log(filePath);

dotenv.config()

const fileName = path.basename(filePath)

console.log(fileName);

const folderName = path.dirname(filePath)

console.log(folderName);

const extenName = path.extname(filePath)

console.log(extenName);

const fullPath = path.resolve(filePath)

console.log(fullPath);
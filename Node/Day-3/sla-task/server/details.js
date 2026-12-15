import fs from "node:fs";
import path from "node:path";
import os from "node:os";

// File System Function
export const fileDetails = () => {
    fs.writeFileSync("student.txt", "Name: Arun");
    return fs.readFileSync("student.txt", "utf8");
};

// Path Function
export const pathDetails = () => {
    return {
        filename: path.basename("documents/student.txt"),
        extension: path.extname("documents/student.txt"),
        directory: path.dirname("documents/student.txt"),
        fullpath: path.resolve("student.txt")
    };
};

// Operating System Function
export const osDetails = () => {
    return {
        platform: os.platform(),    
        architecture: os.arch(),
        hostname: os.hostname(),
        totalMemory: os.totalmem(),
        freeMemory: os.freemem(),
        cpuCount: os.cpus().length
    };
};
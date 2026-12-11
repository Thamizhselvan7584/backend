import path from "path"
import fs from "fs"

const filepath = path.join("documents","reports","students.txt")

fs.mkdir(path.dirname(filepath), { recursive: true }, (err) => {
  if (err) {
    console.error("Unable to create directory:", err);
   
  }

  fs.writeFile(filepath, "Name: Arun\n", { flag: "wx" }, (err) => {
    if (err) {
      console.error("Unable to create file:", err);
     
    }

    console.log("file created");
  });
})


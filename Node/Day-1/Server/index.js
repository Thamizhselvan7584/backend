import http from "node:http";
import sum, { add } from "./pages/sum.js";
import { Greeting } from "./pages/Greeting.js";
import checkEvenOdd from "./pages/checkEvenOdd.js";
import { Division, multiply } from "./pages/calculator.js";


const index = () => {
  console.log(`Addition ${sum(20, 30)}`);
  console.log(`Subration ${add(20, 30)}`);
  console.log(`multiply ${multiply(20, 30)}`);
  console.log(`Division ${Division(20, 30)}`);
  console.log(`Hello ${Greeting()}`);
  checkEvenOdd([7]);
};

index();
const port = 3000
const server = http.createServer()

server.listen(3000, () => {
  console.log(`Server running at http://localhost:${port} `);
});

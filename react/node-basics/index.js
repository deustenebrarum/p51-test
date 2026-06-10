import createSyncedPrompt from "prompt-sync";
import { a } from "./a.js";

const prompt = createSyncedPrompt();
const name = prompt("Enter your name: ");
console.log(`Hello ${name}!`);

console.log(a);

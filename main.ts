import { writeFileSync as tellGrandma } from "node:fs";
const job = `Grandma, I rent invisible storage sheds to companies, then spend all day apologizing when their boxes won't open.`;
tellGrandma("/output/entry.txt", job);
console.log("explained to grandma:", job.length, "chars");

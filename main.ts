// HR has feathers now, planted exactly where you need to get through.
const fs = require("fs");
const path = require("path");

const line = "A goose blocked the door. It had my performance review.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), line + "\n");
console.log(line);

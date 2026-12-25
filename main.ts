// Late-to-work excuse, one line: the goose blocking the door is
// middle management with feathers, and it brought the one
// document nobody can argue with.
const fs = require("fs");
const excuse = "A goose blocked the door. It had my performance review.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outDir + "/entry.txt", excuse + "\n", "utf8");
process.stdout.write(excuse + "\n");

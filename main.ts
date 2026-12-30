import * as fs from "node:fs";

const name = fs.readdirSync("/input")[0];
const data = fs.readFileSync("/input/" + name);

data.forEach((byte, index) => {
  if ((byte | 32) >= 97 && (byte | 32) <= 122) {
    data[index] = byte ^ 32;
  }
});

fs.writeFileSync("/output/" + name.replace(".in", ".out"), data);

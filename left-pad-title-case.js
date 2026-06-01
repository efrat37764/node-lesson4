import leftPad from 'left-pad';

import fs from 'fs';

const text = "hello world";
let fileContent = "";

for (let i = 1; i <= 15; i++) {

    const totalLength = text.length + i;
    const paddedText = leftPad(text, totalLength);
    fileContent += paddedText + "\n";
}

fs.writeFileSync('./output.txt', fileContent, 'utf-8');
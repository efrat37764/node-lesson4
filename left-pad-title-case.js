import leftPad from 'left-pad';
import { titleCase } from 'title-case';

import fs from 'fs';

let fileContent = "";

for (let i = 1; i <= 15; i++) {
    let text = "hello world";
    if (i % 2 !== 0) {
        text = titleCase(text);
    }

    const totalLength = text.length + i;
    const paddedText = leftPad(text, totalLength);
    fileContent += paddedText + "\n";
}

fs.writeFileSync('./output.txt', fileContent, 'utf-8');
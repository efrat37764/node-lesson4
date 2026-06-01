import leftPad from 'left-pad';

const text = "hello world";

for (let i = 1; i <= 15; i++) {

    const totalLength = text.length + i;
    
    const paddedText = leftPad(text, totalLength);
}
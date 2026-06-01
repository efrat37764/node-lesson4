import fs from 'fs';
import colors from 'colors';

colors.setTheme({
    itemStyle: ['green', 'underline']
});

const fileData = fs.readFileSync('./products.txt', 'utf-8');
const products = fileData.split('\n').map(product => product.trim());

const paint = [colors.red, colors.green, colors.yellow, colors.blue, colors.magenta];

for (let i = 0; i < products.length; i++) {
    const colorFunction = paint[i % paint.length];
    console.log(colorFunction(products[i]));
}

console.log("\n");

for (let i = 0; i < products.length; i++) {    
    console.log(colors.itemStyle(products[i]));
}
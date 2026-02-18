const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'src', 'Images');
const destDir = path.join(__dirname, 'src', 'assets');
const srcFile = path.join(srcDir, 'logo.png');
const destFile = path.join(destDir, 'logo.jpg');

console.log('Source:', srcFile);
console.log('Dest:', destFile);

try {
    if (!fs.existsSync(destDir)) {
        console.log('Creating assets dir...');
        fs.mkdirSync(destDir, { recursive: true });
    }

    if (fs.existsSync(srcFile)) {
        console.log('Source file exists. Copying...');
        fs.copyFileSync(srcFile, destFile);
        console.log('Success copy!');
    } else {
        console.error('Source file NOT FOUND!');
        if (fs.existsSync(srcDir)) {
            const files = fs.readdirSync(srcDir);
            console.log('Files in src/Images:', files);
        } else {
            console.log('src/Images folder NOT FOUND!');
        }
    }
} catch (err) {
    console.error('Error:', err);
}

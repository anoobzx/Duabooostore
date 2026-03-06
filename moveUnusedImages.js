import fs from 'fs';
import path from 'path';

const productsPath = 'src/data/products.json';
const imagesDir = 'public/images/productimages';
const targetDir = 'public/images/unused_images';

// Ensure target directory exists
if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true });
}

const currentProducts = JSON.parse(fs.readFileSync(productsPath, 'utf8'));
const availableImages = fs.readdirSync(imagesDir);

const usedImages = new Set();
currentProducts.forEach(product => {
    if (product.image) {
        const filename = product.image.split('/').pop();
        if (filename && !filename.includes('unsplash')) {
            usedImages.add(filename);
        }
    }
    if (product.images && Array.isArray(product.images)) {
        product.images.forEach(img => {
            const filename = img.split('/').pop();
            if (filename && !filename.includes('unsplash')) {
                usedImages.add(filename);
            }
        });
    }
});

const unusedImages = availableImages.filter(img => !usedImages.has(img) && fs.statSync(path.join(imagesDir, img)).isFile());

let movedCount = 0;
unusedImages.forEach(img => {
    const sourcePath = path.join(imagesDir, img);
    const destPath = path.join(targetDir, img);

    try {
        fs.renameSync(sourcePath, destPath);
        movedCount++;
    } catch (err) {
        console.error(`Failed to move ${img}:`, err.message);
    }
});

console.log(`Successfully moved ${movedCount} unused images to ${targetDir}`);

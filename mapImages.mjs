import fs from 'fs';
import path from 'path';

const productsFile = 'd:/Antigravity/duabooo/src/data/products.json';
const imagesDir = 'd:/Antigravity/duabooo/public/images/productimages';

try {
    const products = JSON.parse(fs.readFileSync(productsFile, 'utf8'));
    const files = fs.readdirSync(imagesDir);

    let matchCount = 0;

    const finalProducts = [];

    products.forEach(p => {
        // User stated format is ID-1, ID-2, ID-3, etc.
        const prefix = p.id;

        // Find all webp images that match this exact ID
        const matchingFiles = files.filter(f =>
            f.startsWith(prefix + '-') && f.endsWith('.webp') ||
            f.startsWith(prefix + '_') && f.endsWith('.webp') ||
            f === prefix + '.webp'
        );

        if (matchingFiles.length > 0) {
            // Sort to ensure -1 is first, -2 is second, etc.
            matchingFiles.sort((a, b) => {
                // simple alphabetical sort generally works for -1, -2 if less than 10
                return a.localeCompare(b, undefined, { numeric: true });
            });

            // Set the images array and primary image
            p.images = matchingFiles.map(f => `/images/productimages/${f}`);
            p.image = p.images[0];
            matchCount++;
            finalProducts.push(p);
        }
    });

    fs.writeFileSync(productsFile, JSON.stringify(finalProducts, null, 2), 'utf8');
    console.log(`Successfully mapped images for ${matchCount} out of ${products.length} products!`);
} catch (error) {
    console.error("Error occurred while mapping images:", error);
}

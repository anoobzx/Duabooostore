import fs from 'fs';
import path from 'path';

const sourceFile = 'd:/Antigravity/duabooo/final_style_master_no_images.json';
const destFile = 'd:/Antigravity/duabooo/src/data/products.json';
const imagesDir = 'd:/Antigravity/duabooo/public/images/productimages';

try {
    const products = JSON.parse(fs.readFileSync(sourceFile, 'utf8'));
    const files = fs.readdirSync(imagesDir);

    let matchCount = 0;
    const finalProducts = [];

    products.forEach(p => {
        // Identify Pyjama sets and force isNew = false
        const isPj = (p.name && p.name.toLowerCase().includes('pyjama')) ||
            (p.name && p.name.toLowerCase().match(/\bpj\b/)) ||
            (p.category_original && p.category_original.toLowerCase().includes('pj')) ||
            (p.uniware_sub_cat && p.uniware_sub_cat.toLowerCase().includes('pj'));

        const isAccessory = p.category && p.category.toLowerCase() === 'accessories';

        if (isPj || isAccessory) {
            p.isNew = false;
        }

        if (isPj) {
            p.isPj = true;
        } else {
            p.isPj = false;
        }

        // Find all webp images that match this exact ID
        const prefix = p.id;
        const matchingFiles = files.filter(f =>
            f.startsWith(prefix + '-') && f.endsWith('.webp') ||
            f.startsWith(prefix + '_') && f.endsWith('.webp') ||
            f === prefix + '.webp'
        );

        if (matchingFiles.length > 0) {
            matchingFiles.sort((a, b) => {
                return a.localeCompare(b, undefined, { numeric: true });
            });

            // Set the images array and primary image
            p.images = matchingFiles.map(f => `/images/productimages/${f}`);
            p.image = p.images[0];
            matchCount++;
            finalProducts.push(p);
        }
    });

    fs.writeFileSync(destFile, JSON.stringify(finalProducts, null, 2), 'utf8');
    console.log(`Successfully mapped images and created products.json with ${matchCount} out of ${products.length} products!`);
} catch (error) {
    console.error("Error occurred while mapping images:", error);
}

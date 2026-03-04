import fs from 'fs';
import path from 'path';

const catalogsDir = 'd:/Antigravity/duabooo/src/productcatalogs';
const outputFile = 'd:/Antigravity/duabooo/src/data/products.json';

try {
    const files = fs.readdirSync(catalogsDir).filter(file => file.endsWith('.json'));
    let allProducts = [];

    files.forEach(file => {
        const filePath = path.join(catalogsDir, file);
        const data = fs.readFileSync(filePath, 'utf8');
        try {
            const products = JSON.parse(data);
            if (Array.isArray(products)) {
                allProducts = allProducts.concat(products);
            }
        } catch (e) {
            console.error(`Error parsing JSON in ${file}:`, e);
        }
    });

    fs.writeFileSync(outputFile, JSON.stringify(allProducts, null, 2), 'utf8');
    console.log(`Successfully merged ${files.length} catalog files into products.json! Total products: ${allProducts.length}`);
} catch (error) {
    console.error("Failed to merge catalogs:", error);
}

// Generates small gallery thumbnails from public/images into public/thumbnails.
// Run with: node generate-thumbnails.js
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const imagesDir = path.join(__dirname, 'public/images');
const thumbnailsDir = path.join(__dirname, 'public/thumbnails');

// Grid tiles are at most ~25vw on desktop and ~50vw on phones,
// so 800px wide is sharp on high-DPI screens while staying small.
const THUMB_WIDTH = 800;
const QUALITY = 75;

fs.mkdirSync(thumbnailsDir, { recursive: true });

const jpgFiles = fs.readdirSync(imagesDir).filter(file => /\.jpe?g$/i.test(file));

(async () => {
    for (const file of jpgFiles) {
        try {
            await sharp(path.join(imagesDir, file))
                .rotate() // respect EXIF orientation
                .resize({ width: THUMB_WIDTH, withoutEnlargement: true })
                .jpeg({ quality: QUALITY, progressive: true, mozjpeg: true })
                .toFile(path.join(thumbnailsDir, file));
            console.log('Thumbnail created for', file);
        } catch (err) {
            console.error('Error processing file', file, err);
        }
    }
})();

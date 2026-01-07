const sharp = require('sharp');
const fs = require('fs').promises;
const path = require('path');

// Image processing service for avatars and clothing

class ImageProcessingService {
  constructor() {
    this.uploadDir = path.join(__dirname, '../../uploads');
    this.modelsDir = path.join(__dirname, '../../public/models');
    this.thumbnailsDir = path.join(__dirname, '../../public/thumbnails');
    this.texturesDir = path.join(__dirname, '../../public/textures');
  }

  async initDirectories() {
    const dirs = [this.uploadDir, this.modelsDir, this.thumbnailsDir, this.texturesDir];
    for (const dir of dirs) {
      try {
        await fs.access(dir);
      } catch {
        await fs.mkdir(dir, { recursive: true });
      }
    }
  }

  async processAvatarImage(imageBuffer, avatarId) {
    try {
      await this.initDirectories();

      const image = sharp(imageBuffer);
      const metadata = await image.metadata();

      // Validate image
      if (!['jpeg', 'jpg', 'png', 'webp'].includes(metadata.format)) {
        throw new Error('Unsupported image format. Use JPEG, PNG, or WebP.');
      }

      if (metadata.width < 256 || metadata.height < 256) {
        throw new Error('Image too small. Minimum size is 256x256 pixels.');
      }

      // Resize for processing (keep aspect ratio)
      const processedBuffer = await image
        .resize(512, 512, {
          fit: 'cover',
          position: 'center'
        })
        .jpeg({ quality: 90 })
        .toBuffer();

      // Generate thumbnail
      const thumbnailBuffer = await image
        .resize(200, 200, {
          fit: 'cover',
          position: 'center'
        })
        .jpeg({ quality: 80 })
        .toBuffer();

      // Save files
      const imagePath = path.join(this.uploadDir, `avatar_${avatarId}_original.jpg`);
      const thumbnailPath = path.join(this.thumbnailsDir, `avatar_${avatarId}_thumb.jpg`);

      await fs.writeFile(imagePath, processedBuffer);
      await fs.writeFile(thumbnailPath, thumbnailBuffer);

      return {
        originalPath: `/uploads/avatar_${avatarId}_original.jpg`,
        thumbnailPath: `/thumbnails/avatar_${avatarId}_thumb.jpg`,
        width: 512,
        height: 512,
        format: 'jpeg'
      };

    } catch (error) {
      console.error('Avatar image processing error:', error);
      throw new Error(`Image processing failed: ${error.message}`);
    }
  }

  async processClothingImage(imageBuffer, clothingId) {
    try {
      await this.initDirectories();

      const image = sharp(imageBuffer);
      const metadata = await image.metadata();

      // Validate image
      if (!['jpeg', 'jpg', 'png', 'webp'].includes(metadata.format)) {
        throw new Error('Unsupported image format. Use JPEG, PNG, or WebP.');
      }

      if (metadata.width < 300 || metadata.height < 300) {
        throw new Error('Image too small. Minimum size is 300x300 pixels.');
      }

      // Process for clothing (remove background if possible)
      const processedBuffer = await image
        .resize(800, 800, {
          fit: 'contain',
          background: { r: 255, g: 255, b: 255, alpha: 0 }
        })
        .png({ quality: 90 })
        .toBuffer();

      // Generate thumbnail
      const thumbnailBuffer = await image
        .resize(300, 300, {
          fit: 'cover',
          position: 'center'
        })
        .jpeg({ quality: 85 })
        .toBuffer();

      // Save files
      const imagePath = path.join(this.uploadDir, `clothing_${clothingId}_original.png`);
      const thumbnailPath = path.join(this.thumbnailsDir, `clothing_${clothingId}_thumb.jpg`);

      await fs.writeFile(imagePath, processedBuffer);
      await fs.writeFile(thumbnailPath, thumbnailBuffer);

      return {
        originalPath: `/uploads/clothing_${clothingId}_original.png`,
        thumbnailPath: `/thumbnails/clothing_${clothingId}_thumb.jpg`,
        width: 800,
        height: 800,
        format: 'png'
      };

    } catch (error) {
      console.error('Clothing image processing error:', error);
      throw new Error(`Image processing failed: ${error.message}`);
    }
  }

  async generateTexture(imageBuffer, clothingId, textureType) {
    try {
      await this.initDirectories();

      const image = sharp(imageBuffer);

      let processedBuffer;

      switch (textureType) {
        case 'diffuse':
          processedBuffer = await image
            .resize(1024, 1024, { fit: 'contain', background: { r: 255, g: 255, b: 255, alpha: 1 } })
            .jpeg({ quality: 90 })
            .toBuffer();
          break;

        case 'normal':
          // Generate normal map (simplified)
          processedBuffer = await image
            .resize(1024, 1024, { fit: 'contain', background: { r: 128, g: 128, b: 255, alpha: 1 } })
            .jpeg({ quality: 90 })
            .toBuffer();
          break;

        case 'roughness':
          // Generate roughness map (grayscale)
          processedBuffer = await image
            .resize(1024, 1024, { fit: 'contain', background: { r: 128, g: 128, b: 128, alpha: 1 } })
            .grayscale()
            .jpeg({ quality: 90 })
            .toBuffer();
          break;

        default:
          processedBuffer = await image
            .resize(1024, 1024, { fit: 'contain' })
            .jpeg({ quality: 90 })
            .toBuffer();
      }

      const texturePath = path.join(this.texturesDir, `clothing_${clothingId}_${textureType}.jpg`);
      await fs.writeFile(texturePath, processedBuffer);

      return {
        name: textureType,
        url: `/textures/clothing_${clothingId}_${textureType}.jpg`,
        type: textureType,
        width: 1024,
        height: 1024,
        format: 'jpeg'
      };

    } catch (error) {
      console.error(`Texture generation error for ${textureType}:`, error);
      throw new Error(`Failed to generate ${textureType} texture: ${error.message}`);
    }
  }

  async extractColors(imageBuffer) {
    try {
      const image = sharp(imageBuffer);
      const { data, info } = await image
        .resize(100, 100, { fit: 'cover' })
        .raw()
        .toBuffer({ resolveWithObject: true });

      // Simple color extraction (get dominant colors)
      const colors = new Set();
      const step = 10; // Sample every 10th pixel

      for (let i = 0; i < data.length; i += step * 3) {
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];
        const hex = `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
        colors.add(hex);
      }

      return Array.from(colors).slice(0, 5).map(hex => ({
        hex,
        name: hex // In production, you'd map to color names
      }));

    } catch (error) {
      console.error('Color extraction error:', error);
      return [];
    }
  }

  async cleanupFiles(filePaths) {
    try {
      for (const filePath of filePaths) {
        const fullPath = path.join(__dirname, '../../', filePath);
        await fs.unlink(fullPath).catch(() => {}); // Ignore errors
      }
    } catch (error) {
      console.error('Cleanup error:', error);
    }
  }
}

module.exports = new ImageProcessingService();
const Vibrant = require('node-vibrant');

// Check if sharp is available for image processing
let imageProcessorAvailable = false;
try {
  require('sharp');
  imageProcessorAvailable = true;
  console.log('✅ Sharp module loaded - color extraction enabled');
} catch (err) {
  console.warn('⚠️  Sharp module not available - color extraction will be skipped');
  console.warn('   To enable color extraction, run: npm install sharp');
}

/**
 * Extract color palette from image buffer using node-vibrant
 * @param {Buffer} imageBuffer - Image buffer from multer
 * @returns {Promise<Array>} - Array of color objects
 */
async function extractColors(imageBuffer) {
  // If image processor is not available, return empty array
  if (!imageProcessorAvailable) {
    console.log('Skipping color extraction - image processor not available');
    return [];
  }

  try {
    // Create Vibrant instance from buffer with quality setting
    const palette = await Vibrant.from(imageBuffer)
      .quality(10) // Balance between speed and accuracy
      .getPalette();

    // Process palette into array of color objects
    const colors = [];
    const swatchNames = ['Vibrant', 'DarkVibrant', 'LightVibrant', 'Muted', 'DarkMuted', 'LightMuted'];

    for (const name of swatchNames) {
      const swatch = palette[name];
      
      // Skip if swatch is null/undefined
      if (!swatch) continue;

      colors.push({
        hex: swatch.getHex(),
        rgb: swatch.getRgb().map(Math.round), // Round RGB values
        population: swatch.getPopulation(),
        name: name
      });
    }

    // Sort by population (most prominent first)
    colors.sort((a, b) => b.population - a.population);

    // Limit to top 6 colors
    const limitedColors = colors.slice(0, 6);

    if (limitedColors.length === 0) {
      console.warn('No colors extracted from image.');
    } else {
      console.log(`✅ Successfully extracted ${limitedColors.length} colors`);
    }

    return limitedColors;

  } catch (error) {
    console.error('❌ Error extracting colors:', error.message);
    console.warn('Color extraction failed. Returning empty array.');
    // Return empty array on error to allow upload to continue
    return [];
  }
}

/**
 * Validate color data structure
 * @param {Array} colors - Array of color objects
 * @returns {boolean} - True if valid
 */
function validateColorData(colors) {
  if (!Array.isArray(colors)) {
    return false;
  }

  for (const color of colors) {
    // Check required fields
    if (!color.hex || !color.rgb) {
      return false;
    }

    // Validate hex format
    if (!/^#[0-9A-F]{6}$/i.test(color.hex)) {
      return false;
    }

    // Validate RGB array
    if (!Array.isArray(color.rgb) || color.rgb.length !== 3) {
      return false;
    }

    // Validate RGB values are in range 0-255
    for (const value of color.rgb) {
      if (typeof value !== 'number' || value < 0 || value > 255) {
        return false;
      }
    }
  }

  return true;
}

module.exports = {
  extractColors,
  validateColorData
};

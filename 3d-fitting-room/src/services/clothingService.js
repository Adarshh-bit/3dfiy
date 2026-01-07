// Mock service - in production, replace with actual API calls
export const processClothingImage = async (imageFileOrUrl, metadata) => {
  // Simulate API call
  return new Promise((resolve) => {
    setTimeout(() => {
      const mockClothing = {
        id: `clothing_${Date.now()}`,
        name: metadata.name || 'New Shirt',
        brand: metadata.brand || 'Unknown Brand',
        category: metadata.category || 'shirt',
        modelUrl: '/models/default-shirt.glb', // This would be your actual 3D model URL
        textureUrl: '/textures/shirt-texture.jpg',
        sourceUrl: metadata.sourceUrl,
        fitSettings: {
          tightness: 0.5,
          length: 0.5,
          sleeveLength: 0.5
        },
        created: new Date().toISOString()
      };
      resolve(mockClothing);
    }, 2000);
  });
};

export const getClothingFromEcommerce = async (url) => {
  // This would extract clothing image from e-commerce URL
  // For now, return mock data
  return {
    imageUrl: 'https://example.com/shirt.jpg',
    title: 'Casual Shirt',
    brand: 'Brand Name',
    price: '$49.99'
  };
};

export const getClothingItems = async () => {
  // Mock clothing items
  return [
    {
      id: 'shirt1',
      name: 'Blue T-Shirt',
      description: 'Comfortable cotton t-shirt',
      imageUrl: '/images/shirt1.jpg',
      category: 'shirt'
    },
    {
      id: 'pants1',
      name: 'Black Jeans',
      description: 'Classic fit jeans',
      imageUrl: '/images/pants1.jpg',
      category: 'pants'
    }
  ];
};
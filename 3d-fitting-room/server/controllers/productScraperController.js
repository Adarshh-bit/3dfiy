const productScraperService = require('../services/productScraper');

class ProductScraperController {
  async scrapeProduct(req, res) {
    try {
      const { url } = req.body;

      if (!url) {
        return res.status(400).json({
          success: false,
          error: 'URL is required'
        });
      }

      // Validate URL format
      try {
        new URL(url);
      } catch (error) {
        return res.status(400).json({
          success: false,
          error: 'Invalid URL format'
        });
      }

      console.log(`Scraping product from URL: ${url}`);

      const productData = await productScraperService.scrapeProduct(url);

      res.json({
        success: true,
        data: productData
      });

    } catch (error) {
      console.error('Error in scrapeProduct controller:', error);
      res.status(500).json({
        success: false,
        error: error.message || 'Failed to scrape product'
      });
    }
  }

  async getSupportedDomains(req, res) {
    try {
      const supportedDomains = Object.keys(productScraperService.supportedDomains);

      res.json({
        success: true,
        data: supportedDomains
      });

    } catch (error) {
      console.error('Error getting supported domains:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to get supported domains'
      });
    }
  }

  async validateUrl(req, res) {
    try {
      const { url } = req.body;

      if (!url) {
        return res.status(400).json({
          success: false,
          error: 'URL is required'
        });
      }

      // Check if URL is valid
      let urlObj;
      try {
        urlObj = new URL(url);
      } catch (error) {
        return res.status(400).json({
          success: false,
          valid: false,
          error: 'Invalid URL format'
        });
      }

      // Check if domain is supported
      const domain = urlObj.hostname.toLowerCase();
      const supportedDomains = Object.keys(productScraperService.supportedDomains);

      const isSupported = supportedDomains.some(supportedDomain =>
        domain.includes(supportedDomain) || supportedDomain.includes(domain)
      );

      res.json({
        success: true,
        valid: true,
        supported: isSupported,
        domain: domain,
        supportedDomains: isSupported ? null : supportedDomains
      });

    } catch (error) {
      console.error('Error validating URL:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to validate URL'
      });
    }
  }
}

module.exports = new ProductScraperController();
const axios = require('axios');
const cheerio = require('cheerio');

class ProductScraperService {
  constructor() {
    this.supportedDomains = {
      'amazon.com': this.scrapeAmazon.bind(this),
      'amazon.co.uk': this.scrapeAmazon.bind(this),
      'amazon.de': this.scrapeAmazon.bind(this),
      'amazon.fr': this.scrapeAmazon.bind(this),
      'ebay.com': this.scrapeEbay.bind(this),
      'etsy.com': this.scrapeEtsy.bind(this),
      'zalando.com': this.scrapeZalando.bind(this),
      'asos.com': this.scrapeAsos.bind(this),
      'hm.com': this.scrapeHM.bind(this),
      'zara.com': this.scrapeZara.bind(this),
      'uniqlo.com': this.scrapeUniqlo.bind(this),
      'mango.com': this.scrapeMango.bind(this),
      'pullandbear.com': this.scrapePullAndBear.bind(this)
    };
  }

  async scrapeProduct(url) {
    try {
      const urlObj = new URL(url);
      const domain = urlObj.hostname.toLowerCase();

      // Find matching domain
      const scraper = Object.keys(this.supportedDomains).find(supportedDomain =>
        domain.includes(supportedDomain) || supportedDomain.includes(domain)
      );

      if (!scraper) {
        throw new Error(`Unsupported domain: ${domain}`);
      }

      console.log(`Scraping product from ${domain} using ${scraper} scraper`);

      const productData = await this.supportedDomains[scraper](url);

      // Validate and standardize the data
      return this.standardizeProductData(productData, url);

    } catch (error) {
      console.error('Error scraping product:', error);
      throw new Error(`Failed to scrape product: ${error.message}`);
    }
  }

  standardizeProductData(data, url) {
    return {
      title: data.title || 'Unknown Product',
      price: data.price || 'N/A',
      originalPrice: data.originalPrice || null,
      currency: data.currency || 'USD',
      images: Array.isArray(data.images) ? data.images : [],
      description: data.description || '',
      brand: data.brand || null,
      category: data.category || 'clothing',
      sizes: Array.isArray(data.sizes) ? data.sizes : [],
      colors: Array.isArray(data.colors) ? data.colors : [],
      rating: data.rating || null,
      reviewCount: data.reviewCount || 0,
      availability: data.availability || 'Unknown',
      url: url,
      scrapedAt: new Date(),
      source: new URL(url).hostname
    };
  }

  async scrapeAmazon(url) {
    try {
      const response = await axios.get(url, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
          'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
          'Accept-Language': 'en-US,en;q=0.5',
          'Accept-Encoding': 'gzip, deflate',
          'Connection': 'keep-alive',
          'Upgrade-Insecure-Requests': '1'
        },
        timeout: 15000
      });

      const $ = cheerio.load(response.data);

      // Title
      const title = $('#productTitle').text().trim() ||
                   $('#title').text().trim() ||
                   $('h1.a-size-large').text().trim();

      // Price
      const price = $('.a-price .a-offscreen').first().text().trim() ||
                   $('#priceblock_ourprice').text().trim() ||
                   $('#priceblock_dealprice').text().trim() ||
                   $('.a-color-price').first().text().trim();

      // Original price (if on sale)
      const originalPrice = $('.a-text-price .a-offscreen').first().text().trim() ||
                           $('#priceblock_saleprice').text().trim();

      // Images
      const images = [];
      $('#altImages img, #imgTagWrapperId img').each((i, img) => {
        const src = $(img).attr('src') || $(img).attr('data-src');
        if (src && !src.includes('transparent-pixel') && !src.includes('data:image')) {
          // Convert to higher resolution if possible
          const highResSrc = src.replace(/._AC_.*?\./, '._AC_SL1500_.');
          images.push(highResSrc);
        }
      });

      // Brand
      const brand = $('#bylineInfo').text().trim() ||
                   $('.a-brand').text().trim();

      // Rating
      const ratingText = $('.a-icon-star .a-icon-alt').text().trim() ||
                        $('#acrPopover').text().trim();
      const rating = ratingText ? parseFloat(ratingText.split(' ')[0]) : null;

      // Review count
      const reviewCountText = $('#acrCustomerReviewText').text().trim();
      const reviewCount = reviewCountText ? parseInt(reviewCountText.replace(/[^\d]/g, '')) : 0;

      // Availability
      const availability = $('#availability').text().trim() ||
                          $('#outOfStock').text().trim() ||
                          'In Stock';

      // Description
      const description = $('#productDescription').text().trim() ||
                         $('#feature-bullets').text().trim();

      return {
        title,
        price,
        originalPrice: originalPrice !== price ? originalPrice : null,
        currency: 'USD',
        images: images.slice(0, 5), // Limit to 5 images
        brand,
        rating,
        reviewCount,
        availability,
        description,
        category: 'clothing'
      };
    } catch (error) {
      throw new Error(`Failed to scrape Amazon: ${error.message}`);
    }
  }

  async scrapeEbay(url) {
    try {
      const response = await axios.get(url, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
        },
        timeout: 10000
      });

      const $ = cheerio.load(response.data);

      const title = $('#x-item-title').text().trim() ||
                   $('h1.it-ttl').text().trim();

      const price = $('#x-item-price').text().trim() ||
                   $('.notranslate').first().text().trim();

      const images = [];
      $('#icThumbs img, #icThumbs a img').each((i, img) => {
        const src = $(img).attr('src') || $(img).attr('data-src');
        if (src) {
          images.push(src.replace(/s-l\d+/, 's-l1000')); // Higher resolution
        }
      });

      const condition = $('#x-item-condition').text().trim() ||
                       $('.condText').text().trim();

      return {
        title,
        price,
        currency: 'USD',
        images: images.slice(0, 5),
        availability: 'Available',
        category: 'clothing'
      };
    } catch (error) {
      throw new Error(`Failed to scrape eBay: ${error.message}`);
    }
  }

  async scrapeZara(url) {
    try {
      const response = await axios.get(url, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
          'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
          'Accept-Language': 'en-US,en;q=0.5',
          'Accept-Encoding': 'gzip, deflate',
          'Connection': 'keep-alive',
          'Upgrade-Insecure-Requests': '1'
        },
        timeout: 15000
      });

      const $ = cheerio.load(response.data);

      const title = $('[data-qa-qualifier="product-name"]').text().trim() ||
                   $('h1.product-name').text().trim();

      const price = $('[data-qa-qualifier="product-price"]').text().trim() ||
                   $('.price-current').text().trim();

      const originalPrice = $('.price-old').text().trim();

      const images = [];
      $('[data-qa-qualifier="product-image"] img, .product-detail-view__image img').each((i, img) => {
        const src = $(img).attr('src') || $(img).attr('data-src');
        if (src) {
          images.push(src);
        }
      });

      const description = $('[data-qa-qualifier="product-description"]').text().trim() ||
                         $('.product-detail__description').text().trim();

      return {
        title,
        price,
        originalPrice,
        currency: 'EUR',
        images: images.slice(0, 5),
        description,
        brand: 'Zara',
        availability: 'In Stock',
        category: 'clothing'
      };
    } catch (error) {
      throw new Error(`Failed to scrape Zara: ${error.message}`);
    }
  }

  async scrapeAsos(url) {
    try {
      const response = await axios.get(url, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
          'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
          'Accept-Language': 'en-US,en;q=0.5',
          'Accept-Encoding': 'gzip, deflate',
          'Connection': 'keep-alive',
          'Upgrade-Insecure-Requests': '1'
        },
        timeout: 15000
      });

      const $ = cheerio.load(response.data);

      const title = $('[data-testid="product-title"]').text().trim() ||
                   $('h1.jcdplp').text().trim();

      const price = $('[data-testid="product-price"]').text().trim() ||
                   $('.current-price').text().trim();

      const originalPrice = $('[data-testid="product-price-original"]').text().trim() ||
                           $('.previous-price').text().trim();

      const images = [];
      $('[data-testid="product-gallery-image"] img, .gallery-image img').each((i, img) => {
        const src = $(img).attr('src') || $(img).attr('data-src');
        if (src) {
          images.push(src.replace(/\$n_/, '$S_')); // Higher resolution
        }
      });

      const brand = $('[data-testid="product-brand"]').text().trim() ||
                   $('.brand-name').text().trim();

      const rating = $('[data-testid="product-rating"]').text().trim();
      const ratingValue = rating ? parseFloat(rating.split('/')[0]) : null;

      return {
        title,
        price,
        originalPrice,
        currency: 'GBP',
        images: images.slice(0, 5),
        brand,
        rating: ratingValue,
        availability: 'In Stock',
        category: 'clothing'
      };
    } catch (error) {
      throw new Error(`Failed to scrape ASOS: ${error.message}`);
    }
  }

  // Simplified scrapers for other sites using cheerio (faster but less reliable)
  async scrapeHM(url) {
    try {
      const response = await axios.get(url, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
        },
        timeout: 10000
      });

      const $ = cheerio.load(response.data);

      const title = $('.product-name').first().text().trim() ||
                   $('h1').first().text().trim();

      const price = $('.price-value').first().text().trim() ||
                   $('.current-price').first().text().trim();

      const images = [];
      $('.product-images img').each((i, img) => {
        const src = $(img).attr('src') || $(img).attr('data-src');
        if (src) images.push(src);
      });

      return {
        title,
        price,
        currency: 'USD',
        images: images.slice(0, 5),
        brand: 'H&M',
        availability: 'In Stock',
        category: 'clothing'
      };
    } catch (error) {
      throw new Error(`Failed to scrape H&M: ${error.message}`);
    }
  }

  async scrapeUniqlo(url) {
    try {
      const response = await axios.get(url, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
        },
        timeout: 10000
      });

      const $ = cheerio.load(response.data);

      const title = $('.product-name').first().text().trim() ||
                   $('h1').first().text().trim();

      const price = $('.price').first().text().trim() ||
                   $('.current-price').first().text().trim();

      const images = [];
      $('.product-image img').each((i, img) => {
        const src = $(img).attr('src') || $(img).attr('data-src');
        if (src) images.push(src);
      });

      return {
        title,
        price,
        currency: 'USD',
        images: images.slice(0, 5),
        brand: 'Uniqlo',
        availability: 'In Stock',
        category: 'clothing'
      };
    } catch (error) {
      throw new Error(`Failed to scrape Uniqlo: ${error.message}`);
    }
  }

  // Placeholder scrapers for remaining sites
  async scrapeEtsy(url) {
    // Etsy requires more complex scraping due to their anti-bot measures
    throw new Error('Etsy scraping not yet implemented');
  }

  async scrapeZalando(url) {
    throw new Error('Zalando scraping not yet implemented');
  }

  async scrapeMango(url) {
    throw new Error('Mango scraping not yet implemented');
  }

  async scrapePullAndBear(url) {
    throw new Error('Pull&Bear scraping not yet implemented');
  }
}

module.exports = new ProductScraperService();
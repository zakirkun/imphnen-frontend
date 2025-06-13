/**
 * URL Preview Utils - untuk scraping metadata dari URL
 */

// Fungsi untuk extract domain dari URL
export const extractDomain = (url) => {
  try {
    const domain = new URL(url).hostname;
    return domain.replace('www.', '');
  } catch {
    return 'unknown';
  }
};

// Fungsi untuk generate favicon URL
export const getFaviconUrl = (url) => {
  try {
    const domain = new URL(url).origin;
    return `${domain}/favicon.ico`;
  } catch {
    return null;
  }
};

// Fungsi untuk scrape metadata URL (menggunakan service eksternal)
export const scrapeUrlMetadata = async (url) => {
  try {
    // Validasi URL
    new URL(url);
    
    // Simulasi scraping - dalam implementasi nyata bisa menggunakan service seperti:
    // - LinkPreview API
    // - OpenGraph scraper service
    // - Custom backend endpoint
    
    const domain = extractDomain(url);
    
    // Data mock berdasarkan domain populer
    const mockData = {
      'github.com': {
        title: 'GitHub - Platform Development Terdepan',
        description: 'GitHub adalah platform untuk version control dan kolaborasi menggunakan Git.',
        image: 'https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png',
        domain: 'github.com'
      },
      'react.dev': {
        title: 'React - Library untuk User Interfaces',
        description: 'Library JavaScript untuk membangun user interfaces.',
        image: 'https://react.dev/favicon-32x32.png',
        domain: 'react.dev'
      },
      'youtube.com': {
        title: 'YouTube - Video Platform',
        description: 'Platform berbagi video terbesar di dunia.',
        image: 'https://www.youtube.com/s/desktop/12345678/img/favicon_144x144.png',
        domain: 'youtube.com'
      },
      'twitter.com': {
        title: 'Twitter - Social Media',
        description: 'Platform microblogging dan jejaring sosial.',
        image: 'https://abs.twimg.com/icons/apple-touch-icon-192x192.png',
        domain: 'twitter.com'
      }
    };

    // Return mock data atau data default
    return mockData[domain] || {
      title: `Link - ${domain}`,
      description: `Kunjungi ${domain} untuk informasi lebih lanjut.`,
      image: getFaviconUrl(url),
      domain: domain
    };

  } catch (error) {
    console.error('Error scraping URL:', error);
    return null;
  }
};

// Fungsi untuk detect URL dalam teks
export const detectUrlsInText = (text) => {
  const urlRegex = /(https?:\/\/[^\s]+)/g;
  return text.match(urlRegex) || [];
};

// Fungsi untuk format URL display
export const formatUrlDisplay = (url, maxLength = 50) => {
  try {
    const urlObj = new URL(url);
    const path = urlObj.pathname + urlObj.search;
    const displayUrl = urlObj.hostname + path;
    
    if (displayUrl.length > maxLength) {
      return displayUrl.substring(0, maxLength - 3) + '...';
    }
    
    return displayUrl;
  } catch {
    return url.length > maxLength ? url.substring(0, maxLength - 3) + '...' : url;
  }
};

// Fungsi untuk validate URL
export const isValidUrl = (string) => {
  try {
    new URL(string);
    return true;
  } catch {
    return false;
  }
}; 
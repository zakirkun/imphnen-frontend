import { useState, useEffect } from 'react';
import { FaExternalLinkAlt, FaGlobe } from 'react-icons/fa';
import { scrapeUrlMetadata, formatUrlDisplay } from '../utils/urlPreview';

const URLPreviewCard = ({ url, className = '' }) => {
  const [metadata, setMetadata] = useState(null);
  const [loading, setLoading] = useState(true);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    const fetchMetadata = async () => {
      if (!url) return;
      
      setLoading(true);
      try {
        const data = await scrapeUrlMetadata(url);
        setMetadata(data);
      } catch (error) {
        console.error('Failed to fetch metadata:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchMetadata();
  }, [url]);

  if (loading) {
    return (
      <div className={`bg-gray-50 border border-gray-200 rounded-xl p-4 animate-pulse ${className}`}>
        <div className="flex gap-3">
          <div className="w-16 h-16 bg-gray-300 rounded-lg flex-shrink-0"></div>
          <div className="flex-1 space-y-2">
            <div className="h-4 bg-gray-300 rounded w-3/4"></div>
            <div className="h-3 bg-gray-300 rounded w-full"></div>
            <div className="h-3 bg-gray-300 rounded w-1/2"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!metadata) {
    return (
      <a 
        href={url} 
        target="_blank" 
        rel="noopener noreferrer" 
        className={`block bg-blue-50 border border-blue-200 rounded-xl p-4 text-blue-600 hover:bg-blue-100 transition-colors group ${className}`}
      >
        <div className="flex items-center gap-2">
          <FaGlobe className="text-sm flex-shrink-0" />
          <span className="text-sm font-medium truncate">{formatUrlDisplay(url)}</span>
          <FaExternalLinkAlt className="text-xs opacity-50 group-hover:opacity-100 transition-opacity" />
        </div>
      </a>
    );
  }

  return (
    <a 
      href={url} 
      target="_blank" 
      rel="noopener noreferrer" 
      className={`block bg-white border border-gray-200 rounded-xl p-4 hover:shadow-md hover:border-blue-300 transition-all group ${className}`}
    >
      <div className="flex gap-3">
        {/* Thumbnail/Favicon */}
        <div className="w-16 h-16 flex-shrink-0">
          {metadata.image && !imageError ? (
            <img 
              src={metadata.image} 
              alt={metadata.title}
              className="w-full h-full object-cover rounded-lg"
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg flex items-center justify-center">
              <FaGlobe className="text-blue-500 text-xl" />
            </div>
          )}
        </div>
        
        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-1">
            <h3 className="font-semibold text-gray-800 text-sm line-clamp-2 group-hover:text-blue-600 transition-colors">
              {metadata.title}
            </h3>
            <FaExternalLinkAlt className="text-gray-400 text-xs mt-1 flex-shrink-0 group-hover:text-blue-500 transition-colors" />
          </div>
          
          {metadata.description && (
            <p className="text-gray-600 text-xs mb-2 line-clamp-2">
              {metadata.description}
            </p>
          )}
          
          <div className="flex items-center gap-1 text-xs text-gray-500">
            <FaGlobe className="text-xs" />
            <span className="truncate">{metadata.domain}</span>
          </div>
        </div>
      </div>
    </a>
  );
};

export default URLPreviewCard; 
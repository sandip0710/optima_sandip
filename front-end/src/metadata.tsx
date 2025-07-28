import React, { useEffect } from 'react';
import { useTheme } from 'styled-components';

// Helper function to manage meta tags, title, and favicon dynamically
const updateHead = (title: string, description: string, favicon: string, metaTags: Record<string, string>) => {
  // Set the title
  document.title = title;

  // Set or update the favicon
  let faviconLink = document.querySelector("link[rel='icon']") as HTMLLinkElement;
  if (!faviconLink) {
    faviconLink = document.createElement('link');
    faviconLink.rel = 'icon';
    document.head.appendChild(faviconLink);
  }
  faviconLink.href = favicon;

  // Set or update meta tags dynamically
  Object.entries(metaTags).forEach(([name, content]) => {
    let metaTag = document.querySelector(`meta[name="${name}"]`) as HTMLMetaElement;
    if (!metaTag) {
      metaTag = document.createElement('meta');
      metaTag.name = name;
      document.head.appendChild(metaTag);
    }
    metaTag.content = content;
  });
};

const DynamicHeadElements: React.FC = () => {
  const theme = useTheme()
  useEffect(() => {
    // Example dynamic data (could come from state or props)
    const title = theme.name;
    const description =theme.description;
    const favicon = theme.icon;  // Path to the favicon image
    const metaTags = {
      description: theme.description,
      author: theme.author,
      keywords:theme.keywords
    };

    // Update the head elements (title, favicon, and meta tags)
    updateHead(title, description, favicon, metaTags);

    // Cleanup (optional but good practice for dynamically added elements)
    return () => {
      // The document.title is a global property, so it's not necessary to remove it
      // Remove the dynamically created favicon and meta tags
      const faviconLink = document.querySelector("link[rel='icon']");
      faviconLink?.remove();

      Object.keys(metaTags).forEach(name => {
        const metaTag = document.querySelector(`meta[name="${name}"]`);
        metaTag?.remove();
      });
    };
  }, []); // Empty dependency array ensures this effect runs once when the component mounts

  return <></>;
};

export default DynamicHeadElements;

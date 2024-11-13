import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import { useParams } from 'react-router-dom';

declare global {
  interface Window {
    FB: any;
    fbAsyncInit: () => void;
  }
}



export const FacebookScreen: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const title = 'Zotok Campaign';
  const description = 'Description about Campaign';
  const imageUrl = 'https://www.zotok.ai/HomePageSlider/Slide_01.png';

  const [isSdkLoaded, setIsSdkLoaded] = useState(false);

  useEffect(() => {
    // Load the Facebook SDK if not already loaded
    if (!window.FB) {
      console.log('Loading Facebook SDK...');
      ((d: Document, s: string, id: string) => {
        const fjs = d.getElementsByTagName(s)[0] as HTMLScriptElement | null;
        if (d.getElementById(id)) return;
        const js = d.createElement(s) as HTMLScriptElement;
        js.id = id;
        js.src = 'https://connect.facebook.net/en_US/sdk.js';

        if (fjs && fjs.parentNode) {
          fjs.parentNode.insertBefore(js, fjs);
        }
      })(document, 'script', 'facebook-jssdk');
    }

    // Initialize Facebook SDK
    window.fbAsyncInit = function () {
      console.log('Initializing Facebook SDK...');
      window.FB.init({
        appId: '344418548727963', // Replace with your Facebook App ID
        autoLogAppEvents: true,
        xfbml: true,
        version: 'v10.0',
      });

      // Confirm SDK loaded
      setIsSdkLoaded(true);
      console.log('Facebook SDK loaded.');
    };
  }, []);

  useEffect(() => {
    // Only call shareOnFacebook when the SDK is fully loaded and window.FB is available
    if (isSdkLoaded && window.FB && typeof window.FB.ui === 'function') {
      console.log('Calling shareOnFacebook...');
      shareOnFacebook();
    } else {
      console.log('SDK not fully loaded yet, retrying...');
    }
  }, [isSdkLoaded]);

  const shareOnFacebook = () => {
    if (!window.FB || typeof window.FB.ui !== 'function') {
      console.error('Facebook SDK not loaded. Unable to share.');
      return;
    }

    window.FB.ui(
      {
        display: 'popup',
        method: 'share',
        href: 'https://app-qa.zono.digital/admin/thread', // Update as needed
      },
      function (response: any) {
        if (response && !response.error_message) {
          console.log('Post was shared');
        } else {
          console.error('Error while sharing:', response);
        }
      }
    );
  };

  return (
    <div>
      <Helmet>
        <title>{title || 'Default Title'}</title>
        <meta name="description" content={description || 'Default description'} />
        <meta property="og:url" content="https://app-qa.zono.digital/admin/thread" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={title || 'Default Title'} />
        <meta property="og:description" content={description || 'Default description'} />
        <meta property="og:image" content={imageUrl} />
        <meta property="og:image:type" content="image/*" />
        <meta property="og:quote" content="quote description" />
        <meta property="og:hashtag" content="#defaultHashtag" />
      </Helmet>
    </div>
  );
};

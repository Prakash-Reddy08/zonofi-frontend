import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import { useLocation, useParams } from 'react-router-dom';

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
  const location = useLocation();
  const campaignId = location.pathname.split('/')[3];

  React.useEffect(() => {
    console.log('campaignId', campaignId);
  }, [campaignId]);
  return (
    <div>
      <Helmet>
        <title>{title || 'Default Title'}</title>
        <meta
          name="description"
          content={description || 'Default description'}
        />
        <meta
          property="og:url"
          content="https://app-qa.zono.digital/admin/thread"
        />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={title || 'Default Title'} />
        <meta
          property="og:description"
          content={description || 'Default description'}
        />

        <meta property="og:image:type" content="image/*" />
        <meta property="og:quote" content="quote description" />
        <meta property="og:hashtag" content="#defaultHashtag" />
      </Helmet>
    </div>
  );
};

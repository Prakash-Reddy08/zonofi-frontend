import React, { useEffect, useState } from 'react';
import './policyScreen.scss';
import parse from 'html-react-parser';

export const CancellationRefundPolicy: React.FC = () => {
  const [htmlContent, setHtmlContent] = useState('');

  useEffect(() => {
    const fetchHtml = async () => {
      try {
        const response = await fetch(
          'https://zono-digital-qa-media-public.s3.ap-south-1.amazonaws.com/legal/cancellationRefundPolicy.html'
        );
        const text = await response.text();
        setHtmlContent(text);
      } catch (error) {
        console.error('Error fetching HTML:', error);
        setHtmlContent(
          '<p class="error-message primary-font-regular">Something went wrong</p>'
        );
      }
    };

    fetchHtml();
  }, []);

  return <div className="prose max-w-none">{parse(htmlContent)}</div>;
};

export default CancellationRefundPolicy;

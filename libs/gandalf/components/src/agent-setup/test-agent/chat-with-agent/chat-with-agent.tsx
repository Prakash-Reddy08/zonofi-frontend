import React, { useRef } from 'react';

export const ChatWithAgent: React.FC = () => {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  return (
    <div className="chat-with-agent" style={{ flex: 1 }}>
      <iframe
        src="https://playground-qa.zotok.ai/"
        ref={iframeRef}
        title="Streamlit App"
        width="100%"
        height="100%"
        frameBorder="0"
        allowFullScreen
      />
    </div>
  );
};

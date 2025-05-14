import 'survey-core/survey-core.css';
import 'survey-creator-core/survey-creator-core.css';
import React from 'react';
import { SurveyCreator, SurveyCreatorComponent } from 'survey-creator-react';
import { FullFileBrowser } from 'chonky';

export const SellerSurveyCreator: React.FC = () => {
  const options = {};
  const creator = new SurveyCreator(options);

  const files = [
    { id: 'lht', name: 'Projects', isDir: true },
    {
      id: 'mcd',
      name: 'chonky-sphere-v2.png',
      thumbnailUrl: 'https://chonky.io/chonky-sphere-v2.png',
    },
  ];
  const folderChain = [{ id: 'xcv', name: 'Demo', isDir: true }];
  return (
    <div
      style={{
        margin: 8,
        borderRadius: 6,
        flex: 1,
      }}
    >
      <FullFileBrowser files={files} folderChain={folderChain} />
    </div>
  );

  return (
    <div
      style={{
        margin: 8,
        borderRadius: 6,
        flex: 1,
      }}
    >
      <SurveyCreatorComponent creator={creator} />
    </div>
  );
};

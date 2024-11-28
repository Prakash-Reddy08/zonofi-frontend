import React, { useContext } from 'react';
import { CreateCampaignView } from '@zonofi/seller-rtk-store';
import './chat-drawer-create-campaign-from-template.scss';
import { ThemeContext } from '@zonofi/shared';
import { CreateCampaignTemplatesCarousel } from './create-campaign-templates-carousel';
interface ChatDrawerCreateCampaignFromTemplateProps {
  setCreateCampaignFrom: React.Dispatch<
    React.SetStateAction<CreateCampaignView>
  >;
}

export interface CreateCampaignTemplateCard {
  name: string;
  title: string;
  campaignName: string;
  description: string;
  callToAction: string;
  image?: string | null;
  onKnowMore: () => void;
  onMayBeLater: () => void;
}

const templates: CreateCampaignTemplateCard[] = [
  {
    name: 'Template 1',
    title: 'Waghmare',
    campaignName: 'Campaign name appears here',
    description: 'Amazing offer on your description goes here.',
    callToAction: 'Hurry up!!! Get your exclusive quote today.',
    image: null, // Replace null with an image URL if available
    onKnowMore: () => alert('Know More clicked!'),
    onMayBeLater: () => alert('Maybe Later clicked!'),
  },
  {
    name: 'Template 2',
    title: 'abc',
    campaignName: 'Another campaign',
    description: 'Another description for your campaign.',
    callToAction: "Don't miss out on this offer!",
    image: null,
    onKnowMore: () => alert('Know More for Template 2'),
    onMayBeLater: () => alert('Maybe Later for Template 2'),
  },
];
export const ChatDrawerCreateCampaignFromTemplate: React.FC<
  ChatDrawerCreateCampaignFromTemplateProps
> = () => {
  const { theme } = useContext(ThemeContext);

  return (
    <div className="campaign-template">
      <div className="campaign-template-header">
        <div
          className="campaign-template-header-title"
          style={{ ...theme.fontConfig.semiBold }}
        >
          Custom Template
        </div>
        <div
          className="campaign-template-header-subtitle"
          style={{ ...theme.fontConfig.light }}
        >
          Choose from existing templates
        </div>
      </div>
      <div className="campaign-template-carousel">
        <CreateCampaignTemplatesCarousel templates={templates} />
      </div>
      <div className="campaign-template-footer">footer</div>
    </div>
  );
};

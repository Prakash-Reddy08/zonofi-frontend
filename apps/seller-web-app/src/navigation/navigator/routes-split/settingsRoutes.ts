import { ALL_ROUTES } from '@zonofi/shared';
import { SalesTeamScreen } from '@zonofi/seller-components';
import { lazy } from 'react';

const TeamMembersListLayout = lazy(() =>
  import('../../../screens/team-members-list/team-list').then((m) => ({
    default: m.TeamMembersListLayout,
  }))
);
const SettingsLayout = lazy(() =>
  import('../../../screens/Settings/settings-layout').then((m) => ({
    default: m.SettingsLayout,
  }))
);
const ImportSettingsLayout = lazy(() =>
  import('../../../screens/ImportSettingsLayout/import-settings').then((m) => ({
    default: m.ImportSettingsLayout,
  }))
);
const WhatsAppOnboardingScreen = lazy(() =>
  import(
    '../../../screens/onboarding-stack/whatsapp-onboarding-screen/WhatsAppOnboardingScreen'
  ).then((m) => ({
    default: m.WhatsAppOnboardingScreen,
  }))
);
const WhatsappTemplateScreen = lazy(() =>
  import(
    '../../../screens/onboarding-stack/whatsapp-template-screen/WhatsappTemplateScreen'
  ).then((m) => ({
    default: m.WhatsappTemplateScreen,
  }))
);
const BankDetailsScreen = lazy(() =>
  import('../../../screens/BankDetails/bank-details-screen').then((m) => ({
    default: m.BankDetailsScreen,
  }))
);
const WhatsappTemplateManagerScreen = lazy(() =>
  import(
    '../../../screens/TemplateEditOrCreate/template-create-or-update'
  ).then((m) => ({
    default: m.WhatsappTemplateManagerScreen,
  }))
);
const MessageBotsSetting = lazy(() =>
  import('../../../screens/MessageBotsSetting/message-bot-setting').then(
    (m) => ({ default: m.MessageBotsSetting })
  )
);
const ZoFileManager = lazy(() =>
  import('../../../screens/seller-file-manager/seller-file-manager').then(
    (m) => ({
      default: m.ZoFileManager,
    })
  )
);

const PdfTemplate = lazy(() =>
  import('../../../screens/pdf-template/pdf-template').then((m) => ({
    default: m.PdfTemplate,
  }))
);
const AiAgentScreen = lazy(() =>
  import('../../../screens/ai-agent/ai-agent').then((m) => ({
    default: m.AiAgentScreen,
  }))
);
const MessageBotsResponsesScreen = lazy(() =>
  import(
    '../../../screens/message-bots-responses-screen/message-bots-responses-screen'
  ).then((m) => ({
    default: m.MessageBotsResponsesScreen,
  }))
);
const BotLibrary = lazy(() =>
  import('../../../screens/bot-library/bot-library').then((m) => ({
    default: m.BotLibrary,
  }))
);
const PreviewFlowScreen = lazy(() =>
  import('../../../screens/preview-flow-screen/preview-flow-screen').then(
    (m) => ({ default: m.PreviewFlowScreen })
  )
);
const CampaignTypeSelectionScreen = lazy(() =>
  import(
    '../../../screens/campaign-type-selection-screen/campaign-type-selection-screen'
  ).then((m) => ({
    default: m.CampaignTypeSelectionScreen,
  }))
);
const CampaignJTBDWhatsappSimulatorScreen = lazy(() =>
  import(
    '../../../screens/campaign-jtbd-whatsapp-simulator-screen/campaign-jtbd-whatsapp-simulator-screen'
  ).then((m) => ({
    default: m.CampaignJTBDWhatsappSimulatorScreen,
  }))
);
const CampaignJTBDFacebookSimulatorScreen = lazy(() =>
  import(
    '../../../screens/campaign-jtbd-facebook-simulator-screen/campaign-jtbd-facebook-simulator-screen'
  ).then((m) => ({
    default: m.CampaignJTBDFacebookSimulatorScreen,
  }))
);
const CampaignJTBDCreation = lazy(() =>
  import(
    '../../../screens/campaign-jtbd-creation/campaign-jtbd-creation/campaign-jtbd-creation'
  ).then((m) => ({
    default: m.CampaignJTBDCreation,
  }))
);

const SellerChatWidget = lazy(() =>
  import('../../../screens/chat-widget/seller-chat-widget').then((m) => ({
    default: m.SellerChatWidget,
  }))
);

const settingsRoutes = [
  {
    value: ALL_ROUTES.FIRM_DETAILS.path,
    element: SettingsLayout,
    permissions: ALL_ROUTES.FIRM_DETAILS.permissions,
  },
  {
    value: ALL_ROUTES.PRIVACYPOLICY_DETAILS.path,
    element: SettingsLayout,
    permissions: ALL_ROUTES.PRIVACYPOLICY_DETAILS.permissions,
  },
  {
    value: ALL_ROUTES.TERMSANDCONDITIONS_DETAILS.path,
    element: SettingsLayout,
    permissions: ALL_ROUTES.TERMSANDCONDITIONS_DETAILS.permissions,
  },
  {
    value: ALL_ROUTES.CANCELLATION_REFUND_DETAILS.path,
    element: SettingsLayout,
    permissions: ALL_ROUTES.CANCELLATION_REFUND_DETAILS.permissions,
  },
  {
    value: ALL_ROUTES.CREDENTIALS.path,
    element: SettingsLayout,
    permissions: ALL_ROUTES.CREDENTIALS.permissions,
  },
  {
    value: ALL_ROUTES.NOTIFICATIONS.path,
    element: SettingsLayout,
    permissions: ALL_ROUTES.NOTIFICATIONS.permissions,
  },
  {
    value: ALL_ROUTES.TEAM_INVITES_LIST.path,
    element: TeamMembersListLayout,
    permissions: ALL_ROUTES.TEAM_INVITES_LIST.permissions,
  },
  {
    value: ALL_ROUTES.SALES_TEAM_SCREEN.path,
    element: SalesTeamScreen,
    permissions: ALL_ROUTES.TEAM_INVITES_LIST.permissions,
  },
  {
    value: ALL_ROUTES.BULK_IMPORTS.path,
    element: ImportSettingsLayout,
    permissions: ALL_ROUTES.BULK_IMPORTS.permissions,
  },
  {
    value: ALL_ROUTES.WHATSAPP_ONBOARDING_SCREEN.path,
    element: WhatsAppOnboardingScreen,
    permissions: ALL_ROUTES.WHATSAPP_ONBOARDING_SCREEN.permissions,
  },
  {
    value: ALL_ROUTES.WHATSAPP_BOT_SETTING.path,
    element: SellerChatWidget,
    permissions: ALL_ROUTES.WHATSAPP_BOT_SETTING.permissions,
  },
  {
    value: ALL_ROUTES.AI_AGENT_WORKFLOWS.path,
    element: AiAgentScreen,
    permissions: ALL_ROUTES.AI_AGENT_WORKFLOWS.permissions,
  },
  {
    value: ALL_ROUTES.AI_AGENT_WORKFLOWS_RESPONSES.path,
    element: MessageBotsResponsesScreen,
    permissions: ALL_ROUTES.AI_AGENT_WORKFLOWS_RESPONSES.permissions,
  },
  {
    value: ALL_ROUTES.AI_AGENT_TASKS.path,
    element: AiAgentScreen,
    permissions: ALL_ROUTES.AI_AGENT_TASKS.permissions,
  },
  {
    value: ALL_ROUTES.AI_AGENT_INTENTS.path,
    element: AiAgentScreen,
    permissions: ALL_ROUTES.AI_AGENT_INTENTS.permissions,
  },
  {
    value: ALL_ROUTES.AI_AGENT_KNOWLEDGE.path,
    element: AiAgentScreen,
    permissions: ALL_ROUTES.AI_AGENT_KNOWLEDGE.permissions,
  },
  {
    value: ALL_ROUTES.AI_AGENT_GUIDANCE.path,
    element: AiAgentScreen,
    permissions: ALL_ROUTES.AI_AGENT_GUIDANCE.permissions,
  },
  {
    value: ALL_ROUTES.AI_AGENT_AUDIENCE.path,
    element: AiAgentScreen,
    permissions: ALL_ROUTES.AI_AGENT_AUDIENCE.permissions,
  },
  {
    value: ALL_ROUTES.AI_AGENT_SETTINGS.path,
    element: AiAgentScreen,
    permissions: ALL_ROUTES.AI_AGENT_SETTINGS.permissions,
  },
  {
    value: ALL_ROUTES.BOTLIBRARY.path,
    element: BotLibrary,
    permissions: ALL_ROUTES.BOTLIBRARY.permissions,
  },
  {
    value: ALL_ROUTES.MESSAGE_BOTS_SETTING.path,
    element: MessageBotsSetting,
    permissions: ALL_ROUTES.MESSAGE_BOTS_SETTING.permissions,
  },
  {
    value: ALL_ROUTES.WHATSAPP_TEMPLATE_DETAILS.path,
    element: WhatsappTemplateScreen,
    permissions: ALL_ROUTES.WHATSAPP_TEMPLATE_DETAILS.permissions,
  },
  {
    value: ALL_ROUTES.FILE_MANAGER.path,
    element: ZoFileManager,
    permissions: ALL_ROUTES.FILE_MANAGER.permissions,
  },
  {
    value: ALL_ROUTES.PDF_TEMPLATE.path,
    element: PdfTemplate,
    permissions: ALL_ROUTES.PDF_TEMPLATE.permissions,
  },
  {
    value: ALL_ROUTES.BANK_DETAILS.path,
    element: BankDetailsScreen,
    permissions: ALL_ROUTES.BANK_DETAILS.permissions,
  },
  {
    value: ALL_ROUTES.WHATSAPP_TEMPLATE_MANAGER.path,
    element: WhatsappTemplateManagerScreen,
    permissions: ALL_ROUTES.WHATSAPP_TEMPLATE_MANAGER.permissions,
  },
  {
    value: ALL_ROUTES.PREVIEW_FLOW.path,
    element: PreviewFlowScreen,
    permissions: ALL_ROUTES.PREVIEW_FLOW.permissions,
  },
  {
    value: ALL_ROUTES.JTBD_CREATE_CAMPAIGN.path,
    element: CampaignJTBDCreation,
    permissions: ALL_ROUTES.JTBD_CREATE_CAMPAIGN.permissions,
  },
  {
    value: ALL_ROUTES.CAMPAIGN_JTBD_TYPE_SELECTION_PAGE.path,
    element: CampaignTypeSelectionScreen,
    permissions: ALL_ROUTES.CAMPAIGN_JTBD_TYPE_SELECTION_PAGE.permissions,
  },
  {
    value: ALL_ROUTES.WHATSAPP_CAMPAIGN_SIMULATOR_PAGE.path,
    element: CampaignJTBDWhatsappSimulatorScreen,
    permissions: ALL_ROUTES.WHATSAPP_CAMPAIGN_SIMULATOR_PAGE.permissions,
  },
  {
    value: ALL_ROUTES.FACEBOOK_CAMPAIGN_SIMULATOR_PAGE.path,
    element: CampaignJTBDFacebookSimulatorScreen,
    permissions: ALL_ROUTES.FACEBOOK_CAMPAIGN_SIMULATOR_PAGE.permissions,
  },
];

export default settingsRoutes;

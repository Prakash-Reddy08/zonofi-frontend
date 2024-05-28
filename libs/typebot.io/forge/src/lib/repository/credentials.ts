import { anthropicBlock } from '../blocks/anthropic'
import { anthropicCredentialsSchema } from '../blocks/anthropic/schemas'
import { calComBlock } from '../blocks/calCom'
import { calComCredentialsSchema } from '../blocks/calCom/schemas'
import { chatNodeBlock } from '../blocks/chatNode'
import { chatNodeCredentialsSchema } from '../blocks/chatNode/schemas'
import { difyAiBlock } from '../blocks/difyAi'
import { difyAiCredentialsSchema } from '../blocks/difyAi/schemas'
import { elevenlabsBlock } from '../blocks/elevenlabs'
import { elevenlabsCredentialsSchema } from '../blocks/elevenlabs/schemas'
import { mistralBlock } from '../blocks/mistral'
import { mistralCredentialsSchema } from '../blocks/mistral/schemas'
import { openRouterBlock } from '../blocks/openRouter'
import { openRouterCredentialsSchema } from '../blocks/openRouter/schemas'
import { openAIBlock } from '../blocks/openai'
import { openAICredentialsSchema } from '../blocks/openai/schemas'
import { qrCodeBlock } from '../blocks/qrcode'
import { qrCodeCredentialsSchema } from '../blocks/qrcode/schemas'
import { togetherAiBlock } from '../blocks/togetherAi'
import { togetherAiCredentialsSchema } from '../blocks/togetherAi/schemas'
import { zemanticAiBlock } from '../blocks/zemanticAi'
import { zemanticAiCredentialsSchema } from '../blocks/zemanticAi/schemas'

export const forgedCredentialsSchemas = {
  [openAIBlock.id]: openAICredentialsSchema,
  [zemanticAiBlock.id]: zemanticAiCredentialsSchema,
  [calComBlock.id]: calComCredentialsSchema,
  [chatNodeBlock.id]: chatNodeCredentialsSchema,
  [qrCodeBlock.id]: qrCodeCredentialsSchema,
  [difyAiBlock.id]: difyAiCredentialsSchema,
  [mistralBlock.id]: mistralCredentialsSchema,
  [elevenlabsBlock.id]: elevenlabsCredentialsSchema,
  [anthropicBlock.id]: anthropicCredentialsSchema,
  [togetherAiBlock.id]: togetherAiCredentialsSchema,
  [openRouterBlock.id]: openRouterCredentialsSchema,
}

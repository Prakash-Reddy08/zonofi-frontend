import { anthropicBlock } from '../blocks/anthropic'
import { calComBlock } from '../blocks/calCom'
import { chatNodeBlock } from '../blocks/chatNode'
import { difyAiBlock } from '../blocks/difyAi'
import { elevenlabsBlock } from '../blocks/elevenlabs'
import { mistralBlock } from '../blocks/mistral'
import { openRouterBlock } from '../blocks/openRouter'
import { openAIBlock } from '../blocks/openai'
import { qrCodeBlock } from '../blocks/qrcode'
import { togetherAiBlock } from '../blocks/togetherAi'
import { zemanticAiBlock } from '../blocks/zemanticAi'

export const forgedBlocks = {
  [openAIBlock.id]: openAIBlock,
  [zemanticAiBlock.id]: zemanticAiBlock,
  [calComBlock.id]: calComBlock,
  [chatNodeBlock.id]: chatNodeBlock,
  [qrCodeBlock.id]: qrCodeBlock,
  [difyAiBlock.id]: difyAiBlock,
  [mistralBlock.id]: mistralBlock,
  [elevenlabsBlock.id]: elevenlabsBlock,
  [anthropicBlock.id]: anthropicBlock,
  [togetherAiBlock.id]: togetherAiBlock,
  [openRouterBlock.id]: openRouterBlock,
}

import { decryptV2, isNotEmpty } from '@typebot.io/lib'
import {
  ChatCompletionOpenAIOptions,
  OpenAICredentials,
} from '@typebot.io/schemas'
import { SessionState } from '@typebot.io/schemas'
import { OpenAIStream } from 'ai'
import { parseVariableNumber } from '@typebot.io/variables'
import { ClientOptions, OpenAI } from 'openai'
import { defaultOpenAIOptions } from '@typebot.io/schemas'
import { getCredentials } from '../../queries/getCredentials'

export const getOpenAIChatCompletionStream = async (
  state: SessionState,
  options: ChatCompletionOpenAIOptions,
  messages: OpenAI.Chat.ChatCompletionMessageParam[]
) => {
  if (!options.credentialsId) return
  const credentials = await getCredentials(options.credentialsId)
  if (!credentials) {
    console.error('Could not find credentials in database')
    return
  }
  const { apiKey } = (await decryptV2(
    credentials.data,
    credentials.iv
  )) as OpenAICredentials['data']

  const { typebot } = state.typebotsQueue[0]
  const temperature = parseVariableNumber(typebot.variables)(
    options.advancedSettings?.temperature
  )

  const config = {
    apiKey,
    baseURL: options.baseUrl,
    defaultHeaders: {
      'api-key': apiKey,
    },
    defaultQuery: isNotEmpty(options.apiVersion)
      ? {
        'api-version': options.apiVersion,
      }
      : undefined,
  } satisfies ClientOptions

  const openai = new OpenAI(config)

  const response = await openai.chat.completions.create({
    model: options.model ?? defaultOpenAIOptions.model,
    temperature,
    stream: true,
    messages,
  })

  return OpenAIStream(response)
}

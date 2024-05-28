//@ts-nocheck
// import { forgedBlocks } from '@typebot.io/forge'
// import { ForgedBlock } from '@typebot.io/forge'
import { Block } from '../schema'

export const isForgedBlock = (block: Block): block is any =>
  block.type in any
export const isForgedBlockType = (
  type: Block['type']
): type is any['type'] => type in any

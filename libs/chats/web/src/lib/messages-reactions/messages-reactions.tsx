import { Emoji } from 'emoji-picker-react'
import React from 'react'

interface MessageReactionProps {
    reactionId: string;
}

export const MessagesReactions: React.FC<MessageReactionProps> = ({reactionId}) => {
  return (
    <div className='message-reaction-container'>
        <Emoji unified={reactionId} size={12}/>
    </div>
  )
}

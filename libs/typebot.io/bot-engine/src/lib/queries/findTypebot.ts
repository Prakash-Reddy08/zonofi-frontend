import { prisma } from '@typebot.io/lib'

type Props = {
  id: string
  userId?: string
}

export const findTypebot = ({ id, userId }: Props) =>
  (prisma?.typebot as any)?.findFirst({
    where: { id, workspace: { members: { some: { userId } } } },
    select: {
      version: true,
      id: true,
      groups: true,
      events: true,
      edges: true,
      settings: true,
      theme: true,
      variables: true,
      isArchived: true,
    },
  })

import { prisma } from '@typebot.io/lib'

export const getCredentials = async (credentialsId: string) =>
  prisma.credentials.findUnique({
    where: { id: credentialsId },
  })

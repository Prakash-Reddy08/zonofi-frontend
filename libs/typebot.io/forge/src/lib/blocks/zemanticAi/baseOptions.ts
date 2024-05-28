import { option } from '../../core'

export const baseOptions = option.object({
  projectId: option.string.layout({
    placeholder: 'Select a project',
    fetcher: 'fetchProjects',
  }),
})

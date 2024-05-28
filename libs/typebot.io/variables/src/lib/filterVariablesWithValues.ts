import { isDefined } from '@typebot.io/lib'
// import { Variable, VariableWithValue } from '@typebot.io/schemas'

export const filterNonSessionVariablesWithValues = (
  variables: any[]
): any[] =>
  variables.filter(
    (variable) => isDefined(variable.value) && !variable.isSessionVariable
  ) as any[]

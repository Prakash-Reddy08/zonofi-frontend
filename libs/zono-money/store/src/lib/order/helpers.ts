import { FieldDefinition, JsonSchema } from './order-model';

interface NestedFieldDefinition extends FieldDefinition {
  fields?: Record<string, NestedFieldDefinition>;
}

function convertSchemaToFields(
  schema: JsonSchema
): Record<string, NestedFieldDefinition> {
  if (schema.type !== 'object' || !schema.properties) {
    return {};
  }

  const fields: Record<string, NestedFieldDefinition> = {};
  const requiredFields = new Set(schema.required || []);

  for (const [key, propSchema] of Object.entries(schema.properties)) {
    const fieldDef: NestedFieldDefinition = {
      required: requiredFields.has(key),
      type: mapJsonSchemaType(propSchema.type),
    };

    // Add constraints if they exist
    if (
      propSchema.maxLength !== undefined ||
      propSchema.minLength !== undefined
    ) {
      fieldDef.constraints = {};
      if (propSchema.maxLength !== undefined)
        fieldDef.constraints.maxLength = propSchema.maxLength;
      if (propSchema.minLength !== undefined)
        fieldDef.constraints.minLength = propSchema.minLength;
    }

    if (propSchema?.type === 'string' && propSchema?.format !== undefined) {
      fieldDef['format'] = propSchema.format;
    }

    // Handle nested objects - keep the hierarchy
    if (propSchema.type === 'object' && propSchema.properties) {
      fieldDef.type = 'object';
      fieldDef.fields = convertSchemaToFields(propSchema);
    }

    fields[key] = fieldDef;
  }

  return fields;
}

function mapJsonSchemaType(jsonType: string): string {
  switch (jsonType) {
    case 'string':
      return 'string';
    case 'number':
    case 'int':
    case 'integer':
      return 'number';
    case 'boolean':
      return 'boolean';
    case 'object':
      return 'object';
    case 'array':
      return 'array';
    case 'date-time':
      return 'date-time';
    default:
      return 'any';
  }
}

export { convertSchemaToFields, mapJsonSchemaType };

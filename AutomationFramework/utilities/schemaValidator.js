import Ajv from 'ajv';

const ajv = new Ajv({ allErrors: true });

export function validateSchema(schema, body) {
  const validate = ajv.compile(schema);
  const valid = validate(body);
  return { valid, errors: ajv.errorsText(validate.errors) };
}

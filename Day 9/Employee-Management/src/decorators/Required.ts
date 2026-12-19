/** Stores required property names for each class prototype. */
const requiredProperties = new WeakMap<object, string[]>();

/** Property decorator: marks a property as required. */
export function Required(target: object, propertyKey: string | symbol): void {
  const key = String(propertyKey);
  const existing = requiredProperties.get(target) ?? [];

  if (!existing.includes(key)) {
    requiredProperties.set(target, [...existing, key]);
  }

  console.log(`[Required] Validation enabled for property: ${key}`);
}

/** Validates all properties marked with @Required on the instance's prototype. */
export function validateRequiredProperties(instance: object): void {
  const prototype = Object.getPrototypeOf(instance) as object;
  const properties = requiredProperties.get(prototype) ?? [];

  for (const property of properties) {
    const value: unknown = (instance as Record<string, unknown>)[property];
    const isMissing = value === undefined || value === null ||
      (typeof value === "string" && value.trim().length === 0);

    if (isMissing) {
      const message = `[Required] Validation failed: ${property} is required.`;
      console.error(message);
      throw new Error(message);
    }

    console.log(`[Required] Validation passed: ${property}`);
  }
}

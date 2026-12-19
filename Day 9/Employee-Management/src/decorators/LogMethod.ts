/** Method decorator that logs when the decorated method is called. */
export function LogMethod(
  target: object,
  propertyKey: string | symbol,
  descriptor: PropertyDescriptor
): PropertyDescriptor {
  const originalMethod = descriptor.value as (...args: unknown[]) => unknown;
  const methodName = String(propertyKey);

  descriptor.value = function (...args: unknown[]): unknown {
    console.log(`[LogMethod] Executing method: ${methodName}`);
    return originalMethod.apply(this, args);
  };

  return descriptor;
}

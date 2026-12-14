/** Class decorator that logs the decorated class name. */
export function LogClass<T extends { new (...args: any[]): object }>(constructor: T): T {
  console.log(`[LogClass] Class decorated: ${constructor.name}`);
  return constructor;
}

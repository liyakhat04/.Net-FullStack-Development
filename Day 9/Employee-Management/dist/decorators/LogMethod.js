"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LogMethod = LogMethod;
/** Method decorator that logs when the decorated method is called. */
function LogMethod(target, propertyKey, descriptor) {
    const originalMethod = descriptor.value;
    const methodName = String(propertyKey);
    descriptor.value = function (...args) {
        console.log(`[LogMethod] Executing method: ${methodName}`);
        return originalMethod.apply(this, args);
    };
    return descriptor;
}

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Required = Required;
exports.validateRequiredProperties = validateRequiredProperties;
/** Stores required property names for each class prototype. */
const requiredProperties = new WeakMap();
/** Property decorator: marks a property as required. */
function Required(target, propertyKey) {
    const key = String(propertyKey);
    const existing = requiredProperties.get(target) ?? [];
    if (!existing.includes(key)) {
        requiredProperties.set(target, [...existing, key]);
    }
    console.log(`[Required] Validation enabled for property: ${key}`);
}
/** Validates all properties marked with @Required on the instance's prototype. */
function validateRequiredProperties(instance) {
    const prototype = Object.getPrototypeOf(instance);
    const properties = requiredProperties.get(prototype) ?? [];
    for (const property of properties) {
        const value = instance[property];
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

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LogClass = LogClass;
/** Class decorator that logs the decorated class name. */
function LogClass(constructor) {
    console.log(`[LogClass] Class decorated: ${constructor.name}`);
    return constructor;
}

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getOriginUrl = getOriginUrl;
function getOriginUrl() {
    return process.env.NODE_ENVIRONMENT === "development"
        ? process.env.DEV_FRONTEND_URL || ''
        : process.env.PROD_FRONTEND_URL || '';
}

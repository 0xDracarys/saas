"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.KEYWORD_DICTIONARY = void 0;
exports.findNodeDefinition = findNodeDefinition;
const types_1 = require("./types");
exports.KEYWORD_DICTIONARY = {
    // Triggers
    MONITOR: {
        type: 'n8n-nodes-base.webhook',
        typeVersion: 1,
        extractors: (input) => ({
            path: input.match(/monitor\s+(?:on\s+)?([a-zA-Z0-9_-]+)/i)?.[1] || 'webhook',
            httpMethod: 'POST',
            responseMode: 'onReceived'
        })
    },
    WEBHOOK: {
        type: 'n8n-nodes-base.webhook',
        typeVersion: 1,
        extractors: (input) => ({
            path: input.match(/webhook\s+(?:on\s+)?([a-zA-Z0-9_-]+)/i)?.[1] || 'webhook',
            httpMethod: 'POST',
            responseMode: 'onReceived'
        })
    },
    RECEIVED: {
        type: 'n8n-nodes-base.webhook',
        typeVersion: 1,
        extractors: (input) => ({
            path: 'webhook',
            httpMethod: 'POST',
            responseMode: 'onReceived'
        })
    },
    // Actions
    SAVE: {
        type: 'n8n-nodes-base.googleSheets',
        typeVersion: 4,
        extractors: (input) => {
            const sheetId = input.match(/sheet\s+([a-zA-Z0-9_-]+)/i)?.[1];
            return {
                operation: 'append',
                sheetId: { mode: 'id', value: sheetId || '' },
                range: 'A:Z'
            };
        }
    },
    APPEND: {
        type: 'n8n-nodes-base.googleSheets',
        typeVersion: 4,
        extractors: (input) => {
            const sheetId = input.match(/sheet\s+([a-zA-Z0-9_-]+)/i)?.[1];
            return {
                operation: 'append',
                sheetId: { mode: 'id', value: sheetId || '' },
                range: 'A:Z'
            };
        }
    },
    POST: {
        type: 'n8n-nodes-base.slack',
        typeVersion: 2,
        extractors: (input) => {
            const channel = input.match(/#([a-zA-Z0-9_-]+)/)?.[1];
            const text = input.match(/says\s+"([^"]+)"/)?.[1] || input.match(/says\s+'([^']+)'/)?.[1] || 'Hello world';
            return {
                resource: 'message',
                operation: 'post',
                channel: channel ? channel : 'general',
                text: text
            };
        }
    },
    // Logic
    IF: {
        type: 'n8n-nodes-base.if',
        typeVersion: 1,
        extractors: (input) => {
            // Simple extraction: "If contains error"
            return {};
        }
    }
};
function findNodeDefinition(input) {
    const normalized = input.trim().toUpperCase();
    for (const [key, def] of Object.entries(exports.KEYWORD_DICTIONARY)) {
        if (normalized.startsWith(key)) {
            return def;
        }
    }
    return null;
}
//# sourceMappingURL=dictionary.js.map
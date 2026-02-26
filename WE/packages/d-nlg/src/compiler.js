"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Compiler = void 0;
const types_1 = require("./types");
const dictionary_1 = require("./dictionary");
class Compiler {
    nodes = [];
    connections = {};
    lastNode = null;
    x = 0;
    y = 0;
    constructor() { }
    compile(input) {
        this.nodes = [];
        this.connections = {};
        this.lastNode = null;
        this.x = 0;
        this.y = 0;
        const lines = input.split(/\n+/).filter(l => l.trim());
        for (const line of lines) {
            const def = (0, dictionary_1.findNodeDefinition)(line);
            if (!def)
                continue;
            const nodeName = `${def.type.split('.').pop()}-${this.nodes.length + 1}`;
            const parameters = def.extractors(line);
            // Handle branching offsets
            let currentY = this.y;
            if (this.lastNode && this.lastNode.type === 'n8n-nodes-base.if') {
                // By default, connect to True (Upper)
                currentY = this.y - 200;
            }
            const newNode = {
                id: Math.random().toString(36).substring(7),
                name: nodeName,
                type: def.type,
                typeVersion: def.typeVersion,
                position: [this.x, currentY],
                parameters
            };
            this.nodes.push(newNode);
            if (this.lastNode) {
                if (!this.connections[this.lastNode.name]) {
                    this.connections[this.lastNode.name] = { main: [] };
                }
                // Connect logic
                // If last node was IF, connect to True (index 0)
                // Else connect to index 0
                const outputIndex = 0;
                // Ensure the array exists for this output index
                if (!this.connections[this.lastNode.name].main[outputIndex]) {
                    this.connections[this.lastNode.name].main[outputIndex] = [];
                }
                this.connections[this.lastNode.name].main[outputIndex].push({
                    node: newNode.name,
                    type: 'main',
                    index: 0
                });
            }
            this.lastNode = newNode;
            this.x += 250;
            // We don't update this.y permanently for simple linear flows, 
            // but in a real tree we would.
        }
        return {
            nodes: this.nodes,
            connections: this.connections
        };
    }
}
exports.Compiler = Compiler;
//# sourceMappingURL=compiler.js.map
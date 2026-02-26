import { N8nNode, N8nConnection, N8nConnections, N8nWorkflow } from './types';
import { findNodeDefinition } from './dictionary';

export class Compiler {
  private nodes: N8nNode[] = [];
  private connections: N8nConnections = {};
  private lastNode: N8nNode | null = null;
  private x: number = 0;
  private y: number = 0;

  constructor() {}

  public compile(input: string): N8nWorkflow {
    this.nodes = [];
    this.connections = {};
    this.lastNode = null;
    this.x = 0;
    this.y = 0;

    const lines = input.split(/\n+/).filter(l => l.trim());

    for (const line of lines) {
      const def = findNodeDefinition(line);
      if (!def) continue;

      const nodeName = `${def.type.split('.').pop()}-${this.nodes.length + 1}`;
      const parameters = def.extractors(line);

      // Handle branching offsets
      let currentY = this.y;
      if (this.lastNode && this.lastNode.type === 'n8n-nodes-base.if') {
         // By default, connect to True (Upper)
         currentY = this.y - 200;
      }

      const newNode: N8nNode = {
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

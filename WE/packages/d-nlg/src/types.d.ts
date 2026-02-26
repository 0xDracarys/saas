export interface N8nNode {
    parameters: Record<string, any>;
    id: string;
    name: string;
    type: string;
    typeVersion: number;
    position: [number, number];
    webhookId?: string;
}
export interface N8nConnection {
    node: string;
    type: string;
    index: number;
}
export interface N8nConnections {
    [nodeName: string]: {
        main: N8nConnection[][];
    };
}
export interface N8nWorkflow {
    nodes: N8nNode[];
    connections: N8nConnections;
}
//# sourceMappingURL=types.d.ts.map
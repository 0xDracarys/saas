interface NodeDefinition {
    type: string;
    typeVersion: number;
    extractors: (input: string) => Record<string, any>;
}
export declare const KEYWORD_DICTIONARY: Record<string, NodeDefinition>;
export declare function findNodeDefinition(input: string): NodeDefinition | null;
export {};
//# sourceMappingURL=dictionary.d.ts.map
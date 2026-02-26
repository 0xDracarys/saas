'use client';

import React, { useMemo } from 'react';
import ReactFlow, { Background, Controls, Node, Edge } from 'reactflow';
import 'reactflow/dist/style.css';
// import { N8nWorkflow } from 'd-nlg'; // N8nWorkflow might be type-only

// Define locally if import fails or is complex
interface N8nNode {
  parameters: Record<string, any>;
  id: string;
  name: string;
  type: string;
  typeVersion: number;
  position: [number, number];
}

interface N8nConnection {
  node: string;
  type: string;
  index: number;
}

interface N8nConnections {
  [nodeName: string]: {
    main: N8nConnection[][];
  };
}

interface N8nWorkflow {
  nodes: N8nNode[];
  connections: N8nConnections;
}

interface SketchCanvasProps {
  workflow: N8nWorkflow;
}

export default function SketchCanvas({ workflow }: SketchCanvasProps) {
  const nodes: Node[] = useMemo(() => {
    return workflow.nodes.map((node) => ({
      id: node.name,
      type: 'default',
      position: { x: node.position[0], y: node.position[1] },
      data: { 
        label: (
          <div style={{ padding: '8px', textAlign: 'center' }}>
            <strong>{node.name}</strong>
            <br />
            <small>{node.type.split('.').pop()}</small>
          </div>
        ) 
      },
      style: { 
        background: '#fff',
        border: '1px solid #ddd',
        borderRadius: '8px',
        width: 150,
      },
    }));
  }, [workflow.nodes]);

  const edges: Edge[] = useMemo(() => {
    const edgesList: Edge[] = [];
    
    Object.entries(workflow.connections).forEach(([sourceName, outputs]) => {
      if (outputs && outputs.main) {
        outputs.main.forEach((outputConnections: N8nConnection[], outputIndex: number) => {
           outputConnections.forEach((conn: N8nConnection) => {
             edgesList.push({
               id: `e-${sourceName}-${conn.node}-${outputIndex}`,
               source: sourceName,
               target: conn.node,
               // removing handle IDs for default compatibility
               animated: true,
               label: outputIndex === 0 ? 'True' : outputIndex === 1 ? 'False' : undefined,
             });
           });
        });
      }
    });

    return edgesList;
  }, [workflow.connections]);

  return (
    <div style={{ width: '100%', height: '100vh', background: '#f8fdff' }}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        fitView
      >
        <Background color="#ccc" gap={20} />
        <Controls />
      </ReactFlow>
    </div>
  );
}

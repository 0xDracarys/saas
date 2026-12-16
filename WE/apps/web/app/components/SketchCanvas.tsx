'use client';

import React, { useMemo } from 'react';
import ReactFlow, { Background, BackgroundVariant, Controls, Node, Edge } from 'reactflow';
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
          <div style={{ padding: '10px 12px', textAlign: 'left' }}>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#4338ca' }}>
              {node.type.split('.').pop()}
            </div>
            <strong style={{ fontSize: 15, color: '#1e1b4b' }}>{node.name}</strong>
          </div>
        )
      },
      style: {
        background: '#ffffff',
        border: '1px solid #c7d2fe',
        borderTop: '4px solid #4338ca',
        borderRadius: '10px',
        boxShadow: '0 8px 24px rgba(67,56,202,0.16)',
        width: 190,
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
              style: { stroke: '#4338ca', strokeWidth: 2 },
               label: outputIndex === 0 ? 'True' : outputIndex === 1 ? 'False' : undefined,
             });
           });
        });
      }
    });

    return edgesList;
  }, [workflow.connections]);

  return (
    <div style={{ width: '100%', height: '100vh', background: '#eef2ff', position: 'relative' }}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        fitView
        fitViewOptions={{ padding: 0.35 }}
      >
        <Background variant={BackgroundVariant.Lines} color="#c7d2fe" gap={28} />
        <Controls />
      </ReactFlow>
      {nodes.length === 0 && (
        <div style={{
          position: 'absolute', top: '42%', left: '50%', transform: 'translate(-50%, -50%)',
          textAlign: 'center', color: '#475569', pointerEvents: 'none', maxWidth: 420, padding: '0 24px',
        }}>
          <div style={{ fontSize: 20, fontWeight: 700, color: '#1e1b4b', marginBottom: 8 }}>Your canvas is empty</div>
          <div style={{ fontSize: 14, lineHeight: 1.6 }}>
            Type one workflow step per line below — for example a webhook
            trigger, a condition, then a Slack post — and press Visualize.
          </div>
        </div>
      )}
    </div>
  );
}

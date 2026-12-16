'use client';

import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import { Box, Typography } from '@mui/material';
import CommandBar from './components/CommandBar';
import { N8nWorkflow } from 'd-nlg'; // N8nWorkflow might be type-only

// Dynamic import for SketchCanvas because ReactFlow uses browser-only features
const SketchCanvas = dynamic(() => import('./components/SketchCanvas'), { ssr: false });

export default function HomePage() {
  const [workflow, setWorkflow] = useState<N8nWorkflow>({ nodes: [], connections: {} });

  return (
    <Box sx={{ width: '100vw', height: '100vh', position: 'relative', overflow: 'hidden' }}>
      <Box sx={{
        position: 'absolute', top: 20, left: 20, zIndex: 10,
        pointerEvents: 'none', maxWidth: 380,
        backgroundColor: 'rgba(255,255,255,0.92)', border: '1px solid #c7d2fe',
        borderTop: '4px solid #4338ca', borderRadius: 2, px: 2.5, py: 2,
        boxShadow: '0 10px 30px rgba(67,56,202,0.14)',
      }}>
        <Typography variant="h5" component="h1" sx={{ fontWeight: 800, letterSpacing: '-0.02em', color: '#1e1b4b' }}>
          n8n AI Architect
        </Typography>
        <Typography variant="caption" sx={{ color: '#4338ca', fontWeight: 700, letterSpacing: '0.14em' }}>
          D-NLG v4.1
        </Typography>
        <Typography variant="body2" sx={{ color: '#475569', mt: 1, lineHeight: 1.55 }}>
          Describe a workflow in plain English — one step per line — and
          D-NLG compiles it into n8n nodes on the canvas.
        </Typography>
      </Box>

      <SketchCanvas workflow={workflow} />
      
      <CommandBar onWorkflowUpdate={setWorkflow} />
    </Box>
  );
}

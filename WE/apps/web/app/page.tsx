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
        position: 'absolute', 
        top: 20, 
        left: 20, 
        zIndex: 10,
        pointerEvents: 'none' 
      }}>
        <Typography variant="h5" component="h1" sx={{ fontWeight: 'bold', color: 'primary.main' }}>
          n8n AI Architect
        </Typography>
        <Typography variant="caption" color="text.secondary">
          D-NLG v4.1
        </Typography>
      </Box>

      <SketchCanvas workflow={workflow} />
      
      <CommandBar onWorkflowUpdate={setWorkflow} />
    </Box>
  );
}

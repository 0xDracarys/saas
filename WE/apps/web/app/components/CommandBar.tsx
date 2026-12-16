'use client';

import React, { useState } from 'react';
import { Box, Button, Paper, TextField, IconButton, Fab, Tooltip, Typography } from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import AutoFixHighIcon from '@mui/icons-material/AutoFixHigh';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import SaveIcon from '@mui/icons-material/Save';
import { Compiler, N8nWorkflow } from 'd-nlg';

interface CommandBarProps {
  onWorkflowUpdate: (workflow: N8nWorkflow) => void;
}

export default function CommandBar({ onWorkflowUpdate }: CommandBarProps) {
  const [input, setInput] = useState('');
  const compiler = new Compiler();

  const handleCompile = () => {
    try {
      const workflow = compiler.compile(input);
      onWorkflowUpdate(workflow);
    } catch (e) {
      console.error('Compilation failed:', e);
    }
  };

  const handleCopyToClipboard = () => {
    try {
      const workflow = compiler.compile(input);
      navigator.clipboard.writeText(JSON.stringify(workflow, null, 2));
      onWorkflowUpdate(workflow); 
      alert('Copied to clipboard!');
    } catch (e) {
      console.error('Copy failed:', e);
    }
  };

  const handleSave = async () => {
    try {
      const workflow = compiler.compile(input);
      const name = prompt('Enter workflow name:', 'My Workflow');
      if (!name) return;

      const res = await fetch('/api/workflows', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          nodes: workflow.nodes,
          connections: workflow.connections
        })
      });

      if (res.ok) {
        alert('Workflow saved!');
      } else {
        alert('Failed to save.');
      }
    } catch (e) {
      console.error('Save failed:', e);
    }
  };

  return (
    <Box
      sx={{
        position: 'fixed',
        bottom: 32,
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 1000,
        width: '90%',
        maxWidth: 800,
      }}
    >
      <Paper
        elevation={3}
        sx={{
          p: 2,
          display: 'flex',
          alignItems: 'center',
          borderRadius: 4,
          backgroundColor: '#ffffff',
        border: '1px solid #c7d2fe',
        boxShadow: '0 16px 40px rgba(67,56,202,0.18)',
        }}
      >
        <TextField
          fullWidth
          variant="standard"
          placeholder="Describe your workflow (e.g., 'Monitor Webhook... If error Post to Slack')"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          multiline
          maxRows={4}
          InputProps={{ disableUnderline: true }}
          sx={{ mr: 2 }}
        />
        <Button
          onClick={handleCompile}
          variant="contained"
          startIcon={<AutoFixHighIcon />}
          sx={{ backgroundColor: '#4338ca', borderRadius: 3, px: 2.5, py: 1.1, fontWeight: 700, textTransform: 'none', whiteSpace: 'nowrap', '&:hover': { backgroundColor: '#3730a3' } }}
        >
          Visualize
        </Button>
        <Tooltip title="Copy JSON">
          <IconButton onClick={handleCopyToClipboard} color="primary">
            <ContentCopyIcon />
          </IconButton>
        </Tooltip>
        <Tooltip title="Save">
          <Fab 
            color="secondary" 
            size="small" 
            onClick={handleSave}
            sx={{ ml: 1, boxShadow: 'none' }}
          >
            <SaveIcon />
          </Fab>
        </Tooltip>
      </Paper>
      <Typography variant="caption" sx={{ display: 'block', textAlign: 'center', mt: 1, color: '#475569' }}>
        One step per line — trigger, condition, action. Copy JSON exports the compiled n8n workflow.
      </Typography>
    </Box>
  );
}

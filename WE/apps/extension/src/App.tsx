import { useState } from 'react'
import { Box, Paper, TextField, Fab, Typography } from '@mui/material'
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import { Compiler } from 'd-nlg'

function App() {
  const [input, setInput] = useState('')
  const [status, setStatus] = useState('')
  const compiler = new Compiler()

  const handleCopyToClipboard = () => {
    try {
      const workflow = compiler.compile(input)
      navigator.clipboard.writeText(JSON.stringify(workflow, null, 2))
      setStatus('Copied!')
      setTimeout(() => setStatus(''), 2000)
    } catch (e) {
      console.error('Copy failed:', e)
      setStatus('Error!')
    }
  }

  return (
    <Box sx={{ width: 400, p: 2 }}>
      <Typography variant="h6" sx={{ mb: 2, color: '#6200EE' }}>
        n8n AI Architect
      </Typography>
      
      <Paper
        elevation={0}
        variant="outlined"
        sx={{
          p: 2,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          borderRadius: 4,
          backgroundColor: '#f3edf7',
        }}
      >
        <TextField
          fullWidth
          variant="standard"
          placeholder="e.g. Monitor Webhook... If error Post to Slack"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          multiline
          minRows={3}
          maxRows={6}
          InputProps={{ disableUnderline: true }}
          sx={{ mb: 2 }}
        />
        
        <Box sx={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
          <Typography variant="caption" sx={{ alignSelf: 'center', color: status === 'Error!' ? 'red' : 'green' }}>
            {status}
          </Typography>
          
          <Fab 
            color="primary" 
            variant="extended" 
            size="medium"
            onClick={handleCopyToClipboard}
            sx={{ boxShadow: 'none' }}
          >
            <ContentCopyIcon sx={{ mr: 1 }} />
            Copy JSON
          </Fab>
        </Box>
      </Paper>
    </Box>
  )
}

export default App

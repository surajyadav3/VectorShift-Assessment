import { PipelineToolbar } from './toolbar';
import { PipelineUI } from './ui';
import { SubmitButton } from './submit';

function App() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
      <div style={{ backgroundColor: '#ffffff', borderBottom: '1px solid #e5e7eb', zIndex: 10 }}>
        <PipelineToolbar />
      </div>
      <div style={{ flex: 1, position: 'relative' }}>
        <PipelineUI />
      </div>
      <div style={{ backgroundColor: '#ffffff', padding: '16px', borderTop: '1px solid #e5e7eb', zIndex: 10 }}>
        <SubmitButton />
      </div>
    </div>
  );
}

export default App;

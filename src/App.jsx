import { useState } from 'react';
import WelcomeScreen from './components/WelcomeScreen';
import Gallery from './components/Gallery';

function App() {
  const [edicaoAtiva, setEdicaoAtiva] = useState(null);

  return (
    <main className="min-h-screen bg-lowend-darkest font-sans">
      {!edicaoAtiva ? (
        <WelcomeScreen onEnter={(edicao) => setEdicaoAtiva(edicao)} />
      ) : (
        <Gallery 
          edition={edicaoAtiva} 
          onBack={() => setEdicaoAtiva(null)} 
        />
      )}
    </main>
  );
}

export default App;
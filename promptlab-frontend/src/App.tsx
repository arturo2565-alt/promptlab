import { useState } from 'react';
import { AppShell, type ScreenId } from './components/app/AppShell';
import { GeneratorScreen } from './screens/GeneratorScreen';
import { HistoryScreen } from './screens/HistoryScreen';
import { LibraryScreen } from './screens/LibraryScreen';
import { LoginScreen } from './screens/LoginScreen';

function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [screen, setScreen] = useState<ScreenId>('generator');
  const [search, setSearch] = useState('');

  if (!loggedIn) {
    return <LoginScreen onLogin={() => setLoggedIn(true)} />;
  }

  return (
    <AppShell active={screen} onNav={setScreen} search={search} onSearch={setSearch}>
      {screen === 'library' && <LibraryScreen search={search} />}
      {screen === 'generator' && <GeneratorScreen />}
      {screen === 'history' && <HistoryScreen onReuse={() => setScreen('generator')} />}
      {screen === 'settings' && (
        <div className="p-8 font-sans text-(--text-muted)">Ajustes — próximamente.</div>
      )}
    </AppShell>
  );
}

export default App;

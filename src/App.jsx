import React from 'react';
import './App.css';

// Hooks do Firebase
import { useAuthState } from 'react-firebase-hooks/auth';
import { auth } from './firebase';

// Nossos componentes
import SignIn from './components/SignIn';
import ChatRoom from './components/ChatRoom';

function App() {
  // O hook useAuthState fica "ouvindo" o Firebase.
  // user: contém os dados do usuário se ele estiver logado.
  // loading: é verdadeiro enquanto o firebase está carregando.
  const [user, loading] = useAuthState(auth);

  if (loading) {
    return <div>Carregando...</div>;
  }


  
  return (
    <div className="App">
      <header>
        <h1>⚛️ React Chat</h1>
      </header>
      
      <section>
        {/* IF TERNÁRIO: Tem usuário? Mostra Chat. Não tem? Mostra Login */}
        {user ? <ChatRoom /> : <SignIn />}
      </section>
    </div>
  );

  
}

export default App;


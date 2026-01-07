import React from 'react';
import { GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { auth } from '../firebase';

function SignIn() {
  
  const signInWithGoogle = async () => {
    const provider = new GoogleAuthProvider();
    
    try {
      // Tenta fazer o login
      await signInWithPopup(auth, provider);
    } catch (error) {
      // Se der erro, mostra na tela e no console
      console.error("Erro no login:", error);
      alert(`Erro ao logar: ${error.message}`);
    }
  }

  return (
    <div style={{ display: 'flex', justifyContent: 'center', marginTop: '50px' }}>
      <button className="sign-in" onClick={signInWithGoogle}>
        ⚛️ Entrar com Google
      </button>
    </div>
  )
}

export default SignIn;
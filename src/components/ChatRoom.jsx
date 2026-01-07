// src/components/ChatRoom.jsx
import React from 'react';
import { auth } from '../firebase';

function ChatRoom() {
  return (
    <div>
      <h1>Sala de Chat Secreta 💬</h1>
      <p>Bem-vindo, {auth.currentUser.displayName}!</p>
      
      {/* Botão de Sair (Logout) */}
      <button onClick={() => auth.signOut()}>Sair</button>
    </div>
  )
}

export default ChatRoom;
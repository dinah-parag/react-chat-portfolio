import React, { useState, useRef } from 'react';
import { auth, db } from '../firebase'; // Importamos nossas ferramentas
import { useCollectionData } from 'react-firebase-hooks/firestore';
import { collection, query, orderBy, limit, addDoc, serverTimestamp } from 'firebase/firestore';

function ChatRoom() {
  // 1. Referência para "falar" com a coleção 'messages' no banco
  const messagesRef = collection(db, 'messages');
  
  // 2. A Query (Pergunta): "Me dê as últimas 25 mensagens, ordenadas por data"
  const q = query(messagesRef, orderBy('createdAt'), limit(25));

  // 3. O Hook: Ele conecta no banco e fica ouvindo mudanças em tempo real
  const [messages] = useCollectionData(q, { idField: 'id' });

  // Estado para o texto que estamos digitando
  const [formValue, setFormValue] = useState('...');
  
  // Referência para fazer o scroll automático para o final do chat
  const dummy = useRef();

  // Função para enviar mensagem
  const sendMessage = async (e) => {
    e.preventDefault(); // Evita recarregar a página

    const { uid, photoURL } = auth.currentUser;

    // Salva no Firestore
    await addDoc(messagesRef, {
      text: formValue,
      createdAt: serverTimestamp(),
      uid,
      photoURL
    });

    setFormValue(''); // Limpa o campo
    dummy.current.scrollIntoView({ behavior: 'smooth' }); // Desce a tela
  }

  return (
    <>
      <main>
        {/* Mapeia cada mensagem do banco para um componente visual */}
        {messages && messages.map(msg => <ChatMessage key={msg.id} message={msg} />)}

        {/* Elemento invisível apenas para o scroll bater aqui no final */}
        <div ref={dummy}></div>
      </main>

      <form onSubmit={sendMessage}>
        <input 
          value={formValue} 
          onChange={(e) => setFormValue(e.target.value)} 
          placeholder="Diga olá..." 
        />
        <button type="submit" disabled={!formValue}>🕊️ Enviar</button>
      </form>
    </>
  )
}

// Componente visual do Balão de Mensagem
function ChatMessage(props) {
  const { text, uid, photoURL } = props.message;

  // Verifica se a mensagem é minha ou do outro (para mudar a cor/lado)
  const messageClass = uid === auth.currentUser.uid ? 'sent' : 'received';

  return (
    <div className={`message ${messageClass}`}>
      <img src={photoURL || 'https://api.adorable.io/avatars/23/abott@adorable.png'} alt="Avatar" />
      <p>{text}</p>
    </div>
  )
}

export default ChatRoom;
import { useState } from 'react'
import './App.css'

function App() {
  type ChatMessage = {
    role: string;
    text: string;
  }
  const [mensaje, setMensaje] = useState('');
  const [chat, setChat] = useState<ChatMessage[]>([]);
  
  const sendMensaje = async () => {
    if (!mensaje.trim()) return;
    setChat(prevChat => {
      const nuevoChat = [...prevChat, { role: 'Usuario', text: mensaje }];
      return nuevoChat.slice(-5); // limitar a últimos 5 mensajes si quieres
    });
    setMensaje('');
    const respuesta = await fetch('http://localhost/chatBot/chat.php', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ mensaje }),
    });
    const data = await respuesta.json();

    setChat(chat => {
      const nuevoChat = [
        ...chat,
        { role: 'IA', text: data.response }
      ];
      return nuevoChat.slice(-5); // solo últimos 5
    });


    setMensaje('');
  }
  
  return (
    <div className='contenedor'>
      <h2>El Oraculo</h2>

      {chat.map((msg, i) => (
        <p key={i} className={msg.role === 'Usuario' ? 'mensaje usuario' : 'mensaje ia'}>
          <b>{ msg.role}:</b> { msg.text }
        </p>
      ))}

      <input
        value={mensaje}
        onChange={(e) => setMensaje(e.target.value)}
        className='entrada'
        placeholder='Pregunte'
        onKeyDown={(e) => {
          if(e.key === 'Enter'){
            e.preventDefault();
            sendMensaje();
          }
        }}
      />

      <button 
        onClick={sendMensaje}
        className='boton'
      >
        Enviar
      </button>
    </div>
  )
}

export default App

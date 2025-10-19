document.querySelector('.chatbot-send').addEventListener('click', async () => {
  const input = document.querySelector('.chatbot-input');
  const message = input.value.trim();
  
  if (message !== '') {
    agregarMensaje('Tú', message, 'sent');
    input.value = '';

    try {
      //  Llamada  al backend
      const res = await fetch('http://localhost:3000/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message })
      });

      if (!res.ok) {
        throw new Error(`Error del servidor: ${res.status}`);
      }

      const data = await res.json();
      const reply = data.reply || 'No se obtuvo respuesta del modelo.';

      agregarMensaje('Bot', reply, 'received');

    } catch (error) {
      console.error('Error al contactar con el servidor:', error);
      agregarMensaje('Bot', '⚠️ Ocurrió un error al conectar con la IA.', 'received');
    }
  }
});


// Función para mostrar mensajes
function agregarMensaje(usuario, texto, tipo) {
  const mensajes = document.querySelector('.chatbot-messages');
  const msg = document.createElement('div');
  msg.className = `message ${tipo}`;
  msg.innerHTML = `<span class="username">${usuario}:</span> <span class="text">${texto}</span>`;
  mensajes.appendChild(msg);
  mensajes.scrollTop = mensajes.scrollHeight;
}

async function cargarCartas() {
  try {
    const respuesta = await fetch('tarot.json');
    const cartas = await respuesta.json();

    const contenedor = document.getElementById('tarot-grid');
    
    // Generar el HTML de cada carta
    contenedor.innerHTML = cartas.map(carta => `
      <article class="card">
        <div class="card-img-container">
          <img src="${carta.image}" alt="${carta.name}" loading="lazy">
        </div>
        <div class="card-body">
          <div class="card-title">
            <h3>${carta.name}</h3>
            <span class="badge">${carta.arcana_type}</span>
          </div>

          <div class="keywords">
            ${carta.keywords.map(kw => `<span class="keyword-tag">${kw}</span>`).join('')}
          </div>

          <p class="meaning">
            <strong>Al derecho:</strong> ${carta.upright}
          </p>
          <p class="meaning">
            <strong>Invertida:</strong> ${carta.reversed}
          </p>
        </div>
      </article>
    `).join('');

  } catch (error) {
    console.error('Error al cargar las cartas:', error);
    document.getElementById('tarot-grid').innerHTML = '<p>Error al cargar el glosario.</p>';
  }
}

// Ejecutar al cargar la página
document.addEventListener('DOMContentLoaded', cargarCartas);
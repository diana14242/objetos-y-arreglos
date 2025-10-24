function renderizarPropiedades(lista, contenedorId, max = lista.length) {
  let html = "";
  for (let i = 0; i < Math.min(max, lista.length); i++) {
    let p = lista[i];
    html += `
      <div class="col-md-4 mb-4">
        <div class="card">
          <img src="${p.src}" class="card-img-top" alt="${p.titulo}" />
          <div class="card-body">
            <h5 class="card-title">${p.titulo}</h5>
            <p class="card-text">${p.descripcion}</p>
            <p><i class="fas fa-map-marker-alt"></i> ${p.direccion}</p>
            <p><i class="fas fa-bed"></i> ${p.habitaciones} Habitaciones |
               <i class="fas fa-bath"></i> ${p.banos} Baños</p>
            <p><i class="fas fa-dollar-sign"></i> ${p.precio}</p>
            <p class="${p.fumar ? "text-success" : "text-danger"}">
              <i class="fas ${p.fumar ? "fa-smoking" : "fa-smoking-ban"}"></i>
              ${p.fumar ? "Permitido fumar" : "No se permite fumar"}
            </p>
            <p class="${p.mascotas ? "text-success" : "text-danger"}">
              <i class="fas ${p.mascotas ? "fa-paw" : "fa-ban"}"></i>
              ${p.mascotas ? "Mascotas permitidas" : "No se permiten mascotas"}
            </p>
          </div>
        </div>
      </div>`;
  }
  document.getElementById(contenedorId).innerHTML = html;
}

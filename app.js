const productosNoirCo = [
  {
    id: 1,
    nombre: "Dior Sauvage Elixir",
    categoria: "Botella",
    presentacion: "100 ml Sellado",
    precio: 4250,
    notas: "Canela, nuez moscada, lavanda y sándalo intenso.",
    imagen: "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 2,
    nombre: "JPG Le Beau Paradise Garden",
    categoria: "Botella",
    presentacion: "125 ml Sellado",
    precio: 3100,
    notas: "Coco verde, higo, menta fresca y haba tonka.",
    imagen: "https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 3,
    nombre: "Lattafa Asad",
    categoria: "Botella",
    presentacion: "100 ml Sellado",
    precio: 980,
    notas: "Pimienta negra, tabaco, vainilla y ámbar cálido.",
    imagen: "https://images.unsplash.com/photo-1587017539504-67cfbddac569?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 4,
    nombre: "Afnan Supremacy Collector's Edition",
    categoria: "Botella",
    presentacion: "100 ml Sellado",
    precio: 1350,
    notas: "Piña ahumada, bergamota, musgo de roble y almizcle.",
    imagen: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 5,
    nombre: "Decant Dior Sauvage Elixir",
    categoria: "Decant",
    presentacion: "Decant 10 ml (Vidrio)",
    precio: 520,
    notas: "Atomizador recargable extraído al momento de botella original.",
    imagen: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 6,
    nombre: "Decant JPG Le Beau Paradise Garden",
    categoria: "Decant",
    presentacion: "Decant 10 ml (Vidrio)",
    precio: 360,
    notas: "Ideal para probar su proyección en clima cálido antes de comprar botella.",
    imagen: "https://images.unsplash.com/photo-1615634260167-c8cdede054de?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 7,
    nombre: "Decant Rasasi Hawas Ice",
    categoria: "Decant",
    presentacion: "Decant 5 ml (Vidrio)",
    precio: 190,
    notas: "Manzana fresca, limón italiano, ciruela y almizcle acuático.",
    imagen: "https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 8,
    nombre: "Decant Bleu de Chanel EDP",
    categoria: "Decant",
    presentacion: "Decant 5 ml (Vidrio)",
    precio: 280,
    notas: "Toronja, incienso, jengibre y cedro elegante.",
    imagen: "https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?auto=format&fit=crop&w=600&q=80"
  }
];

let carrito = JSON.parse(localStorage.getItem("noirco_carrito")) || [];
let usuarios = JSON.parse(localStorage.getItem("noirco_usuarios")) || [];
let usuarioActivo = JSON.parse(localStorage.getItem("noirco_sesion")) || null;
let pedidos = JSON.parse(localStorage.getItem("noirco_pedidos")) || [];
let crmLeads = JSON.parse(localStorage.getItem("noirco_crm_leads")) || [
  {
    nombre: "Cliente Demo",
    correo: "demo@noirco.mx",
    origen: "Tienda Virtual",
    etapa: "Cliente Ganado",
    detalle: "Compra inicial: Decant 10 ml",
    total: 520
  }
];

document.addEventListener("DOMContentLoaded", () => {
  renderizarCatalogo("todos");
  actualizarContadorCarrito();
  actualizarUIUsuario();
  configurarEventos();
});

function renderizarCatalogo(filtro) {
  const contenedor = document.getElementById("catalogo-productos");
  contenedor.innerHTML = "";

  const filtrados = filtro === "todos"
    ? productosNoirCo
    : productosNoirCo.filter(p => p.categoria === filtro);

  filtrados.forEach(prod => {
    const card = document.createElement("article");
    card.className = "product-card";
    card.innerHTML = `
      <img src="${prod.imagen}" alt="${prod.nombre}" class="product-img" />
      <div class="product-body">
        <span class="badge">${prod.presentacion}</span>
        <h3 class="product-title">${prod.nombre}</h3>
        <p class="product-desc">${prod.notas}</p>
        <div class="product-footer">
          <span class="price">$${prod.precio.toLocaleString("es-MX")} MXN</span>
          <button class="btn-gold" type="button" onclick="agregarAlCarrito(${prod.id})">
            + Canasta
          </button>
        </div>
      </div>
    `;
    contenedor.appendChild(card);
  });
}

window.agregarAlCarrito = function(idProducto) {
  const producto = productosNoirCo.find(p => p.id === idProducto);
  const existente = carrito.find(item => item.id === idProducto);

  if (existente) {
    existente.cantidad += 1;
  } else {
    carrito.push({ ...producto, cantidad: 1 });
  }

  guardarCarrito();
  actualizarContadorCarrito();
  alert(`"${producto.nombre}" se agregó a tu canasta.`);
};

window.cambiarCantidad = function(idProducto, delta) {
  const item = carrito.find(i => i.id === idProducto);
  if (!item) return;

  item.cantidad += delta;
  if (item.cantidad <= 0) {
    carrito = carrito.filter(i => i.id !== idProducto);
  }
  guardarCarrito();
  renderizarCarrito();
  actualizarContadorCarrito();
};

window.eliminarDelCarrito = function(idProducto) {
  carrito = carrito.filter(i => i.id !== idProducto);
  guardarCarrito();
  renderizarCarrito();
  actualizarContadorCarrito();
};

function guardarCarrito() {
  localStorage.setItem("noirco_carrito", JSON.stringify(carrito));
}

function actualizarContadorCarrito() {
  const totalItems = carrito.reduce((sum, item) => sum + item.cantidad, 0);
  document.getElementById("contador-carrito").textContent = totalItems;
}

function renderizarCarrito() {
  const lista = document.getElementById("lista-carrito");
  const totalEl = document.getElementById("total-carrito");
  lista.innerHTML = "";

  if (carrito.length === 0) {
    lista.innerHTML = `<p class="subtitle">Tu canasta está vacía. Agrega algún perfume o decant.</p>`;
    totalEl.textContent = "$0.00 MXN";
    return;
  }

  let total = 0;
  carrito.forEach(item => {
    const subtotal = item.precio * item.cantidad;
    total += subtotal;
    const row = document.createElement("div");
    row.className = "cart-item-row";
    row.innerHTML = `
      <div>
        <strong>${item.nombre}</strong>
        <div style="font-size:0.82rem; color:#a0a0ab;">${item.presentacion} — $${item.precio} c/u</div>
      </div>
      <div class="qty-controls">
        <button class="btn-small" type="button" onclick="cambiarCantidad(${item.id}, -1)">-</button>
        <span>${item.cantidad}</span>
        <button class="btn-small" type="button" onclick="cambiarCantidad(${item.id}, 1)">+</button>
        <button class="btn-small btn-danger" type="button" onclick="eliminarDelCarrito(${item.id})">X</button>
      </div>
    `;
    lista.appendChild(row);
  });

  totalEl.textContent = `$${total.toLocaleString("es-MX")}.00 MXN`;
}

function confirmarCompra() {
  if (carrito.length === 0) {
    alert("Agrega al menos un producto antes de pagar.");
    return;
  }
  if (!usuarioActivo) {
    alert("Por favor inicia sesión o regístrate para completar tu compra.");
    cerrarModales();
    document.getElementById("modal-auth").classList.remove("hidden");
    return;
  }

  const metodoPago = document.getElementById("metodo-pago").value;
  const tarjeta = document.getElementById("numero-tarjeta").value.trim();

  if (metodoPago.includes("Tarjeta") && tarjeta.length < 12) {
    alert("Ingresa un número de tarjeta válido (mínimo 12 dígitos) para simular el pago.");
    return;
  }

  const total = carrito.reduce((sum, i) => sum + i.precio * i.cantidad, 0);
  const idPedido = "NC-" + Math.floor(100000 + Math.random() * 900000);

  const nuevoPedido = {
    idPedido,
    correo: usuarioActivo.correo,
    fecha: new Date().toLocaleDateString("es-MX"),
    metodoPago,
    items: [...carrito],
    total
  };

  pedidos.push(nuevoPedido);
  localStorage.setItem("noirco_pedidos", JSON.stringify(pedidos));

  crmLeads.push({
    nombre: usuarioActivo.nombre,
    correo: usuarioActivo.correo,
    origen: "Tienda Virtual (Checkout)",
    etapa: "Cliente Ganado",
    detalle: `Orden ${idPedido} (${carrito.length} art.)`,
    total
  });
  localStorage.setItem("noirco_crm_leads", JSON.stringify(crmLeads));

  carrito = [];
  guardarCarrito();
  actualizarContadorCarrito();
  cerrarModales();

  alert(`¡Pago aprobado! Tu orden ${idPedido} por $${total.toLocaleString("es-MX")} MXN ha sido confirmada y sincronizada con el CRM.`);
}

function registrarUsuario(e) {
  e.preventDefault();
  const nombre = document.getElementById("reg-nombre").value.trim();
  const correo = document.getElementById("reg-correo").value.trim().toLowerCase();
  const pass = document.getElementById("reg-pass").value;

  if (usuarios.some(u => u.correo === correo)) {
    alert("Ese correo ya está registrado. Inicia sesión.");
    return;
  }

  const nuevo = { nombre, correo, pass, notas: "Por definir" };
  usuarios.push(nuevo);
  localStorage.setItem("noirco_usuarios", JSON.stringify(usuarios));

  usuarioActivo = nuevo;
  localStorage.setItem("noirco_sesion", JSON.stringify(usuarioActivo));

  crmLeads.push({
    nombre,
    correo,
    origen: "Registro Web",
    etapa: "Prospecto Registrado",
    detalle: "Cuenta nueva creada",
    total: 0
  });
  localStorage.setItem("noirco_crm_leads", JSON.stringify(crmLeads));

  actualizarUIUsuario();
  cerrarModales();
  alert(`¡Bienvenido a Noir & Co., ${nombre}!`);
}

function iniciarSesion(e) {
  e.preventDefault();
  const correo = document.getElementById("login-correo").value.trim().toLowerCase();
  const pass = document.getElementById("login-pass").value;

  const encontrado = usuarios.find(u => u.correo === correo && u.pass === pass);
  if (!encontrado) {
    alert("Correo o contraseña incorrectos.");
    return;
  }

  usuarioActivo = encontrado;
  localStorage.setItem("noirco_sesion", JSON.stringify(usuarioActivo));
  actualizarUIUsuario();
  cerrarModales();
}

function actualizarPerfil(e) {
  e.preventDefault();
  if (!usuarioActivo) return;

  usuarioActivo.nombre = document.getElementById("perfil-nombre").value.trim();
  usuarioActivo.notas = document.getElementById("perfil-notas").value.trim();

  usuarios = usuarios.map(u => (u.correo === usuarioActivo.correo ? usuarioActivo : u));
  localStorage.setItem("noirco_usuarios", JSON.stringify(usuarios));
  localStorage.setItem("noirco_sesion", JSON.stringify(usuarioActivo));

  actualizarUIUsuario();
  alert("Perfil actualizado correctamente.");
}

function actualizarUIUsuario() {
  const bar = document.getElementById("user-status-bar");
  const btnAuth = document.getElementById("btn-abrir-auth");

  if (usuarioActivo) {
    bar.classList.remove("hidden");
    document.getElementById("user-name-display").textContent = usuarioActivo.nombre;
    btnAuth.textContent = "Mi Cuenta";
  } else {
    bar.classList.add("hidden");
    btnAuth.textContent = "Iniciar Sesión";
  }
}

function renderizarPerfilEHistorial() {
  document.getElementById("auth-forms-container").classList.add("hidden");
  document.getElementById("perfil-container").classList.remove("hidden");
  document.getElementById("auth-modal-title").textContent = "Mi Perfil e Historial";

  document.getElementById("perfil-nombre").value = usuarioActivo.nombre;
  document.getElementById("perfil-notas").value = usuarioActivo.notas || "";

  const cont = document.getElementById("historial-pedidos");
  const misPedidos = pedidos.filter(p => p.correo === usuarioActivo.correo);

  if (misPedidos.length === 0) {
    cont.innerHTML = `<p class="subtitle">Aún no tienes compras registradas.</p>`;
    return;
  }

  cont.innerHTML = misPedidos.map(p => `
    <div class="cart-item-row">
      <div>
        <strong>Orden ${p.idPedido}</strong> (${p.fecha})
        <div style="font-size:0.82rem; color:#a0a0ab;">Pago: ${p.metodoPago} | ${p.items.length} producto(s)</div>
      </div>
      <span class="price">$${p.total.toLocaleString("es-MX")}</span>
    </div>
  `).join("");
}

function enviarContactoCRM(e) {
  e.preventDefault();
  const nombre = document.getElementById("contacto-nombre").value.trim();
  const correo = document.getElementById("contacto-correo").value.trim();
  const mensaje = document.getElementById("contacto-mensaje").value.trim();

  crmLeads.push({
    nombre,
    correo,
    origen: "Formulario Contacto",
    etapa: "Lead / Asesoría",
    detalle: mensaje,
    total: 0
  });
  localStorage.setItem("noirco_crm_leads", JSON.stringify(crmLeads));

  e.target.reset();
  alert("¡Gracias! Tu consulta fue registrada en nuestro CRM. Te contactaremos pronto.");
}

function renderizarTablaCRM() {
  const cont = document.getElementById("tabla-crm-container");
  cont.innerHTML = `
    <table class="crm-table">
      <thead>
        <tr>
          <th>Cliente / Lead</th>
          <th>Correo</th>
          <th>Origen</th>
          <th>Etapa Embudo</th>
          <th>Detalle / Última Orden</th>
          <th>Monto</th>
        </tr>
      </thead>
      <tbody>
        ${crmLeads.map(l => `
          <tr>
            <td>${l.nombre}</td>
            <td>${l.correo}</td>
            <td>${l.origen}</td>
            <td><span class="badge">${l.etapa}</span></td>
            <td>${l.detalle}</td>
            <td>$${Number(l.total).toLocaleString("es-MX")}</td>
          </tr>
        `).join("")}
      </tbody>
    </table>
  `;
}

function cerrarModales() {
  document.querySelectorAll(".modal").forEach(m => m.classList.add("hidden"));
}

function configurarEventos() {
  document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderizarCatalogo(btn.dataset.filtro);
    });
  });

  document.getElementById("btn-abrir-carrito").addEventListener("click", () => {
    renderizarCarrito();
    document.getElementById("modal-carrito").classList.remove("hidden");
  });

  document.getElementById("btn-abrir-auth").addEventListener("click", () => {
    if (usuarioActivo) {
      renderizarPerfilEHistorial();
    } else {
      document.getElementById("auth-forms-container").classList.remove("hidden");
      document.getElementById("perfil-container").classList.add("hidden");
      document.getElementById("auth-modal-title").textContent = "Acceso de Cliente";
    }
    document.getElementById("modal-auth").classList.remove("hidden");
  });

  document.getElementById("btn-ver-perfil").addEventListener("click", () => {
    renderizarPerfilEHistorial();
    document.getElementById("modal-auth").classList.remove("hidden");
  });

  document.getElementById("btn-cerrar-sesion").addEventListener("click", () => {
    usuarioActivo = null;
    localStorage.removeItem("noirco_sesion");
    actualizarUIUsuario();
    alert("Sesión cerrada.");
  });

  document.getElementById("tab-login").addEventListener("click", () => {
    document.getElementById("tab-login").classList.add("active");
    document.getElementById("tab-registro").classList.remove("active");
    document.getElementById("form-login").classList.remove("hidden");
    document.getElementById("form-registro").classList.add("hidden");
  });

  document.getElementById("tab-registro").addEventListener("click", () => {
    document.getElementById("tab-registro").classList.add("active");
    document.getElementById("tab-login").classList.remove("active");
    document.getElementById("form-registro").classList.remove("hidden");
    document.getElementById("form-login").classList.add("hidden");
  });

  document.getElementById("btn-abrir-crm").addEventListener("click", () => {
    renderizarTablaCRM();
    document.getElementById("modal-crm").classList.remove("hidden");
  });

  document.querySelectorAll(".close-modal").forEach(btn => {
    btn.addEventListener("click", cerrarModales);
  });

  document.getElementById("form-registro").addEventListener("submit", registrarUsuario);
  document.getElementById("form-login").addEventListener("submit", iniciarSesion);
  document.getElementById("form-perfil").addEventListener("submit", actualizarPerfil);
  document.getElementById("form-contacto").addEventListener("submit", enviarContactoCRM);
  document.getElementById("btn-confirmar-compra").addEventListener("click", confirmarCompra);
}
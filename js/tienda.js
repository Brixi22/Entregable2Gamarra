document.addEventListener("DOMContentLoaded", () => {

  
  // VARIABLES DOM
  
  const formProducto = document.getElementById("formProducto");
  const inputNombre = document.getElementById("nombre");
  const inputPrecio = document.getElementById("precio");
  const inputCantidad = document.getElementById("cantidad");

  const carritoDiv = document.getElementById("carrito");
  const totalDiv = document.getElementById("total");
  const btnVaciar = document.getElementById("vaciarCarrito");
  const contador = document.getElementById("contador");

  const carritoHeader = document.getElementById("carritoHeader");
  const seccionCarrito = document.getElementById("seccionCarrito");

  
  //ESTADO
  
  let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
  const IVA = 0.12;

  
  //CLASE

  class Producto {
    constructor(nombre, precio, cantidad) {
      this.nombre = nombre;
      this.precio = precio;
      this.cantidad = cantidad;
    }

    subtotal() {
      return this.precio * this.cantidad;
    }
  }

  
  //DATOS
  
  const ropa = [
    { nombre: "Leggings Seamless", precio: 600, imagen: "img/leggins.jpg" },
    { nombre: "Joggers Fitness", precio: 700, imagen: "img/joggerss.jpg" },
    { nombre: "Playera Oversize", precio: 450, imagen: "img/oversize.jpg" },
    { nombre: "Top Deportivo", precio: 350, imagen: "img/top.jpg" },
    { nombre: "Short Deportivo", precio: 270, imagen: "img/shorts.jpg" },
    { nombre: "Sudadera", precio: 800, imagen: "img/sudadera.jpg" },
    { nombre: "Chaqueta slimfit", precio: 500, imagen: "img/chaqueta.jpg" }
  ];

  const suplementos = [
    { nombre: "Iso Protein", precio: 1900, imagen: "img/iso.jpg" },
    { nombre: "Whey Protein", precio: 1000, imagen: "img/whey.jpg" },
    { nombre: "CBum Protein", precio: 1500, imagen: "img/bum.jpg" },
    { nombre: "GAT Creatine", precio: 700, imagen: "img/gat.jpg" },
    { nombre: "Birdman Creatine", precio: 600, imagen: "img/bird.jpg" },
    { nombre: "Omega 3", precio: 450, imagen: "img/ome.jpg" }
  ];

  const accesorios = [
    { nombre: "Guantes", precio: 300, imagen: "img/guantes.jpg" },
    { nombre: "Straps", precio: 200, imagen: "img/straps.jpg" },
    { nombre: "Termo", precio: 400, imagen: "img/botella.jpg" },
    { nombre: "Maleta deportiva", precio: 580, imagen: "img/bag.jpg" },
    { nombre: "Cinturon de levantanmiento", precio: 340, imagen: "img/cin.jpg" },
    { nombre: "Pad para barra", precio: 250, imagen: "img/pas.jpg" },
  ];

  
  //FUNCIONES
  
  function renderProductos(lista, contenedorId) {
    const contenedor = document.getElementById(contenedorId);
    contenedor.innerHTML = "";

    lista.forEach(prod => {
      const card = document.createElement("div");
      card.classList.add("card");

      card.innerHTML = `
        <img src="${prod.imagen}" alt="${prod.nombre}">
        <button class="btnAgregar" 
                data-nombre="${prod.nombre}" 
                data-precio="${prod.precio}">
          🛒
        </button>
        <h3>${prod.nombre}</h3>
        <p class="precio">$${prod.precio}</p>
      `;

      contenedor.appendChild(card);
    });
  }

  function activarBotonesAgregar() {
  document.querySelectorAll(".btnAgregar").forEach(btn => {
    btn.addEventListener("click", () => {

      const nombre = btn.dataset.nombre;
      const precio = Number(btn.dataset.precio);

      if (isNaN(precio)) return;

      const productoExistente = carrito.find(p => p.nombre === nombre);

      if (productoExistente) {
        productoExistente.cantidad += 1;
      } else {
        carrito.push(new Producto(nombre, precio, 1));
      }

      guardarYActualizar();
    });
  });
}

function renderCarrito() {
  carritoDiv.innerHTML = "";

  let subtotal = 0;
  let totalProductos = 0;

  carrito.forEach((prod, index) => {
    const sub = prod.precio * prod.cantidad;
    subtotal += sub;
    totalProductos += prod.cantidad;

    const div = document.createElement("div");
    div.innerHTML = `
      <p>${prod.nombre} - $${prod.precio} x ${prod.cantidad} = $${sub.toFixed(2)}</p>
      <button class="btnEliminar" data-index="${index}">Eliminar</button>
    `;
    carritoDiv.appendChild(div);
  });

  const iva = subtotal * IVA;
  const total = subtotal + iva;

  totalDiv.innerHTML = `
    <p>Subtotal: $${subtotal.toFixed(2)}</p>
    <p>IVA (16%): $${iva.toFixed(2)}</p>
    <strong>Total: $${total.toFixed(2)}</strong>
  `;

  contador.textContent = totalProductos;

  document.querySelectorAll(".btnEliminar").forEach(btn => {
    btn.addEventListener("click", e => {
      carrito.splice(e.target.dataset.index, 1);
      guardarYActualizar();
    });
  });
}


function guardarYActualizar() {
  localStorage.setItem("carrito", JSON.stringify(carrito));
  renderCarrito();
}


  
 //EVENTOS
  

  formProducto.addEventListener("submit", e => {
    e.preventDefault();

    const nombre = inputNombre.value;
    const precio = Number(inputPrecio.value);
    const cantidad = Number(inputCantidad.value);

    if (!nombre || precio <= 0 || cantidad <= 0) return;

    carrito.push(new Producto(nombre, precio, cantidad));
    guardarYActualizar();
    formProducto.reset();
  });

  btnVaciar.addEventListener("click", () => {
    carrito = [];
    guardarYActualizar();
  });

  carritoHeader.addEventListener("click", () => {
    seccionCarrito.style.display =
      seccionCarrito.style.display === "none" ? "block" : "none";
  });

  
  //INICIALIZACIÓN
  

  renderProductos(ropa, "ropa");
  renderProductos(suplementos, "suplementos");
  renderProductos(accesorios, "accesorios");

  activarBotonesAgregar();
  renderCarrito();
});

// 1. Tomamos los elementos de la página
const btnConsultar = document.getElementById("btnConsultar");
const btnError = document.getElementById("btnError");
const mensaje = document.getElementById("mensaje");
const lista = document.getElementById("lista");

// 2. Cada botón consulta una dirección distinta
btnConsultar.addEventListener("click", () => consultar("https://dummyjson.com/products?limit=5"));
btnError.addEventListener("click", () => consultar("https://dummyjson.com/products/999999"));

// 3. Función que pide los datos a la API
async function consultar(url) {
  lista.replaceChildren();              // borra lo anterior
  mensaje.className = "";
  mensaje.textContent = "Cargando...";

  try {
    const respuesta = await fetch(url);

    // fetch NO falla solo con un 404, hay que revisarlo
    if (!respuesta.ok) {
      throw new Error("El servidor respondió con el código " + respuesta.status);
    }

    const datos = await respuesta.json(); // texto JSON -> objeto JavaScript
    mostrar(datos.products);
    mensaje.textContent = "Se cargaron " + datos.products.length + " productos.";
  } catch (error) {
    mensaje.className = "error";
    mensaje.textContent = "No se pudieron cargar los productos. " + error.message;
  }
}

// 4. Función que dibuja los productos (con textContent, nunca innerHTML)
function mostrar(productos) {
  for (const producto of productos) {
    const item = document.createElement("li");
    const nombre = document.createElement("h2");
    const precio = document.createElement("p");
    const categoria = document.createElement("p");

    nombre.textContent = producto.title;
    precio.textContent = "Precio: $" + producto.price;
    categoria.textContent = "Categoría: " + producto.category;

    item.append(nombre, precio, categoria);
    lista.append(item);
  }
}

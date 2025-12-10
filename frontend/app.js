class ServicioUsuario {
  constructor() {
    this.baseUrl = "http://localhost:3000/usuarios";
  }

  async obtenerTodos() {
    try {
      const res = await fetch(this.baseUrl);
      return await res.json();
    } catch (error) {
      console.error("Error al obtener usuarios: ", error);
      return [];
    }
  }

  async obtenerPorId(id) {
    try {
      const res = await fetch(`${this.baseUrl}/${id}`);
      return await res.json();
    } catch (error) {
      console.error("Error al obtener usuario:", error);
      return null;
    }
  }

  async crear(usuario) {
    try {
      const res = await fetch(this.baseUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(usuario),
      });
      return await res.json();
    } catch (error) {
      console.error("Error al crear usuario:", error);
      return null;
    }
  }

  async actualizar(id, usuario) {
    try {
      const res = await fetch(`${this.baseUrl}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(usuario),
      });
      return await res.json();
    } catch (error) {
      console.error("Error al actualizar usuario:", error);
      return null;
    }
  }

  async eliminar(id) {
    try {
      const res = await fetch(`${this.baseUrl}/${id}`, {
        method: "DELETE",
      });
      return await res.json();
    } catch (error) {
      console.error("Error al eliminar usuario:", error);
      return null;
    }
  }
}

class ServicioLibro {
  constructor() {
    this.baseUrl = "http://localhost:3000/libros";
  }

  async obtenerTodos() {
    try {
      const res = await fetch(this.baseUrl);
      return await res.json();
    } catch (error) {
      console.error("Error al obtener libros:", error);
      return [];
    }
  }

  async obtenerPorId(id) {
    try {
      const res = await fetch(`${this.baseUrl}/${id}`);
      return await res.json();
    } catch (error) {
      console.error("Error al obtener libro:", error);
      return null;
    }
  }

  async crear(libro) {
    try {
      const res = await fetch(this.baseUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(libro),
      });
      return await res.json();
    } catch (error) {
      console.error("Error al crear libro:", error);
      return null;
    }
  }

  async actualizar(id, libro) {
    try {
      const res = await fetch(`${this.baseUrl}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(libro),
      });
      return await res.json();
    } catch (error) {
      console.error("Error al actualizar libro:", error);
      return null;
    }
  }

  async eliminar(id) {
    try {
      const res = await fetch(`${this.baseUrl}/${id}`, {
        method: "DELETE",
      });
      return await res.json();
    } catch (error) {
      console.error("Error al eliminar libro:", error);
      return null;
    }
  }
}

class ServicioReserva {
  constructor() {
    this.baseUrl = "http://localhost:3000/reservas";
  }

  async obtenerTodas() {
    try {
      const res = await fetch(this.baseUrl);
      return await res.json();
    } catch (error) {
      console.error("Error al obtener reservas:", error);
      return [];
    }
  }

  async obtenerPorId(id) {
    try {
      const res = await fetch(`${this.baseUrl}/${id}`);
      return await res.json();
    } catch (error) {
      console.error("Error al obtener reserva:", error);
      return null;
    }
  }

  async crear(reserva) {
    try {
      const res = await fetch(this.baseUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(reserva),
      });
      return await res.json();
    } catch (error) {
      console.error("Error al crear reserva:", error);
      return null;
    }
  }

  async actualizar(id, reserva) {
    try {
      const res = await fetch(`${this.baseUrl}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(reserva),
      });
      return await res.json();
    } catch (error) {
      console.error("Error al actualizar reserva:", error);
      return null;
    }
  }

  async eliminar(id) {
    try {
      const res = await fetch(`${this.baseUrl}/${id}`, {
        method: "DELETE",
      });
      return await res.json();
    } catch (error) {
      console.error("Error al eliminar reserva:", error);
      return null;
    }
  }

  async obtenerPorUsuario(usuario_id) {
    try {
      const res = await fetch(`${this.baseUrl}/usuario/${usuario_id}`);
      return await res.json();
    } catch (error) {
      console.error("Error al obtener reservas del usuario:", error);
      return [];
    }
  }

  async devolver(id) {
    try {
      const res = await fetch(`${this.baseUrl}/${id}/devolver`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
      });
      return await res.json();
    } catch (error) {
      console.error("Error al registrar devolución:", error);
      return null;
    }
  }
}

class Interfaz {
  constructor() {
    this.opcionExplorarLibros = document.querySelector(
      "#opcion-explorar-libros"
    );
    this.opcionGestionarReservas = document.querySelector("#opcion-reservas");
    this.opcionGestionarLibros = document.querySelector(
      "#opcion-gestion-libros"
    );
    this.opcionGestionarUsuarios = document.querySelector(
      "#opcion-gestion-usuarios"
    );

    this.contenedor = document.querySelector("#contenedor");

    this.servicioUsuario = new ServicioUsuario();
    this.servicioLibro = new ServicioLibro();
    this.servicioReserva = new ServicioReserva();

    this.inicializarEventos();
  }

  inicializarEventos() {
    this.opcionExplorarLibros.addEventListener("click", () => {
      this.mostrarExplorarLibros();
    });

    this.opcionGestionarUsuarios.addEventListener("click", () => {
      this.mostrarGestionUsuarios();
    });

    this.opcionGestionarLibros.addEventListener("click", () => {
      this.mostrarGestionLibros();
    });

    this.opcionGestionarReservas.addEventListener("click", () => {
      this.mostrarGestionReservas();
    });
  }

  async mostrarExplorarLibros() {
    // Cambiar las clases de las opciones del Nav
    const botonesNav = document.querySelectorAll("#contenedor-botones button");
    botonesNav.forEach((b) => b.classList.remove("actual"));
    this.opcionExplorarLibros.classList.add("actual");

    const libros = await this.servicioLibro.obtenerTodos();
    this.contenedor.innerHTML = 
        `
        <h2>Explorar Libros</h2>
        <div class="contenedor-tarjeta">
        ${libros.map((l) => 
          `
          <div class="tarjeta">
            <img src="${
              l.imagen ||
              "https://www.svgrepo.com/show/508699/landscape-placeholder.svg"
            }" alt="Imagen ${l.titulo}" class="imagen-libro"/>
            <p>${l.titulo}</p>
            <p>${l.autor}</p>
            <p>${l.año}</p>
            <p>${l.estado}</p>
            ${l.estado === "Disponible"
                ? `<button class="boton-tabla reservar" data-id="${l.id_libro}">Reservar</button>`
                : `<button class="boton-tabla no-disponible" disabled>No Disponible</button>`
          }
          </div>
          `
        ).join("")}  
        </div>
        `;

    this.contenedor.querySelectorAll(".reservar").forEach((btn) => {
      btn.addEventListener("click", async (e) => {
        const libroId = e.target.getAttribute("data-id");
        const usuarioId = prompt("Ingrese su ID de usuario:");
        if (!usuarioId) return alert("Debe ingresar su ID de usuario.");

        // Buscar usuario por su ID
        const usuarios = await this.servicioUsuario.obtenerTodos();
        const usuario = usuarios.find((u) => u.id_usuario == usuarioId);
        if (!usuario)
          return alert("Usuario no encontrado. Debe registrarse primero.");

        // Inputs de fecha inicio y fin
        const fechaInicio = prompt("Fecha de Inicio (YYYY-MM-DD:");
        const fechaFin = prompt("Fecha de fin (YYYY-MM-DD:");
        if (!fechaInicio || !fechaFin)
          return alert("Debe ingresar fechas válidas.");

        // Crear reserva

        const reserva = await this.servicioReserva.crear({
          id_usuario: Number(usuarioId),
          id_libro: Number(libroId),
          fecha_inicio: fechaInicio,
          fecha_fin: fechaFin,
        });

        // Obtener datos del libro
        const libros = await this.servicioLibro.obtenerTodos();
        const libro = libros.find((l) => l.id_libro == libroId);
        if (reserva && reserva.id_reserva) {
          //cambiar el estado del libro a Reservado
          await this.servicioLibro.actualizar(libroId, {
            autor: libro.autor,
            titulo: libro.titulo,
            anio: libro.año,
            edicion: libro.edicion,
            estado: "Reservado",
            imagen: libro.imagen,
          });
          alert("Reserva realizada con éxito.");
          this.mostrarExplorarLibros();
        } else {
          alert("Error al reservar el libro.");
        }
      });
    });
  }

  async mostrarGestionUsuarios() {
    // Cambiar las clases de las opciones del Nav
    const botonesNav = document.querySelectorAll("#contenedor-botones button");
    botonesNav.forEach((b) => b.classList.remove("actual"));
    this.opcionGestionarUsuarios.classList.add("actual");

    const usuarios = await this.servicioUsuario.obtenerTodos();
    this.contenedor.innerHTML = `
    <h2>Gestionar Usuarios</h2>
    <div class="contenedor-tabla">
      <button id="nuevo-usuario" class="boton">Nuevo Usuario</button>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Apellido</th>
            <th>DNI</th>
            <th>Telefono</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          ${usuarios
            .map(
              (u) =>
                `
          <tr>
            <td>${u.id_usuario}</td>
            <td>${u.nombre}</td>
            <td>${u.apellido}</td>
            <td>${u.dni}</td>
            <td>${u.telefono}</td>
            <td>
            <div>
              <button class="boton-tabla historial" data-id="${u.id_usuario}">Historial</button>
              <button class="boton-tabla editar" data-id="${u.id_usuario}">Editar</button>
              <button class="boton-tabla eliminar" data-id="${u.id_usuario}">Eliminar</button>
            </div>
            </td>
          </tr>
          `
            )
            .join("")}
        </tbody>
      </table>
    </div>
    <div id="form-usuario">
    </div>
    `;

    this.contenedor.querySelector("#nuevo-usuario").onclick = () =>
      this.mostrarFormularioUsuario();

    this.contenedor.querySelectorAll(".editar").forEach((b) => {
      b.onclick = async () => {
        const id = b.getAttribute("data-id");
        const usuario = await this.servicioUsuario.obtenerPorId(id);
        this.mostrarFormularioUsuario(usuario);
      };
    });

    this.contenedor.querySelectorAll(".eliminar").forEach((b) => {
      b.onclick = async () => {
        const id = b.getAttribute("data-id");
        if (confirm("¿Eliminar usuario?")) {
          await this.servicioUsuario.eliminar(id);
          this.mostrarGestionUsuarios();
        }
      };
    });

    this.contenedor.querySelectorAll(".historial").forEach((b) => {
      b.onclick = async () => {
        const id = b.getAttribute("data-id");
        const usuario = await this.servicioUsuario.obtenerPorId(id);
        this.mostrarHistorialReservasUsuario(usuario);
      };
    });
  }

  mostrarFormularioUsuario(usuario = {}) {
    const formDiv = this.contenedor.querySelector("#form-usuario");
    formDiv.innerHTML = `
    <h3>${usuario.id_usuario ? "Editar" : "Nuevo"} Usuario</h3>
    <form id="form-usuario">
    <label for="nombre">Nombres:
    <input type="text" name="nombre" placeholder="Nombres" value="${
      usuario.nombre || ""
    }" required/> </label>
    <label for="apellido">Apellidos:
    <input type="text" name="apellido" placeholder="Apellidos" value="${
      usuario.apellido || ""
    }" required/></label>
    <label for="dni">DNI:
    <input type="text" name="dni" placeholder="DNI" value="${
      usuario.dni || ""
    }" required/></label>
    <label for="telefono">Teléfono:
    <input type="text" name="telefono" placeholder="Teléfono" value="${
      usuario.telefono || ""
    }" required/></label>
    <button type="submit" class="boton">${
      usuario.id_usuario ? "Actualizar" : "Crear"
    }</button>
    </form>
    `;

    formDiv.querySelector("#form-usuario").onsubmit = async (e) => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(e.target));

      //validar que DNI sean numeros
      if (isNaN(data.dni)) {
        alert("DNI no válido")
        return;
      }  

      if (usuario.id_usuario) {
        await this.servicioUsuario.actualizar(usuario.id_usuario, data);
      } else {
        await this.servicioUsuario.crear(data);
      }
      this.mostrarGestionUsuarios();
    };
  }

  async mostrarHistorialReservasUsuario(usuario) {
    // Traer las reservas del usuario
    const reservas = await this.servicioReserva.obtenerPorUsuario(
      usuario.id_usuario
    );
    // Traer libros para mostrar datos
    const libros = await this.servicioLibro.obtenerTodos();

    this.contenedor.innerHTML = `
    <button id="volver-usuarios" class="boton volver">Volver</button>
    <h3>Historial de reservas de Usuario ID: ${usuario.id_usuario} (${
      usuario.nombre
    })</h3>
    <div class="contenedor-tabla">
      <table>
        <thead>
          <tr>
            <th>ID Reserva</th>
            <th>ID Libro</th>
            <th>Titulo Libro</th>
            <th>Fecha Inicio</th>
            <th>Fecha Fin</th>
            <th>Devuelta</th>
          </tr>
        </thead>
        <tbody>
          ${reservas
            .map((r) => {
              const lib = libros.find((b) => b.id_libro == r.id_libro) || {};
              const devuelto = r.estado === "Finalizada" ? "Sí" : "No";
              return `
          <tr>
            <td>${r.id_reserva}</td>
            <td>${r.id_libro}</td>
            <td>${lib.titulo}</td>
            <td>${r.fecha_inicio}</td>
            <td>${r.fecha_fin}</td>
            <td>${devuelto}</td>
          </tr>
          `;
            })
            .join("")}    
        </tbody>
      </table>
    </div>
    `;

    this.contenedor.querySelector("#volver-usuarios").onclick = () =>
      this.mostrarGestionUsuarios();
  }

  async mostrarGestionLibros() {
    // Cambiar las clases de las opciones del Nav
    const botonesNav = document.querySelectorAll("#contenedor-botones button");
    botonesNav.forEach((b) => b.classList.remove("actual"));
    this.opcionGestionarLibros.classList.add("actual");

    const libros = await this.servicioLibro.obtenerTodos();
    this.contenedor.innerHTML = `
    <h2>Gestionar Libros</h2>
    <div class="contenedor-tabla">
      <button id="nuevo-libro" class="boton">Nuevo Libro</button>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Autor</th>
            <th>Título</th>
            <th>Año</th>
            <th>Edicion</th>
            <th>Imagen</th>
            <th>Estado</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          ${libros
            .map(
              (l) =>
                `
          <tr>
            <td>${l.id_libro}</td>
            <td>${l.autor}</td>
            <td>${l.titulo}</td>
            <td>${l.año}</td>
            <td>${l.edicion}</td>
            <td>
              <img src="${l.imagen}" || "https://www.svgrepo.com/show/508699/landscape-placeholder.svg"} alt="Imagen ${l.titulo}" class="imagen-libro"/>
            </td>
            <td>${l.estado}</td>
            <td>
              <div>
                <button class="boton-tabla editar-libro" data-id="${l.id_libro}">Editar</button>
                <button class="boton-tabla eliminar-libro eliminar" data-id="${l.id_libro}">Eliminar</button>
              </div>
            </td>
          </tr>
          `
            )
            .join("")}
        </tbody>
      </table>
    </div>
    <div id="form-libro">
    </div>
    `;

    this.contenedor.querySelector("#nuevo-libro").onclick = () =>
      this.mostrarFormularioLibro();

    this.contenedor.querySelectorAll(".editar-libro").forEach((b) => {
      b.onclick = async () => {
        const id = b.getAttribute("data-id");
        const libro = await this.servicioLibro.obtenerPorId(id);
        this.mostrarFormularioLibro(libro);
      };
    });

    this.contenedor.querySelectorAll(".eliminar-libro").forEach((b) => {
      b.onclick = async () => {
        const id = b.getAttribute("data-id");
        if (confirm("Elminar libro?")) {
          await this.servicioLibro.eliminar(id);
          this.mostrarGestionLibros();
        }
      };
    });
  }

  mostrarFormularioLibro(libro = {}) {
    const formDiv = this.contenedor.querySelector("#form-libro");
    formDiv.innerHTML = `
    <h3>${libro.id_libro ? "Editar" : "Nuevo"} Libro</h3>
    <form id="form-libro">
    <label for="autor">Autor:
    <input type="text" name="autor" placeholder="Autor" value="${
      libro.autor || ""
    }" required/> </label>
    <label for="titulo">Título:
    <input type="text" name="titulo" placeholder="Título" value="${
      libro.titulo || ""
    }" required/></label>
    <label for="anio">Año:
    <input type="text" name="anio" placeholder="Año" value="${
      libro.año || ""
    }" required/></label>
    <label for="edicion">Edición:
    <input type="text" name="edicion" placeholder="Edición" value="${
      libro.edicion || ""
    }" required/></label>
    <label for="imagen">Imagen:
    <input type="text" name="imagen" placeholder="URL de la imagen" value="${
      libro.imagen || ""
    }"/></label>
    <label for="estado">Estado:
    <select name="estado" required>
      <option value="Disponible" ${
        libro.estado === "Disponible" ? "selected" : ""
      }>Disponible</option>
      <option value="Reservado" ${
        libro.estado === "Reservado" ? "selected" : ""
      }>Reservado</option>
    </select></label>
    <button type="submit" class="boton">${
      libro.id_libro ? "Actualizar" : "Crear"
    }</button>
    </form>
    `;

    formDiv.querySelector("#form-libro").onsubmit = async (e) => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(e.target));
      data.anio = Number(data.anio);

      //Validar que el año sea un número
      if (isNaN(data.anio)) {
        alert("El Año debe ser un número válido.");
        return;
      }

      if (libro.id_libro) {
        await this.servicioLibro.actualizar(libro.id_libro, data);
      } else {
        await this.servicioLibro.crear(data);
      }
      this.mostrarGestionLibros();
    };
  }

  async mostrarGestionReservas() {
    // Cambiar las clases de las opciones del Nav
    const botonesNav = document.querySelectorAll("#contenedor-botones button");
    botonesNav.forEach((b) => b.classList.remove("actual"));
    this.opcionGestionarReservas.classList.add("actual");

    const reservas = await this.servicioReserva.obtenerTodas();
    this.contenedor.innerHTML = `
    <h2>Gestionar Reservas</h2>
    <div class="contenedor-tabla">
      <table>
        <thead>
          <tr>
            <th>ID Reserva</th>
            <th>ID Usuario</th>
            <th>ID Libro</th>
            <th>Fecha Inicio</th>
            <th>Fecha Fin</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          ${reservas
            .map(
              (r) =>
                `
          <tr>
            <td>${r.id_reserva}</td>
            <td>${r.id_usuario}</td>
            <td>${r.id_libro}</td>
            <td>${r.fecha_inicio}</td>
            <td>${r.fecha_fin}</td>
            <td>
            <div>
              ${
                r.estado === "Finalizada"
                  ? `<button class="boton-tabla devuelto" data-id="${r.id_reserva}" disabled>Devuelto</button>`
                  : `<button class="boton-tabla devolver-libro" data-id="${r.id_reserva}">Devolver</button>`
              }
              <button class="boton-tabla eliminar-reserva eliminar" data-id="${
                r.id_reserva
              }">Eliminar</button>
              </div>
            </td>
          </tr>
          `
            )
            .join("")}
        </tbody>
      </table>
    </div>
    `;

    this.contenedor.querySelectorAll(".eliminar-reserva").forEach((b) => {
      b.onclick = async () => {
        const id = b.getAttribute("data-id");
        if (confirm("Eliminar reserva?")) {
          await this.servicioReserva.eliminar(id);
          this.mostrarGestionReservas();
        }
      };
    });

    this.contenedor.querySelectorAll(".devolver-libro").forEach((b) => {
      b.onclick = async () => {
        const id = b.getAttribute("data-id");
        if (confirm("Desea devolver el libro?")) {
          await this.servicioReserva.devolver(id);
          this.mostrarGestionReservas();
        }
      };
    });
  }
}

//Instanciar la interfaz al cargar la página
document.addEventListener("DOMContentLoaded", () => {
  new Interfaz();
});

<template>
  <div>
    <h2>Casos</h2>

    <div class="form">
      <input v-model="nuevoTitulo" placeholder="Título" />
      <input v-model="nuevaDescripcion" placeholder="Descripción" />

      <select v-model="clienteSeleccionado">
        <option disabled value="">Seleccione cliente</option>
        <option v-for="c in clientes" :key="c.id" :value="c.id">
          {{ c.nombre }}
        </option>
      </select>

      <button @click="crearCaso">Agregar</button>
    </div>

<div class="filtros">

  <input 
    v-model="busqueda" 
    @input="aplicarFiltros"
    placeholder="Buscar caso..."
  />

  <select v-model="filtroCliente" @change="aplicarFiltros">
    <option value="">Todos los clientes</option>
    <option v-for="c in clientes" :key="c.id" :value="c.id">
      {{ c.nombre }}
    </option>
  </select>

  <button @click="limpiarFiltros">Limpiar</button>

</div>
    <!-- listado -->
    <div class="cards-container">
      <div v-for="caso in casos" :key="caso.id" class="card">

        <div class="card-content">

          <div v-if="editandoId !== caso.id">
            <h3>{{ caso.titulo }}</h3>
            <p>{{ caso.descripcion }}</p>
            <span><strong>Cliente:</strong> {{ obtenerNombreCliente(caso.clienteId) }}</span>
          </div>

          <!-- edicion mood-->
          <div v-else>
            <input v-model="tituloEditado" />
            <input v-model="descripcionEditada" />

            <select v-model="clienteEditado">
              <option v-for="c in clientes" :key="c.id" :value="c.id">
                {{ c.nombre }}
              </option>
            </select>
          </div>

        </div>

        <div class="card-actions">

          <template v-if="editandoId !== caso.id">
            <router-link :to="`/casos/${caso.id}`" class="btn-detail">
              Ver detalle
            </router-link>
            <button @click="iniciarEdicion(caso)">Editar</button>
            <button class="btn-delete" @click="eliminarCaso(caso.id)">Eliminar</button>
          </template>

          <!-- editar -->
          <template v-else>
            <button @click="guardarEdicion(caso.id)">Guardar</button>
            <button @click="cancelarEdicion">Cancelar</button>
          </template>

        </div>

      </div>
    </div>
  </div>
</template>
<script setup>
import { ref, onMounted } from "vue";
import api from "../services/api";

const casos = ref([]);
const clientes = ref([]);
const busqueda = ref("");
const filtroCliente = ref("");

const nuevoTitulo = ref("");
const nuevaDescripcion = ref("");
const clienteSeleccionado = ref("");

const editandoId = ref(null);
const tituloEditado = ref("");
const descripcionEditada = ref("");
const clienteEditado = ref("");

const obtenerClientes = async () => {
  const res = await api.get("/clientes");
  clientes.value = res.data;
};

// obtener casos
const obtenerCasos = async () => {
  try {
    const res = await api.get("/casos");
    casos.value = res.data;
  } catch (error) {
    console.error("Error al obtener casos", error);
  }
};

const obtenerNombreCliente = (id) => {
  const cliente = clientes.value.find(c => c.id === id);
  return cliente ? cliente.nombre : "N/A";
};

const aplicarFiltros = async () => {
  try {
    let url = "/casos";

    const params = [];

    if (busqueda.value) {
      params.push(`q=${busqueda.value}`);
    }

    if (filtroCliente.value) {
      params.push(`clienteId=${filtroCliente.value}`);
    }

    if (params.length > 0) {
      url += "?" + params.join("&");
    }

    const res = await api.get(url);
    casos.value = res.data;

  } catch (error) {
    console.error("Error al filtrar casos", error);
  }
};

const limpiarFiltros = () => {
  busqueda.value = "";
  filtroCliente.value = "";
  obtenerCasos();
};

const crearCaso = async () => {
  try {
    const token = localStorage.getItem("token");
    const payload = JSON.parse(atob(token.split('.')[1]));

    await api.post("/casos", {
      titulo: nuevoTitulo.value,
      descripcion: nuevaDescripcion.value,
      clienteId: clienteSeleccionado.value,
      userId: Number(payload.sub)
    });

    nuevoTitulo.value = "";
    nuevaDescripcion.value = "";
    clienteSeleccionado.value = "";

    obtenerCasos();
  } catch (error) {
    console.error("Error al crear caso", error);
  }
};

const eliminarCaso = async (id) => {
  try {
    if (confirm("¿Eliminar caso?")) {
      await api.delete(`/casos/${id}`);
      obtenerCasos();
    }
  } catch (error) {
    console.error("Error al eliminar caso", error);
  }
};

const iniciarEdicion = (caso) => {
  editandoId.value = caso.id;
  tituloEditado.value = caso.titulo;
  descripcionEditada.value = caso.descripcion;
  clienteEditado.value = caso.clienteId;
};

const cancelarEdicion = () => {
  editandoId.value = null;
};

const guardarEdicion = async (id) => {
  try {
    const token = localStorage.getItem("token");
    const payload = JSON.parse(atob(token.split('.')[1]));

    await api.put(`/casos/${id}`, {
      titulo: tituloEditado.value,
      descripcion: descripcionEditada.value,
      clienteId: clienteEditado.value,
      userId: Number(payload.sub)
    });

    editandoId.value = null;
    obtenerCasos();

  } catch (error) {
    console.error("Error al actualizar caso", error);
  }
};

onMounted(() => {
  obtenerClientes();
  obtenerCasos();
});
</script>

<style>
input, select {
  padding: 10px;
  margin: 8px 5px;
  border: 1px solid #ccc;
  border-radius: 6px;
  width: 200px;
}

button {
  background: #2563eb;
  color: white;
  border: none;
  padding: 10px 14px;
  border-radius: 6px;
  cursor: pointer;
}

button:hover {
  background: #1d4ed8;
}

.card {
  background: white;
  padding: 15px;
  margin-bottom: 10px;
  border-radius: 8px;
  box-shadow: 0px 2px 5px rgba(0,0,0,0.1);
}

.cards-container {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;
}

.card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  background: #ffffff;
  padding: 18px;
  border-radius: 12px;
  box-shadow: 0 3px 8px rgba(0,0,0,0.08);
  transition: 0.2s ease;
}

.card:hover {
  transform: translateY(-3px);
}

/* HEADER */
.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.titulo {
  margin: 0;
  font-size: 18px;
  color: #1e293b;
}

/* etiqueta */
.badge {
  background: #e0f2fe;
  color: #0369a1;
  padding: 4px 8px;
  border-radius: 6px;
  font-size: 12px;
}

/* BODY */
.card-body {
  margin: 10px 0;
}

.cliente {
  margin: 0;
  color: #475569;
}

/* ACTIONS */
.card-actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
}

/* botones */
.btn-detail {
  text-decoration: none;
  background: #22c55e;
  color: white;
  padding: 8px 12px;
  border-radius: 6px;
  font-size: 14px;
}

.btn-detail:hover {
  background: #16a34a;
}

.btn-delete {
  background: #ef4444;
  color: white;
  border: none;
  padding: 8px 12px;
  border-radius: 6px;
  cursor: pointer;
}

.btn-delete:hover {
  background: #dc2626;
}
.filtros {
  display: flex;
  gap: 10px;
  margin-bottom: 15px;
  flex-wrap: wrap;
}

.filtros input,
.filtros select {
  padding: 8px;
  border-radius: 6px;
  border: 1px solid #ccc;
}
</style>
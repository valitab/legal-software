<template>
  <div>
    <h2>Clientes</h2>

    <input v-model="nuevoCliente" placeholder="Nombre cliente" />
    <button @click="crearCliente">Agregar</button>

    <div class="cards-container">
      <div v-for="c in clientes" :key="c.id" class="card">
        <div class="card-content">
          <div v-if="editandoId !== c.id">
            <span class="nombre">{{ c.nombre }}</span>
          </div>
          <div v-else>
            <input v-model="nombreEditado" />
          </div>
        </div>
        <div class="card-actions">
          <template v-if="editandoId !== c.id">
            <button @click="iniciarEdicion(c)">Editar</button>
            <button @click="eliminarCliente(c.id)" class="btn-delete">Eliminar</button>
          </template>
          <template v-else>
            <button @click="guardarEdicion(c.id)">Guardar</button>
            <button @click="editandoId = null">Cancelar</button>
          </template>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import api from "../services/api";

const clientes = ref([]);
const nuevoCliente = ref("");
const editandoId = ref(null);
const nombreEditado = ref("");

const obtenerClientes = async () => {
  try {
    const res = await api.get("/clientes");
    clientes.value = res.data;
  } catch (error) {
    console.error("Error al obtener clientes", error);
  }
};

const crearCliente = async () => {
  try {
    const token = localStorage.getItem("token");
    
    //decodificar token
    const payload = JSON.parse(atob(token.split(".")[1]));
    const userId = payload.sub;

    await api.post("/clientes", {
      nombre: nuevoCliente.value,
      userId: Number(userId)
    });

    nuevoCliente.value = "";
    obtenerClientes();

  } catch (error) {
    console.error("Error al crear cliente", error);
  }
};

onMounted(() => {
  cargarClientesSeguro();
});

const cargarClientesSeguro = () => {
    const token = localStorage.getItem("token");

    if (!token) {
    console.warn("Esperando token...");

    setTimeout(cargarClientesSeguro, 100);
    return;
  }
  obtenerClientes();
};

const iniciarEdicion = (cliente) => {
  editandoId.value = cliente.id;
  nombreEditado.value = cliente.nombre;
};

const guardarEdicion = async (id) => {
  try {
    const token = localStorage.getItem("token");
    const payload = JSON.parse(atob(token.split(".")[1]));
    const userId = payload.sub;

    await api.put(`/clientes/${id}`, {
      nombre: nombreEditado.value,
      userId: Number(userId)
    });
    editandoId.value = null;
    obtenerClientes();
  } catch (error) {
    console.error("Error al editar cliente", error);
  }
};

const cancelarEdicion = () => {
  editandoId.value = null;
};

const eliminarCliente = async (id) => {
  try {
  if (confirm("Esta seguro de eliminar el cliente?")){
    await api.delete(`/clientes/${id}`);
    obtenerClientes();
  }
} catch (error) {
  console.error("Error al eliminar cliente", error);
}
};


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

.cards-container {
  display: flex;
  flex-wrap: wrap;
  gap: 15px;
}

.card {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  max-width: 450px;
  padding: 15px;
  border-radius: 10px;
  background: #ffffff;
  box-shadow: 0 2px 6px rgba(0,0,0,0.1);
}

.card-content {
  font-size: 16px;
  font-weight: 500;
}

.card-actions {
  display: flex;
  justify-content: flex-end;
}

.btn-delete {
  background: #ef4444;
}

.btn-delete:hover {
  background: #dc2626;
}

@media (max-width: 768px) {
  .container {
    padding: 10px;
  }

  input, select {
    width: 100%;
  }

  .navbar {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
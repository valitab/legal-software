<template>
    <div v-if="caso">
        <h2>Titulo: {{ caso.titulo }}</h2>
        <p>Descripcion: {{ caso.descripcion }}</p>
        <p>Cliente: {{ caso.clienteId }}</p>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import api from '../services/api';

const route = useRoute();
const caso = ref(null);

onMounted(async () => {
    const res = await api.get(`/casos/${route.params.id}`);
    caso.value = res.data;
});
</script>
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Playwrite+NO:wght@100..400&display=swap" rel="stylesheet" />

<template>
  <div>
    <nav class="navbar">
      <h2 class="playwrite-no-uniquifier">Firma de Abogados</h2>

      <div>
        <router-link to="/clientes">Clientes</router-link>
        <router-link to="/casos">Casos</router-link>
        <button @click="logout">Salir</button>
      </div>
    </nav>

    <div class="container">
      <router-view />
    </div>
  </div>
</template>

<script setup>
import { useRouter } from "vue-router";

const router = useRouter();

const logout = () => {
  localStorage.removeItem("token");
  router.push("/");
};
</script>

<style>
body {
  margin: 0;
  font-family: 'Segoe UI', sans-serif;
}

.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #1e293b;
  color: white;
  padding: 12px 20px;
}

.navbar h2 {
  margin: 0;
  font-size: 18px;
}

.navbar a {
  color: white;
  margin-right: 15px;
  text-decoration: none;
  font-weight: 500;
}

.navbar a:hover {
  text-decoration: underline;
}

.container {
  padding: 20px;
  max-width: 1000px;
  margin: auto;
}

</style>
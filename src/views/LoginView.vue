<template>
    <div class="login-container">
        <div class="login-card">
        <h2 class="title">Iniciar Sesión</h2>
        <form @submit.prevent="login" class="login-form">
            <div class="form-group">
                <label>Email</label>
                <input v-model="email" type="email" placeholder="Ingrese su Email" />
            </div>
            <div class="form-group">
                <label>Contraseña</label>
                <input v-model="password" type="password" placeholder="Ingrese su Contraseña">
            </div>

            <button type="submit" :disabled="loading">
                {{ loading ? "Ingresando..." : "Ingresar" }}</button>
                <p v-if="errorMsg" class="error">{{ errorMsg }}</p>
        </form>
        <p class="register-link">¿No tienes cuenta? <router-link to="/register">Registrate</router-link></p>
    </div>
    </div>
</template>

<script setup>
import { ref } from 'vue';
import api from '../services/api';
import { useRouter } from 'vue-router';

const email = ref('');
const password = ref('');
const loading = ref(false);
const errorMsg = ref('');

const router = useRouter();

const login = async () => {
    errorMsg.value = '';
    if (!email.value || !password.value) {
        errorMsg.value = 'Todos los campos son obligatorios';
        return;
    }
    try {
        loading.value = true;

        const res = await api.post('/login', {
            email: email.value,
            password: password.value
        });
        
        //if (res.data.accessToken) {
            localStorage.setItem('token', res.data.accessToken);
            //console.log("TOKEN GUARDADO", localStorage.getItem('token'));
            router.push('/clientes');
    } catch (error) {
        console.error(error);
        errorMsg.value = 'Error en el login';
    } finally {
        loading.value = false;
    }
};
</script>

<style scoped>
.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background: #f1f5f9;
}

.login-card {
  background: white;
  padding: 30px;
  border-radius: 12px;
  width: 100%;
  max-width: 350px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
}

.title {
  text-align: center;
  margin-bottom: 20px;
  color: #1e293b;
}

.form-group {
  display: flex;
  flex-direction: column;
  margin-bottom: 15px;
}

label {
  font-size: 14px;
  margin-bottom: 5px;
  color: #475569;
}

input {
  padding: 10px;
  border-radius: 6px;
  border: 1px solid #cbd5f5;
}

button {
  width: 100%;
  background: #2563eb;
  color: white;
  padding: 10px;
  border-radius: 6px;
  border: none;
  cursor: pointer;
}

button:hover {
  background: #1d4ed8;
}

button:disabled {
  background: #94a3b8;
  cursor: not-allowed;
}

.error {
  color: red;
  margin-top: 10px;
  font-size: 14px;
  text-align: center;
}

.register-link {
  margin-top: 15px;
  text-align: center;
}
</style>
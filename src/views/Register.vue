<template>
    <div class="login-container">
        <div class="login-card">
        <h2 class="title">Registro</h2>
        <form @submit.prevent="register" class="form">
            <div class="form-group">
                <label>Email</label>
                <input v-model="email" type="email" placeholder="Ingrese su Email" required />
            </div>
            <div class="form-group">
                <label>Contraseña</label>
                <input v-model="password" type="password" placeholder="Ingrese su Contraseña" required />
            </div>
            <div class="form-group">
                <label>Confirmar contraseña</label>
                <input v-model="confirmPassword" type="password" placeholder="Confirme su contraseña" required />
            </div>
            <button type="submit" :disabled="loading">
                {{ loading ? "Registrando..." : "Registrarse" }}
            </button>
            <p v-if="errorMsg" class="error">{{ errorMsg }}</p>
            <p v-if="successMsg" class="success">{{ successMsg }}</p>
        </form>
            <p class="register-link">¿Ya tienes cuenta? <router-link to="/">Inicia sesión</router-link></p>
        </div>

    </div>
</template>

<script setup>
import { ref } from 'vue';
import api from '../services/api';
import { useRouter } from 'vue-router';

const email = ref('');
const password = ref('');
const confirmPassword = ref('');

const loading = ref(false);
const errorMsg = ref('');
const successMsg = ref('');

const router = useRouter();

const register = async () => {
    errorMsg.value = '';
    successMsg.value = '';

    if (!email.value || !password.value || !confirmPassword.value) {
        errorMsg.value = 'Todos los campos son obligatorios';
        return;
    }

    if (password.value !== confirmPassword.value) {
        errorMsg.value = 'Las contraseñas no coinciden';
        return;
    }

    try {
        loading.value = true;
        await api.post('/register', {
            email: email.value,
            password: password.value
        });
        successMsg.value = 'Usuario registrado correctamente';
        setTimeout(() => {
            router.push('/');
        }, 1500);
    } catch (error) {
        console.error(error);
        errorMsg.value = 'Error al registrar usuario';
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

.success {
    color: green;
    margin-top: 10px;
    font-size: 14px;
    text-align: center;
}
</style>
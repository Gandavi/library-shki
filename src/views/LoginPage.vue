<script setup lang="ts">
import { useAuthStore } from '../stores/auth';
import { ref } from 'vue';

import { useRouter } from 'vue-router';

const authStore = useAuthStore();
const router = useRouter();

const email = ref<string>('');
const password = ref<string>('');
const errorMessage = ref<string>('');
const loading = ref(false);

async function handleLogin(): Promise<void>{
    loading.value = true;
    try{
        const response = await fetch('/api/login',{
            method: 'POST',
            headers:{'Content-Type': 'application?json'},
            body: JSON.stringify({email:email.value, password: password.value})
        });

        if (!response.ok) throw new Error(await response.text());

        const data = await response.json();
        authStore.setUser(data.user);
        authStore.setAccesToken(data.accesToken);
        router.push('/');
    }  catch (error){
        console.error(error);
        errorMessage.value = 'Неверные учетные данные';
    } finally{
        loading.value = false;
    }
}

</script>

<template>
  <div class="auth-container">
    <h2>Авторизация</h2>
    <form @submit.prevent="handleLogin">
        <label>
            Электронная почта:
            <input v-model="email" type="email" required placeholder="example@mail.ru">
        </label>
        <label>
            Пароль:
            <input v-model="password" type="password" required placeholder="********">
        </label>
        <button :disabled="loading">
        {{ loading ? 'Загрузка...' : 'Войти' }}
      </button>
    </form>
    <p v-if="errorMessage" class="error-message">{{ errorMessage }}</p>
  </div>
  
</template>

<style scoped lang="scss">
  .auth-container {
  width: 300px;
  margin: 50px auto;
  padding: 20px;
  border: 1px solid #ddd;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);

  h2 {
    text-align: center;
    margin-bottom: 20px;
  }

  label {
    display: block;
    margin-bottom: 10px;
  }

  input {
    width: 100%;
    height: 35px;
    padding: 5px;
    border: 1px solid #ccc;
    border-radius: 4px;
  }

  button {
    width: 100%;
    padding: 10px;
    background-color: #007bff;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;

    &[disabled] {
      opacity: 0.5;
      cursor: not-allowed;
    }
  }

  .error-message {
    color: red;
    margin-top: 10px;
    text-align: center;
  }
}
</style>
<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import api from '../api';

const router = useRouter();
const students = ref([]);
const query = ref('');
const form = ref({ fullName: '', groupName: '', totalDue: 0 });
const error = ref('');
const showForm = ref(false);

async function load() {
  const { data } = await api.get('/students', {
    params: query.value ? { query: query.value } : {},
  });
  students.value = data;
}

async function create() {
  error.value = '';
  try {
    await api.post('/students', form.value);
    showForm.value = false;
    form.value = { fullName: '', groupName: '', totalDue: 0 };
    await load();
  } catch (e) {
    error.value = e.response?.data?.message ?? 'Не удалось добавить студента';
  }
}

onMounted(load);
</script>

<template>
  <div class="card">
    <div style="display:flex; gap:12px; align-items:center; margin-bottom:12px">
      <input v-model="query" placeholder="Поиск по ФИО или группе" @input="load" style="flex:1" />
      <button @click="showForm = !showForm">Добавить студента</button>
    </div>

    <form v-if="showForm" @submit.prevent="create">
      <label>ФИО</label>
      <input v-model="form.fullName" required />
      <label>Группа</label>
      <input v-model="form.groupName" />
      <label>Сумма к оплате, руб.</label>
      <input v-model.number="form.totalDue" type="number" min="0" step="0.01" required />
      <p v-if="error" class="error">{{ error }}</p>
      <button type="submit" style="margin-top:12px">Сохранить</button>
    </form>

    <table>
      <thead>
        <tr><th>ФИО</th><th>Группа</th><th>К оплате</th></tr>
      </thead>
      <tbody>
        <tr v-for="s in students" :key="s.id"
            style="cursor:pointer"
            @click="router.push(`/students/${s.id}`)">
          <td>{{ s.fullName }}</td>
          <td>{{ s.groupName }}</td>
          <td>{{ Number(s.totalDue).toLocaleString('ru-RU') }} ₽</td>
        </tr>
        <tr v-if="!students.length">
          <td colspan="3">Студентов пока нет</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

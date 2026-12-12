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


async function remove(id) {
  if (!confirm('Удалить студента?')) return;
  error.value = '';
  try {
    await api.delete(`/students/${id}`);
    await load();
  } catch (e) {
    if (e.response?.status === 409) {
      error.value = 'Нельзя удалить студента: у него есть зарегистрированные платежи. Сначала удалите его платежи или обратитесь к администратору.';
    } else {
      error.value = e.response?.data?.message ?? 'Не удалось удалить студента';
    }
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
      <button type="submit" style="margin-top:12px">Сохранить</button>
    </form>
    <p v-if="error" class="error">{{ error }}</p>
    <table>
  <thead>
    <tr>
      <th>ФИО</th><th>Группа</th><th>К оплате</th><th></th>
    </tr>
  </thead>
  <tbody>
    <tr v-for="s in students" :key="s.id">
      <td style="cursor:pointer" @click="router.push(`/students/${s.id}`)">{{ s.fullName }}</td>
      <td>{{ s.groupName }}</td>
      <td>{{ Number(s.totalDue).toLocaleString('ru-RU') }} ₽</td>
      <td>
        <button
          style="background:#d32f2f; padding:4px 10px"
          @click.stop="remove(s.id)">
          Удалить
        </button>
      </td>
    </tr>
    <tr v-if="!students.length">
      <td colspan="4">Студентов пока нет</td>
    </tr>
  </tbody>
</table>
  </div>
</template>

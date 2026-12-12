<script setup>
import { ref, onMounted } from 'vue';
import api from '../api';

const debtors = ref([]);
const loading = ref(true);

onMounted(async () => {
  const { data } = await api.get('/debts');
  debtors.value = data;
  loading.value = false;
});
</script>

<template>
  <div class="card">
    <h2>Реестр должников</h2>
    <p v-if="loading">Загрузка…</p>
    <table v-else>
      <thead>
        <tr>
          <th>ФИО</th><th>Группа</th>
          <th>К оплате</th><th>Оплачено</th><th>Долг</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="d in debtors" :key="d.studentId">
          <td>{{ d.fullName }}</td>
          <td>{{ d.groupName }}</td>
          <td>{{ d.totalDue.toLocaleString('ru-RU') }} ₽</td>
          <td>{{ d.paid.toLocaleString('ru-RU') }} ₽</td>
          <td><strong>{{ d.debt.toLocaleString('ru-RU') }} ₽</strong></td>
        </tr>
        <tr v-if="!loading && !debtors.length">
          <td colspan="5">Должников нет 🎉</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
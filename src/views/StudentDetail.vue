<script setup>
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import api from '../api';

const route = useRoute();
const student = ref(null);
const form = ref({ amount: null, method: 'cash' });
const error = ref('');

async function load() {
  const { data } = await api.get(`/students/${route.params.id}`);
  student.value = data;
}

async function pay() {
  error.value = '';
  try {
    await api.post('/payments', {
      studentId: Number(route.params.id),
      amount: form.value.amount,
      method: form.value.method,
    });
    form.value.amount = null;
    await load();
  } catch (e) {
    error.value = e.response?.data?.message ?? 'Не удалось внести платёж';
  }
}

onMounted(load);
</script>

<template>
  <template v-if="student">
    <div class="card">
      <h2>{{ student.fullName }}</h2>
      <p>Группа: {{ student.groupName }} · К оплате: {{ Number(student.totalDue).toLocaleString('ru-RU') }} ₽</p>
    </div>

    <div class="card">
      <h3>Внести платёж</h3>
      <label>Сумма, руб.</label>
      <input v-model.number="form.amount" type="number" min="0.01" step="0.01" />
      <label>Способ оплаты</label>
      <select v-model="form.method">
        <option value="cash">Наличные</option>
        <option value="card">Карта</option>
        <option value="transfer">Перевод</option>
      </select>
      <p v-if="error" class="error">{{ error }}</p>
      <button style="margin-top:12px" :disabled="!form.amount" @click="pay">Оплатить</button>
    </div>

    <div class="card">
      <h3>История платежей</h3>
      <table>
        <thead>
          <tr><th>Дата</th><th>Сумма</th><th>Способ</th></tr>
        </thead>
        <tbody>
          <tr v-for="p in student.payments" :key="p.id">
            <td>{{ new Date(p.paidAt).toLocaleString('ru-RU') }}</td>
            <td>{{ Number(p.amount).toLocaleString('ru-RU') }} ₽</td>
            <td>{{ p.method }}</td>
          </tr>
          <tr v-if="!student.payments.length">
            <td colspan="3">Платежей ещё нет</td>
          </tr>
        </tbody>
      </table>
    </div>
  </template>
</template>
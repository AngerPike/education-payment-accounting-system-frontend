<template>
  <header class="nav">
    <h1>Учёт оплаты обучения</h1>
    <nav>
      <RouterLink to="/">Студенты</RouterLink>
      <RouterLink to="/debts">Должники</RouterLink>
    </nav>
  </header>
  <main>
    <RouterView />
  </main>
</template>

<style>
body {
  font-family: system-ui, sans-serif;
  margin: 0;
  background: #f5f6f8;
}
.nav {
  background: #fff;
  padding: 12px 24px;
  display: flex;
  align-items: center;
  gap: 24px;
  box-shadow: 0 1px 4px rgba(0,0,0,.1);
}
.nav h1 { font-size: 18px; margin: 0; }
.nav a { margin-right: 16px; color: #333; text-decoration: none; }
.nav a.router-link-active { color: #1976d2; font-weight: 600; }
main { max-width: 900px; margin: 24px auto; padding: 0 16px; }
.card {
  background: #fff; border-radius: 8px; padding: 16px;
  box-shadow: 0 1px 3px rgba(0,0,0,.08); margin-bottom: 16px;
}
table { width: 100%; border-collapse: collapse; }
th, td { text-align: left; padding: 8px 12px; border-bottom: 1px solid #eee; }
button {
  background: #1976d2; color: #fff; border: none; border-radius: 6px;
  padding: 8px 16px; cursor: pointer;
}
button:disabled { background: #9e9e9e; cursor: default; }
input, select {
  padding: 8px; border: 1px solid #ccc; border-radius: 6px; width: 100%;
}
label { display: block; margin: 12px 0 4px; font-size: 14px; color: #555; }
.error {
  color: #d32f2f;
  background: #fdecea;
  border: 1px solid #f5c6cb;
  border-radius: 6px;
  padding: 10px 12px;
  margin-top: 8px;
}
</style>
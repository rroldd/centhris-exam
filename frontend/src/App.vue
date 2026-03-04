<script setup lang="ts">
import { ref } from "vue";
import EmployeesPage from "./pages/EmployeesPage.vue";
import PermissionsPage from "./pages/PermissionsPage.vue";

const activePage = ref<"employees" | "permissions">("employees");
</script>

<template>
  <div>
    <!-- Simple tab nav — no router needed for an exam project -->
    <nav class="app-nav">
      <button
        :class="[
          'nav-tab',
          activePage === 'employees' ? 'nav-tab--active' : '',
        ]"
        @click="activePage = 'employees'"
      >
        Employees
      </button>
      <button
        :class="[
          'nav-tab',
          activePage === 'permissions' ? 'nav-tab--active' : '',
        ]"
        @click="activePage = 'permissions'"
      >
        Permissions Demo
      </button>
    </nav>

    <EmployeesPage v-if="activePage === 'employees'" />
    <PermissionsPage v-if="activePage === 'permissions'" />
  </div>
</template>

<style>
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}
body {
  background: #f9fafb;
  color: #111827;
}

.app-nav {
  display: flex;
  gap: 0.25rem;
  padding: 1rem 1.5rem 0;
  border-bottom: 2px solid #e5e7eb;
  background: #fff;
}

.nav-tab {
  padding: 0.6rem 1.25rem;
  border: none;
  background: none;
  cursor: pointer;
  font-size: 0.95rem;
  color: #6b7280;
  border-bottom: 2px solid transparent;
  margin-bottom: -2px;
  transition: color 0.15s;
}

.nav-tab--active {
  color: #111827;
  font-weight: 600;
  border-bottom-color: #111827;
}

.nav-tab:not(.nav-tab--active):hover {
  color: #374151;
}
</style>

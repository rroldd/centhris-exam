<script setup lang="ts">
import { onMounted, ref } from "vue";
import { useEmployeeStore } from "../stores/useEmployeeStore";
import EmployeeTable from "../components/EmployeeTable.vue";

const store = useEmployeeStore();
const searchQuery = ref("");

function handleSearch(value: string): void {
  searchQuery.value = value;
  // Reset to page 1 when searching
  store.getEmployees(value, 1);
}

function handlePageChange(page: number): void {
  store.getEmployees(searchQuery.value, page);
}

onMounted(() => {
  store.getEmployees();
});
</script>

<template>
  <div class="employees-page">
    <h1>Employees</h1>

    <p v-if="store.error" class="error-message">{{ store.error }}</p>

    <EmployeeTable
      :employees="store.employees"
      :loading="store.loading"
      :pagination="store.pagination"
      @search="handleSearch"
      @changePage="handlePageChange"
    />
  </div>
</template>

<style scoped>
.employees-page {
  max-width: 900px;
  margin: 2rem auto;
  padding: 0 1rem;
}

h1 {
  font-size: 1.75rem;
  margin-bottom: 1.5rem;
  color: #111827;
}

.error-message {
  color: #dc2626;
  background: #fef2f2;
  border: 1px solid #fca5a5;
  padding: 0.75rem 1rem;
  border-radius: 6px;
  margin-bottom: 1rem;
}
</style>

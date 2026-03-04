<script setup lang="ts">
import { ref, watch } from "vue";
import type { Employee, Pagination } from "../types/employee";

const props = defineProps<{
  employees: Employee[];
  loading: boolean;
  pagination: Pagination;
}>();

const emit = defineEmits<{
  (e: "changePage", page: number): void;
  (e: "search", value: string): void;
}>();

const searchInput = ref("");
let debounceTimer: ReturnType<typeof setTimeout>;

watch(searchInput, (value) => {
  clearTimeout(debounceTimer);
  debounceTimer = setTimeout(() => {
    emit("search", value);
  }, 400);
});
</script>

<template>
  <div class="employee-table">
    <!-- Search Input -->
    <div class="search-bar">
      <input
        v-model="searchInput"
        type="text"
        placeholder="Search by name..."
        class="search-input"
      />
    </div>

    <!-- Loading Skeleton -->
    <template v-if="loading">
      <div class="skeleton-row" v-for="n in 5" :key="n">
        <div class="skeleton-cell" />
        <div class="skeleton-cell" />
        <div class="skeleton-cell" />
      </div>
    </template>

    <!-- Employee Table -->
    <template v-else>
      <table class="table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Department</th>
          </tr>
        </thead>
        <tbody>
          <tr v-if="employees.length === 0">
            <td colspan="3" class="no-results">No employees found.</td>
          </tr>
          <tr v-for="employee in employees" :key="employee.id">
            <td>{{ employee.name }}</td>
            <td>{{ employee.email }}</td>
            <td>{{ employee.department }}</td>
          </tr>
        </tbody>
      </table>

      <!-- Pagination -->
      <div class="pagination" v-if="pagination.total_pages > 1">
        <button
          :disabled="pagination.page === 1"
          @click="emit('changePage', pagination.page - 1)"
        >
          &larr; Prev
        </button>

        <span>Page {{ pagination.page }} of {{ pagination.total_pages }}</span>

        <button
          :disabled="pagination.page === pagination.total_pages"
          @click="emit('changePage', pagination.page + 1)"
        >
          Next &rarr;
        </button>
      </div>
    </template>
  </div>
</template>

<style scoped>
.employee-table {
  font-family: sans-serif;
  padding: 1rem;
}

.search-bar {
  margin-bottom: 1rem;
}

.search-input {
  width: 100%;
  max-width: 360px;
  padding: 0.5rem 0.75rem;
  border: 1px solid #ccc;
  border-radius: 6px;
  font-size: 0.95rem;
}

.table {
  width: 100%;
  border-collapse: collapse;
}

.table th,
.table td {
  text-align: left;
  padding: 0.6rem 1rem;
  border-bottom: 1px solid #e5e7eb;
}

.table th {
  background: #f9fafb;
  font-weight: 600;
  color: #374151;
}

.table tr:hover td {
  background: #f3f4f6;
}

.no-results {
  color: #9ca3af;
  text-align: center;
  padding: 2rem;
}

/* Skeleton loader */
.skeleton-row {
  display: flex;
  gap: 1rem;
  padding: 0.75rem 1rem;
  border-bottom: 1px solid #e5e7eb;
}

.skeleton-cell {
  height: 1rem;
  flex: 1;
  background: linear-gradient(90deg, #e5e7eb 25%, #f3f4f6 50%, #e5e7eb 75%);
  background-size: 200% 100%;
  animation: shimmer 1.2s infinite;
  border-radius: 4px;
}

@keyframes shimmer {
  0% {
    background-position: 200% 0;
  }
  100% {
    background-position: -200% 0;
  }
}

/* Pagination */
.pagination {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-top: 1rem;
  justify-content: center;
}

.pagination button {
  padding: 0.4rem 0.9rem;
  border: 1px solid #d1d5db;
  border-radius: 5px;
  cursor: pointer;
  background: white;
  font-size: 0.9rem;
}

.pagination button:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.pagination button:not(:disabled):hover {
  background: #f3f4f6;
}
</style>

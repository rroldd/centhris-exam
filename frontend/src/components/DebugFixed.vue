<!-- PART 6 — DEBUGGING TASK -->

<!-- FIXED CODE -->
<script setup lang="ts">
import { ref, watch } from "vue";

interface Employee {
  id: number;
  name: string;
  email: string;
  department: string;
}

const search = ref("");
const employees = ref<Employee[]>([]);

let debounceTimer: ReturnType<typeof setTimeout>;

watch(search, (value) => {
  clearTimeout(debounceTimer);

  debounceTimer = setTimeout(async () => {
    try {
      const res = await fetch(`/api/employees?search=${value}`);

      if (!res.ok) {
        throw new Error(`HTTP error: ${res.status}`);
      }

      const json = await res.json();
      employees.value = json.data;
    } catch (error) {
      console.error("Failed to fetch employees:", error);
    }
  }, 400);
});
</script>

<template>
  <div v-for="emp in employees" :key="emp.id">
    {{ emp.name }}
  </div>
</template>

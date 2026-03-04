import { defineStore } from "pinia";
import { ref } from "vue";
import type { Employee, Pagination } from "../types/employee";
import { retryApi } from "../utils/retryApi";
import { getEmployeesApi } from "../api/employee.api";

export const useEmployeeStore = defineStore("employees", () => {
  const employees = ref<Employee[]>([]);
  const pagination = ref<Pagination>({
    page: 1,
    per_page: 10,
    total: 0,
    total_pages: 0,
  });
  const loading = ref(false);
  const error = ref<string | null>(null);

  async function getEmployees(search = "", page = 1): Promise<void> {
    loading.value = true;
    error.value = null;

    try {
      const response = await retryApi(() =>
        getEmployeesApi(search, page, pagination.value.per_page),
      );

      employees.value = response.data.data;
      pagination.value = response.data.pagination;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : undefined;
      error.value =
        errorMessage ?? "Failed to load employees. Please try again.";
      console.error("[EmployeeStore] getEmployees error:", err);
    } finally {
      loading.value = false;
    }
  }

  return { employees, pagination, loading, error, getEmployees };
});

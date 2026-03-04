import apiClient from "./apiClient";

export const getEmployeesApi = (
  search: string,
  page: number,
  perPage: number,
) => {
  return apiClient.get("/employees", {
    params: {
      search,
      page,
      per_page: perPage,
    },
  });
};

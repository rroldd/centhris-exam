import { ref } from "vue";

const userPermissions = ref<string[]>([]);

export function usePermission() {
  function setPermissions(list: string[]): void {
    userPermissions.value = list;
  }

  function can(permissionName: string): boolean {
    return userPermissions.value.includes(permissionName);
  }

  function canAny(list: string[]): boolean {
    return list.some((p) => can(p));
  }

  function canAll(list: string[]): boolean {
    return list.every((p) => can(p));
  }

  return { userPermissions, setPermissions, can, canAny, canAll };
}

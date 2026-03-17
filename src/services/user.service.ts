import { getUsers } from '../api/user.api';

export async function loadUsers() {
  const users = await getUsers();
  // Filter active users as per PDF logic
  return users.filter((u: any) => u.active);
}

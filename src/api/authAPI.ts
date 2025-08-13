import axios from './axios';

export const changePassword = async (
  userId: string,
  oldPassword: string,
  newPassword: string,
): Promise<{ message: string }> => {
  const response = await axios.patch(
    `/auth/change-password/${userId}`,
    { oldPassword, newPassword },
  );
  return response.data;
};

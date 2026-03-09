import apiClient from "./apiClient";

export const getAllLevels = async (page = 0, size = 10) => {
    const response = await apiClient.get(`/api/v1/admin/levels?page=${page}&size=${size}`);
    return response.data;
};

import apiClient from "./apiClient";

export const adminLogin = (data) => {
    return apiClient.post("/api/v1/admin/auth/login", data);
};

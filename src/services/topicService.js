import apiClient from "./apiClient";

export const getTopics = (params) => {
    return apiClient.get("/api/v1/admin/topics", { params });
};

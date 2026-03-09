import axios from "axios";

export const loginLearner = async (data) => {
    return axios.post(
        "https://japanese-listening-learning-app-be.onrender.com/api/v1/auth/login",
        data
    );
};

export const registerLearner = async (data) => {
    return axios.post(
        "https://japanese-listening-learning-app-be.onrender.com/api/v1/auth/register",
        data
    );
};

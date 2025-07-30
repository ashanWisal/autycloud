import axios from "axios";

type AxiosRequestConfig = import("axios").AxiosRequestConfig;

export default class BaseApi {
  private static mergeRequestConfig(
    config?: AxiosRequestConfig,
  ): AxiosRequestConfig {
    const baseConfig: AxiosRequestConfig = {
      baseURL: process.env.NEXT_PUBLIC_SERVER_URL,
      headers: {},
    };

    return { ...baseConfig, ...config };
  }

  static async post(url: string, body: any, config?: AxiosRequestConfig) {
    const finalConfig = BaseApi.mergeRequestConfig(config);
    return axios.post(url, body, finalConfig);
  }

  static async get(url: string, config?: AxiosRequestConfig) {
    const finalConfig = BaseApi.mergeRequestConfig(config);
    return axios.get(url, finalConfig);
  }

  static async patch(url: string, body: any, config?: AxiosRequestConfig) {
    const finalConfig = BaseApi.mergeRequestConfig(config);
    return axios.patch(url, body, finalConfig);
  }

  static async put(url: string, body: any, config?: AxiosRequestConfig) {
    const finalConfig = BaseApi.mergeRequestConfig(config);
    return axios.put(url, body, finalConfig);
  }

  static async delete(url: string, body?: any, config?: AxiosRequestConfig) {
    const finalConfig = BaseApi.mergeRequestConfig(config);
    if (body) finalConfig.data = body;
    return axios.delete(url, finalConfig);
  }
}

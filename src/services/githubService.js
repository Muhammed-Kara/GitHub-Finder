
import axios from 'axios';

const BASE_URL = 'https://api.github.com/users/';

// .env dosyasındaki token'ı alıyoruz
const TOKEN = import.meta.env.VITE_GITHUB_TOKEN;
console.log("TOKEN DURUMU:", TOKEN); // <-- BU SATIRI EKLE


// Axios için özel bir ayar (Header) oluşturuyoruz
const apiClient = axios.create({
  baseURL: BASE_URL,
  headers: TOKEN ? { Authorization: `token ${TOKEN}` } : {}
});

export const githubService = {
  // 1. Kullanıcı Detaylarını Getir
  async getUser(username) {
    try {
      const response = await apiClient.get(`${username}`);
      return response.data;
    } catch (error) {
      if (error.response && error.response.status === 404) {
        throw new Error("Kullanıcı bulunamadı 😕");
      }
      // 403 Hatası için özel mesaj
      if (error.response && error.response.status === 403) {
        throw new Error("API kullanım limiti aşıldı! Biraz bekle veya Token ekle. 🚧");
      }
      throw new Error("Bağlantı hatası oluştu 🚨");
    }
  },

  // 2. Repoları Getir
  async getRepos(username, limit = 6) {
    try {
      const response = await apiClient.get(`${username}/repos?sort=updated&per_page=${limit}`);
      return response.data;
    } catch (error) {
      return [];
    }
  },

  // 3. Takipçileri Getir
  async getFollowers(username) {
    try {
      const response = await apiClient.get(`${username}/followers?per_page=100`);
      return response.data;
    } catch (error) {
      return [];
    }
  },

  // 4. Takip Edilenleri Getir
  async getFollowing(username) {
    try {
      const response = await apiClient.get(`${username}/following?per_page=100`);
      return response.data;
    } catch (error) {
      return [];
    }
  }
};
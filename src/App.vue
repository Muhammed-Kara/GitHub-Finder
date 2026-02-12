<template>
  <div class="app-wrapper">
    
    <button class="theme-toggle-btn" @click="toggleTheme" :title="isDark ? 'Açık Moda Geç' : 'Koyu Moda Geç'">
      <svg v-if="!isDark" key="sun" xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>
      <svg v-else key="moon" xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>
    </button>

    <div class="main-container">
      
      <div class="title-container">
        <h1 class="main-title">GitHub <span class="highlight">Finder</span></h1>
        <p class="subtitle">Kullanıcıları ve Projeleri Keşfet </p>
      </div>

      <div class="search-bar">
        <span class="search-icon">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
        </span>
        <input v-model="username" @keyup.enter="searchUser" type="text" placeholder="Kullanıcı adı..." />
        <button @click="searchUser">ARA</button>
      </div>

      <div v-if="error" class="error-msg">{{ error }}</div>

      <ProfileCard 
        v-if="userData" 
        :user="userData" 
        :repos="reposData" 
        @open-drawer="openDrawer"
      />

      <UserDrawer 
        v-if="isDrawerOpen"
        :items="drawerItems"
        :title="drawerTitle"
        :type="drawerType"
        :loading="drawerLoading"
        @close="isDrawerOpen = false"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { githubService } from './services/githubService';
import ProfileCard from './components/ProfileCard.vue';
import UserDrawer from './components/UserDrawer.vue';

const username = ref('');
const userData = ref(null);
const reposData = ref([]);
const error = ref('');
const isDark = ref(true);

const isDrawerOpen = ref(false);
const drawerItems = ref([]);
const drawerTitle = ref('');
const drawerType = ref('user');
const drawerLoading = ref(false);

const toggleTheme = () => {
  isDark.value = !isDark.value;
  const themeName = isDark.value ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', themeName);
  localStorage.setItem('selected-theme', themeName);
};

onMounted(() => {
  const savedTheme = localStorage.getItem('selected-theme');
  if (savedTheme) {
    isDark.value = savedTheme === 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
  } else {
    document.documentElement.setAttribute('data-theme', 'dark');
  }
});

const searchUser = async () => {
  if (!username.value || username.value.trim() === '') return;
  error.value = '';
  userData.value = null;
  try {
    const [user, repos] = await Promise.all([
      githubService.getUser(username.value),
      githubService.getRepos(username.value, 6)
    ]);
    userData.value = user;
    reposData.value = repos;
  } catch (err) { error.value = err.message; }
};

const openDrawer = async (type) => {
  if (!userData.value) return;
  isDrawerOpen.value = true;
  drawerLoading.value = true;
  drawerItems.value = [];
  try {
    if (type === 'followers') {
      drawerTitle.value = 'Takipçiler'; drawerType.value = 'user';
      drawerItems.value = await githubService.getFollowers(userData.value.login);
    } else if (type === 'following') {
      drawerTitle.value = 'Takip Edilenler'; drawerType.value = 'user';
      drawerItems.value = await githubService.getFollowing(userData.value.login);
    } else if (type === 'repos') {
      drawerTitle.value = 'Tüm Repolar'; drawerType.value = 'repo';
      drawerItems.value = await githubService.getRepos(userData.value.login, 100);
    }
  } catch (e) { console.error(e); } finally { drawerLoading.value = false; }
};
</script>

<style>
/* RENK PALETİ */
:root[data-theme="dark"] { --bg-color: #0d1117; --card-bg: #161b22; --text-color: #c9d1d9; --primary-color: #58a6ff; --hover-bg: #21262d; --input-bg: #0d1117; --border-color: #30363d; --icon-color: #8b949e; }
:root[data-theme="light"] { --bg-color: #f6f8fa; --card-bg: #ffffff; --text-color: #24292f; --primary-color: #0969da; --hover-bg: #f3f4f6; --input-bg: #f6f8fa; --border-color: #d0d7de; --icon-color: #57606a; }

body { margin: 0; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif; background-color: var(--bg-color); color: var(--text-color); transition: background-color 0.3s ease, color 0.3s ease; min-height: 100vh; overflow-y: scroll; }

.app-wrapper { width: 100%; min-height: 100vh; display: flex; justify-content: center; padding-top: 100px; box-sizing: border-box; }
.main-container { width: 100%; max-width: 600px; display: flex; flex-direction: column; align-items: center; gap: 24px; padding: 0 20px 50px 20px; }

.title-container { text-align: center; margin-bottom: 10px; }
.main-title { margin: 0; font-size: 2.5rem; font-weight: 800; letter-spacing: -1px; background: linear-gradient(135deg, var(--text-color) 30%, var(--primary-color) 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
.highlight { color: var(--primary-color); }
.subtitle { margin: 5px 0 0 0; font-size: 1rem; opacity: 0.6; font-weight: 400; }

.theme-toggle-btn {
  position: fixed; top: 25px; right: 25px;
  background: var(--card-bg); border: 1px solid var(--border-color);
  color: var(--text-color); width: 52px; height: 52px; border-radius: 14px;
  cursor: pointer; display: flex; justify-content: center; align-items: center;
  z-index: 900; transition: all 0.2s ease;
  outline: none; /* ÇERÇEVE KALDIRILDI */
}
.theme-toggle-btn:hover { border-color: var(--primary-color); color: var(--primary-color); transform: translateY(-2px); }
.theme-toggle-btn:focus { outline: none; } /* ODAK ÇERÇEVESİ YOK */

.search-bar { width: 100%; background-color: var(--card-bg); border: 1px solid var(--border-color); border-radius: 12px; padding: 8px; display: flex; align-items: center; box-shadow: 0 4px 12px rgba(0,0,0,0.03); transition: 0.2s; }
.search-bar:focus-within { border-color: var(--primary-color); box-shadow: 0 0 0 3px rgba(88, 166, 255, 0.2); }
.search-icon { display: flex; align-items: center; margin-left: 10px; color: var(--icon-color); }
.search-bar input { flex: 1; background: transparent; border: none; color: var(--text-color); font-size: 1rem; padding: 10px 15px; outline: none; }
.search-bar button { 
  background-color: var(--primary-color); color: white; border: none; 
  padding: 10px 24px; border-radius: 8px; font-weight: 600; cursor: pointer; transition: 0.2s;
  outline: none; /* ÇERÇEVE KALDIRILDI */
}
.search-bar button:hover { opacity: 0.9; }
.search-bar button:focus { outline: none; } /* ODAK ÇERÇEVESİ YOK */

.error-msg { width: 100%; background: #ff4757; color: white; padding: 12px; border-radius: 8px; text-align: center; font-size: 0.9rem; }
.svg-icon { width: 18px; height: 18px; stroke: var(--icon-color); }
</style>
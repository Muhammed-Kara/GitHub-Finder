<template>
  <div class="card-container">
    <div class="profile-header">
      <img :src="user.avatar_url" class="avatar" alt="Avatar" />
      <div class="profile-names">
        <div class="name-row">
          <h1>{{ user.name }}</h1>
          <span class="join-date">Katıldı: {{ formatDate(user.created_at) }}</span>
        </div>
        <a :href="user.html_url" target="_blank" class="username">@{{ user.login }}</a>
        <p class="bio" v-if="user.bio">{{ user.bio }}</p>
      </div>
    </div>

    <div class="stats-bar">
      <button class="stat-btn" @click="$emit('open-drawer', 'repos')">
        <span>Repo</span><strong>{{ user.public_repos }}</strong>
      </button>
      <button class="stat-btn" @click="$emit('open-drawer', 'followers')">
        <span>Takipçi</span><strong>{{ user.followers }}</strong>
      </button>
      <button class="stat-btn" @click="$emit('open-drawer', 'following')">
        <span>Takip</span><strong>{{ user.following }}</strong>
      </button>
    </div>

    <div class="details-grid">
      <div class="detail-item" :class="{ 'disabled': !user.location }">
        <svg class="svg-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
        {{ user.location || 'Konum yok' }}
      </div>
      
      <div class="detail-item" :class="{ 'disabled': !user.twitter_username }">
        <svg class="svg-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
        <a v-if="user.twitter_username" :href="`https://twitter.com/${user.twitter_username}`" target="_blank">
          @{{ user.twitter_username }}
        </a>
        <span v-else>X hesabı yok</span>
      </div>

      <div class="detail-item" :class="{ 'disabled': !user.blog }">
        <svg class="svg-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1 4-10z"></path></svg>
        <a v-if="user.blog" :href="formatUrl(user.blog)" target="_blank">Website</a>
        <span v-else>Website yok</span>
      </div>
      <div class="detail-item" :class="{ 'disabled': !user.company }">
        <svg class="svg-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18"></path><path d="M9 8h1"></path><path d="M9 12h1"></path><path d="M9 16h1"></path><path d="M13 8h1"></path><path d="M13 12h1"></path><path d="M13 16h1"></path><path d="M13 21V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v17"></path><path d="M21 21v-4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v4"></path></svg>
        {{ user.company || 'Şirket yok' }}
      </div>
    </div>

    <div class="repos-section" v-if="repos.length">
      <h3>Son Güncellenen Projeler</h3>
      <div class="repo-grid">
        <a v-for="repo in repos" :key="repo.id" :href="repo.html_url" target="_blank" class="repo-card">
          <div class="repo-top">
            <span class="repo-name">{{ repo.name }}</span>
            <span class="repo-visibility">{{ repo.private ? 'Gizli' : 'Herkese Açık' }}</span>
          </div>
          <p class="repo-desc">{{ repo.description || 'Açıklama girilmemiş.' }}</p>
          <div class="repo-bottom">
            <span class="repo-lang-container" v-if="repo.language">
              <img :src="getLanguageIcon(repo.language)" class="lang-icon" alt="lang" @error="handleImageError" />
              {{ repo.language }}
            </span>
            <span class="repo-stars">
              <svg class="star-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
              {{ repo.stargazers_count }}
            </span>
          </div>
        </a>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps(['user', 'repos']);
defineEmits(['open-drawer']);

const formatDate = (dateString) => {
  const options = { year: 'numeric', month: 'short', day: 'numeric' };
  return new Date(dateString).toLocaleDateString('tr-TR', options);
};

const formatUrl = (url) => {
  return url.startsWith('http') ? url : `https://${url}`;
};

const getLanguageIcon = (language) => {
  if (!language) return '';
  const langLower = language.toLowerCase();
  const iconMap = { 'c#': 'csharp', 'c++': 'cplusplus', 'jupyter notebook': 'jupyter' };
  const iconName = iconMap[langLower] || langLower;
  return `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${iconName}/${iconName}-original.svg`;
};

const handleImageError = (e) => { e.target.style.display = 'none'; };
</script>

<style scoped>
/* Önceki stiller ile aynı + Stat butonu odaklanma ayarı */
.card-container {
  background-color: var(--card-bg); color: var(--text-color); border-radius: 16px;
  padding: 32px; border: 1px solid var(--border-color);
  width: 100%; max-width: 700px; transition: all 0.3s ease;
}
.profile-header { display: flex; gap: 24px; margin-bottom: 24px; }
.avatar { width: 100px; height: 100px; border-radius: 50%; border: 3px solid var(--border-color); }
.profile-names { flex: 1; }
.name-row { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; }
.name-row h1 { font-size: 1.5rem; margin: 0; font-weight: 700; }
.join-date { font-size: 0.85rem; opacity: 0.6; }
.username { color: var(--primary-color); font-size: 1rem; text-decoration: none; display: block; margin: 4px 0 12px 0; }
.bio { line-height: 1.5; font-size: 0.95rem; }

.stats-bar {
  background-color: var(--bg-color); border-radius: 12px; padding: 12px 16px;
  display: flex; justify-content: space-around; margin-bottom: 24px; border: 1px solid var(--border-color);
}
.stat-btn {
  background: none; border: none; cursor: pointer;
  display: flex; flex-direction: column; align-items: center;
  color: var(--text-color); transition: 0.2s; padding: 8px 16px; border-radius: 8px;
  outline: none; /* ÇERÇEVE KALDIRILDI */
}
.stat-btn:hover { background-color: var(--hover-bg); }
.stat-btn:focus { outline: none; } /* ODAK ÇERÇEVESİ YOK */
.stat-btn span { font-size: 0.8rem; opacity: 0.6; margin-bottom: 4px; }
.stat-btn strong { font-size: 1.2rem; font-weight: 700; }

.details-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px; margin-bottom: 30px; }
.detail-item { font-size: 0.9rem; display: flex; align-items: center; gap: 8px; color: var(--text-color); }
.detail-item.disabled { opacity: 0.5; }
.detail-item a { color: var(--text-color); text-decoration: none; }
.detail-item a:hover { text-decoration: underline; color: var(--primary-color); }

.repo-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 16px; }
.repo-card {
  background-color: var(--bg-color); padding: 16px; border-radius: 12px;
  text-decoration: none; color: var(--text-color); border: 1px solid var(--border-color);
  transition: 0.2s; display: flex; flex-direction: column; justify-content: space-between;
}
.repo-card:hover { border-color: var(--primary-color); transform: translateY(-2px); }
.repo-top { display: flex; justify-content: space-between; margin-bottom: 8px; align-items: center; }
.repo-name { font-weight: 600; color: var(--primary-color); font-size: 0.95rem; }
.repo-visibility { font-size: 0.7rem; border: 1px solid var(--border-color); padding: 2px 6px; border-radius: 10px; opacity: 0.6; font-weight: 600; }
.repo-desc { font-size: 0.85rem; opacity: 0.7; margin-bottom: 12px; line-height: 1.4; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.repo-bottom { display: flex; align-items: center; gap: 12px; font-size: 0.8rem; }
.repo-lang-container { display: flex; align-items: center; gap: 6px; font-weight: 500; }
.lang-icon { width: 16px; height: 16px; }
.repo-stars { display: flex; align-items: center; gap: 4px; font-weight: 500; }
.star-svg { width: 14px; height: 14px; color: #e3b341; }

@media (max-width: 600px) { .profile-header { flex-direction: column; align-items: center; text-align: center; } .card-container { padding: 20px; } }
</style>  
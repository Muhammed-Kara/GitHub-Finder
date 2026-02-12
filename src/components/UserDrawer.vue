<template>
  <div class="modal-overlay" @click="$emit('close')">
    <div class="modal-content" @click.stop>
      
      <div class="modal-header">
        <h3>{{ title }}</h3>
        <button class="close-btn" @click="$emit('close')">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
        </button>
      </div>

      <div v-if="loading" class="loading">Yükleniyor...</div>

      <div v-else class="modal-body">
        <div v-if="type === 'user'" class="list-container">
          <a v-for="item in items" :key="item.id" :href="item.html_url" target="_blank" class="list-item">
            <img :src="item.avatar_url" class="mini-avatar" />
            <span class="username">{{ item.login }}</span>
          </a>
        </div>
        <div v-else class="list-container">
          <a v-for="item in items" :key="item.id" :href="item.html_url" target="_blank" class="list-item repo-item-layout">
            <img :src="item.owner.avatar_url" class="mini-avatar" />
            <div class="repo-details">
              <span class="repo-name">{{ item.name }}</span>
              <div class="repo-meta">
                <span class="meta-tag">
                  <svg v-if="item.private" key="private" class="meta-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
                  <svg v-else key="public" class="meta-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
                  {{ item.private ? 'Gizli' : 'Herkese Açık' }}
                </span>
                <span v-if="item.language" class="meta-tag dot-separator">
                  <img :src="getLanguageIcon(item.language)" class="lang-icon-small" alt="lang" @error="handleImageError" />
                  {{ item.language }}
                </span>
                <span class="meta-tag star-tag">
                  <svg class="meta-svg star-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                  {{ item.stargazers_count }}
                </span>
              </div>
            </div>
          </a>
        </div>
        <div v-if="items.length === 0" class="empty-state">Liste boş.</div>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps(['items', 'title', 'type', 'loading']);
defineEmits(['close']);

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
/* Önceki stiller + Close butonu outline yok */
.modal-overlay {
  position: fixed; top: 0; left: 0; width: 100%; height: 100%;
  background: rgba(0, 0, 0, 0.7); backdrop-filter: blur(5px);
  z-index: 1000; display: flex; justify-content: center; align-items: center;
  animation: fadeIn 0.2s ease-out;
}
.modal-content {
  width: 90%; max-width: 500px; max-height: 80vh;
  background: var(--card-bg); color: var(--text-color);
  border-radius: 20px; box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
  display: flex; flex-direction: column; overflow: hidden;
  border: 1px solid var(--border-color);
  animation: popIn 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}
.modal-header { padding: 20px 25px; display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--border-color); }
.modal-header h3 { margin: 0; font-weight: 700; font-size: 1.1rem; }
.close-btn { 
  background: transparent; border: none; color: var(--icon-color); 
  cursor: pointer; padding: 5px; display: flex; align-items: center; justify-content: center; transition: 0.2s;
  outline: none; /* ÇERÇEVE KALDIRILDI */
}
.close-btn:hover { color: var(--text-color); transform: scale(1.1); }
.close-btn:focus { outline: none; } /* ODAK ÇERÇEVESİ YOK */

.modal-body { overflow-y: auto; flex: 1; padding: 0 25px 25px 25px; scrollbar-width: none; -ms-overflow-style: none; }
.modal-body::-webkit-scrollbar { display: none; }
.list-container { display: flex; flex-direction: column; }
.list-item {
  display: flex; align-items: center; gap: 15px; padding: 16px 0;
  border-bottom: 1px solid var(--border-color);
  text-decoration: none; color: var(--text-color); transition: 0.2s;
}
.list-item:hover { background: var(--hover-bg); padding-left: 10px; padding-right: 10px; border-radius: 8px; border-bottom-color: transparent; }
.mini-avatar { width: 40px; height: 40px; border-radius: 50%; object-fit: cover; border: 2px solid var(--border-color); }
.username { font-weight: 600; font-size: 0.95rem; }
.repo-item-layout { align-items: flex-start; }
.repo-details { display: flex; flex-direction: column; gap: 4px; }
.repo-name { font-weight: 600; color: var(--primary-color); font-size: 1rem; }
.repo-meta { font-size: 0.8rem; opacity: 0.7; display: flex; gap: 12px; align-items: center; flex-wrap: wrap;}
.meta-tag { display: flex; align-items: center; gap: 4px; }
.meta-svg { width: 14px; height: 14px; }
.star-svg { color: #e3b341; fill: currentColor; }
.lang-icon-small { width: 14px; height: 14px; }
.loading, .empty-state { padding: 40px; text-align: center; opacity: 0.5; font-size: 0.9rem; }
@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
@keyframes popIn { from { opacity: 0; transform: scale(0.95) translateY(10px); } to { opacity: 1; transform: scale(1) translateY(0); } }
</style>
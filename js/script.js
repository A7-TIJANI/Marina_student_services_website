// Set default language
let currentLanguage = 'en';

// Function to switch language
function switchLanguage(lang) {
  currentLanguage = lang;
  
  // Set HTML attributes
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  
  // Update all translatable elements
  document.querySelectorAll('[data-translate]').forEach(el => {
    const key = el.getAttribute('data-translate');
    if (translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });
  
  // Update image alts
  document.querySelectorAll('[data-translate-alt]').forEach(img => {
    const key = img.getAttribute('data-translate-alt');
    if (translations[lang][key]) {
      img.alt = translations[lang][key];
    }
  });
  
  // Save preference
  localStorage.setItem('preferredLanguage', lang);
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
  const savedLang = localStorage.getItem('preferredLanguage') || 'en';
  switchLanguage(savedLang);
});
let translations = {};

async function loadTranslations(lang) {
  try {
    const response = await fetch(`http://localhost:5000/api/lang/${lang}`);
    if (response.ok) {
      translations = await response.json();
      updateUI();
    } else {
      console.error('Failed to load translations');
    }
  } catch (error) {
    console.error('Error loading translations:', error);
  }
}

function updateUI() {
  document.getElementById('welcome').textContent = translations.welcome || 'Welcome';
  document.getElementById('emailLabel').textContent = translations.email || 'Email';
  document.getElementById('passwordLabel').textContent = translations.password || 'Password';
  document.getElementById('loginBtn').textContent = translations.login || 'Login';
  document.getElementById('registerBtn').textContent = translations.register || 'Register';
}

async function detectLanguage() {
  try {
    const response = await fetch('http://localhost:5000/api/detect');
    const data = await response.json();
    const supported = ['en', 'te', 'hi', 'ml', 'ur'];
    return supported.includes(data.lang) ? data.lang : 'en';
  } catch (error) {
    console.error('Error detecting language:', error);
    return 'en';
  }
}

document.getElementById('langSelect').addEventListener('change', (e) => {
  loadTranslations(e.target.value);
});

// Auto-detect on load
detectLanguage().then(detectedLang => {
  document.getElementById('langSelect').value = detectedLang;
  loadTranslations(detectedLang);
});
function isDark(){var t=document.documentElement.getAttribute('data-theme');return t?t=='dark':window.matchMedia('(prefers-color-scheme: dark)').matches}
function syncThemeBtn(d){var b=$('#tg');if(b){b.textContent=d?'☀️':'🌙';b.setAttribute('aria-pressed',d?'true':'false')}}
function setTheme(t){document.documentElement.setAttribute('data-theme',t);syncThemeBtn(t=='dark');try{localStorage.setItem('theme',t)}catch(e){}}
function toggleTheme(){setTheme(isDark()?'light':'dark')}
(function(){var s=null;try{s=localStorage.getItem('theme')}catch(e){}if(s==='dark'||s==='light')setTheme(s);else syncThemeBtn(isDark())})();

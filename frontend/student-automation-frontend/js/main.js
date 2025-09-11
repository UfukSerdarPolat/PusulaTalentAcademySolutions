import { initRouter } from './router.js';
import { renderSidebar, renderTopbar } from './ui.js';
import { toggleTheme, loadTheme } from './theme.js';
import { ensureSeed } from './store.js';

loadTheme();
ensureSeed();
renderSidebar();
renderTopbar();
document.getElementById('btnTheme').addEventListener('click', toggleTheme);
initRouter();

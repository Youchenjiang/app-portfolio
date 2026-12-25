import stockScreener from '../assets/stock-screener.jpg';
import clickra from '../assets/clickra.png';
import tapstrum from '../assets/tapstrum.png';
import storyisle from '../assets/storyisle.jpg';

/** Security projects. Public repositories only: competition records and unpublished research stay private. */
export const SECURITY = Object.freeze([
  {
    title: 'HITCON 2026 Wargame',
    summary: '用程式在 PHP 套件裡找漏洞，通過 4 題，附解題紀錄。',
    url: 'https://github.com/Youchenjiang/wargame-bot',
  },
  {
    title: '資安競賽工具箱',
    summary: '比賽當天用的：讀磁碟映像、看系統紀錄、開分析用的虛擬機。',
    url: 'https://github.com/Youchenjiang/sec-range-kit',
  },
  {
    title: '程式碼安全論文筆記',
    summary: '怎麼找漏洞、怎麼自動修，整理成 24 類。',
    url: 'https://github.com/Youchenjiang/sec-code-research',
  },
  {
    title: '紅隊、藍隊、紫隊教材',
    summary: '課表、讀書會內容和模擬考。',
    url: 'https://github.com/Youchenjiang/sec-compendium',
  },
]);

/** Software shown with a screenshot, in page order. */
export const FEATURED = Object.freeze([
  {
    title: '台股選股學習站',
    summary: '從兩千多檔台股裡，挑出符合條件的。',
    image: stockScreener,
    url: 'https://youchenjiang.github.io/invest-learning-lab/',
  },
  {
    title: 'Clickra',
    summary: '在檔案上按右鍵，就能轉檔、合併、壓縮 PDF。',
    image: clickra,
    url: 'https://apps.microsoft.com/detail/9NGLBF6P1KLD',
    code: 'https://github.com/Youchenjiang/Clickra',
  },
  {
    title: 'TapStrum',
    summary: '錄下鍵盤和滑鼠的動作，自動重播。',
    image: tapstrum,
    url: 'https://apps.microsoft.com/detail/9n4whn5np91c',
    code: 'https://github.com/Youchenjiang/TapStrum',
  },
  {
    title: 'StoryIsle',
    summary: '和好友互傳照片，年底變成一本小說。',
    image: storyisle,
    url: 'https://youchenjiang.github.io/app-storyisle/',
    code: 'https://github.com/Youchenjiang/app-storyisle',
  },
]);

export const MORE = Object.freeze([
  { title: 'MealLedger', summary: '把餐點照片、發票和花費記在一起', url: 'https://mealledger.g1014308.workers.dev' },
  { title: '演化觀察者', summary: '看動物自己學習和演化的 3D 模擬', url: 'https://youchenjiang.github.io/app-wildwatch/' },
  { title: 'Line AI Assistant', summary: '從 LINE 訊息裡整理待辦事項', url: 'https://github.com/Youchenjiang/Line-AI-Assistant' },
]);

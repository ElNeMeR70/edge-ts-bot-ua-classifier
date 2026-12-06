export function classifyUserAgent(ua = '') {
  if (/GPTBot|CCBot|ClaudeBot|Bytespider/i.test(ua)) return 'ai_scraper';
  if (/Googlebot|Bingbot|DuckDuckBot/i.test(ua)) return 'search_crawler';
  if (/HeadlessChrome|Playwright|Puppeteer/i.test(ua)) return 'headless_automation';
  return 'browser';
}

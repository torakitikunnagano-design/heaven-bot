const express = require('express');
const cors = require('cors');
const puppeteer = require('puppeteer');
const app = express();
app.use(cors());
app.use(express.json());

app.post('/post', async (req, res) => {
  const { heavenId, heavenPass, title, body } = req.body;
  let browser;
  try {
    browser = await puppeteer.launch({ headless: true, args: ['--no-sandbox', '--disable-setuid-sandbox'] });
    const page = await browser.newPage();
    await page.goto('https://spgirl.cityheaven.net/J1Login.php', { waitUntil: 'networkidle2' });
    await page.type('input[name="login_id"]', heavenId);
    await page.type('input[name="passwd"]', heavenPass);
    await Promise.all([page.click('input[type="submit"]'), page.waitForNavigation()]);
    await page.goto('https://spgirl.cityheaven.net/J1Diary.php?Action=input', { waitUntil: 'networkidle2' });
    await page.type('input[name="title"]', title);
    await page.type('textarea[name="body"]', body);
    await Promise.all([page.click('input[type="submit"]'), page.waitForNavigation()]);
    await browser.close();
    res.json({ success: true, message: '投稿完了' });
  } catch(e) {
    if(browser) await browser.close();
    res.json({ success: false, message: e.message });
  }
});

app.get('/health', (req, res) => res.json({ status: 'ok' }));
app.listen(3000, () => console.log('Heaven Bot 起動中 :3000'));

// Execute na raiz com Playwright Core e Chrome instalados.
const { chromium } = require('playwright-core')
const assert = require('node:assert/strict')
const { pathToFileURL } = require('node:url')
const { resolve } = require('node:path')
async function run() {
  const browser = await chromium.launch({channel:'chrome'})
  try {
    for (const width of [320,390,768,1440]) {
      const page = await browser.newPage({viewport:{width,height:960}, reducedMotion:'reduce'})
      const errors = []
      page.on('pageerror',e => errors.push(e.message))
      page.on('requestfailed',r => errors.push(r.url()))
      async function check(name) {
        assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), name+' excedeu '+width)
        if (width === 1440 && process.argv.includes('--capturar')) {
          await page.screenshot({path:'docs/'+name+'.png'})
        }
      }
      await page.goto(pathToFileURL(resolve('index.html')).href)
      assert.equal(await page.locator('.swatch').count(),6)
      assert.equal(await page.locator('.copy').count(),6)
      await check('catalogo')
      await page.click('#theme')
      assert.equal(await page.locator('.swatch code').first().textContent(),'#98D4FF')
      await check('escuro')
      await page.locator('.screen').first().click()
      await check('acesso')
      await page.fill('#code','000000')
      await page.click('form button')
      assert.equal(await page.getAttribute('#code','aria-invalid'),'true')
      await page.fill('#code','123456')
      await Promise.all([page.waitForURL('**/painel.html'),page.click('form button')])
      await check('painel')
      await page.selectOption('select',{index:2})
      assert.equal(await page.locator('#courses article:visible').count(),1)
      await page.click('a[href="chat.html"]')
      await check('chat')
      await page.click('.vn-outline')
      await page.fill('input','<teste>')
      await page.click('form button')
      assert.equal(await page.locator('#messages p').count(),5)
      assert.deepEqual(errors,[])
      console.log(width,'px OK')
      await page.close()
    }
  } finally { await browser.close() }
}
run().catch(e => {console.error(e); process.exitCode = 1})

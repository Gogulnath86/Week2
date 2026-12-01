import{chromium,webkit,test,expect} from "@playwright/test";

test(`Test to launch edge browser`, async() => {
    
const browser = await chromium.launch({headless:false, channel: 'msedge'});
const context = await browser.newContext();
const page = await context.newPage();

await page.goto("https://www.redbus.in/");
console.log("The Page Title is", await page.title());
console.log("The Page URL is", page.url());
await browser.close();
}
);

test(`Test to launch WebKit browser`, async() => {
    
const browser = await webkit.launch({headless:false});
const context = await browser.newContext();
const page = await context.newPage();

await page.goto("https://www.flipkart.com/");
console.log("The Page Title is", await page.title());
console.log("The Page URL is", page.url());
await browser.close();
}
);

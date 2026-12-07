import {test,expect} from "@playwright/test";

test("createLead", async({page}) =>{

await page.goto("https://login.salesforce.com");

await page.getByRole("link",{name:"Log In with Username"}).click();
await page.getByRole("textbox",{name:"Username"}).fill("gogulnath86.865c8fda9457@agentforce.com");
await page.getByRole("button",{name:"Log In"}).click();
await page.getByRole("textbox",{name:"Password"}).fill("Veeraditiya@01");
await page.getByRole("button",{name:"Log In"}).click();

await page.waitForTimeout(30000);

await page.context().storageState({ path: "utils/sflogin.json"});
});

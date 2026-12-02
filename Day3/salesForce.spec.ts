import {test,expect} from "@playwright/test";

test("learn PW locators", async({page}) =>{
await page.goto("https://login.salesforce.com/");

await expect(page.getByAltText("Salesforce Homepage")).toBeVisible();
await page.getByRole("textbox",{name:"Email"}).fill("gauthami.vn@testleaf.com");
await page.getByRole("button",{name:"Continue"}).click();
await page.getByLabel("Password for gauthami.vn@testleaf.com").fill("Welcome@123")
await page.getByRole("button",{name:"Log In"}).click();

});

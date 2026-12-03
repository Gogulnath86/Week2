import {test,expect} from "@playwright/test";

test("forgot login info", async({page})=>{

    await page.goto("https://parabank.parasoft.com/parabank/index.htm");
    await page.getByText("Forgot login info?").click();
    await expect(page.getByText("Customer Lookup")).toBeVisible();
    await page.locator("#firstName").fill("test");
    await page.locator("#lastName").fill("leaf");
    await page.locator('[id="address.street"]').fill('OMR');
    await page.locator('[id="address.city"]').fill('Chennai');
    await page.locator('[id="address.state"]').fill('Tamilnadu');
    await page.locator('[id="address.zipCode"]').fill('600067');
    await page.locator('[id="ssn"]').fill('3434546');
    await page.locator('[class="button"]').nth(2).click();
    await expect(page.getByText("Error!")).toBeVisible();
});
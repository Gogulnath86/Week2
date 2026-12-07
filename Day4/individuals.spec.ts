import {test,expect} from "@playwright/test";

test.use({
        storageState:"utils/sflogin.json"
    })

test("Working with Individuals", async({page})=>{

    await page.goto("https://orgfarm-321b6914ce-dev-ed.develop.lightning.force.com/lightning/page/home");
    await expect(page.getByRole('heading',{name:'Seller HomeGood afternoon'})).toBeVisible();
    await page.getByTitle('App Launcher').click();
    await page.getByLabel('View All Applications').click();
    //await page.waitForTimeout(30000);
    await expect(page.getByRole('heading',{name:'App Launcher'})).toBeVisible();
    await expect(page.locator('lightning-spinner.slds-spinner_container').first()).toBeHidden({ timeout: 15000 });
    
    await page.getByRole('link',{name:'Individuals', exact:true}).click();
    await expect(page.getByRole("heading",{name:'Individuals', exact:true})).toBeVisible();
    
    await page.getByRole('button',{name:'New', exact:true}).click();

    await page.getByRole('combobox', {name: 'Salutation'}).click();
    await page.getByRole('option', {name: 'Mr.', exact: true}).click();

    await page.getByRole('textbox',{name:'Last Name'}).fill("Nath");
    await page.getByRole('button',{name:'Save', exact:true}).click();

});

import {test,expect} from "@playwright/test";

test.use({
        storageState:"utils/sflogin.json"
    })

test("Working with Individuals Edit", async({page})=>{

    await page.goto("https://orgfarm-321b6914ce-dev-ed.develop.lightning.force.com/lightning/page/home");
    await expect(page.getByRole('heading',{name:'Seller HomeGood afternoon'})).toBeVisible();
    await page.getByTitle('App Launcher').click();
    await page.getByLabel('View All Applications').click();
   
    const appLauncherDialog = page.getByRole('dialog', { name: 'App Launcher' });
    await expect(appLauncherDialog).toBeVisible();


   //   await expect(page.getByRole('heading',{name:'App Launcher'})).toBeVisible();
    //  await expect(page.locator('lightning-spinner.slds-spinner_container').last()).toBeHidden({ timeout: 15000 });
    
    const individuals = page.getByRole('link',{name:'Individuals', exact:true});
    await individuals.click();


    await expect(page.getByRole("heading",{name:'Individuals', exact:true})).toBeVisible();

    await page.getByRole('searchbox',{name:'Search this list...'}).fill("Nath");
   
    const targetRow = page.getByRole('row', { name: /Nath/i });
    const actionButton = targetRow.getByRole('button', { name: 'Show more actions' });
    await actionButton.click();

    
    const editMenuItem = page.getByRole('menuitem', { name: 'Edit' });
    await editMenuItem.click();

    await page.getByRole('textbox',{name:'First Name'}).fill("Gogul");
    await page.getByRole('button',{name:'Save'}).click();
});

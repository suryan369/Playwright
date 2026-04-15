import {test,expect,Locator} from '@playwright/test'

test("verify page title",async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");
   const fs:Locator= await page.getByRole('textbox', { name: 'Enter Name' });
   await fs.fill("iam winner");

   await page.waitForTimeout(3000);

//    const sun:Locator=page.getByLabel('Sunday');
//    await sun.check();
//    await expect(sun).toBeChecked();

//    await page.waitForTimeout(3000);

   const days:string[]=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"]
   const checkbox:Locator[]=days.map(index => page.getByLabel(index));
   expect(checkbox.length).toBe(7);

   for (const ch of checkbox)
   {
    await ch.check();
    await expect(ch).toBeChecked();
   }
   await page.waitForTimeout(3000);
});
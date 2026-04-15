import {test,expect} from '@playwright/test';

test("verify alert",async({page})=>{
     await page.goto("https://testautomationpractice.blogspot.com/");

     page.on('dialog',(dialog)=>{
        console.log("dialog type is ",dialog.type());
        dialog.accept();
     })
     await page.locator('#alertBtn').click();

     await page.waitForTimeout(5000);

     const text =await page.locator('#demo').innerText();
     console.log(text);
     
     await expect(text).toContain("You pressed OK!");
     
})
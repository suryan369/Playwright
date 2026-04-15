import {test,expect,Locator} from '@playwright/test'
import { text } from 'node:stream/consumers';

test("verify page dropdown",async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");
    await page.locator('#country').selectOption("India");
     const dropdownOptions:Locator=page.locator('#country>option');
     await expect(dropdownOptions).toHaveCount(10);
//---------------------
    const optionText:string[]=await dropdownOptions.allTextContents();

    const op:string[]=optionText.map(text=>text.trim());

    console.log(op);
//------------------
    for(const ops of op)
    {
        console.log(ops)
    }

});
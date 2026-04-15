import {test,expect,Locator} from '@playwright/test'
import { text } from 'node:stream/consumers';

test("verify page autodropdown",async({page})=>{

    await page.goto("https://www.flipkart.com/");
    await page.locator('input:visible').fill("smart");
    await page.waitForTimeout(3000);

    const options:Locator=page.locator('ul>li');
    const count=await options.count();

    console.log(count);
    

    for(let i=0;i<count;i++)
    {
       const ops:string= await options.nth(i).innerText();
       console.log(ops);
    }




});
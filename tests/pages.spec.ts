import {test,expect, chromium, Browser} from '@playwright/test';
import { promises } from 'node:dns';

//Browser ---context---pages

test("verify the pages",async()=>{
   const browser:Browser= await chromium.launch();
   const context=await browser.newContext();
   const page1=await context.newPage();
    //const page2=await context.newPage();
   await page1.goto("https://testautomationpractice.blogspot.com/");

  //  context.waitForEvent('page')
  //  page1.locator('button:has-text("New Tab")').click();

  //combine into array single line 

  const page2=await Promise.all([context.waitForEvent('page'),page1.locator('button:has-text("New Tab")').click()]);

  const page=context.pages();
  console.log("number of pages",page.length);
//approach 1 multiple pages u can use this 
  console.log("Title of the page1:",await page[1].title());
  await expect(page[1]).toHaveTitle("SDET-QA Blog");

//approach 2  for one or two pages 

console.log("Page 1 title:",await page1.title());




  // await page2.goto("https://automationexercise.com/");

   
})
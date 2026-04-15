import {test,expect,Page} from '@playwright/test'
let page: Page;
test.describe("group1",()=>{

    test("verify page title",async({browser})=>{
        page= await browser.newPage();
        await page.goto("https://testautomationpractice.blogspot.com/");
        await expect(page).toHaveTitle("Automation Testing Practice");
    });
    test("verify page url",async()=>{
        await page.waitForTimeout(2000);
        await expect(page).toHaveURL("https://testautomationpractice.blogspot.com/");
    });

 });   

 test.describe("group2",()=>{

    test("test1",async()=>{
        console.log("test1");
    });
    test("test2",async()=>{
        console.log("test2");
    });
 });    
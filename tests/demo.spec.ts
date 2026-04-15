import {test,expect,Locator} from '@playwright/test'

test("verify page title",async({page})=>{
     await page.goto("https://automationexercise.com/");
     await expect(page).toHaveTitle("Automation Exercise")

  //1.All images should have an alt attribute that describes the image.
  //  You can locate an image based on the text alternative using page.getByAltText().
  //When to use alt locators
//Use this locator when your element supports alt text such as img and area elements.
// page.getByAltText("Website for automation practice");
await expect(page.getByAltText("Website for automation practice")).toBeVisible();

await page.getByPlaceholder('Email Address').fill("gfgfgf");

//2.Find an element by the text it contains. 
// You can match by a substring, exact string, or a regular expression when using page.getByText().
//We recommend using text locators to find non interactive elements like div, span, p, etc.

let con:Locator=await page.getByText("Category");
await expect(con).toBeVisible;

//3.page.getByRole =When locating by role, you should usually pass the accessible name as well,
//  so that the locator pinpoints the exact element.

// await expect(page.getByRole('link',{name:' Products'})).toBeVisible();

let sum=await page.getByRole('link',{name:' Products'});
await expect(sum).toBeVisible();
await sum.click();




});
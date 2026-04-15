import{test,expect,Page} from '@playwright/test'
let page:Page;  
test.beforeAll(async({browser})=>{
    page= await browser.newPage();
    await page.goto("https://www.demoblaze.com/");
});

test.afterAll(async()=>{
    await page.close();
});

test.beforeEach(async()=>{

  await page.getByRole('link', { name: 'Log in' }).click();
  await page.locator('#loginusername').click();
  await page.locator('#loginusername').fill('admin');
  await page.locator('#loginpassword').click();
  await page.locator('#loginpassword').fill('admin');
  await page.getByRole('button', { name: 'Log in' }).click();
  await page.waitForTimeout(2000);
});

test.afterEach(async()=>{
    await page.locator('#logout2').click();
    await page.waitForTimeout(2000);
});

test("Find no of products",async()=>{
    const products=page.locator('.hrefch');
    await page.waitForTimeout(2000);
    const count=await products.count();
    console.log(count);
    await expect(products).toHaveCount(9);
});

test("Add product to cart",async()=>{
    await page.locator('.hrefch').nth(0).click();
    await page.waitForTimeout(2000);
    await page.locator('.btn.btn-success.btn-lg').click();
    page.on('dialog',async(dialog)=>{
        expect(dialog.message()).toBe("Product added");
        await dialog.accept();
    });
});   



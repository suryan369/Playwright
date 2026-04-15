import {test,expect,Locator} from '@playwright/test'
import { text } from 'node:stream/consumers';

test("verify screenshot",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/");
  const timestampe=  Date.now();
  await page.screenshot({path:'screenshots/'+ 'homepage'+ timestampe +'.png',fullPage:true});
     await page.locator('body').click();
  await page.getByRole('link', { name: 'Log in' }).click();
  await page.getByRole('textbox', { name: 'Email:' }).fill('abc@mailsac.com');
  await page.getByRole('textbox', { name: 'Password:' }).fill('Ronaldo@07');
  await page.getByRole('button', { name: 'Log in' }).click();
  await page.getByRole('link', { name: 'Log out' }).click();



});
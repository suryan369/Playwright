import {test,expect,Locator} from '@playwright/test'
import { text } from 'node:stream/consumers';

test("verify page table",async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");
    const table:Locator=page.locator("table[name='BookTable'] tbody ");
    await expect(table).toBeVisible();
 //1-count number of rows in the table 
    const rows:Locator=table.locator('tr');
    await expect(rows).toHaveCount(7);
    
//2-count no of columns inthe table 
   const column:Locator= rows.locator('th');
   const colcount=await column.count();
   console.log(colcount);
   await expect(colcount).toBe(4);

 //3-read all data from 2nd row (index 2 means 3rd including header )
 
 const secondrow:Locator=rows.nth(2).locator('th');
 const secondrowtext:string[]=await secondrow.allInnerTexts();
 console.log(secondrowtext);

//4-read all rows 

const loc:Locator[]=await rows.all();

for (let l of loc)
{
    const rws=await rows.locator('td').allInnerTexts();
    console.log(rws.join('\t'));
}

});
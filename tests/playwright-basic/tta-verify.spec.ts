import {test,expect} from '@playwright/test';

test('verify the testing academy works',async ({page})=>{
  await page.goto('https://www.testingacademy.com/');  
});
import {test,expect } from '@playwright/test';

test('login with invalid credentials in cure website', async({page})=>{
    await page.goto('https://katalon-demo-cura.herokuapp.com/');
    await page.locator('//a[@id="btn-make-appointment"]').click();
    await page.locator('//input[@id="txt-username"]').fill("John Doe");
    await page.locator('//input[@id="txt-password"]').fill("ThisIsNotAPassword");
    await page.locator('//button[@id="btn-login"]').click();
    await expect(page.locator('//h2[text()="Make Appointment"]')).toBeVisible();
});


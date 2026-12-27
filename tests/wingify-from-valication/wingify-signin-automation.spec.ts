import { test,expect} from  '@playwright/test';

test('login with invalid credentials in wingify', async({page})=>{
    await page.goto('https://wingify.com/free-trial/');

    let emailInput = page.locator('#free-trial-step1-email');
    await emailInput.fill('divyassampath');
    let aggreecommunicationcheckbox = page.locator('#free-trial-step1-gdpr-consent-checkboxcu-marketing-consent-checkbox');
    await aggreecommunicationcheckbox.check();
    let aggreeprivacycheckbox = page.locator('#free-trial-step1-gdpr-consent-checkboxcu-gdpr-consent-checkbox');
    await aggreeprivacycheckbox.check();
    let submitbutton = page.getByRole('button', { name: 'Create a Free Trial Account' })
    await submitbutton.click();
    
    expect(page.getByText('The email address you entered is incorrect.')).toBeVisible();
});
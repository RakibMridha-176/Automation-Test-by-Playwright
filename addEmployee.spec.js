import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { PIMPage } from '../pages/PIMPage';
import { testData } from '../utils/testData';

test('Add Employee Test (Clean Version)', async ({ page }) => {

  const loginPage = new LoginPage(page);
  const pimPage = new PIMPage(page);

  // Login
  await loginPage.gotoLoginPage();
  await loginPage.login(testData.username, testData.password);

  await page.waitForURL('**/dashboard/index');

  // Add Employee
  await pimPage.goToAddEmployee();
  await page.waitForURL('**/pim/addEmployee');

  await pimPage.addEmployee(testData.employee);

  // Assertion (optional)
  //await expect(page).toHaveURL(/viewPersonalDetails/);

});
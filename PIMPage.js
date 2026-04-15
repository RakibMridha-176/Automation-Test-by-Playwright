export class PIMPage {
  constructor(page) {
    this.page = page;
  }

  async goToAddEmployee() {
    await this.page.click('text=PIM');
    await this.page.click('text=Add Employee');
  }

  async addEmployee(data) {
    await this.page.fill('input[name="firstName"]', data.firstName);
    await this.page.fill('input[name="middleName"]', data.middleName);
    await this.page.fill('input[name="lastName"]', data.lastName);

    // Employee ID
    await this.page.locator('(//input[@class="oxd-input oxd-input--active"])[2]').fill(data.empId);

    // Enable login details
    await this.page.click('span.oxd-switch-input');

    // Login info
    await this.page.locator('(//input[@class="oxd-input oxd-input--active"])[3]').fill(data.username);
    await this.page.locator('(//input[@type="password"])[1]').fill(data.password);
    await this.page.locator('(//input[@type="password"])[2]').fill(data.password);

    // Save
    await this.page.click('button[type="submit"]');
  }
}
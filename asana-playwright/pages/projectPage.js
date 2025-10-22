import { expect } from '@playwright/test';

export class ProjectPage {
  constructor(page) {
    this.page = page;
  }

  // Login to the app
  async login(username, password) {
    await this.page.fill('#username', username);
    await this.page.fill('#password', password);
    await this.page.click('button:has-text("Sign in")');
  }

  // Select an app section: Web or Mobile
  async selectApp(appName) {
    const appButton = this.page.getByRole('button', { name: appName });
    await appButton.click();

    // Wait until at least one task <h3> appears in that app section
    const taskCount = await this.page.locator('h3').count();
    expect(taskCount).toBeGreaterThan(0);
  }

  // Get column by its heading
  getColumn(columnName) {
    return this.page.getByRole('heading', { name: new RegExp(columnName, 'i') });
  }

  // Get a task by its title under the selected app section
  getTask(taskTitle) {
    return this.page.locator('h3', { hasText: taskTitle });
  }

  // Verify that a task exists in a column
  async verifyTaskInColumn(taskTitle, columnName) {
    const columnLocator = this.getColumn(columnName);
    await expect(columnLocator).toBeVisible();

    const taskLocator = this.getTask(taskTitle);
    await expect(taskLocator).toBeVisible();
  }

  // Robust tag verification
  async verifyTaskTags(taskTitle, tags) {
    const taskLocator = this.getTask(taskTitle);

    // Wait for the task to be visible first
    await expect(taskLocator).toBeVisible({ timeout: 5000 });

    // Flexible locator: find all span tags following the task title
    for (const tag of tags) {
      const tagLocator = taskLocator.locator(`xpath=following::span[contains(normalize-space(text()), "${tag}")]`);
      await expect(tagLocator.first()).toBeVisible({ timeout: 5000 });
    }
  }
}

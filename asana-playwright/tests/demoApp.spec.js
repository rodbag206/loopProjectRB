import { test } from '@playwright/test';
import { ProjectPage } from '../pages/projectPage';

const testCases = [
  {
    appName: 'Web Application',
    tasks: [
      { title: 'Implement user authentication', column: 'To Do', tags: ['Feature', 'High Priority'] },
      { title: 'Fix navigation bug', column: 'To Do', tags: ['Bug'] },
      { title: 'Design system updates', column: 'In Progress', tags: ['Design'] },
    ],
  },
  {
    appName: 'Mobile Application',
    tasks: [
      { title: 'Push notification system', column: 'To Do', tags: ['Feature'] },
      { title: 'Offline mode', column: 'In Progress', tags: ['Feature', 'High Priority'] },
      { title: 'App icon design', column: 'Done', tags: ['Design'] },
    ],
  },
];

test.beforeEach(async ({ page }) => {
  const projectPage = new ProjectPage(page);
  await page.goto('https://animated-gingersnap-8cf7f2.netlify.app/');
  await projectPage.login('admin', 'password123');
});

test.describe('Demo App - Data Driven Tests with Page Object', () => {
  for (const { appName, tasks } of testCases) {
    for (const { title, column, tags } of tasks) {
      test(`Verify task "${title}" in "${appName}" with tags`, async ({ page }) => {
        const projectPage = new ProjectPage(page);

        await projectPage.selectApp(appName);
        await projectPage.verifyTaskInColumn(title, column);
        await projectPage.verifyTaskTags(title, tags);
      });
    }
  }
});

import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://todomvc.com/examples/react/dist/');
  await page.getByTestId('text-input').click();
  await page.getByTestId('text-input').fill('running');
  await page.getByTestId('text-input').press('Enter');
  await page.getByTestId('text-input').fill('exe');
  await page.getByTestId('text-input').press('Enter');
  await page.getByTestId('text-input').fill('cardio');
  await page.getByTestId('text-input').press('Enter');
  await page.getByTestId('text-input').fill('cycle');
  await page.getByTestId('text-input').press('Enter');

  //Assert visibility
  await expect(page.getByText('running')).toBeVisible();
  await expect(page.getByText('exe')).toBeVisible();
  await expect(page.getByText('cardio')).toBeVisible();
  await expect(page.getByText('cycle')).toBeVisible();

  await page.getByRole('listitem').filter({ hasText: 'running' }).getByTestId('todo-item-toggle').check();
  await expect(page.getByRole('listitem').filter({ hasText: 'running' }).getByTestId('todo-item-toggle')).toBeVisible();
  await page.getByRole('listitem').filter({ hasText: 'exe' }).getByTestId('todo-item-toggle').check();
  await expect(page.getByRole('listitem').filter({ hasText: 'exe' }).getByTestId('todo-item-toggle')).toBeVisible();
  await page.getByRole('listitem').filter({ hasText: 'cardio' }).getByTestId('todo-item-toggle').check();
  await expect(page.getByRole('listitem').filter({ hasText: 'cardio' }).getByTestId('todo-item-toggle')).toBeVisible();

  // all items
  await page.getByTestId('footer-navigation').click();
  await expect(page.getByTestId('footer-navigation')).toBeVisible();
  await expect(page.getByTestId('footer-navigation')).toContainText('AllActiveCompleted');
  await expect(page.getByTestId('footer-navigation')).toContainText('AllActiveCompleted');
  //Assert snapshot of all items
  await expect(page.getByTestId('footer-navigation')).toMatchAriaSnapshot(`
    - list:
      - listitem:
        - link "All":
          - /url: "#/"
      - listitem:
        - link "Active":
          - /url: "#/active"
      - listitem:
        - link "Completed":
          - /url: "#/completed"
    `);
  await page.getByRole('link', { name: 'All' }).click();
  await page.getByRole('link', { name: 'Active' }).click();
  await page.getByRole('link', { name: 'Completed' }).click();
  await page.getByRole('button', { name: 'Clear completed' }).click();
  await page.getByRole('link', { name: 'All' }).click();
});
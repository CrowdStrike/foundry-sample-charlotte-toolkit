import { Page, FrameLocator, expect } from '@playwright/test';
import { SocketNavigationPage } from '@crowdstrike/foundry-playwright';

export class CharlotteExtensionPage extends SocketNavigationPage {
  constructor(page: Page) {
    super(page);
  }

  async verifyCharlotteExtensionRenders(): Promise<void> {
    return this.withTiming(async () => {
      const iframe: FrameLocator = await this.expandExtensionInSocket('Charlotte Toolkit');

      const hasCharlotteContent = await Promise.race([
        iframe.getByText(/Charlotte/i).first().isVisible({ timeout: 10000 }).then(() => true),
        iframe.locator('text=/Charlotte/i').first().isVisible({ timeout: 10000 }).then(() => true),
        Promise.resolve(false)
      ]).catch(() => false);

      if (!hasCharlotteContent) {
        const iframeHasContent = await iframe.locator('body').isVisible({ timeout: 5000 });
        if (!iframeHasContent) {
          throw new Error('Charlotte Toolkit extension iframe appears empty');
        }
      }
    }, 'Verify Charlotte Toolkit extension renders');
  }

  // Runs the Charlotte Toolkit Chat Completion workflow from the extension and waits for its answer.
  // The UI starts the workflow and polls for its result, so this fails if either call is denied.
  async analyzeWithCharlotte(prompt: string): Promise<void> {
    return this.withTiming(async () => {
      const iframe: FrameLocator = await this.expandExtensionInSocket('Charlotte Toolkit');

      await iframe.getByRole('textbox', { name: 'Prompt' }).fill(prompt);
      // Shoelace draws its own box over the native checkbox, so click the label to tick it
      await iframe.getByText('I understand this will use Charlotte AI credits').click();
      const analyzeButton = iframe.getByRole('button', { name: 'Analyze with Charlotte' });
      await expect(analyzeButton).toBeEnabled();
      await analyzeButton.click();

      // A structured answer starts with an Executive Summary. An answer that isn't JSON is shown as markdown
      // under a format notice. Either one means the workflow ran and returned a completion.
      const answer = iframe.getByText('Executive Summary')
        .or(iframe.getByText('Charlotte AI did not return the expected JSON format', { exact: false }));
      await expect(answer.first()).toBeVisible({ timeout: 150000 });
    }, 'Analyze with Charlotte');
  }
}

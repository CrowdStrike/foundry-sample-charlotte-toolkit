import { test, expect } from '../src/fixtures';

test.describe.configure({ mode: 'serial' });

test.describe('Charlotte Toolkit - E2E Tests', () => {
  test('should render Charlotte Toolkit extension in Endpoint Detections (activity.detections.details)', async ({
    charlotteExtensionPage,
  }) => {
    await charlotteExtensionPage.navigateToEndpointDetections();
    await charlotteExtensionPage.openFirstDetection();
    await charlotteExtensionPage.verifyCharlotteExtensionRenders();
  });

  test('should render Charlotte Toolkit extension in NGSIEM Cases (ngsiem.workbench.details)', async ({
    charlotteExtensionPage,
  }) => {
    await charlotteExtensionPage.navigateToNGSIEMCaseExtension();
    await charlotteExtensionPage.verifyCharlotteExtensionRenders();
  });

  // Uses one Charlotte AI credit
  test('should run the chat completion workflow and show the answer', async ({ charlotteExtensionPage }) => {
    test.setTimeout(240000);
    await charlotteExtensionPage.navigateToNGSIEMCaseExtension();
    await charlotteExtensionPage.analyzeWithCharlotte('In one sentence, what should an analyst check first in this case?');
  });
});

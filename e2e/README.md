# E2E Tests

End-to-end tests for Charlotte Toolkit extension and workflow rendering verification.

## Test Coverage

### UI Extension Testing
- **activity.detections.details**: Endpoint Detections panel
- **ngsiem.workbench.details**: NGSIEM Incidents panel
- **xdr.detections.panel**: XDR Detections panel

### Workflow Testing
- **Charlotte Toolkit Chat Completion**: Submits a prompt from the extension in an NGSIEM case, which runs the workflow and polls for its result, then checks that Charlotte's answer is shown. This uses one Charlotte AI credit per run.

### Limitations
- The CID needs a Charlotte AI subscription for the chat completion test to pass

## Setup

```bash
npm ci
npx playwright install chromium
cp .env.sample .env
# Edit .env with your credentials
```

## Run Tests

```bash
npm test              # All tests
npm run test:debug    # Debug mode
npm run test:ui       # Interactive UI
```

## Environment Variables

```env
APP_NAME=foundry-sample-charlotte-toolkit
FALCON_BASE_URL=https://falcon.us-2.crowdstrike.com
FALCON_USERNAME=your-username
FALCON_PASSWORD=your-password
FALCON_AUTH_SECRET=your-mfa-secret
```

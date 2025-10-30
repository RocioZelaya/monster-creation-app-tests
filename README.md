# QA Automation Assessment - Playwright Tests

This Repository contains Playwright end-to-end tests for a React based monster creation application.

##Setup

##Prerequisites

- Node.js
- npm

### Instalation 

1. Clone teh repository
2. Install dependencies

```
npm install
```

3. Install Playwright

```
npm init playwright@latest
```

## Running Playwright Tests

```
npx playwright test
```

or 

```
npx playwright test --ui
```

## Known Issues / Notes

During testing, the following observations were made:

1. **Duplicate Monsters**: Duplicate monsters can be created with the same data. It's unclear if this is intentional behavior or a bug.

2.**Monster Creation Without Image**: A monster can be created without selecting an image. This is a bug, since monsters should require an image to be created.
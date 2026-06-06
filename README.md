# OpenLibrary Testing Project

## Overview

This project contains an automated test suite for OpenLibrary developed using Playwright and TypeScript.

The goal of the project is to test core OpenLibrary functionality, including search, book detail pages, subject pages, and edge cases discovered during manual exploration.

The project combines AI-assisted test generation with student-written tests based on real observations made while exploring the website.

## Technologies

* Playwright
* TypeScript
* Node.js

## Project Structure

```text
tests/
├── pages/
│   └── searchPage.ts
│   └── book.spec.ts
├── search.spec.ts
├── book.spec.ts
├── subject.spec.ts
└── author.spec.ts
```

## Installation

Install dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

## Running Tests

Run all tests:

```bash
npx playwright test
```

Run tests with browser visible:

```bash
npx playwright test --headed
```

Open the Playwright report:

```bash
npx playwright show-report
```

## Test Coverage

The test suite covers:

* Book search functionality
* Author search functionality
* Book detail pages
* Subject browsing
* Error handling
* Edge cases discovered during manual exploration

## Student-Written Test Cases

Examples of manually discovered behaviors include:

* Empty search behavior
* Book pages without descriptions
* Incomplete language translation
* Subject pages displaying template errors

## Notes

Some test executions may be affected by OpenLibrary's anti-bot verification ("Verify you are human"). These interruptions are unrelated to the tested functionality and are caused by website protection mechanisms.

WebKit was not included in the final execution because of browser runtime issues in the local Linux environment.

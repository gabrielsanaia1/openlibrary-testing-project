# OpenLibrary Testing Report

## Test Explanations

### Test 1: Book Detail Page Loads Correctly

**Annotation:** [AI-generated]

This test verifies that a valid OpenLibrary work page loads successfully. The test navigates to an existing work page and checks that the URL contains "works" and that the page body is visible.

This test is important because users must be able to access book detail pages without errors.

---

### Test 2: Book Without Description Shows Fallback Message

**Annotation:** [Student-written]

During manual exploration, I found a book page that did not contain a description. Instead of leaving the section blank, OpenLibrary displayed the message:

"This work doesn't have a description yet. Can you add one?"

This behavior was not suggested by AI. The test verifies that the website handles missing book descriptions gracefully and provides a helpful fallback message to the user.

---

### Test 3: Non-Existent Book Page

**Annotation:** [Student-written]

I manually tested a non-existent book URL to see how OpenLibrary handles invalid resources.

This test verifies that users receive a clear error page when attempting to access a book that does not exist. Error handling is important because users may follow outdated or invalid links.

---

### Test 4: Search for Harry Potter

**Annotation:** [AI-generated]

This test verifies that OpenLibrary can successfully search for a known book title. The test searches for "Harry Potter" and confirms that the search results contain the expected text.

Book search is one of the core features of OpenLibrary and must function correctly.

---

### Test 5: Empty Search

**Annotation:** [Student-written]

During manual exploration, I discovered that submitting an empty search query redirects the user to a search page instead of displaying an error message.

This test verifies that the application handles empty searches without crashing.

---

### Test 6: Search for Charles Darwin

**Annotation:** [AI-generated]

This test verifies that OpenLibrary can search for a known author. The test searches for "Charles Darwin" and checks that the results contain the author's name.

Author search functionality is important because many users search for books through authors rather than titles.

---

### Test 7: Juvenile Literature Subject Page

**Annotation:** [Student-written]

During manual exploration, I discovered that the Juvenile Literature subject page produced a rendering error instead of displaying the expected content.

The page eventually displayed the message "Unable to render this page". This behavior was not suggested by AI and was discovered through direct exploration of the website.

This test was created to document and verify the issue.


## Test Run Results
![alt text](image.png)
![alt text](image-1.png)

## Manual Exploration Findings
During manual exploration of OpenLibrary, I discovered several behaviors that were not identified by the initial AI-generated suggestions.

Submitting an empty search query redirects the user to a search page instead of displaying an error.

Some book pages do not contain descriptions and display a fallback message instead.

A non-existent book URL returns a dedicated error page.

The Juvenile Literature subject page displayed a rendering error and the message "Unable to render this page".
![alt text](<Screenshot from 2026-06-05 18-34-44.png>)

During testing, OpenLibrary occasionally displayed human verification pages, which affected automated test execution.
![alt text](<Screenshot from 2026-06-05 16-06-15.png>)

### Italian Translation Issue

During manual exploration, I switched the website language to Italian and noticed that most of the interface was translated correctly. However, one homepage card remained in English and displayed the text "Set a Yearly Reading Goal".

This suggests that the translation process is incomplete and some interface elements are not localized consistently. Although this issue was not included as an automated test, it was an interesting usability finding discovered during exploration.

![alt text](<Screenshot from 2026-06-05 18-28-05.png>)

## Test Strategy

This test suite focuses on the core functionality of OpenLibrary, including search, book detail pages, subject browsing, and error handling. Both normal user scenarios and edge cases were tested. Manual exploration was used to identify behaviors that were not suggested by AI, such as missing book descriptions and broken subject pages. Performance testing, security testing, and API testing were considered out of scope. The main risks identified were incomplete data, rendering errors, localization issues, and anti-bot verification that could affect automated tests.

## AI Reflection

AI was helpful throughout the project, especially for generating boilerplate Playwright code, creating the initial Page Object Model structure, and suggesting basic test cases. It allowed me to build a working test suite much faster than writing everything from scratch.

However, AI also had limitations. One important limitation was that it did not account for OpenLibrary's anti-bot protection mechanisms. During testing, the website occasionally displayed human verification pages ("I'm not a robot"), which caused some tests to fail even when the test logic was correct. AI initially treated these failures as timing or locator issues, while the real cause was the website's protection system.

Overall, AI was most useful as a coding assistant and productivity tool. It helped generate code quickly and suggested testing ideas, but its output still required validation, corrections, and manual exploration.

## Prompt Log

1. Help me set up a Playwright project for OpenLibrary testing using TypeScript.

2. Create a Page Object Model structure for OpenLibrary search functionality.

3. Generate a Playwright test for searching a known book title ("Harry Potter").

4. Generate a Playwright test for searching a known author ("Charles Darwin").

5. Suggest edge cases for OpenLibrary search functionality.

6. Help me create a test for empty search behavior.

7. Create a Playwright test for a book page without a description.

8. Create a Playwright test for a non-existent book page.

9. Help me investigate and test a subject page rendering error.

10. Explain Playwright WebKit errors and browser compatibility issues.

11. Help me write the project README.

12. Help me write the testing report, including test explanations, test strategy, and AI reflection.

## Contributors:
**Arav Vyawahare**

1) Where would you fit your automated tests in your Recipe project development pipeline? Select one of the following and explain why.
    - Within a Github action that runs whenever code is pushed because it runs automatically before changes are made and is better in a collaborative setting because the action affects everyone. Running tests locally is good discipline, but not as effective in a team because not everyone who pushes code may remember to test locally first.
2) Would you use an end to end test to check if a function is returning the correct output? (yes/no)
    - Yes, you're trying to simulate a user input + response from the start to finish.
3) What is the difference between navigation and snapshot mode?
    - navigation audits a page from a fresh load while snapshot audits as it currently exists in the browser - no full refresh required. Navigation is better for analyzing a cold start page while snapshot is better for checking specific stage state.
4) Name three things we could do to improve the CSE 110 shop site based on the Lighthouse results.
   1) Document doesn't have a meta descriptions for people who like to deeply analyze html content
   2) give <html> a lang attribute to specify the docs langauge for accessibility and SEO.
   3) Browser errors were logged through the console. Show user-friendly error messages instead.





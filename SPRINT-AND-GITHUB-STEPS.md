# Do these GitHub steps with your group

## A. Create the repository
1. Sign in to GitHub and open the KUA University organization page: https://github.com/kua-University
2. If your instructor has given you access, create a **public** repository in the organization. If you cannot create one there, ask the instructor/organization admin for access; do not create it under someone else's account without permission.
3. Name it `campus-cafeteria-scrum`.
4. Upload the files in this folder, or use the Git commands below.

## B. Replace team placeholders
Edit the Scrum team table in `README.md` with your real names and GitHub usernames. Confirm who is PO, SM, and the two developers on each development team. At least two students are needed in each development team; PO and SM may also develop.

## C. Push the files
Run these commands in the project folder after creating/cloning your empty GitHub repository. Replace the URL with your repository URL.

```bash
git init
git add .
git commit -m "Create campus cafeteria project starter"
git branch -M main
git remote add origin https://github.com/ORGANIZATION/campus-cafeteria-scrum.git
git push -u origin main
```

If you cloned the repository first, use `git add .`, `git commit ...`, and `git push origin main` instead of running `git init` and `git remote add origin`.

## D. Create the Project board
1. Open the repository's **Projects** tab, or create a project from the GitHub organization.
2. Create a board named `Campus Cafeteria Sprint Board`.
3. Set the Status options to exactly: `Backlog`, `Sprint To-Do`, `In Progress`, `In Review`, `Done`.
4. Add the six issues described in `issue-drafts/`.
5. Assign each issue to a real group member.
6. Put all six in Backlog, then move the issues your team selects for the Sprint into Sprint To-Do. Agree on a Sprint Goal before starting.

## E. Create two real Pull Requests
These are examples; each developer must make and push a real change on their branch.

### Example PR 1
```bash
git switch -c feature/menu-improvements
# Make a meaningful change to the menu, then:
git add .
git commit -m "Improve cafeteria menu display"
git push -u origin feature/menu-improvements
```
On GitHub, open a PR from `feature/menu-improvements` into `main`. In the description include `Closes #1` only if issue #1 is the issue this change actually completes.

### Example PR 2
```bash
git switch main
git pull origin main
git switch -c feature/basket-summary
# Make a meaningful change to the basket summary, then:
git add .
git commit -m "Improve basket summary"
git push -u origin feature/basket-summary
```
Open a second PR into `main`. Include `Closes #6` only if it completes issue #6.

Ask a different teammate to review each PR. After required review and checks, merge the PR. GitHub will close the linked issue when the PR is merged into the default branch.

## F. Move board cards
Move issues as work actually progresses:
- Backlog: all unselected stories
- Sprint To-Do: selected Sprint work not started
- In Progress: currently being worked on
- In Review: PR opened and awaiting review
- Done: acceptance criteria met and PR merged

Do not mark work Done just to make the board look complete. Keep screenshots of the actual repository, board, issues, PR reviews, and merged PRs for your instructor.

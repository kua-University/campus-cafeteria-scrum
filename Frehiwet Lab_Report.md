# Lab 2: Version Control, SDLC Tools and Agile

**Name:** Frehiwet Nanes

## 1. Version Control Systems

Git tracks changes to files. GitHub hosts Git repositories online.

Steps: configured Git, made the first commit, pushed to GitHub, created the feature-add-content branch, opened and merged a pull request, then created and resolved a merge conflict.

![First push to GitHub](https://raw.githubusercontent.com/kua-University/Frehiwet-Nanes-my-first-repo/main/Lab2/images/first-push.jpeg)

*First push to GitHub*

![Pull request](https://raw.githubusercontent.com/kua-University/Frehiwet-Nanes-my-first-repo/main/Lab2/images/pull-request.jpeg)

*Pull request*

![Pull request merged](https://raw.githubusercontent.com/kua-University/Frehiwet-Nanes-my-first-repo/main/Lab2/images/merged.png)

*Pull request merged*

![Merge conflict](https://raw.githubusercontent.com/kua-University/Frehiwet-Nanes-my-first-repo/main/Lab2/images/conflict.png)

*Merge conflict*

![Conflict resolved and pushed](https://raw.githubusercontent.com/kua-University/Frehiwet-Nanes-my-first-repo/main/Lab2/images/resolved.png)

*Conflict resolved and pushed*

## 2. SDLC Tools

SDLC phases: requirements, design, implementation, testing, deployment and maintenance.

### Project plan: Library Management System

- Members can search the catalog, borrow books and return books.
- Librarians can search the catalog and add books.
- The system records which books are available.

| Week | Work |
|---|---|
| 1 | Gather requirements |
| 2 | Design diagrams |
| 3–4 | Write code |
| 5 | Test and fix errors |
| 6 | Deploy and maintain |

### UML diagrams

![Use case diagram](https://raw.githubusercontent.com/kua-University/Frehiwet-Nanes-my-first-repo/main/Lab2/images/use_case_diagram.png)

*Use case diagram*

![Class diagram](https://raw.githubusercontent.com/kua-University/Frehiwet-Nanes-my-first-repo/main/Lab2/images/class_diagram.png)

*Class diagram*

![Activity diagram](https://raw.githubusercontent.com/kua-University/Frehiwet-Nanes-my-first-repo/main/Lab2/images/activity_diagram.png)

*Activity diagram*

### Code editors and linters

A code editor such as Visual Studio Code gives syntax highlighting, auto-completion and extensions. A linter such as ESLint finds errors and style problems.

Before:

```js
function sayhello(name){
console.log("hello"+ name)
}
```

After:

```js
function sayHello(name) {
  console.log("Hello, " + name);
}
```

![ESLint errors and fix](https://raw.githubusercontent.com/kua-University/Frehiwet-Nanes-my-first-repo/main/Lab2/images/eslint.png)

*ESLint errors and fix*

## 3. Agile Methodology

Agile builds software in short cycles and responds to change, while traditional methods follow a fixed plan in stages. In Scrum, the Product Owner sets priorities, the Scrum Master helps the process and the Development Team builds. Events are sprint planning, daily stand-up, review and retrospective.

### User stories

| User story | Priority | Points |
|---|---|---|
| As a customer, I want to create an account, so that I can save my preferences. | Must | 3 |
| As a customer, I want to log in, so that I can access my account. | Must | 2 |
| As a customer, I want to search products by name, so that I can find what I need. | Must | 3 |
| As a customer, I want to add items to a cart, so that I can review them before checkout. | Must | 5 |
| As a customer, I want to place an order, so that I can buy my items. | Must | 5 |
| As a customer, I want an order confirmation, so that I know my order was received. | Should | 2 |

### Sprint task breakdown

| Story | Tasks | Assigned to |
|---|---|---|
| Account | Design form, validate input, connect database, test | Frehiwet |
| Login | Design page, check credentials, test | Frehiwet |
| Search | Add search box, query products, test | Frehiwet |
| Cart | Add, remove and show items, test | Frehiwet |
| Order | Checkout page, save order, test | Frehiwet |
| Confirmation | Show order summary, test | Frehiwet |

![Trello board](https://raw.githubusercontent.com/kua-University/Frehiwet-Nanes-my-first-repo/main/Lab2/images/trello.png)

*Trello board*

### Review and retrospective

- **Went well:** I created the Trello board with four lists and added the six tasks to To Do.
- **Difficult:** Trello was new to me, and at first I did not understand how to add cards.
- **Next time:** I will learn the tool before planning and break each card into smaller tasks.

I worked on this lab alone.

# Lab 2 — Version Control, SDLC Tools, and Agile

**Course:** Introduction to Software Engineering and Computing  
**Team:** Campus Cafeteria Scrum  
**Repository:** https://github.com/kua-university/campus-cafeteria-scrum

---

## Part 1 — Version Control Systems (Git & GitHub)

### 1.1 Git vs GitHub

- **Git** is a distributed version control system. It tracks changes to files, keeps a full history, and lets developers create branches and merge work.
- **GitHub** is a web platform that hosts Git repositories and adds collaboration tools: issues, pull requests, code review, project boards, and CI/CD.

### 1.2 Commands used

```bash
# Configure Git
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
git config --list

# Create a repository
mkdir my-first-repo
cd my-first-repo
git init

# Add and commit a file
echo "# My First Repository" > README.md
git status
git add README.md
git commit -m "Initial commit"

# Connect to GitHub
git remote add origin https://github.com/your-username/my-first-repo.git
git push -u origin main

# Create a branch and work on it
git checkout -b feature-add-content
echo "This is my first GitHub project." >> README.md
git add README.md
git commit -m "Add content to README"
git push origin feature-add-content

# Update local main after merging on GitHub
git checkout main
git pull origin main
```

### 1.3 Explanation

- `git init` creates a new local repository.
- `git status` shows which files are changed or staged.
- `git add <file>` stages a file for the next commit.
- `git commit -m "message"` saves a snapshot with a message.
- `git remote add origin <url>` links the local repo to GitHub.
- `git push` uploads commits to GitHub.
- `git checkout -b <branch>` creates and switches to a new branch.
- A **Pull Request** is opened on GitHub to propose merging a branch into another (usually `main`). After review, it is merged.

### 1.4 Conflict resolution

When two branches change the same line, Git inserts conflict markers:

```text
<<<<<<< HEAD
Content from main branch.
=======
Content from feature-add-content branch.
>>>>>>> feature-add-content
```

We edit the file to keep the correct content, remove the markers, then run:

```bash
git add README.md
git commit -m "Resolve merge conflict"
```

### 1.5 Evidence from our project

Our repository (`campus-cafeteria-scrum`) contains:
- Multiple commits on `main`
- A GitHub Project board with columns Backlog, Sprint To-Do, In Progress, In Review, Done
- Issues for user stories
- Pull Requests linked to issues using `Closes #<number>`

---

## Part 2 — SDLC Tools

### 2.1 SDLC phases

1. **Planning / Requirements** — define the problem and what the system must do.
2. **Design** — architecture, UML diagrams, data models.
3. **Implementation** — write the code.
4. **Testing** — verify the system works.
5. **Deployment** — release to users.
6. **Maintenance** — fix bugs and add improvements.

### 2.2 Use Case Diagram — Library Management System

```mermaid
flowchart LR
    Member([Member])
    Librarian([Librarian])
    subgraph Library Management System
        UC1((Borrow Book))
        UC2((Return Book))
        UC3((Search Catalog))
        UC4((Add Book))
    end
    Member --- UC1
    Member --- UC2
    Member --- UC3
    Librarian --- UC4
    Librarian --- UC3
```

### 2.3 Class Diagram — To-Do List Application

```mermaid
classDiagram
    class Task {
        +int id
        +string description
        +bool isCompleted
        +markComplete()
    }
    class User {
        +int id
        +string name
        +string email
        +addTask()
        +removeTask()
    }
    User "1" --> "*" Task : has
```

### 2.4 Activity Diagram — User Login Process

```mermaid
flowchart TD
    Start([Start]) --> Enter[Enter credentials]
    Enter --> Validate[Validate credentials]
    Validate --> Decision{Valid?}
    Decision -->|Yes| Dashboard[Access dashboard]
    Decision -->|No| Error[Show error]
    Error --> Enter
    Dashboard --> End([End])
```

### 2.5 Code editor and linter

**Code editor:** Visual Studio Code (VS Code). Features:
- Syntax highlighting
- Auto-completion
- Extensions for linting, debugging, and Git integration

**Linter:** ESLint for JavaScript.

Commands:

```bash
npm install eslint --save-dev
npx eslint --init
npx eslint yourfile.js --fix
```

**Before (messy code):**

```javascript
function sayhello(name){
console.log("hello"+ name)
}
```

**ESLint issues found:**
- Function name `sayhello` is not camelCase → should be `sayHello`
- Missing spaces around `+`
- Missing semicolon at the end of the `console.log` line
- Indentation should be 2 spaces

**After (fixed code):**

```javascript
function sayHello(name) {
    console.log("Hello, " + name);
}
```

---

## Part 3 — Agile Methodologies

### 3.1 Agile principles

- Individuals and interactions over processes and tools
- Working software over comprehensive documentation
- Customer collaboration over contract negotiation
- Responding to change over following a plan

Common frameworks: **Scrum**, **Kanban**, **SAFe**.

### 3.2 Scrum roles and events

- **Product Owner** — manages the Product Backlog and prioritizes value.
- **Scrum Master** — helps the team follow Scrum and removes blockers.
- **Development Team** — builds the product increment.

**Events:** Sprint Planning, Daily Stand-up, Sprint Review, Sprint Retrospective.

### 3.3 User stories for an e-commerce project

1. As a customer, I want to create an account, so that I can save my preferences.
2. As a customer, I want to log in, so that I can access my account.
3. As a customer, I want to search for products by name, so that I can quickly find what I need.
4. As a customer, I want to view product details, so that I can decide what to buy.
5. As a customer, I want to add items to my shopping cart, so that I can review my purchases before checkout.
6. As a customer, I want to place an order, so that I can buy the products.
7. As a customer, I want to receive an order confirmation, so that I know my order was successful.

### 3.4 Sprint planning

**Prioritization (MoSCoW):**
- Must have: create account, login, search products, add to cart
- Should have: place order, order confirmation
- Could have: view product details
- Won't have (this sprint): wishlist, product reviews

**Task breakdown — "create an account":**
- Design signup form
- Implement server-side validation
- Connect to database
- Test signup functionality

**Estimates:** 1 story point = half a day. "Create account" ≈ 4 story points.

**Board columns:** Backlog → Sprint To-Do → In Progress → In Review → Done

### 3.5 Sprint review

- Presented prioritized user stories and task breakdown.
- Showed the GitHub Project board with tasks moving through columns.
- Challenges: agreeing on story point estimates and coordinating merges.

### 3.6 Sprint retrospective

- **What went well:** clear user stories, smooth branch/PR workflow.
- **What could improve:** estimates were sometimes too optimistic.
- **Action items:** break large stories into smaller tasks earlier; start PR reviews sooner.

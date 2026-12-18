
# CyberSafe Scam Awareness Lab

## Project Information

- Course: ITT588 Front-End Technologies
- Group: 3
- Programme: Bachelor Degree in Netcentric Computing
- Semester: 4
- University: Universiti Teknologi MARA (UiTM)
- Lecturer: Kamarul Ariffin bin Abdul Basit

## 1. Project Introduction

CyberSafe Scam Awareness Lab is an educational front-end web
application developed to help students recognise suspicious
messages, identify common scam warning signs and make safer
decisions online.

The application provides 12 fictional learning scenarios across
four categories. Users can analyse messages, select answers,
receive feedback and monitor their learning progress.

CyberSafe is a rule-based educational application. It is not
a real scam detector or an official scam reporting service.

## 2. Project Objectives

- Help students identify suspicious messages.
- Improve awareness of common scam warning signs.
- Educate users on appropriate response actions.
- Provide transparent scoring and explained feedback.
- Allow users to monitor and print their learning progress.

## 3. Group Members

| Member | Name | Student ID | Responsibility |
|---|---|---|---|
| 1 | Nurul Farisha Binti Saleh | 2026122481 | Home and About & Help |
| 2 | Ainnur Qistina Binti Kaman Azaha | 2026131087 | Scenario Library |
| 3 | Muhammad Danish Amsyar Bin Mustapa Kamal | 2026132597 | Scenario Analysis and Feedback |
| 4 | Muhammad Hazim Syahmi Bin Saipuddin | 2026124791 | My Progress and Print Report |

## 4. Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Website structure and content |
| CSS3 | Website styling and responsive layout |
| JavaScript | User interaction, validation and scoring |
| Bootstrap 5.3.3 | Responsive layout and UI components |
| JSON | Storage of fictional scenario data |
| localStorage | Saving drafts and submitted answers |

Bootstrap was selected because it provides reusable interface
components and responsive grid layouts without requiring a
complex development framework.

## 5. System Features

### Home

- Project introduction and training notice.
- Learning overview and completed scenario count.
- Start Learning and Continue Learning actions.

### Scenario Library

- 12 fictional learning scenarios.
- Four scenario categories.
- Case-insensitive search.
- Category and progress filters.
- A-Z and Z-A sorting.
- Unanswered, Draft and Submitted status indicators.

### Scenario Analysis

- Display fictional messages and sender information.
- Select Suspicious or Routine classification.
- Select suspicious clues.
- Select an appropriate response action.
- Validate required answers and save drafts.

### Feedback

- Display submitted and correct answers.
- Display marks for each scoring component.
- Provide explanations and learning feedback.
- Allow users to proceed to another scenario.

### My Progress

- Display completed scenarios, points and percentage.
- Display category performance.
- Review submitted scenarios.
- Continue unfinished scenarios.
- Reset learning progress with confirmation.
- Generate a printable learning progress report.

### About & Help

- Project information and limitations.
- Group members and responsibilities.
- Technologies used and scoring rules.
- Frequently asked questions and references.

## 6. Scenario Categories

| Category | Number of Scenarios |
|---|---:|
| Account Alerts | 3 |
| Parcel Messages | 3 |
| Job Offers | 3 |
| Campus Notices | 3 |
| Total | 12 |

## 7. Scoring System

Each scenario is worth a maximum of 10 points.

| Assessment | Points |
|---|---:|
| Correct Classification | 4 |
| Correct Clue Selection | 4 |
| Correct Response Action | 2 |
| Total Per Scenario | 10 |

Clue marks are awarded only when the selected clue set
exactly matches the correct answer set.

Maximum available points:

Number of submitted scenarios x 10

Percentage:

(Earned points / Maximum available points) x 100

For example, if a user completes two scenarios and earns
16 points, the percentage is 80.0%.

A complete attempt contains 12 scenarios with a maximum
of 120 points.

Draft answers do not contribute to the learning score.

## 8. Project Structure

    CyberSafe/
    ├── index.html
    ├── scenario-library.html
    ├── scenario-analysis.html
    ├── feedback.html
    ├── progress.html
    ├── about.html
    ├── css/
    │   └── style.css
    ├── js/
    │   ├── scenarios.js
    │   ├── library.js
    │   ├── analysis.js
    │   ├── feedback.js
    │   └── progress.js
    ├── data/
    │   └── scenarios.json
    ├── assets/
    └── README.md

## 9. Installation and Setup

### Runtime Requirements

- Visual Studio Code with the Live Server extension,
  or Python 3 for a local development server.
- A modern web browser with JavaScript enabled.
- Browser localStorage support.
- Internet connection for Bootstrap CDN resources
  and externally hosted images.

No backend server, database, npm installation or build
process is required.

### Method 1: Visual Studio Code Live Server

1. Extract the CyberSafe project ZIP.
2. Open the CyberSafe folder in Visual Studio Code.
3. Install the Live Server extension if necessary.
4. Open index.html.
5. Right-click and select Open with Live Server.
6. The application will open in the default browser.

### Method 2: Python Local Server

Open a terminal inside the CyberSafe project folder and run:

    python -m http.server 8000

Open the following address in the browser:

    http://localhost:8000/index.html

Do not open the HTML files directly because the application
uses fetch() to load the JSON scenario data.

## 10. How to Use the Application

1. Open the homepage.
2. Click Start Learning.
3. Select a scenario from the Scenario Library.
4. Read the fictional message carefully.
5. Select a classification.
6. Select any relevant suspicious clues.
7. Select a response action.
8. Submit the answers.
9. Review the score and explanation.
10. Open My Progress to monitor learning performance.

## 11. Print Learning Report

1. Open the My Progress page.
2. Click Print Report.
3. Review the browser print preview.
4. Select a printer or Save as PDF.

The report includes:

- Project name and generation date.
- Completed scenario count.
- Total points and percentage.
- Category performance.
- Submitted answers and correct answers.
- Individual scoring components.
- Explanations and attempt status.

## 12. Reset Learning Progress

1. Open My Progress.
2. Click Reset Demo.
3. Confirm the reset.

The application removes its saved drafts and submitted
answers from localStorage.

Selecting Cancel preserves the current learning progress.

## 13. Data Storage

The application stores learning progress in the browser
using localStorage.

Storage key: cybersafe_data

Stored information includes draft selections and submitted
scenario responses.

Learning progress is specific to the browser and does not
synchronise between devices.

## 14. Interface Design

The application uses a consistent black-and-white interface,
responsive Bootstrap cards, navigation menus, status labels
and visible keyboard focus.

Status indicators include:

- Grey: Unanswered
- Yellow: Draft
- Green: Submitted

The status text is displayed together with colour to help
users understand their learning progress.

## 15. Project Limitations

- All scenarios are fictional educational examples.
- The application does not scan or detect real scams.
- Learning progress is stored locally.
- Progress does not synchronise between devices.
- External CDN resources require an internet connection.
- A separate persistent high-contrast theme is not yet
  implemented.
- Further saved-data validation and accessibility testing
  are required.

## 16. References and Credits

- Bootstrap 5.3 Documentation:
  https://getbootstrap.com/docs/5.3/

- MDN Web Docs - JavaScript:
  https://developer.mozilla.org/en-US/docs/Web/JavaScript

- MDN Web Docs - localStorage:
  https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage

- CyberSecurity Malaysia:
  https://www.cybersecurity.my/

- Cybersecurity and Infrastructure Security Agency:
  https://www.cisa.gov/

- Federal Trade Commission - Consumer Advice:
  https://consumer.ftc.gov/

- Additional scenario-specific references are recorded
  in data/scenarios.json where available.

- Group member photographs are sourced from the UiTM
  image server.
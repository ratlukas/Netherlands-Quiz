# Netherlands Quiz

A multiple-choice quiz about the Netherlands, created as part of the **Asiakaspuolen web-ohjelmointi (Client-side Web Programming)** course.
The project is built using HTML, CSS and JavaScript. It features randomized questions, shuffled answer options and automatic answer checking.

## Play Online

**[Click here to play the Netherlands Quiz](https://ratlukas.github.io/Netherlands-Quiz/)**

The website is hosted using **GitHub Pages**, so you can play the quiz directly in your browser without downloading the project or setting up a local server.

## Features

- **Randomized questions** – 5 questions are randomly selected from a question database.
- **Randomized answer options** – The order of the three answer choices is shuffled for every question.
- **Instant feedback** – See whether your answers are correct or incorrect after submitting.
- **Educational facts** – Incorrect answers display an additional fact related to the question.
- **Final score** – Get your result displayed as a score out of 5.
- **Answer highlighting** – Correct answers are highlighted in green, while incorrectly selected answers are highlighted in red.
- **Locked answers** – Once submitted, answers cannot be changed.
- **Reset functionality** – Reload the quiz to generate a new set of questions.
- **JSON-based question database** – Questions, answer options, correct answers and facts are stored separately from the JavaScript code.

## Technologies

- **HTML5** – Provides the structure and content of the quiz.
- **CSS3** – Handles styling, layout and visual feedback.
- **JavaScript (ES6+)** – Handles question randomization, fetching data, answer validation and scoring.
- **JSON** – Stores the quiz questions and answers.
- **Fetch API** – Retrieves the question database asynchronously.

## Project Structure

```text
Netherlands-Quiz/
│
├── index.html       # Quiz structure
├── style.css        # Styling and layout
├── script.js        # Quiz functionality
└── questions.json   # Questions, answers and facts
```

##  How to Play

1. Visit the [Netherlands Quiz](https://ratlukas.github.io/Netherlands-Quiz/) site.
2. Answer the five randomly generated questions.
3. Select one answer for each question.
4. Click **Submit answers** to check your results.
5. Review the correct answers and additional facts.
6. Check your final score.
7. Click **Reset questions** to try again.

### Alternitve

If you want to run the quiz from your own device instead

#### 1. Clone the repository

```bash
git clone https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
```

#### 2. Open the project

Navigate to the project directory:

```bash
cd Netherlands-Quiz
```

#### 3. Run the quiz

##### Since this project uses the JavaScript Fetch API to retrieve `questions.json`, it won't run without a local web server.

For example, you can use the **Live Server** extension in Visual Studio Code:

1. Open the project folder in VS Code.
2. Install the Live Server extension if you haven't already.
3. Right-click `index.html`.
4. Select **Open with Live Server**.

## Question Database

The questions are stored in `questions.json` using the following structure:

```json
{
  "questions": [
    {
      "question": "Example question?",
      "options": [
        "Option 1",
        "Option 2",
        "Option 3"
      ],
      "answer": "Option 1",
      "fact": "An interesting fact about the question."
    }
  ]
}
```

Each question contains:
- `question` – The question displayed to the user.
- `options` – Three possible answers.
- `answer` – The correct answer.
- `fact` – An additional fact displayed when the user answers incorrectly.

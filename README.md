# 🇳🇱 Netherlands Quiz

A multiple-choice quiz about the Netherlands, created as part of the **Asiakaspuolen web-ohjelmointi (Client-side Web Programming)** course.
The project is built using HTML, CSS and JavaScript. It features randomized questions, shuffled answer options and automatic answer checking.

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
assignment_2/
│
├── index.html
├── style.css
├── script.js
├── questions.json
└── README.md
```

## How to Run

1. Clone or download the course repository.
2. Navigate to the `assignment_2` directory.
3. Open the project using Visual Studio Code.
4. Start a local server using the Live Server extension.
5. Open the provided local URL in your browser.

**Note:** Won't work without a local server because the project uses the Fetch API to load `questions.json`.

## How to Play

1. Answer the five randomly generated questions.
2. Select one answer for each question.
3. Click **Submit answers** to check your results.
4. Review the correct answers and additional facts.
5. Check your final score.
6. Click **Reset questions** to try again.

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

##  License

This project is open source and available for personal and educational use.

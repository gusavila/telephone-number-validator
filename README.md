# Telephone Number Validator

This project is a solution to the [FreeCodeCamp Telephone Number
Validator
Project](https://www.freecodecamp.org/learn/javascript-algorithms-and-data-structures-v8/build-a-telephone-number-validator-project/build-a-telephone-number-validator).\
It validates US phone numbers using **regular expressions (regex)** and
provides visual feedback to the user.

## 📸 Preview

![Telephone Number Validator Preview](preview.webp)

## 🚀 Features

-   Input field to type a phone number.
-   "Check" button to validate the number.
-   "Clear" button to reset the input and results.
-   Validation with regex covering US phone number formats.
-   Visual feedback:
    -   ✅ Green background for valid numbers.
    -   ❌ Red background for invalid numbers.

## 🛠️ Technologies Used

-   **HTML5**
-   **CSS3**
-   **JavaScript (ES6)** 

## 📂 Project Structure

    ├── index.html   # Main HTML file
    ├── styles.css   # Styling with colors and layout
    └── script.js    # JavaScript validation logic

## ⚡ How It Works

1.  The user types a phone number in the input field.
2.  On clicking **Check**:
    -   If empty → prompts the user to provide a number.
    -   If valid → displays a green result with "Valid US number".
    -   If invalid → displays a red result with "Invalid US number".
3.  On clicking **Clear**:
    -   The input and result area are reset.

## 🔍 Regex Explanation

``` regex
^(?:1\s?)?(?:\(\d{3}\)|(?:\d{3}))[-\s]?(?:\d{3}[-\s]?)\d{4}$
```

-   `(?:1\s?)?` → Optional country code "1".\
-   `(?:\(\d{3}\)|(?:\d{3}))` → Area code (with or without
    parentheses).\
-   `[-\s]?` → Optional separator (`-` or space).\
-   `(?:\d{3}[-\s]?)` → Three-digit prefix with optional separator.\
-   `\d{4}` → Final four digits.


## 🧑‍💻 Author

Developed by **Gustavo Ávila** as part of the FreeCodeCamp curriculum.

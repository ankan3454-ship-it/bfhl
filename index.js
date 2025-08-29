const express = require("express");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.json());

// Dummy user info (replace with your details)
const USER_NAME = "ankan_das";
const DOB = "18112004";  // ddmmyyyy
const EMAIL = "ankan200418@gmail.com";
const ROLL_NUMBER = "22BCE3444";

// Helper function for alternating caps in reverse order
function alternateCapsReverse(str) {
  let chars = str.split("").reverse();
  return chars
    .map((ch, idx) =>
      idx % 2 === 0 ? ch.toUpperCase() : ch.toLowerCase()
    )
    .join("");
}

app.post("/bfhl", (req, res) => {
  try {
    const inputData = req.body.data;

    if (!Array.isArray(inputData)) {
      return res.status(400).json({
        is_success: false,
        message: "Input must contain 'data' as an array",
      });
    }

    let evenNumbers = [];
    let oddNumbers = [];
    let alphabets = [];
    let specialChars = [];
    let sum = 0;
    let allLetters = "";

    inputData.forEach((item) => {
      if (/^-?\d+$/.test(item)) {
        // numeric string
        let num = parseInt(item);
        if (num % 2 === 0) {
          evenNumbers.push(item);
        } else {
          oddNumbers.push(item);
        }
        sum += num;
      } else if (/^[a-zA-Z]+$/.test(item)) {
        alphabets.push(item.toUpperCase());
        allLetters += item;
      } else {
        specialChars.push(item);
      }
    });

    const response = {
      is_success: true,
      user_id: `${USER_NAME}_${DOB}`,
      email: EMAIL,
      roll_number: ROLL_NUMBER,
      odd_numbers: oddNumbers,
      even_numbers: evenNumbers,
      alphabets: alphabets,
      special_characters: specialChars,
      sum: sum.toString(),
      concat_string: alternateCapsReverse(allLetters),
    };

    res.status(200).json(response);
  } catch (error) {
    res.status(500).json({ is_success: false, error: error.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

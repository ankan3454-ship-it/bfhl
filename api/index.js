// api/bfhl.js

// Dummy user info
const USER_NAME = "ankan_das";
const DOB = "18112004";  // ddmmyyyy
const EMAIL = "ankan200418@gmail.com";
const ROLL_NUMBER = "22BCE3444";

// Helper: alternating caps in reverse order
function alternateCapsReverse(str) {
  let chars = str.split("").reverse();
  return chars
    .map((ch, idx) => (idx % 2 === 0 ? ch.toUpperCase() : ch.toLowerCase()))
    .join("");
}

export default function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ is_success: false, message: "Method Not Allowed" });
  }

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

    res.status(200).json({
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
    });
  } catch (error) {
    res.status(500).json({ is_success: false, error: error.message });
  }
}

function analyzeText() {
  var text = document.getElementById("textInput").value.toLowerCase();
  var vowels = 0;
  var consonants = 0;

  for (var i = 0; i < text.length; i++) {
    var letter = text[i];

    if (letter == "a" || letter == "e" || letter == "i" || letter == "o" || letter == "u") {
      vowels++;
    } else if (letter >= "a" && letter <= "z") {
      consonants++;
    }
  }

  document.getElementById("vowels").innerHTML = vowels;
  document.getElementById("consonants").innerHTML = consonants;
}

function calculateBMI() {
  var weight = document.getElementById("weight").value;
  var feet = document.getElementById("feet").value;
  var inches = document.getElementById("inches").value;

  var totalInches = (feet * 12) + Number(inches);
  var bmi = (weight / (totalInches * totalInches)) * 703;

  document.getElementById("bmi").innerHTML = bmi.toFixed(1);
}
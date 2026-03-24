export function brailleToBase64(input) {
  const brailleMap = {
    100000: "a",
    110000: "b",
    100100: "c",
    100110: "d",
    100010: "e",
    110100: "f",
    110110: "g",
    110010: "h",
    "010100": "i",
    "010110": "j",

    101000: "k",
    111000: "l",
    101100: "m",
    101110: "n",
    101010: "o",
    111100: "p",
    111110: "q",
    111010: "r",
    "011100": "s",
    "011110": "t",

    101001: "u",
    111001: "v",
    "010111": "w",
    101101: "x",
    101111: "y",
    101011: "z",

    "000000": " ", // space

    "010011": ".", // period
    "010000": ",", // comma
    "011001": "?", // question mark
    "011010": "!", // exclamation
    "010010": ":", // colon
    "011000": ";", // semicolon
    "001001": "-", // hyphen
    "001100": "/", // slash
  };

  const numberMap = {
    a: "1",
    b: "2",
    c: "3",
    d: "4",
    e: "5",
    f: "6",
    g: "7",
    h: "8",
    i: "9",
    j: "0",
  };

  let result = "";
  let numberMode = false;
  let capitalMode = false;

  for (let i = 0; i < input.length; i += 6) {
    const chunk = input.slice(i, i + 6);

    if (chunk === "001111") {
      numberMode = true;
      continue;
    }

    if (chunk === "000001") {
      capitalMode = true;
      continue;
    }

    let letter = brailleMap[chunk];

if (!letter) {
  console.log("Unknown chunk:", chunk);
  continue;
}

    if (numberMode) {
      if (letter === " ") {
        result += " ";
        numberMode = false;
        continue;
      }

      if (numberMap[letter]) {
        result += numberMap[letter];
        continue;
      }

      numberMode = false;
    }

    if (capitalMode) {
      result += letter.toUpperCase();
      capitalMode = false;
    } else {
      result += letter;
    }
  }

  return result;
}

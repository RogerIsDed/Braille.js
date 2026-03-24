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
    "000000": " ", // space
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

    if (!letter) continue;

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

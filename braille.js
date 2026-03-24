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
    "000000": " ",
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
  };

  let result = "";
  let numberMode = false;

  for (let i = 0; i < input.length; i += 6) {
    const chunk = input.slice(i, i + 6);

    if (chunk === "001111") {
      numberMode = true;
      continue;
    }

    let letter = brailleMap[chunk];

    if (numberMode) {
      if (letter === " ") {
        result += " ";
        numberMode = false;
      } else if (numberMap[letter]) {
        result += numberMap[letter];
      } else {
        result += letter;
        numberMode = false;
      }
    } else {
      result += letter;
    }
  }

  return result;
}

export function brailleToBase64(input) {
  const brailleMap = {
    100000: "a",
    110000: "b",
    100100: "c",
  };

  const numberMap = {
    a: "1",
    b: "2",
    c: "3",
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

    if (numberMode && letter) {
      result += numberMap[letter];
    } else {
      result += letter;
    }
  }

  return result;
}

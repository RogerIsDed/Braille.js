export function brailleToBase64(input) {
  const brailleMap = new Map([
    // Letters
    ["100000", "a"],
    ["110000", "b"],
    ["100100", "c"],
    ["100110", "d"],
    ["100010", "e"],
    ["110100", "f"],
    ["110110", "g"],
    ["110010", "h"],
    ["010100", "i"],
    ["010110", "j"],

    ["101000", "k"],
    ["111000", "l"],
    ["101100", "m"],
    ["101110", "n"],
    ["101010", "o"],
    ["111100", "p"],
    ["111110", "q"],
    ["111010", "r"],
    ["011100", "s"],
    ["011110", "t"],

    ["101001", "u"],
    ["111001", "v"],
    ["010111", "w"],
    ["101101", "x"],
    ["101111", "y"],
    ["101011", "z"],

    // Space
    ["000000", " "],

    // Base64 special chars
    ["001100", "/"],
    ["001101", "+"],
    ["111111", "="],
  ]);

  let result = "";
  let capitalMode = false;

  for (let i = 0; i < input.length; i += 6) {
    const chunk = input.slice(i, i + 6);

    // Capital indicator
    if (chunk === "000001") {
      capitalMode = true;
      continue;
    }

    // ❗ IGNORE 001111 completely
    if (chunk === "001111") {
      continue;
    }

    let letter = brailleMap.get(chunk);

    if (!letter) {
      console.log("Unknown chunk:", chunk);
      continue;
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

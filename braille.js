export function brailleToBase64(input) {
  if (input === "100000") {
    return "a";
  }

  if (input === "110000") {
    return "b";
  }

  if (input === "100100") {
    return "c";
  }
}

export function brailleToBase64(input) {
  const brailleMap = {
    100000: "a",
    110000: "b",
    100100: "c",
  };

  return brailleMap[input];
}

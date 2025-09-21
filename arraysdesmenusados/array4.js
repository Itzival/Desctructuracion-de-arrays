const deck = [2, 6, 10];

function shiftThreeCardsAround(deck) {
  const [top, middle, bottom] = deck;
  return [middle, bottom, top];
}

shiftThreeCardsAround(deck); 

console.log(shiftThreeCardsAround(deck));
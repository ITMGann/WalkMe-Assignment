import { Player } from './playerInterface.js';

export class CpuPlayer implements Player {

  getHands = async (numberOfHands: number) => {
    // TODO : Create a type or at least put this list in a central place and take it from one place.
    const possibleHands = ["Rock", "Paper", "Scissors"];
    const hands = [];
    for (let index = 0; index < numberOfHands; index++) {
      const indexRandomHand = Math.floor(Math.random() * possibleHands.length);
      const hand = possibleHands[indexRandomHand];
      hands.push(hand);
    }

    return hands;
  };
}

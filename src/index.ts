import { GameHelper } from './gameHelper.js';

const run = async () => {
  const numberOfHands = Number(GameHelper.getValueFromArgs('numberOfHands') || 3);
  const numberOfRounds = Number(GameHelper.getValueFromArgs('numberOfRounds') || 2);

  const player1Type = GameHelper.getValueFromArgs(`player1Type`) || (await GameHelper.choosePlayerType('Choose player 1 type'));
  const player2Type = GameHelper.getValueFromArgs(`player2Type`) || (await GameHelper.choosePlayerType('Choose player 2 type'));

  await startGame(player1Type, player2Type, numberOfRounds, numberOfHands);

  console.log('Thanks for playing! Goodbye.');
};

const startGame = async (player1Type: string, player2Type: string, numberOfRounds: number, numberOfHands: number) => {

  // console.log(`player1Type = ${player1Type}, player2Type = ${player2Type}`)
  const player1 = GameHelper.createPlayer(player1Type);
  const player2 = GameHelper.createPlayer(player2Type);

  if (player1 === undefined || player2 === undefined) {
    console.error(`Couldn't create both players. player1Type=${player1Type}, player2Type=${player2Type}. Exiting the game.`);

    return;
  }

  let countRoundsWonByPlayer1 = 0;
  let countRoundsWonByPlayer2 = 0;

  for (let indexRound = 0; indexRound < numberOfRounds; ++indexRound) {
    console.log(`Round ${indexRound + 1}/${numberOfRounds}:`);
    const player1Hands = await player1.getHands(numberOfHands);
    const player2Hands = await player2.getHands(numberOfHands);

    console.log(`Player1 hands: ${player1Hands}`)
    console.log(`Player2 hands: ${player2Hands}`)

    // TODO : Refactor this code into sub-functions.
    let countHandsWonByPlayer1 = 0;
    let countHandsTied = 0;
    for (let indexHand = 0; indexHand < numberOfHands; ++indexHand) {
      const result = GameHelper.compareHands(player1Hands[indexHand], player2Hands[indexHand]);
      console.log(`compareHands result = ${result}`);
      if (result > 0) {
        ++countHandsWonByPlayer1;
      } else if (result == 0) {
        ++countHandsTied;
      }
    }
    const countHandsWonByPlayer2 = numberOfHands - countHandsWonByPlayer1 - countHandsTied;

    let winnerMessage: string;
    if (countHandsWonByPlayer1 > countHandsWonByPlayer2) {
      ++countRoundsWonByPlayer1;
      winnerMessage = "Player1 won!";
    } else if (countHandsWonByPlayer2 > countHandsWonByPlayer1) {
      ++countRoundsWonByPlayer2;
      winnerMessage = "Player2 won!";
    } else {
      winnerMessage = "It's a tie!";
    }

    console.log(`The outcome of round #${indexRound} is: ${winnerMessage}\n`);
  }

  // TODO : Refactor this code into a sub-function.
  let winnerMessage: string;
  if (countRoundsWonByPlayer1 > countRoundsWonByPlayer2) {
    winnerMessage = "Player1 won!";
  } else if (countRoundsWonByPlayer2 > countRoundsWonByPlayer1) {
    winnerMessage = "Player2 won!";
  } else {
    winnerMessage = "It's a tie!";
  }

  console.log(`The outcome of the entire game is: ${winnerMessage}\n`);
}

run();

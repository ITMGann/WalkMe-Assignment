import inquirer from "inquirer";
import { Player } from './players/playerInterface.js'
import { CpuPlayer } from './players/cpuPlayer.js';
import { HumanPlayer } from './players/humanPlayer.js';

export class GameHelper {

static async choosePlayerType(message: string) {
    const answer = await inquirer.prompt([
      {
        type: 'list',
        name: 'choice',
        message,
        choices: ['Human', 'Cpu'],
      },
    ]);
    return answer.choice;
  }

  static async chooseHand(message: string) {
    const answer = await inquirer.prompt([
        {
          type: 'list',
          name: 'choice',
          message,
          choices: ['Rock', 'Paper', 'Scissors'],
        },
      ]);
    return answer.choice;
  }

  static getValueFromArgs = (key: string) => {
    /*
    TODO: complete this function to return the value of the key from the process.argv array
    */
      return undefined;
  };

  // TODO : Add a Hand type with "Rock", "Paper", "Scissors" as the only possible values.
  static compareHands = (hand1, hand2) => {
    console.log(`hand1 = ${hand1}, hand2 = ${hand2}`);
    if (hand1 === hand2) {
      return 0;
    }

    if (hand1 === "Rock") {
      return (hand2 === "Scissors" ? 1 : -1);
    }

    if (hand1 === "Paper") {
      return (hand2 === "Rock" ? 1 : -1);
    }

    if (hand1 === "Scissors") {
      return (hand2 === "Paper" ? 1 : -1);
    }

    // TODO : Currently other values are possible, so simply return 0 for one or two invalid
    //        value/s. After adding the Hand type, it will be possible to remove this, if we
    //        disable running with type errors.
    return 0;
  }

  static createPlayer = (playerType: string): Player | undefined => {

    //switch (playerType.toLowerCase()) {
    switch (playerType) {
      case "Human":
        return new HumanPlayer();

      case "Cpu":
        return new CpuPlayer();

      default:
        return undefined;
    }
  }
}
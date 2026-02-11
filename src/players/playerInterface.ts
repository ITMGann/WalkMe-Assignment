// Naming this file 'player.js' caused one of the concrete player files have an error on the
// import command. I renamed the file to include the "Interface" suffix so I'm able to continue.
export interface Player {
    // TODO : Add a Hand type and replace "any" with it.
    getHands(numberOfHands: number): Promise<any>;
}
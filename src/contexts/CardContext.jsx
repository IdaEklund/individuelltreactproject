import { createContext } from "react";

// createContext anropas med ett defaultvärde: ett objekt med tomma arrayer och tomma funktioner.
// Det här contextet används för att dela tillstånd mellan komponenter.
// Resultatet sparas i CardContext och kan användas med useContext i resten av appen.
export const CardContext = createContext({
  column1Cards: [],
  setColumn1Cards: () => {},
  column2Cards: [],
  setColumn2Cards: () => {},
  column3Cards: [],
  setColumn3Cards: () => {},
});

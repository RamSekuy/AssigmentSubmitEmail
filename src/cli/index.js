import inquirer from "inquirer";
import emailChoices from "./emailChoices.js";
import inputSubject from "./inputSubject.js";

export async function getMailInput() {
  const answers = await inquirer.prompt([
    inputSubject,
    emailChoices
  ]);

  return answers;
}
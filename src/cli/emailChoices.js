import { readFileSync } from "fs";

const choices = JSON.parse(
  readFileSync(new URL("./emails.json", import.meta.url))
);
  const emailChoices = {
      type: "rawlist",
      name: "emails",
      message: "Pilih penerima email:",
      choices
  }

  export default emailChoices;
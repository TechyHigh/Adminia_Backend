
//have to be deleted afterwards

import bcrypt from "bcryptjs";

const password = "adminiapass@APKA";

const hashPassword = async () => {

  const hashedPassword = await bcrypt.hash(
    password,
    10
  );

  console.log(hashedPassword);
};

hashPassword();
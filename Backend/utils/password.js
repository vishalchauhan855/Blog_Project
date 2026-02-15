const bcrypt = require("bcryptjs");
exports.plainToHash = async (password) => {
  const salt = await bcrypt.genSalt(10);
  return await bcrypt.hash(password, salt);
};

exports.hashToplain = async (password, hash_pass) => {
  // password is comming from user and hash_password is comming form db existuser.pass
  return await bcrypt.compare(password, hash_pass);
};

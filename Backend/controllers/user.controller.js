const User = require("../models/user.model");
const { plainToHash, hashToplain } = require("../utils/password");

exports.signup = async (req, res) => {
  //   console.log(req.body)
  try {
    const { username, email, password, mobile } = req.body;
    const hash_pass = await plainToHash(password);
    // res.json(hash_pass)
    //   console.log(hash_pass)
    User.create({
      username,
      email,
      password: hash_pass,
      mobile,
    })
      .then(() => {
        res.json({
          success: true,
          message: "Register successfully",
        });
      })
      .catch((err) => {
        res.json({
          success: false,
          message: err.message,
        });
      });
  } catch (error) {
    {
      success: false;
      message: error.message;
    }
  }
};

exports.login = async (req, res) => {
  // res.json(req.body);
  const { email, password } = req.body ||{};
  const existUser = await User.findOne({ email });
  // res.json(existUser)
  // console.log(existUser)
  if (!existUser) {
    return res.json({
      success: false,
      message: "email not exist",
    });
  }

  const match = await hashToplain(password, existUser?.password);
  // res.json(match)
  if (!match) {
    return res.json({
      success: false,
      message: "wrong password",
    });
  }

  const payload = {
    id: existUser._id,
    email: existUser.email,
    name: existUser.username,
  };
  //   res.json(payload);
  req.session.user = payload;
  res.json({
    success: true,
    message: "login succesfully",
  });
  //   res.json({
  //     success:true,
  //     message:"login succesfully"
  // })

  // console.log(payload)
};

exports.getProfle = async (req, res) => {
  res.json({
    success: true,
  });
};


exports .checkAuth=async(req,res)=>{
  const token=req.session.user 
  // res.json(token)
  if(!token){
   return res.json({
      success:false,
      message:"your are not aauthenticate"
    })
  }
  res.json({
    success:true,
    token
    
  })
}


exports .logout=async(req,res)=>{
  const token=req.session.user 
  // res.json(token)
  if(token){
  req.session=null
   return res.json({
      success:false,
      message:"your are not aauthenticate"
    })
  }
  res.json({
    success:true,
    token
    
  })
}
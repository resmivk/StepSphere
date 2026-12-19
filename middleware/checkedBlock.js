
// const User=require('../models/customerModel')
// module.exports=async(req,res,next)=>{
//     if(!req.session.user){
//         return next()
//     }
//     const Customer=await User.findById(req.session.user._id)
//     if(Customer && Customer.isBlocked){
//        return res.redirect('/login?blocked=true') 
//       }
// next()/

        
// }
const User = require('../models/customerModel');

module.exports = async (req, res, next) => {
  try {
    const userId = req.session?.user?._id || req.session?.userId;
    if (!userId) {
      return next();
    }

    const customer = await User.findById(userId);
    if (customer && customer.isBlocked) {
      return res.redirect('/login?blocked=true');
    }

    next();
  } catch (error) {
    console.error('checkedBlock error:', error);
    next();
  }
};
const  Blog= require("../models/blog.model");
exports.createBlog = async (req, res) => {
  try {
    const { title, description, releaseData, rating } = req.body;

    const imagePaths = req.files?.map(file => file.path) || [];

    await Blog.create({
      title,
      description,
      releaseData,
      rating,
      images: imagePaths
    });

    res.status(201).json({
      success: true,
      message: "Your movie has been added"
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
};



// exports.getBlog=async(req,res)=>{
//   const blogs=await Blog.find()
//   // .then(()=>{
//   //   res.json({
//   //     success:true,
//   //     message:"items are getting"
//   //   })
//   // })
//   // .catch((err)=>{
//   //     res.json({
//   //       success:false,
//   //       message:err.message
//   //     })
//   // })


//   if(!blogs){
//     res.json({
//       success:true,
//       message:"items are getting"
//     }) 
//   }else{
//       res.json({
//         success:false,
//         message:err.message
//       })
//   }
// }


exports.getBlog = async (req, res) => {
  try {
    const blogs = await Blog.find();

    res.status(200).json({
      success: true,
      count: blogs.length,
      data: blogs
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
};



exports.deleteBlog = (req, res) => {
  const { id } = req.body;

  Blog.findByIdAndDelete(id)
    .then((deletedBlog) => {

      if (!deletedBlog) {
        return res.status(404).json({
          success: false,
          message: "Blog not found"
        });
      }

      res.status(200).json({
        success: true,
        message: "Blog deleted successfully"
      });

    })
    .catch((err) => {
      res.status(500).json({
        success: false,
        message: err.message
      });
    });
};



exports.updateBlog = (req, res) => {
  const { id } = req.params;

  if (req.files && req.files.length > 0) {
    req.body.images = req.files.map(file => file.path);
  }

  Blog.findByIdAndUpdate(id, req.body, { new: true })
    .then(updatedBlog => {
      if (!updatedBlog) {
        return res.status(404).json({
          success: false,
          message: "Blog not found"
        });
      }

      res.json({
        success: true,
        message: "Blog updated successfully",
        data: updatedBlog
      });
    })
    .catch(err => {
      res.status(500).json({
        success: false,
        message: err.message
      });
    });
};


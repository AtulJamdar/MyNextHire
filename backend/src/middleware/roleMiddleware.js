// export const isAdmin = (req, res, next) => {
//   1. req.user.role check kar - ye authMiddleware se aaya hai
//   2. Agar role !== 'admin' to 403 "Access denied, Admin only"
//   3. Warna next()
// }

export const isAdmin = (req,res,next) =>{

    const {user, role} = req.body;

    if(!user || !role.role === "admin"){
        return res.status(403).json({message:"Access denied, Admin only"});
    }




}
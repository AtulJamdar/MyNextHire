

export const isAdmin = (req,res,next) =>{

    if (!req.user || req.user.role !== "admin") {
    return res.status(403).json({ message: "Access denied, Admin only" });
  }
  next();

};

export const isStoreOwner = (req, res, next) => {
  if (!req.user || req.user.role !== "store_owner") {
    return res.status(403).json({ message: "Access denied, Store Owner only" });
  }
  next();
};
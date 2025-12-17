import { NextFunction,Request,Response } from "express"

const RequireAuthorizationMiddleware = (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
    //@ts-ignore
    return res.json({ userId: req.auth.userId })
  }

export default RequireAuthorizationMiddleware;
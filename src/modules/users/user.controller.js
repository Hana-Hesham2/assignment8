import { Router} from "express";
import * as service from "./user.service.js"
import { auth } from "../../middleware/auth.js";
const userRouter =Router()


userRouter.post("/signup",service.signup)

userRouter.post("/login", service.login);

userRouter.patch("/update", auth, service.updateUser);

userRouter.delete("/delete", auth, service.deleteUser);

userRouter.get("/profile", auth, service.getUser);

export default userRouter;

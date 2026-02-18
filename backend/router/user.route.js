import { Router } from "express";

import {login,ragister}  from "../controllers/users.controllers.js"

const router =Router()

router.post("/login",login)
router.post("/ragister",ragister)

export default router;
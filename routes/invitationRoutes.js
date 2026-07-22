import express from "express";

import {
    createInvitation,
    getInvitations,
    getInvitationById
} from "../controllers/invitationController.js";

import authMiddleware from "../middleware/authMiddleware.js";


const router = express.Router();


// Protected route
router.post(
    "/",
    authMiddleware,
    createInvitation
);


// Public routes
router.get(
    "/",
    getInvitations
);


router.get(
    "/:id",
    getInvitationById
);



export default router;
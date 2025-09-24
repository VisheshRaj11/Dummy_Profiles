import express from "express";
import { createProfile, getProfiles, updateProfile, deleteProfile } from "../controllers/profile.controller.js";

export const profileRouter = express.Router();

/**
 * @swagger
 * components:
 *   schemas:
 *     Profile:
 *       type: object
 *       required:
 *         - name
 *         - headline
 *         - location
 *         - profileUrl
 *       properties:
 *         id:
 *           type: integer
 *           description: Auto-generated ID of the profile
 *         name:
 *           type: string
 *         headline:
 *           type: string
 *         location:
 *           type: string
 *         profileUrl:
 *           type: string
 *       example:
 *         id: 1
 *         name: John Doe
 *         headline: Software Engineer at TechCorp
 *         location: San Francisco, CA
 *         profileUrl: https://www.linkedin.com/in/johndoe
 */

/**
 * @swagger
 * /api/profiles/get-profiles:
 *   get:
 *     summary: Retrieve a list of all profiles
 *     responses:
 *       200:
 *         description: A list of profiles
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Profile'
 */
profileRouter.get("/get-profiles", getProfiles);

/**
 * @swagger
 * /api/profiles/create-profile:
 *   post:
 *     summary: Create a new profile
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Profile'
 *     responses:
 *       200:
 *         description: The created profile
 */
profileRouter.post("/create-profile", createProfile);

/**
 * @swagger
 * /api/profiles/update-profile:
 *   put:
 *     summary: Update an existing profile
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Profile'
 *     responses:
 *       200:
 *         description: The updated profile
 */
profileRouter.put("/update-profile", updateProfile);

/**
 * @swagger
 * /api/profiles/delete-profile:
 *   delete:
 *     summary: Delete a profile
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               id:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Profile deleted successfully
 */
profileRouter.delete("/delete-profile", deleteProfile);

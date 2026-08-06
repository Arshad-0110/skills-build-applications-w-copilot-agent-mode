"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const models_1 = require("../models");
const connectionString = process.env.MONGODB_URI || 'mongodb://localhost:27017/octofit_db';
/**
 * Seed the octofit_db database with test data
 */
async function seedDatabase() {
    try {
        await mongoose_1.default.connect(connectionString);
        console.log('Connected to octofit_db');
        await models_1.User.deleteMany({});
        await models_1.Team.deleteMany({});
        await models_1.Activity.deleteMany({});
        await models_1.LeaderboardEntry.deleteMany({});
        await models_1.Workout.deleteMany({});
        const users = await models_1.User.insertMany([
            { name: 'Ava Chen', email: 'ava.chen@example.com', role: 'admin' },
            { name: 'Noah Rivera', email: 'noah.rivera@example.com', role: 'member' },
            { name: 'Mina Patel', email: 'mina.patel@example.com', role: 'coach' }
        ]);
        await models_1.Team.insertMany([
            {
                name: 'Velocity Squad',
                members: users.slice(0, 2).map((user) => user._id.toString())
            },
            {
                name: 'Peak Performance',
                members: [users[2]._id.toString()]
            }
        ]);
        await models_1.Activity.insertMany([
            { userId: users[0]._id.toString(), type: 'run', duration: 35, date: '2026-08-05' },
            { userId: users[1]._id.toString(), type: 'cycle', duration: 45, date: '2026-08-06' },
            { userId: users[2]._id.toString(), type: 'strength', duration: 60, date: '2026-08-06' }
        ]);
        await models_1.LeaderboardEntry.insertMany([
            { userId: users[0]._id.toString(), name: 'Ava Chen', score: 1320 },
            { userId: users[1]._id.toString(), name: 'Noah Rivera', score: 1180 },
            { userId: users[2]._id.toString(), name: 'Mina Patel', score: 1425 }
        ]);
        await models_1.Workout.insertMany([
            { title: 'Morning Mobility Flow', difficulty: 'easy', duration: 20 },
            { title: 'Core & Cardio Blast', difficulty: 'moderate', duration: 35 },
            { title: 'Strength Endurance Circuit', difficulty: 'hard', duration: 50 }
        ]);
        console.log('Seed the octofit_db database with test data');
        console.log('Database seeding complete');
        await mongoose_1.default.disconnect();
    }
    catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
}
seedDatabase();

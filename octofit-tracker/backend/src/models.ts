import mongoose, { Schema, model, Document } from 'mongoose';

export interface IUser extends Document {
  name: string;
  email: string;
  role: string;
}

export interface ITeam extends Document {
  name: string;
  members: string[];
}

export interface IActivity extends Document {
  userId: string;
  type: string;
  duration: number;
  date: string;
}

export interface ILeaderboardEntry extends Document {
  userId: string;
  name: string;
  score: number;
}

export interface IWorkout extends Document {
  title: string;
  difficulty: string;
  duration: number;
}

const userSchema = new Schema<IUser>({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  role: { type: String, required: true }
});

const teamSchema = new Schema<ITeam>({
  name: { type: String, required: true },
  members: [{ type: String, required: true }]
});

const activitySchema = new Schema<IActivity>({
  userId: { type: String, required: true },
  type: { type: String, required: true },
  duration: { type: Number, required: true },
  date: { type: String, required: true }
});

const leaderboardSchema = new Schema<ILeaderboardEntry>({
  userId: { type: String, required: true },
  name: { type: String, required: true },
  score: { type: Number, required: true }
});

const workoutSchema = new Schema<IWorkout>({
  title: { type: String, required: true },
  difficulty: { type: String, required: true },
  duration: { type: Number, required: true }
});

export const User = model<IUser>('User', userSchema);
export const Team = model<ITeam>('Team', teamSchema);
export const Activity = model<IActivity>('Activity', activitySchema);
export const LeaderboardEntry = model<ILeaderboardEntry>('LeaderboardEntry', leaderboardSchema);
export const Workout = model<IWorkout>('Workout', workoutSchema);

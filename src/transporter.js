import nodemailer from 'nodemailer';
import { EMAIL, PASSWORD } from './config.js';

export const createTransporter = () => {
  return nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: EMAIL,
      pass: PASSWORD
    }
  });
};
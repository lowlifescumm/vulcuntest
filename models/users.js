const mongoose = require('mongoose');
/**
 * @typedef {object} User
 * @property {string} email - The user's email address.
 * @property {string} password - The user's hashed password.
 * @property {string} fname - The user's first name.
 * @property {string} lname - The user's last name.
 * @property {string} country - The user's country.
 * @property {string} state - The user's state or province.
 * @property {string} wfrom - Where the user heard about the service.
 * @property {string} wexp - The user's experience with similar services.
 * @property {number} affid - The user's affiliate ID.
 * @property {string} role - The user's role (e.g., "user", "admin").
 * @property {number} balance - The user's account balance.
 * @property {string} leadsCompleted - The number of leads the user has completed.
 * @property {string} prefpayment - The user's preferred payment method.
 * @property {Date} createdAt - The date the user was created.
 */

/**
 * Mongoose schema for a user.
 * @type {import('mongoose').Schema<User>}
 */
const userSchema = mongoose.Schema({
  email: {
    type: String,
    required: true
  },
  password: {
    type: String,
    required: true
  },
  fname: {
    type: String,
    required: true
  },
  lname: {
    type: String,
    required: true
  },
  country: {
    type: String,
    required: true
  },
  state: {
    type: String,
    required: true
  },
  wfrom: {
    type: String,
  },
  wexp: {
    type: String,
  },
  affid: { type: Number },
  role: { type: String },
  balance: { type: Number },
  leadsCompleted: { type: String },
  prefpayment: { type: String },
  createdAt: {
    type: Date,
    default: Date.now()
  }

});
module.exports = mongoose.model('Users', userSchema);        
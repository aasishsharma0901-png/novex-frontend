export const MESSAGE_MIN = 20;
export const MESSAGE_MAX = 2000;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateEnquiry(v) {
  const errors = {};

  const name = v.name.trim();
  if (!name) errors.name = "Please enter your full name.";
  else if (name.length < 2) errors.name = "Your name looks too short.";
  else if (name.length > 100) errors.name = "Please keep your name under 100 characters.";

  const email = v.email.trim();
  if (!email) errors.email = "Please enter your email address.";
  else if (!EMAIL.test(email)) errors.email = "Enter a valid email address, like name@company.com.";
  else if (email.length > 150) errors.email = "That email address is too long.";

  if (v.company.trim().length > 100) errors.company = "Please keep the company name under 100 characters.";

  if (!v.service) errors.service = "Please choose the service you need.";
  if (!v.budget) errors.budget = "Please choose a budget range.";

  const message = v.message.trim();
  if (!message) errors.message = "Please describe your project.";
  else if (message.length < MESSAGE_MIN)
    errors.message = `Please add a little more detail (at least ${MESSAGE_MIN} characters).`;
  else if (message.length > MESSAGE_MAX)
    errors.message = `Please keep it under ${MESSAGE_MAX} characters.`;

  return errors;
}
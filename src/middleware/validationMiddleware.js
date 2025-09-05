const { body, validationResult } = require('express-validator');

const userRegistrationRules = () => {
  return [
    body('name').notEmpty(),
    body('email').isEmail(),
    body('password').isLength({ min: 6 }),
  ];
};

const userLoginRules = () => {
  return [body('email').isEmail(), body('password').notEmpty()];
};

const patientRules = () => {
  return [
    body('name').notEmpty(),
    body('age').isInt({ min: 0 }),
    body('gender').notEmpty(),
  ];
};

const doctorRules = () => {
  return [body('name').notEmpty(), body('specialization').notEmpty()];
};

const mappingRules = () => {
  return [body('patientId').isInt(), body('doctorId').isInt()];
};

const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (errors.isEmpty()) {
    return next();
  }
  const extractedErrors = [];
  errors.array().map(err => extractedErrors.push({ [err.param]: err.msg }));

  return res.status(422).json({
    errors: extractedErrors,
  });
};

module.exports = {
  userRegistrationRules,
  userLoginRules,
  patientRules,
  doctorRules,
  mappingRules,
  validate,
};

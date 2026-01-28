export default function validate(schema) {
  return (req, res, next) => {
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        message: "Validation error",
        errors: parsed.error.issues.map(e => ({
          field: e.path[0],
          message: e.message
        })),
      });
    }
    req.body = parsed.data;
    next();
  };
}

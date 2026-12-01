const apiResponse = (
  res,
  statusCode,
  success,
  message,
  data = null,
  extra = {}
) => {
  return res.status(statusCode).json({
    success,
    message,
    ...(data !== null ? { data } : {}),
    ...extra,
  });
};

module.exports = apiResponse;
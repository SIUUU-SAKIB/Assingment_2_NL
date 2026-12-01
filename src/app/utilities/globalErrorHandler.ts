import { ErrorRequestHandler } from "express";

const globalErrorHandler: ErrorRequestHandler = (
  err,
  req,
  res,
  next
) => {
  const statusCode = err.statusCode || 500;

  res.status(statusCode).json({
    success: false,
    message: err.message || "Something went wrong!",
    data: null,
  });
};

export default globalErrorHandler;
export function sendSuccessResponse<T>(res: any, data: T, statusCode = 200) {
  return res.status(statusCode).json(data);
}

export function sendErrorResponse(
  res: any,
  code: string,
  statusCode = 400,
  orderId?: string,
) {
  const errorResponse: any = {
    status: "REJECTED" as const,
    reason: code,
  };

  if (orderId) {
    errorResponse.orderId = orderId;
  }

  return res.status(statusCode).json(errorResponse);
}

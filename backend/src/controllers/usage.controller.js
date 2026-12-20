import { getSummary } from "../services/usage.service.js"
import { ApiResponse } from "../utils/ApiResponse.js"
import { asyncHandler } from "../utils/asyncHandler.js"

export const getUsage = asyncHandler(async (req, res) => {
  const summary = await getSummary(req.user)
  res.status(200).json(new ApiResponse(200, summary, "Usage fetched"))
})

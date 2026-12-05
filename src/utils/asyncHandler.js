const asyncHandler = (responseHandler) => {
    return (req, res, next) => {
        promise.resolve(responseHandler(req, res, next)).catch((err) => next(err))
    }
}
export { asyncHandler }

// const asyncHandler = (fn) => async (req, res, next) => {
//     try {
//         await fn(req, res, next)
//     }
//     catch (error) {
//         res.Status(error.message || 500).json({
//             success: false,
//             message: error.message
//         })
//     }
// }
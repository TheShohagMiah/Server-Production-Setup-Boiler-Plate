// const asyncHandler = () => {
//     return (fn) => {
//         return (req, res, next) => {
//             Promise.resolve(fn(req, res, next)).catch(next);
//         };
//     };
// }

const asyncHandler = () => async () => {
  try {
    await fn(req, res, next);
  } catch (error) {
    next(error);
  }
};
export default asyncHandler;

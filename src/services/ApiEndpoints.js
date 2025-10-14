export const BASE_URL = process.env.REACT_APP_BASE_URL;
export const BASE_URL_IMAGE = process.env.REACT_APP_BASE_URL_IMAGES;

export const API_END_POINTS = {
  /////////////////////////////<===MUTATIONS===>//////////////////////////////
  registerUser: BASE_URL + "users/register",
  loginUser: BASE_URL + "users/login",


  /////////////////////////////<===QUERIES===>////////////////////////////////
  getDiagnostics: BASE_URL + "diagnostics",
  getSingleDiagnostics: BASE_URL + "diagnostics",

};    
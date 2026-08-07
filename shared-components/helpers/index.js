export const getPropertyListing = () => {
  // console.log("getPropertyListing ------------ ");
  const requireContext = require.context(
    "@/data/static-data", // base directory
    true, // include subdirectories
    /\/index\.js$/ // match only index.js files
  );
  // Filter out any index.js from the top-level "images" folder
  const properties = requireContext
    .keys()
    .filter((path) => path !== "./index.js" && !path.startsWith("./images/"))
    .map(requireContext);

  // console.log("properties -- ", properties);
  let desctructurePropertyData = [];
  properties.map((property) => desctructurePropertyData.push(property.data));

  return desctructurePropertyData;
};
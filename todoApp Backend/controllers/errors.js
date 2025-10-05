exports.pageNotFound = (req, res, next) => {
  res.render("404", {
    pageTitle: "Error Page",
    currentPage: "404",
    isLoggedIn: req.session.isLoggedIn,
    user: req.session.user,
  });
};

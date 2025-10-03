document.querySelectorAll(".triangle").forEach((triangle) => {
  triangle.style.visibility = "hidden";
});

const listItems = document.querySelectorAll("li");

listItems.forEach((list) => {
  list.addEventListener("click", (e) => {
    // reset all links and triangles first
    document.querySelectorAll("a").forEach((link) => {
      link.style.color = "";
    });
    document.querySelectorAll(".triangle").forEach((triangle) => {
      triangle.style.visibility = "hidden";
    });

    // now only affect the clicked one
    const link = list.querySelector("a");
    const triangle = list.querySelector(".triangle");

    if (link) link.style.color = "#1a4b19";
    if (triangle) triangle.style.visibility = "visible";
  });
});

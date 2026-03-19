// document.getElementById("clickhandler")
//     .addEventListener("click", function xyz() {
//         console.log("button clicked");
//     })

function count() {
    let count = 0;
  document
    .getElementById("clickhandler")
    .addEventListener("click", function xyz() {
      console.log("button clicked",++count);
    });
}
count();
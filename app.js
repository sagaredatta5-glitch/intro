var firstInput = document.getElementById("first");
var secondInput = document.getElementById("second");
var totalInput = document.getElementById("total");
var addBtn = document.getElementById("addBtn");
function addition(a, b) {
    return a + b;
}
function add() {
    var res = addition(+firstInput.value, +secondInput.value);
    if (totalInput) {
        totalInput.value = res;
    }
    firstInput.value = "";
    secondInput.value = "";
}
addBtn === null || addBtn === void 0 ? void 0 : addBtn.addEventListener("click", add);

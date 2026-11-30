$(document).ready(function () {
    // Form validation before submission
    $("#regForm").on("submit", function (event) {
        const fullname = $("#fullname").val().trim();
        const phone = $("#phone").val().trim();
        const course = $("#course").val();
        const address = $("#address").val().trim();

        let errorMessage = "";

        if (fullname.length < 2) {
            errorMessage = "Please enter a valid full name (at least 2 characters).";
        } else if (!/^\d{10}$/.test(phone)) {
            errorMessage = "Please enter a valid 10-digit phone number.";
        } else if (course === "") {
            errorMessage = "Please select a course.";
        } else if (address.length < 5) {
            errorMessage = "Please enter your complete address.";
        }

        if (errorMessage !== "") {
            event.preventDefault();
            $("#errorMsg").text(errorMessage).show();
        } else {
            $("#errorMsg").hide();
        }
    });

    // Clear error box on reset
    $("#resetBtn").on("click", function () {
        $("#errorMsg").hide().text("");
    });

    // Print submitted details on submit.php
    $("#printBtn").on("click", function () {
        window.print();
    });
});

$(document).ready(function () {
    var $form = $("#regForm");

    // Only digits allowed in phone field
    $("#phone").on("input", function () {
        this.value = this.value.replace(/\D/g, "").slice(0, 10);
    });

    // Date of birth cannot be in the future
    $("#dob").attr("max", new Date().toISOString().split("T")[0]);

    function setError($input, message) {
        var $group = $input.closest(".form-group");
        $group.toggleClass("invalid", message !== "");
        $group.find(".field-error").text(message);
        $input.attr("aria-invalid", message !== "");
        return message === "";
    }

    var rules = {
        fullname: function () {
            return setError($("#fullname"), $("#fullname").val().trim().length < 2
                ? "Enter your full name (at least 2 characters)." : "");
        },
        email: function () {
            var ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test($("#email").val().trim());
            return setError($("#email"), ok ? "" : "Enter a valid email address, like name@example.com.");
        },
        phone: function () {
            var ok = /^\d{10}$/.test($("#phone").val().trim());
            return setError($("#phone"), ok ? "" : "Enter a 10-digit phone number.");
        },
        dob: function () {
            var val = $("#dob").val();
            var msg = "";
            if (!val) {
                msg = "Select your date of birth.";
            } else if (new Date(val) > new Date()) {
                msg = "Date of birth cannot be in the future.";
            }
            return setError($("#dob"), msg);
        },
        gender: function () {
            var ok = $("input[name='gender']:checked").length > 0;
            return setError($("input[name='gender']").first(), ok ? "" : "Select a gender.");
        },
        course: function () {
            return setError($("#course"), $("#course").val() === "" ? "Select a course." : "");
        },
        address: function () {
            return setError($("#address"), $("#address").val().trim().length < 5
                ? "Enter your complete address." : "");
        }
    };

    // Re-check a field as soon as the person leaves or changes it
    $.each(rules, function (name, check) {
        $form.find("[name='" + name + "']").on("blur change", check);
    });
    $form.find(".invalid-on-input, input, textarea").on("input", function () {
        var name = $(this).attr("name");
        if ($(this).closest(".form-group").hasClass("invalid") && rules[name]) rules[name]();
    });

    $form.on("submit", function (event) {
        var failed = [];
        $.each(rules, function (name, check) {
            if (!check()) failed.push(name);
        });

        if (failed.length) {
            event.preventDefault();
            $("#errorMsg")
                .text("Please fix the " + failed.length + " highlighted field" + (failed.length > 1 ? "s" : "") + " and submit again.")
                .show();
            var $first = $form.find("[name='" + failed[0] + "']").first();
            $first.trigger("focus");
        } else {
            $("#errorMsg").hide();
        }
    });

    // Clear all errors on reset
    $("#resetBtn").on("click", function () {
        $("#errorMsg").hide().text("");
        $(".form-group").removeClass("invalid").find(".field-error").text("");
        $form.find("[aria-invalid]").removeAttr("aria-invalid");
    });

    // Print submitted details on submit.php
    $("#printBtn").on("click", function () {
        window.print();
    });
});
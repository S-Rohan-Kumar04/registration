<?php
function clean_input($value) {
    return htmlspecialchars(trim($value), ENT_QUOTES, 'UTF-8');
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Application Submitted</title>
    <link rel="stylesheet" href="style.css">
    <script src="https://code.jquery.com/jquery-3.7.1.min.js"></script>
    <script src="script.js" defer></script>
</head>
<body>
    <div class="container">
        <header>
            <h1>Application Details</h1>
            <p>Submitted Registration Information</p>
        </header>

        <main>
            <?php if ($_SERVER["REQUEST_METHOD"] === "POST"): ?>
                <?php
                    $fullname = isset($_POST["fullname"]) ? clean_input($_POST["fullname"]) : "";
                    $email    = isset($_POST["email"]) ? clean_input($_POST["email"]) : "";
                    $phone    = isset($_POST["phone"]) ? clean_input($_POST["phone"]) : "";
                    $dob      = isset($_POST["dob"]) ? clean_input($_POST["dob"]) : "";
                    $gender   = isset($_POST["gender"]) ? clean_input($_POST["gender"]) : "";
                    $course   = isset($_POST["course"]) ? clean_input($_POST["course"]) : "";
                    $address  = isset($_POST["address"]) ? nl2br(clean_input($_POST["address"])) : "";

                    $skills = "None selected";
                    if (!empty($_POST["skills"]) && is_array($_POST["skills"])) {
                        $cleaned_skills = array_map("clean_input", $_POST["skills"]);
                        $skills = implode(", ", $cleaned_skills);
                    }
                ?>

                <div class="success-box">
                    Registration Successful! Below are your submitted details.
                </div>

                <table class="result-table">
                    <tbody>
                        <tr>
                            <th>Full Name</th>
                            <td><?php echo $fullname; ?></td>
                        </tr>
                        <tr>
                            <th>Email Address</th>
                            <td><?php echo $email; ?></td>
                        </tr>
                        <tr>
                            <th>Phone Number</th>
                            <td><?php echo $phone; ?></td>
                        </tr>
                        <tr>
                            <th>Date of Birth</th>
                            <td><?php echo $dob; ?></td>
                        </tr>
                        <tr>
                            <th>Gender</th>
                            <td><?php echo $gender; ?></td>
                        </tr>
                        <tr>
                            <th>Course Applied For</th>
                            <td><?php echo $course; ?></td>
                        </tr>
                        <tr>
                            <th>Skills / Interests</th>
                            <td><?php echo $skills; ?></td>
                        </tr>
                        <tr>
                            <th>Permanent Address</th>
                            <td><?php echo $address; ?></td>
                        </tr>
                    </tbody>
                </table>

                <div class="btn-row no-print">
                    <button type="button" id="printBtn" class="btn">Print Application</button>
                    <a href="index.html" class="btn btn-secondary">Back to Form</a>
                </div>
            <?php else: ?>
                <div class="error-box">
                    No form data submitted. Please fill out the registration form first.
                </div>
                <div class="btn-row">
                    <a href="index.html" class="btn">Go to Registration Form</a>
                </div>
            <?php endif; ?>
        </main>
    </div>
</body>
</html>

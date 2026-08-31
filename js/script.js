const form = document.getElementById("emailForm");
const emailPreview = document.getElementById("emailPreview");
const htmlCode = document.getElementById("htmlCode");
const copyBtn = document.getElementById("copyBtn");

// Escape HTML so user input cannot break the generated template
function escapeHTML(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

// Generate Email
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = escapeHTML(document.getElementById("name").value.trim());
  const email = escapeHTML(document.getElementById("email").value.trim());
  const phone = escapeHTML(document.getElementById("phone").value.trim());
  const company = escapeHTML(document.getElementById("company").value.trim());
  const service = escapeHTML(document.getElementById("service").value);
  const message = escapeHTML(
    document.getElementById("message").value.trim(),
  ).replace(/\n/g, "<br>");

  // HTML EMAIL TEMPLATE
  const generatedHTML = `
<div style="font-family: Arial, Helvetica, sans-serif; background:#f4f7fb; padding:30px;">

    <div style="max-width:650px; margin:auto; background:#ffffff; border:1px solid #e5e7eb; border-radius:10px; overflow:hidden;">

        <div style="background:#172554; color:#ffffff; padding:25px;">
            <h1 style="margin:0 0 5px; font-size:24px;">
                New Enquiry
            </h1>

            <p style="margin:0; opacity:0.8; font-size:13px;">
                A new enquiry has been received.
            </p>
        </div>


        <div style="padding:25px;">

            <h3 style="color:#172554; margin-top:0;">
                Customer Details
            </h3>

            <table style="width:100%; border-collapse:collapse;">

                <tr>
                    <td style="padding:12px 10px; border-bottom:1px solid #e5e7eb; font-weight:bold; color:#475569;">
                        Name
                    </td>

                    <td style="padding:12px 10px; border-bottom:1px solid #e5e7eb;">
                        ${name}
                    </td>
                </tr>


                <tr>
                    <td style="padding:12px 10px; border-bottom:1px solid #e5e7eb; font-weight:bold; color:#475569;">
                        Email
                    </td>

                    <td style="padding:12px 10px; border-bottom:1px solid #e5e7eb;">
                        ${email}
                    </td>
                </tr>


                <tr>
                    <td style="padding:12px 10px; border-bottom:1px solid #e5e7eb; font-weight:bold; color:#475569;">
                        Phone
                    </td>

                    <td style="padding:12px 10px; border-bottom:1px solid #e5e7eb;">
                        ${phone}
                    </td>
                </tr>


                <tr>
                    <td style="padding:12px 10px; border-bottom:1px solid #e5e7eb; font-weight:bold; color:#475569;">
                        Company
                    </td>

                    <td style="padding:12px 10px; border-bottom:1px solid #e5e7eb;">
                        ${company}
                    </td>
                </tr>


                <tr>
                    <td style="padding:12px 10px; border-bottom:1px solid #e5e7eb; font-weight:bold; color:#475569;">
                        Service
                    </td>

                    <td style="padding:12px 10px; border-bottom:1px solid #e5e7eb;">
                        ${service}
                    </td>
                </tr>

            </table>


            <div style="margin-top:25px; background:#f1f5f9; padding:18px; border-radius:8px;">

                <strong style="display:block; margin-bottom:8px; color:#172554;">
                    Message
                </strong>

                <div style="color:#475569; line-height:1.6;">
                    ${message}
                </div>

            </div>

        </div>


        <div style="background:#f8fafc; padding:18px 25px; text-align:center; color:#64748b; font-size:12px;">

            This email was generated from the website enquiry form.

        </div>

    </div>

</div>
    `.trim();

  // Show preview
  emailPreview.innerHTML = generatedHTML;

  // Show HTML code
  htmlCode.value = generatedHTML;
});

// Copy HTML
copyBtn.addEventListener("click", function () {
  if (!htmlCode.value) {
    alert("First generate the email.");
    return;
  }

  navigator.clipboard
    .writeText(htmlCode.value)
    .then(function () {
      copyBtn.innerText = "Copied!";

      setTimeout(function () {
        copyBtn.innerText = "Copy HTML";
      }, 2000);
    })
    .catch(function () {
      alert("Unable to copy HTML.");
    });
});

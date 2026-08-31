// =========================================
// HTML EMAIL GENERATOR
// =========================================

document.addEventListener("DOMContentLoaded", function () {
  // =====================================
  // GET ELEMENTS
  // =====================================

  const form = document.getElementById("emailForm");

  const emailPreview = document.getElementById("emailPreview");

  const htmlCode = document.getElementById("htmlCode");

  const copyBtn = document.getElementById("copyBtn");

  // =====================================
  // CHECK ELEMENTS
  // =====================================

  if (!form || !emailPreview || !htmlCode || !copyBtn) {
    console.error("Required HTML elements not found.");

    return;
  }

  // =====================================
  // ESCAPE HTML
  // =====================================

  function escapeHTML(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  // =====================================
  // GENERATE EMAIL
  // =====================================

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    // =================================
    // GET FORM DATA
    // =================================

    const nameInput = document.getElementById("name");

    const emailInput = document.getElementById("email");

    const phoneInput = document.getElementById("phone");

    const companyInput = document.getElementById("company");

    const serviceInput = document.getElementById("service");

    const messageInput = document.getElementById("message");

    // =================================
    // GET VALUES
    // =================================

    const name = nameInput.value.trim();

    const email = emailInput.value.trim();

    const phone = phoneInput.value.trim();

    const company = companyInput.value.trim();

    const service = serviceInput.value.trim();

    const message = messageInput.value.trim();

    // =================================
    // VALIDATION
    // =================================

    if (!name) {
      alert("Please enter your name.");

      nameInput.focus();

      return;
    }

    if (!email) {
      alert("Please enter your email.");

      emailInput.focus();

      return;
    }

    if (!emailInput.checkValidity()) {
      alert("Please enter a valid email address.");

      emailInput.focus();

      return;
    }

    if (!phone) {
      alert("Please enter your phone number.");

      phoneInput.focus();

      return;
    }

    if (!company) {
      alert("Please enter your company name.");

      companyInput.focus();

      return;
    }

    if (!service) {
      alert("Please select a service.");

      serviceInput.focus();

      return;
    }

    if (!message) {
      alert("Please enter your message.");

      messageInput.focus();

      return;
    }

    // =================================
    // SAFE VALUES
    // =================================

    const safeName = escapeHTML(name);

    const safeEmail = escapeHTML(email);

    const safePhone = escapeHTML(phone);

    const safeCompany = escapeHTML(company);

    const safeService = escapeHTML(service);

    const safeMessage = escapeHTML(message).replace(/\n/g, "<br>");

    // =========================================
    // EMAIL HTML CODE
    // =========================================

    const generatedHTML = `
<div style="width:100%;margin:0;padding:30px 15px;background:#f4f7fb;font-family:Arial,Helvetica,sans-serif;box-sizing:border-box;">

    <div style="width:100%;max-width:650px;margin:0 auto;background:#ffffff;border:1px solid #e5e7eb;border-radius:10px;overflow:hidden;box-sizing:border-box;">

        <!-- EMAIL HEADER -->

        <div style="background:#172554;color:#ffffff;padding:25px;box-sizing:border-box;">

            <h1 style="margin:0 0 5px;font-size:24px;line-height:1.3;color:#ffffff;">
                New Enquiry
            </h1>

            <p style="margin:0;font-size:13px;line-height:1.5;color:#ffffff;">
                A new enquiry has been received.
            </p>

        </div>


        <!-- EMAIL BODY -->

        <div style="padding:25px;box-sizing:border-box;">

            <h3 style="margin:0 0 20px;color:#172554;font-size:18px;line-height:1.4;">
                Customer Details
            </h3>


            <!-- CUSTOMER DETAILS TABLE -->

            <table
                width="100%"
                cellpadding="0"
                cellspacing="0"
                border="0"
                style="width:100%;border-collapse:collapse;table-layout:fixed;"
            >

                <!-- NAME -->

                <tr>

                    <td
                        width="35%"
                        style="width:35%;padding:12px 10px;border-bottom:1px solid #e5e7eb;font-size:14px;font-weight:bold;color:#475569;vertical-align:top;overflow-wrap:anywhere;word-break:break-word;"
                    >
                        Name
                    </td>

                    <td
                        width="65%"
                        style="width:65%;padding:12px 10px;border-bottom:1px solid #e5e7eb;font-size:14px;color:#1f2937;vertical-align:top;overflow-wrap:anywhere;word-break:break-word;"
                    >
                        ${safeName}
                    </td>

                </tr>


                <!-- EMAIL -->

                <tr>

                    <td
                        width="35%"
                        style="width:35%;padding:12px 10px;border-bottom:1px solid #e5e7eb;font-size:14px;font-weight:bold;color:#475569;vertical-align:top;overflow-wrap:anywhere;word-break:break-word;"
                    >
                        Email
                    </td>

                    <td
                        width="65%"
                        style="width:65%;padding:12px 10px;border-bottom:1px solid #e5e7eb;font-size:14px;color:#1f2937;vertical-align:top;overflow-wrap:anywhere;word-break:break-word;"
                    >
                        ${safeEmail}
                    </td>

                </tr>


                <!-- PHONE -->

                <tr>

                    <td
                        width="35%"
                        style="width:35%;padding:12px 10px;border-bottom:1px solid #e5e7eb;font-size:14px;font-weight:bold;color:#475569;vertical-align:top;overflow-wrap:anywhere;word-break:break-word;"
                    >
                        Phone
                    </td>

                    <td
                        width="65%"
                        style="width:65%;padding:12px 10px;border-bottom:1px solid #e5e7eb;font-size:14px;color:#1f2937;vertical-align:top;overflow-wrap:anywhere;word-break:break-word;"
                    >
                        ${safePhone}
                    </td>

                </tr>


                <!-- COMPANY -->

                <tr>

                    <td
                        width="35%"
                        style="width:35%;padding:12px 10px;border-bottom:1px solid #e5e7eb;font-size:14px;font-weight:bold;color:#475569;vertical-align:top;overflow-wrap:anywhere;word-break:break-word;"
                    >
                        Company
                    </td>

                    <td
                        width="65%"
                        style="width:65%;padding:12px 10px;border-bottom:1px solid #e5e7eb;font-size:14px;color:#1f2937;vertical-align:top;overflow-wrap:anywhere;word-break:break-word;"
                    >
                        ${safeCompany}
                    </td>

                </tr>


                <!-- SERVICE -->

                <tr>

                    <td
                        width="35%"
                        style="width:35%;padding:12px 10px;border-bottom:1px solid #e5e7eb;font-size:14px;font-weight:bold;color:#475569;vertical-align:top;overflow-wrap:anywhere;word-break:break-word;"
                    >
                        Service
                    </td>

                    <td
                        width="65%"
                        style="width:65%;padding:12px 10px;border-bottom:1px solid #e5e7eb;font-size:14px;color:#1f2937;vertical-align:top;overflow-wrap:anywhere;word-break:break-word;"
                    >
                        ${safeService}
                    </td>

                </tr>

            </table>


            <!-- MESSAGE -->

            <div
                style="margin-top:25px;background:#f1f5f9;padding:18px;border-radius:8px;box-sizing:border-box;overflow-wrap:anywhere;word-break:break-word;"
            >

                <strong
                    style="display:block;margin-bottom:8px;color:#172554;font-size:14px;"
                >
                    Message
                </strong>

                <div
                    style="font-size:14px;line-height:1.6;color:#475569;overflow-wrap:anywhere;word-break:break-word;"
                >
                    ${safeMessage}
                </div>

            </div>

        </div>


        <!-- EMAIL FOOTER -->

        <div
            style="background:#f8fafc;padding:18px 25px;text-align:center;color:#64748b;font-size:12px;line-height:1.5;"
        >

            This email was generated from the website enquiry form.

        </div>

    </div>

</div>
`.trim();

    // =========================================
    // PREVIEW HTML
    // =========================================

    const previewHTML = `
<div class="generated-email">

    <div class="email-header">

        <h1>
            New Enquiry
        </h1>

        <p>
            A new enquiry has been received.
        </p>

    </div>


    <div class="email-body">

        <h3>
            Customer Details
        </h3>


        <table>

            <tr>

                <td>
                    Name
                </td>

                <td>
                    ${safeName}
                </td>

            </tr>


            <tr>

                <td>
                    Email
                </td>

                <td>
                    ${safeEmail}
                </td>

            </tr>


            <tr>

                <td>
                    Phone
                </td>

                <td>
                    ${safePhone}
                </td>

            </tr>


            <tr>

                <td>
                    Company
                </td>

                <td>
                    ${safeCompany}
                </td>

            </tr>


            <tr>

                <td>
                    Service
                </td>

                <td>
                    ${safeService}
                </td>

            </tr>

        </table>


        <div class="message">

            <strong>
                Message
            </strong>

            <div>
                ${safeMessage}
            </div>

        </div>

    </div>


    <div class="email-footer">

        This email was generated from the website enquiry form.

    </div>

</div>
`;

    // =========================================
    // SHOW PREVIEW
    // =========================================

    emailPreview.innerHTML = previewHTML;

    // =========================================
    // SHOW CODE
    // =========================================

    htmlCode.textContent = generatedHTML;

    // =========================================
    // PRISM HIGHLIGHT
    // =========================================

    if (
      typeof Prism !== "undefined" &&
      typeof Prism.highlightElement === "function"
    ) {
      Prism.highlightElement(htmlCode);
    }

    // =========================================
    // RESET COPY BUTTON
    // =========================================

    copyBtn.textContent = "Copy Code";

    // =========================================
    // SCROLL PREVIEW INTO VIEW ON MOBILE
    // =========================================

    if (window.innerWidth <= 768) {
      setTimeout(function () {
        emailPreview.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 100);
    }
  });

  // =========================================
  // COPY HTML CODE
  // =========================================

  copyBtn.addEventListener("click", async function () {
    const code = htmlCode.textContent.trim();

    if (!code || code === "Your generated HTML code will appear here...") {
      alert("First generate the email.");

      return;
    }

    try {
      await navigator.clipboard.writeText(code);

      copyBtn.textContent = "Copied!";

      setTimeout(function () {
        copyBtn.textContent = "Copy Code";
      }, 2000);
    } catch (error) {
      // Fallback for older browsers

      const tempTextarea = document.createElement("textarea");

      tempTextarea.value = code;

      tempTextarea.style.position = "fixed";

      tempTextarea.style.left = "-9999px";

      document.body.appendChild(tempTextarea);

      tempTextarea.select();

      try {
        document.execCommand("copy");

        copyBtn.textContent = "Copied!";

        setTimeout(function () {
          copyBtn.textContent = "Copy Code";
        }, 2000);
      } catch (copyError) {
        alert("Unable to copy code.");
      }

      document.body.removeChild(tempTextarea);
    }
  });
});

const copyEmailButton = document.querySelector('#copy-email');
const copyEmailStatus = document.querySelector('#copy-email-status');
const contactEmail = 'elisaaa.valdez@gmail.com';

if (copyEmailButton && copyEmailStatus) {
  copyEmailButton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(contactEmail);
      copyEmailStatus.textContent = 'Email address copied!';
      return;
    } catch (clipboardError) {
      const temporaryField = document.createElement('textarea');
      temporaryField.value = contactEmail;
      temporaryField.setAttribute('readonly', '');
      temporaryField.style.position = 'fixed';
      temporaryField.style.opacity = '0';
      document.body.append(temporaryField);
      temporaryField.select();

      let copied = false;
      try {
        copied = document.execCommand('copy');
      } catch (copyError) {
        copied = false;
      }

      temporaryField.remove();
      copyEmailStatus.textContent = copied
        ? 'Email address copied!'
        : 'Copy was unavailable. Select and copy the email address above.';
    }
  });
}

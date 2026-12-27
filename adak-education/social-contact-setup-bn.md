# ADAK Education – Social & Contact Setup

## Social links configured
- YouTube: https://youtube.com/@adakeducation
- Telegram: https://t.me/ADAKeducation
- Instagram: https://www.instagram.com/adak_eucation

A Telegram community invitation banner and social links are added to the public pages. The homepage YouTube buttons and free-learning links now point to the ADAK Education channel.

## Contact form email delivery
The Contact page uses FormSubmit's AJAX endpoint to deliver form messages to `pranayadak101@gmail.com`.

**First-time activation required:** FormSubmit may send an activation/confirmation email to `pranayadak101@gmail.com` after the first form submission. Open that mailbox and confirm/activate the form. Until activation is completed, messages may not be delivered.

This uses a third-party form delivery provider; it is not a direct Firebase email service. If you prefer not to use a third party, connect a trusted email/form backend later.

## Deploy
Upload the full extracted website folder as a new deploy to the existing Netlify site. Do not delete the Netlify site or change its domain.

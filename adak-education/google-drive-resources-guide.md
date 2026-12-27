# Google Drive PDF Resources

1. Upload each PDF to Google Drive.
2. On the PDF, choose Share → General access → Anyone with the link → Viewer.
3. Copy the share link.
4. In Admin Panel → PDF Resources, add a title, category, description and Drive link.
5. Click **Export public catalog**. This downloads `resources-data.json`.
6. Upload/replace `resources-data.json` in the same folder as `resources.html` on your website hosting.

The public Resources page reads this shared JSON file, so all visitors see the published resource links. Admin's draft list is saved in that browser only. Whenever you add, remove or publish resources, export and upload the JSON again.

This is a static-site publishing workflow; it does not automatically edit files on your hosting server. Google Drive files must remain shared as “Anyone with the link – Viewer”.

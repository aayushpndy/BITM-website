# StudyHub Admin Panel - Setup Guide

## 🚀 What's New!

Your website now has a complete **Admin Panel** with the following features:

### ✨ Key Features

#### 1. **Admin Login System**

- Access admin panel via the **Admin** button in the navbar
- **Default Credentials:**
  - ID: `aayushpandey`
  - Password: `admin123`
- Change credentials in `admin.html` (search for `ADMIN_ID` and `ADMIN_PASSWORD`)

#### 2. **Admin Dashboard**

- View statistics (total documents, notices, messages)
- Quick overview of all admin activities
- User-friendly navigation

#### 3. **Document Management**

- Upload PDFs, images, and documents
- Organize by:
  - Course (BCA/BITM)
  - Semester (1-6)
  - Subject name
  - Document type (Notes, Questions, Syllabus, Solutions, Other)
- View, download, or delete uploaded documents
- All files stored in browser's localStorage (no server needed)

#### 4. **Notices Management**

- Post announcements and notices
- Categorize notices (Urgent, Info, Event, Announcement)
- Notices appear on homepage with color-coded badges
- Delete notices when no longer needed

#### 5. **Contact Messages**

- Receive messages from the contact form
- View sender's name, email, and message
- Delete messages after review
- All messages stored in browser

#### 6. **Email Integration** (Optional)

- Contact form messages automatically saved locally
- To send emails to your inbox, set up EmailJS:
  1. Go to [EmailJS.com](https://www.emailjs.com)
  2. Create a free account
  3. Get your Service ID, Template ID, and Public Key
  4. In `script.js`, replace:
     ```javascript
     const EMAILJS_SERVICE_ID = "service_your_service_id";
     const EMAILJS_TEMPLATE_ID = "template_your_template_id";
     const EMAILJS_PUBLIC_KEY = "your_public_key";
     ```
  5. Create an email template to send to apchitwan75@gmail.com

---

## 📁 File Structure

```
website1/
├── index.html          # Main website with login button & notices section
├── admin.html          # Admin panel dashboard (NEW)
├── script.js           # Enhanced with admin & notices functionality
├── style.css           # Added modal & notices styles
├── logo.png            # Your logo
└── README.md           # This file
```

---

## 🔐 Security Notes

⚠️ **Important:** This is a **client-side only** implementation. All data is stored in the browser's localStorage:

- **LocalStorage Breakdown:**
  - `adminDocuments` - Uploaded documents
  - `adminNotices` - Posted notices
  - `adminContacts` - Contact messages
  - `adminLoggedIn` - Session state

### To Add Backend/Database:

1. Set up a backend server (Node.js, Python, PHP, etc.)
2. Create API endpoints for CRUD operations
3. Replace localStorage calls with API calls
4. Implement proper authentication

---

## 🎨 How to Use Each Feature

### **Upload a Document**

1. Click **Admin** button → Enter credentials
2. Go to **Manage Documents** tab
3. Select Course, Semester, Subject, Type
4. Upload your file (drag & drop or click)
5. Click **Upload Document**

### **Post a Notice**

1. In admin panel, go to **Manage Notices**
2. Fill in Title, Content, and Type
3. Click **Post Notice**
4. Notice appears on homepage immediately

### **View Contact Messages**

1. Go to **Contact Messages** tab
2. See all messages sent through the website's contact form
3. Delete messages after viewing

---

## 🔧 Customization

### Change Admin Credentials

Edit `admin.html` (around line 200):

```javascript
const ADMIN_ID = "aayushpandey";
const ADMIN_PASSWORD = "admin123";
```

### Change Admin Email

Edit `script.js` (line 10):

```javascript
const ADMIN_EMAIL = "apchitwan75@gmail.com";
```

### Add More Courses/Semesters

Edit `script.js` in the `semesterData` object

### Customize Notice Types

Edit the select options in `admin.html` for `noticeType`

---

## 📊 Data Persistence

All data is stored in **browser localStorage** and persists across sessions:

- Clear data by opening Developer Tools → Application → Storage → Clear All
- Backup data regularly by exporting from admin panel (future feature)

---

## 🌐 Deployment

When deploying to a web server:

1. Upload all files to your web hosting
2. Admin panel will work immediately (no backend required!)
3. For email functionality, ensure EmailJS credentials are properly set

### Recommended Hosting:

- Netlify (free, easy deployment)
- Vercel (free, optimized for web apps)
- GitHub Pages (free, static sites)
- Traditional web hosting (cPanel, etc.)

---

## 🐛 Troubleshooting

### Admin login not working?

- Check credentials in `admin.html`
- Clear browser cache and cookies
- Try in incognito/private mode

### Documents not appearing?

- Ensure files are uploaded through admin panel
- Check browser's localStorage is not disabled
- Open DevTools → Application tab to verify data

### Notices not showing on homepage?

- Refresh the page (Ctrl+F5 or Cmd+Shift+R)
- Ensure you're logged in and posted the notice
- Check that JavaScript is enabled

### Contact form not working?

- Messages are saved to browser's localStorage
- To send emails, set up EmailJS (see guide above)
- Check contact form fields are filled correctly

---

## 🚀 Next Steps

### Recommended Improvements:

1. **Add Backend Database:**
   - Connect to MongoDB, Firebase, or any database
   - Replace localStorage with API calls
   - Add user authentication

2. **Admin Features:**
   - Edit existing notices/documents
   - Bulk upload
   - Search functionality
   - Export/import data

3. **Student Features:**
   - User accounts
   - Download history
   - Favorites/bookmarks
   - Study progress tracking

4. **Analytics:**
   - Track most viewed materials
   - Student engagement metrics
   - Report generation

5. **Mobile App:**
   - React Native or Flutter app
   - Offline access
   - Push notifications

---

## 📞 Support

For issues or questions:

1. Check console (F12 → Console tab) for error messages
2. Verify all files are in the correct directory
3. Test in different browsers
4. Clear cache and try again

---

## 📝 Version Info

- **StudyHub v2.0** - with Admin Panel
- **Created:** March 2025
- **Last Updated:** March 29, 2025
- **License:** Open Source (Modify as needed)

---

Happy studying! 📚✨

FROM nginx:1.27-alpine

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY index.html admin.html style.css script.js logo.png \
     "BIM 3rd Semester Syllabus 2023.pdf" /usr/share/nginx/html/

EXPOSE 80

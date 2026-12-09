# Bản Làng Số V8 – chạy bằng Docker (không bắt buộc). Dữ liệu lưu ở /du-lieu: hãy gắn ổ đĩa (volume) vào đó.
FROM node:22-alpine
WORKDIR /app
COPY . .
ENV PORT=8080 DU_LIEU=/du-lieu TIN_PROXY=1
VOLUME ["/du-lieu"]
EXPOSE 8080
CMD ["node", "--no-warnings", "may-chu/server.js"]

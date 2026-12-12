module.exports = (req, res) => {
  const targetUrl = process.env.TARGET_URL;

  if (!targetUrl) {
    res.statusCode = 500;
    return res.end('Chua cau hinh bien moi truong TARGET_URL');
  }

  // Dùng 302 (tạm thời) để khi đổi URL trong env không bị trình duyệt cache link cũ.
  // Đổi thành 301 nếu muốn chuyển hướng vĩnh viễn.
  res.writeHead(302, { Location: targetUrl });
  res.end();
};
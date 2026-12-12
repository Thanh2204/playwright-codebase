import 'dotenv/config';

export const ENV = {
  baseUrl: process.env.BASE_URL || 'https://pw-practice-dev.playwrightvn.com',
  username: process.env.WP_USERNAME || '',
  password: process.env.WP_PASSWORD || '',
};

export function requireCredentials(): { username: string; password: string } {
  const isMissing =
    !ENV.username ||
    !ENV.password ||
    ENV.username === 'your_username' ||
    ENV.password === 'your_password';

  if (isMissing) {
    throw new Error(
      'Thiếu thông tin đăng nhập! Vui lòng cập nhật WP_USERNAME và WP_PASSWORD trong file .env.'
    );
  }

  return {
    username: ENV.username,
    password: ENV.password,
  };
}

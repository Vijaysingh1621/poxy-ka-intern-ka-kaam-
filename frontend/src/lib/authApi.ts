import { apiRequest, setToken } from "../lib/api";

function setUserInfo(user: { email: string; name?: string }) {
  localStorage.setItem('user', JSON.stringify(user));
}

export async function signup({ name, dob, email }: { name: string; dob: string; email: string }) {
  return apiRequest("/auth/signup", {
    method: "POST",
    body: JSON.stringify({ name, email }),
  });
}


export async function verifyOtp({ email, otp, password }: { email: string; otp: string; password: string }) {
  const res = await apiRequest("/auth/verify-otp", {
    method: "POST",
    body: JSON.stringify({ email, otp, password }),
  });
  setToken(res.token);
  if (res.user) setUserInfo(res.user);
  return res;
}


export async function login({ email, password }: { email: string; password: string }) {
  const res = await apiRequest("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
  setToken(res.token);
  if (res.user) setUserInfo(res.user);
  return res;
}

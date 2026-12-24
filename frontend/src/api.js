const API_URL = "https://workivo-backend-myni.onrender.com";

export const apiFetch = async (url, options = {}) => {
  let response = await fetch(`${API_URL}${url}`, {
    ...options,
    credentials: "include",
  });

  if (response.status === 401 && !url.includes("/refresh")) {
    const refreshResponse = await fetch(`${API_URL}/refresh`, {
      method: "POST",
      credentials: "include",
    });

    if (refreshResponse.ok) {
      response = await fetch(`${API_URL}${url}`, {
        ...options,
        credentials: "include",
      });
    }
  }

  return response;
};

const API_URL = "http://localhost:3001/api/applications";

// TODO: Add error handling, retry logic, caching etc.
// TODO: Parse the data into an Application type, checking we have everything we expect.
export const getApplications = async (page: number) => {
  const response = await fetch(`${API_URL}?_page=${page}&_limit=5`);
  const applications = await response.json();
  const pageAvailable = response.headers.get("link")?.includes('rel="next"');

  return {
    applications,
    pageAvailable,
  };
};

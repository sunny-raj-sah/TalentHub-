 

import api from "./axios";


// Serialize array parameters as repeated query parameters.
// Example: locations=Bangalore&locations=Pune
const serializeJobParams = (params = {}) => {
  const searchParams = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value === undefined || value === null || value === "") {
      return;
    }

    if (Array.isArray(value)) {
      value.forEach((item) => {
        if (item !== undefined && item !== null && item !== "") {
          searchParams.append(key, String(item));
        }
      });

      return;
    }

    searchParams.append(key, String(value));
  });

  return searchParams.toString();
};


// Create a new job.
export const createJob = async (jobData) => {
  const response = await api.post("/jobs", jobData);
  return response.data;
};

// Update an existing job.
export const updateJob = async (jobId, jobData) => {
  const response = await api.put(`/jobs/${jobId}`, jobData);
  return response.data;
};

// Archive an existing job.
export const archiveJob = async (jobId) => {
  const response = await api.patch(`/jobs/${jobId}/archive`);
  return response.data;
};

// Restore an archived job.
export const restoreJob = async (jobId) => {
  const response = await api.patch(`/jobs/${jobId}/restore`);
  return response.data;
};

// Permanently delete a job.
export const deleteJob = async (jobId) => {
  const response = await api.delete(`/jobs/${jobId}`);
  return response.data;
};

// Fetch featured jobs.
export const getFeaturedJobs = async () => {
  const response = await api.get("/jobs/featured");
  return response.data;
};

// Fetch recently posted jobs.
export const getRecentJobs = async () => {
  const response = await api.get("/jobs/recent");
  return response.data;
};

// // Fetch jobs with search filters and pagination.
// export const getJobs = async (params = {}) => {
//   const response = await api.get("/jobs", { params });
//   return response.data;
// };
// Fetch jobs with search filters, multiple locations, and pagination.
export const getJobs = async (params = {}) => {
  const response = await api.get("/jobs", {
    params,
    paramsSerializer: {
      serialize: serializeJobParams,
    },
  });

  return response.data;
};

// Fetch job title and location suggestions.
export const getJobSearchSuggestions = async (query) => {
  const response = await api.get("/jobs/suggestions", {
    params: {
      q: query,
    },
  });

  return response.data;
};

// Fetch an individual job.
export const getJobById = async (jobId) => {
  const response = await api.get(`/jobs/${jobId}`);
  return response.data;
};

// Fetch similar jobs.
export const getSimilarJobs = async (jobId) => {
  const response = await api.get(`/jobs/${jobId}/similar`);
  return response.data;
};

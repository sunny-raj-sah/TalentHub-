
// import { z } from "zod";

// const optionalNumber = z
//   .string()
//   .optional()
//   .transform((value) => {
//     if (value === undefined || value === "") return undefined;
//     return Number(value);
//   })
//   .pipe(z.number().finite().nonnegative().optional());

// export const jobQuerySchema = z
//   .object({
//     search: z.string().trim().max(100).optional(),
//     location: z.string().trim().max(150).optional(),

//     employmentType: z
//       .enum([
//         "FULL_TIME",
//         "PART_TIME",
//         "INTERNSHIP",
//         "CONTRACT",
//         "FREELANCE",
//       ])
//       .optional(),

//     workMode: z
//       .enum(["REMOTE", "ONSITE", "HYBRID"])
//       .optional(),

//     minSalary: optionalNumber,
//     maxSalary: optionalNumber,
//     minExperience: optionalNumber,
//     maxExperience: optionalNumber,

//     sort: z
//       .enum(["NEWEST", "OLDEST", "SALARY_LOW", "SALARY_HIGH"])
//       .default("NEWEST"),

//     page: z.coerce.number().int().min(1).default(1),
//     limit: z.coerce.number().int().min(1).max(50).default(10),
//   })
//   .strict()
//   .refine(
//     (data) =>
//       data.minSalary === undefined ||
//       data.maxSalary === undefined ||
//       data.minSalary <= data.maxSalary,
//     {
//       message: "Minimum salary cannot exceed maximum salary",
//       path: ["maxSalary"],
//     }
//   )
//   .refine(
//     (data) =>
//       data.minExperience === undefined ||
//       data.maxExperience === undefined ||
//       data.minExperience <= data.maxExperience,
//     {
//       message: "Minimum experience cannot exceed maximum experience",
//       path: ["maxExperience"],
//     }
//   );
// -----------------------------------------------------------------------


// import { z } from "zod";

// const optionalNumber = z
//   .string()
//   .optional()
//   .transform((value) => {
//     if (value === undefined || value === "") return undefined;
//     return Number(value);
//   })
//   .pipe(z.number().finite().nonnegative().optional());

// const optionalLocation = z
//   .string()
//   .trim()
//   .max(150)
//   .optional();

// const locationsSchema = z
//   .array(z.string().trim().min(2).max(150))
//   .max(10)
//   .optional();

// export const jobQuerySchema = z
//   .object({
//     search: z.string().trim().max(100).optional(),

//     // Backward compatibility with existing single-location URLs.
//     location: optionalLocation,

//     // Multiple locations: ?locations=Bangalore&locations=Pune
//     locations: locationsSchema,

//     employmentType: z
//       .enum([
//         "FULL_TIME",
//         "PART_TIME",
//         "INTERNSHIP",
//         "CONTRACT",
//         "FREELANCE",
//       ])
//       .optional(),

//     workMode: z
//       .enum(["REMOTE", "ONSITE", "HYBRID"])
//       .optional(),

//     minSalary: optionalNumber,
//     maxSalary: optionalNumber,
//     minExperience: optionalNumber,
//     maxExperience: optionalNumber,

//     sort: z
//       .enum(["NEWEST", "OLDEST", "SALARY_LOW", "SALARY_HIGH"])
//       .default("NEWEST"),

//     page: z.coerce.number().int().min(1).default(1),
//     limit: z.coerce.number().int().min(1).max(50).default(10),
//   })
//   .strict()
//   .refine(
//     (data) =>
//       data.minSalary === undefined ||
//       data.maxSalary === undefined ||
//       data.minSalary <= data.maxSalary,
//     {
//       message: "Minimum salary cannot exceed maximum salary",
//       path: ["maxSalary"],
//     }
//   )
//   .refine(
//     (data) =>
//       data.minExperience === undefined ||
//       data.maxExperience === undefined ||
//       data.minExperience <= data.maxExperience,
//     {
//       message: "Minimum experience cannot exceed maximum experience",
//       path: ["maxExperience"],
//     }
//   );

// ----------------------------------------------------------------------

import { z } from "zod";

const optionalNumber = z
  .string()
  .optional()
  .transform((value) => {
    if (value === undefined || value === "") return undefined;
    return Number(value);
  })
  .pipe(z.number().finite().nonnegative().optional());

const optionalLocation = z
  .string()
  .trim()
  .max(150)
  .optional();

const locationItemSchema = z
  .string()
  .trim()
  .min(2, "Location must contain at least 2 characters")
  .max(150, "Location cannot exceed 150 characters");

// Normalize a single location string into an array.
// ?locations=Bangalore
// becomes ["Bangalore"].
const locationsSchema = z.preprocess(
  (value) => {
    if (value === undefined || value === null) {
      return undefined;
    }

    return Array.isArray(value) ? value : [value];
  },
  z.array(locationItemSchema).max(10).optional()
);

export const jobQuerySchema = z
  .object({
    search: z.string().trim().max(100).optional(),

    // Backward compatibility with older URLs.
    location: optionalLocation,

    // Supports one or multiple locations.
    locations: locationsSchema,

    employmentType: z
      .enum([
        "FULL_TIME",
        "PART_TIME",
        "INTERNSHIP",
        "CONTRACT",
        "FREELANCE",
      ])
      .optional(),

    workMode: z
      .enum(["REMOTE", "ONSITE", "HYBRID"])
      .optional(),

    minSalary: optionalNumber,
    maxSalary: optionalNumber,
    minExperience: optionalNumber,
    maxExperience: optionalNumber,

    sort: z
      .enum(["NEWEST", "OLDEST", "SALARY_LOW", "SALARY_HIGH"])
      .default("NEWEST"),

    page: z.coerce.number().int().min(1).default(1),
    limit: z.coerce.number().int().min(1).max(50).default(10),
  })
  .strict()
  .refine(
    (data) =>
      data.minSalary === undefined ||
      data.maxSalary === undefined ||
      data.minSalary <= data.maxSalary,
    {
      message: "Minimum salary cannot exceed maximum salary",
      path: ["maxSalary"],
    }
  )
  .refine(
    (data) =>
      data.minExperience === undefined ||
      data.maxExperience === undefined ||
      data.minExperience <= data.maxExperience,
    {
      message: "Minimum experience cannot exceed maximum experience",
      path: ["maxExperience"],
    }
  );
